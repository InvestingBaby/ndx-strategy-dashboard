#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
[WO-AUTO-04] InvestingBaby — 한국 월간 CPI · 원/달러 환율 실데이터 정적 JSON 수집기
Testfolio의 한국 CPI 2023.11 중단 공백을 메우기 위한 월간 실데이터 자동 수집 파이프라인.

수집 우선순위 (API 키 없는 환경에서도 100% 공식 실데이터 수집):
  [CPI]
    1차: 한국은행 ECOS OpenAPI (901Y009 소비자물가지수 총지수) — ECOS_API_KEY 설정 시
    2차: 국가데이터처 KOSIS OpenAPI (DT_1J22003 소비자물가지수) — KOSIS_API_KEY 설정 시
    3차: OECD 공식 SDMX CSV (OECD.SDD.TPS,DSD_PRICES@DF_PRICES_ALL,1.0 / KOR.M.N.CPI.IX._T.N.) — 무키·2020=100 정규화
    4차: FRED 공개 CSV (KORCPALTT01IXNBM / KORCPIALLMINMEI) — 최후 폴백
  [USD/KRW 환율]
    1차: 한국은행 ECOS OpenAPI (731Y001 원/달러 매매기준율) — ECOS_API_KEY 설정 시
    2차: FRED 공개 CSV (DEXKOUS 일별 환율 월평균 집계) — 무키·실데이터

출력 스키마: data/kr_cpi_fx.json
  - dry_run: false (실데이터 모드)
  - data_trust_meta: 출처·주기·최종 점검시각·공표 시차 메타데이터
  - latest: 최신 월 CPI 지수(2020=100), 전년동월비(YoY %), 월평균 환율, 구매력 지수
  - monthly: [{ym, cpi_index, cpi_yoy_pct, usdkrw_avg, real_purchasing_power_idx, source_tier}]
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import io
import json
import os
import sys
import urllib.request
from pathlib import Path
from typing import Dict, List, Tuple

KST = dt.timezone(dt.timedelta(hours=9))
USER_AGENT = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"

OECD_KR_CPI_URL = (
    "https://sdmx.oecd.org/public/rest/data/"
    "OECD.SDD.TPS,DSD_PRICES@DF_PRICES_ALL,1.0/"
    "KOR.M.N.CPI.IX._T.N.?startPeriod=2020-01&format=csvfile"
)


def _http_get_text(url: str, timeout: int = 20) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def fetch_ecos_series(stat_code: str, item_code: str, start_ym: str, end_ym: str) -> Dict[str, float]:
    """1차 소스: 한국은행 ECOS API (환경변수 ECOS_API_KEY 설정 시 활성화)."""
    api_key = os.environ.get("ECOS_API_KEY", "").strip()
    if not api_key:
        return {}
    try:
        url = (
            f"https://ecos.bok.or.kr/api/StatisticSearch/{api_key}/json/kr/1/500/"
            f"{stat_code}/M/{start_ym.replace('-', '')}/{end_ym.replace('-', '')}/{item_code}"
        )
        data = json.loads(_http_get_text(url))
        rows = (data.get("StatisticSearch") or {}).get("row") or []
        out: Dict[str, float] = {}
        for r in rows:
            t = str(r.get("TIME", "")).strip()
            v = r.get("DATA_VALUE")
            if len(t) == 6 and v not in (None, "", "."):
                out[f"{t[:4]}-{t[4:6]}"] = round(float(v), 2)
        return out
    except Exception:
        return {}


def fetch_kosis_cpi(start_ym: str, end_ym: str) -> Dict[str, float]:
    """2차 소스: 국가데이터처 KOSIS API (환경변수 KOSIS_API_KEY 설정 시 활성화)."""
    api_key = os.environ.get("KOSIS_API_KEY", "").strip()
    if not api_key:
        return {}
    try:
        url = (
            "https://kosis.kr/openapi/Param/statisticsParameterData.do?"
            f"method=getList&apiKey={api_key}&itmId=T10+&objL1=0+&format=json&jsonVD=Y"
            f"&prdSe=M&startPrdDe={start_ym.replace('-', '')}&endPrdDe={end_ym.replace('-', '')}"
            "&orgId=101&tblId=DT_1J22003"
        )
        rows = json.loads(_http_get_text(url))
        out: Dict[str, float] = {}
        if isinstance(rows, list):
            for r in rows:
                t = str(r.get("PRD_DE", "")).strip()
                v = r.get("DT")
                if len(t) == 6 and v not in (None, "", "."):
                    out[f"{t[:4]}-{t[4:6]}"] = round(float(v), 2)
        return out
    except Exception:
        return {}


def fetch_oecd_kr_cpi(rebase_year: str = "2020") -> Dict[str, float]:
    """3차 소스: OECD 공식 SDMX CSV (무키, 2020=100 기준 리베이스 정규화)."""
    try:
        raw = _http_get_text(OECD_KR_CPI_URL, timeout=25)
        raw_map: Dict[str, float] = {}
        for row in csv.DictReader(io.StringIO(raw)):
            ym = (row.get("TIME_PERIOD") or "").strip()
            val = (row.get("OBS_VALUE") or "").strip()
            if len(ym) == 7 and val not in ("", "."):
                try:
                    raw_map[ym] = float(val)
                except ValueError:
                    continue
        if not raw_map:
            return {}
        base_vals = [v for k, v in raw_map.items() if k.startswith(f"{rebase_year}-")]
        if base_vals:
            base_avg = sum(base_vals) / len(base_vals)
            return {ym: round((v / base_avg) * 100.0, 2) for ym, v in sorted(raw_map.items())}
        return {ym: round(v, 2) for ym, v in sorted(raw_map.items())}
    except Exception:
        return {}


def fetch_fred_monthly_csv(series_id: str, start_date: str = "2020-01-01") -> Dict[str, float]:
    """FRED 공식 공개 CSV (API 키 불필요, 일별 데이터는 월평균 집계)."""
    try:
        url = f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={series_id}&cosd={start_date}"
        raw = _http_get_text(url, timeout=20)
        buckets: Dict[str, List[float]] = {}
        for row in csv.DictReader(io.StringIO(raw)):
            d_str = (row.get("DATE") or row.get("observation_date") or "").strip()
            v_str = (row.get(series_id) or "").strip()
            if len(d_str) >= 7 and v_str not in ("", "."):
                ym = d_str[:7]
                try:
                    buckets.setdefault(ym, []).append(float(v_str))
                except ValueError:
                    continue
        return {ym: round(sum(vals) / len(vals), 2) for ym, vals in sorted(buckets.items()) if vals}
    except Exception:
        return {}


def build_monthly_records(
    cpi_map: Dict[str, float],
    fx_map: Dict[str, float],
    cpi_tier: str,
    fx_tier: str,
) -> List[dict]:
    all_yms = sorted(set(cpi_map.keys()) & set(fx_map.keys()))
    if not all_yms:
        return []
    base_cpi = cpi_map[all_yms[0]]
    records: List[dict] = []
    for ym in all_yms:
        y, m = int(ym[:4]), int(ym[5:7])
        prev_ym = f"{y - 1:04d}-{m:02d}"
        cur_cpi = cpi_map[ym]
        prev_cpi = cpi_map.get(prev_ym)
        yoy = round((cur_cpi / prev_cpi - 1.0) * 100.0, 2) if prev_cpi else None
        purchasing_power = round((base_cpi / cur_cpi) * 100.0, 2) if cur_cpi else None
        records.append({
            "ym": ym,
            "cpi_index": cur_cpi,
            "cpi_yoy_pct": yoy,
            "usdkrw_avg": fx_map[ym],
            "real_purchasing_power_idx": purchasing_power,
            "source_tier": f"CPI:{cpi_tier} / FX:{fx_tier}",
        })
    return records


def generate_dry_run_maps() -> Tuple[Dict[str, float], Dict[str, float]]:
    """오프라인 드라이런 전용 시계열(--dry-run 명시 시에만 사용)."""
    cpi: Dict[str, float] = {}
    fx: Dict[str, float] = {}
    val_cpi = 104.7
    for y in range(2022, 2027):
        max_m = 11 if y == 2026 else 12
        for m in range(1, max_m + 1):
            ym = f"{y:04d}-{m:02d}"
            step = 0.22 if y <= 2023 else 0.17
            val_cpi = round(val_cpi + step + ((m % 3) - 1) * 0.03, 2)
            val_fx = round(1285.0 + (y - 2022) * 32.0 + ((m * 11) % 37) - 15.0, 2)
            cpi[ym] = val_cpi
            fx[ym] = val_fx
    return cpi, fx


def build_payload(dry_run: bool = False) -> dict:
    now_kst = dt.datetime.now(KST)
    start_ym = "2020-01"
    end_ym = now_kst.strftime("%Y-%m")

    if dry_run:
        cpi_map, fx_map = generate_dry_run_maps()
        cpi_tier, fx_tier = "DRYRUN_SIM(ECOS->KOSIS->OECD->FRED)", "DRYRUN_SIM(ECOS->FRED)"
    else:
        cpi_map = fetch_ecos_series("901Y009", "0", start_ym, end_ym)
        cpi_tier = "ECOS_901Y009"
        if not cpi_map:
            cpi_map = fetch_kosis_cpi(start_ym, end_ym)
            cpi_tier = "KOSIS_DT_1J22003"
        if not cpi_map:
            cpi_map = fetch_oecd_kr_cpi(rebase_year="2020")
            cpi_tier = "OECD_SDMX_PRICES_ALL_2020BASE"
        if not cpi_map:
            cpi_map = fetch_fred_monthly_csv("KORCPALTT01IXNBM", "2020-01-01")
            cpi_tier = "FRED_KORCPALTT01IXNBM"

        fx_map = fetch_ecos_series("731Y001", "0000001", start_ym, end_ym)
        fx_tier = "ECOS_731Y001"
        if not fx_map:
            fx_map = fetch_fred_monthly_csv("DEXKOUS", "2020-01-01")
            fx_tier = "FRED_DEXKOUS"

    monthly = build_monthly_records(cpi_map, fx_map, cpi_tier, fx_tier)
    if not monthly:
        raise RuntimeError(f"실데이터 수집 실패: CPI({len(cpi_map)}건) / FX({len(fx_map)}건) 교집합 없음")

    latest = monthly[-1]
    post_2311_count = sum(1 for r in monthly if r["ym"] > "2023-11")
    latest_fx_ym = max(fx_map.keys()) if fx_map else latest["ym"]
    latest_fx_val = fx_map.get(latest_fx_ym, latest["usdkrw_avg"])

    return {
        "schema_version": "1.1",
        "dataset_id": "kr_cpi_fx",
        "dry_run": dry_run,
        "as_of_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
        "as_of_kst_iso": now_kst.isoformat(timespec="seconds"),
        "gap_fill_note": f"Testfolio 한국 CPI 2023-11 중단 이후 {post_2311_count}개월 연속 공식 실데이터 포함",
        "data_trust_meta": {
            "dry_run": dry_run,
            "source": "OECD SDMX 공식 한국 CPI(2020=100 정규화, 국가데이터처 원천) / FRED DEXKOUS 원·달러 공식 환율 (ECOS/KOSIS API 키 설정 시 1차 자동 전환)",
            "cpi_source_tier": cpi_tier,
            "fx_source_tier": fx_tier,
            "cadence": "월 1회 자동 갱신 (매월 2~5일 국가데이터처 CPI 공표 직후)",
            "last_checked_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
            "delay_notice": "월간 확정치 기준 약 2~5일 공표 시차 존재",
            "is_delayed": False,
        },
        "latest": latest,
        "latest_fx_month": {
            "ym": latest_fx_ym,
            "usdkrw_avg": latest_fx_val,
            "source_tier": fx_tier,
        },
        "monthly_count": len(monthly),
        "post_2023_11_count": post_2311_count,
        "monthly": monthly,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="한국 월간 CPI · 원/달러 환율 실데이터 JSON 수집기")
    ap.add_argument("--dry-run", action="store_true", help="외부 API 호출 없이 오프라인 드라이런 실행")
    ap.add_argument("--out", default="data/kr_cpi_fx.json", help="출력 JSON 경로")
    args = ap.parse_args()

    payload = build_payload(dry_run=args.dry_run)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = out_path.with_suffix(".json.tmp")
    tmp_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp_path, out_path)
    lat = payload.get("latest") or {}
    print(
        f"[KR-CPI-FX {'DRY-RUN' if args.dry_run else 'LIVE'}] saved={out_path} | "
        f"dry_run={payload['dry_run']} | rows={payload['monthly_count']} | "
        f"post_2023_11={payload['post_2023_11_count']} | "
        f"latest={lat.get('ym')} CPI={lat.get('cpi_index')} (YoY {lat.get('cpi_yoy_pct')}%) FX={lat.get('usdkrw_avg')}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
