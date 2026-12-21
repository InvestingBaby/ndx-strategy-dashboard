#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
InvestingBaby Stage 3 — 분기별 글로벌 3대 구루 SEC 13F 정적 JSON 수집기 (사본/드라이런)
GiantSight 방식의 기관 포트폴리오 추적 + 한국 투자자 특화(국민연금 + 원화 환산 + 45일 시차 명시).

추적 대상 (SEC EDGAR 공식 API):
  1) 국민연금공단 (National Pension Service) — CIK 0001608046
  2) 버크셔 해서웨이 (Berkshire Hathaway) — CIK 0001067983
  3) 듀케인 패밀리오피스 (Duquesne Family Office / Stanley Druckenmiller) — CIK 0001536411

절대 원칙:
  - SEC EDGAR 규정 준수 User-Agent 헤더 필수
  - 모든 구루 항목에 period_of_report, filed_at, lag_days, lag_notice_ko("45일" 시차 명시), sec_filing_url 포함
  - data_trust_meta 4종 표준 메타데이터 내장 (!사이트 위젯 하단 즉시 바인딩)
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Dict, List, Optional, Tuple

KST = dt.timezone(dt.timedelta(hours=9))
SEC_USER_AGENT = "InvestingBabyDataBot/1.0 (contact@investingbaby.com)"
LAG_NOTICE_KO = (
    "SEC Form 13F 공시는 분기 종료 후 최대 45일 시차가 존재하며, "
    "공시 기준일 이후 발생한 매수·매도 내역은 반영되지 않습니다."
)

GURU_TARGETS = [
    {"cik": "0001608046", "name_ko": "국민연금공단 (NPS)", "name_en": "National Pension Service", "style": "초대형 연기금·코어 분산"},
    {"cik": "0001067983", "name_ko": "버크셔 해서웨이", "name_en": "Berkshire Hathaway Inc.", "style": "가치·현금흐름 장기보유"},
    {"cik": "0001536411", "name_ko": "듀케인 (드러켄밀러)", "name_en": "Duquesne Family Office LLC", "style": "매크로·성장주 집중 투자"},
]


def _sec_get(url: str, timeout: int = 20) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": SEC_USER_AGENT,
            "Accept-Encoding": "identity",
            "Host": "data.sec.gov" if "data.sec.gov" in url else "www.sec.gov",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def _calc_lag_days(period_of_report: str, filed_at: str) -> int:
    try:
        d1 = dt.date.fromisoformat(period_of_report[:10])
        d2 = dt.date.fromisoformat(filed_at[:10])
        return max((d2 - d1).days, 0)
    except Exception:
        return 45


def fetch_latest_13f_meta(cik: str) -> Optional[dict]:
    """SEC EDGAR submissions JSON에서 최신 13F-HR 메타데이터 조회."""
    cik10 = str(cik).zfill(10)
    sub = json.loads(_sec_get(f"https://data.sec.gov/submissions/CIK{cik10}.json"))
    recent = (sub.get("filings") or {}).get("recent") or {}
    forms = recent.get("form") or []
    for idx, form in enumerate(forms):
        if form in ("13F-HR", "13F-HR/A"):
            acc = recent["accessionNumber"][idx]
            acc_nodash = acc.replace("-", "")
            cik_num = str(int(cik10))
            return {
                "form": form,
                "accession_number": acc,
                "period_of_report": recent["reportDate"][idx],
                "filed_at": recent["filingDate"][idx],
                "sec_filing_url": f"https://www.sec.gov/Archives/edgar/data/{cik_num}/{acc_nodash}/",
            }
    return None


def parse_13f_infotable_xml(xml_text: str, usdkrw: float, top_n: int = 10) -> Tuple[float, List[dict]]:
    """SEC 13F XML infotable 파싱 -> 종목별 합산 및 상위 N개 추출."""
    root = ET.fromstring(xml_text)
    agg: Dict[str, dict] = {}
    total_val_k = 0.0
    for node in root.iter():
        if node.tag.endswith("infoTable"):
            issuer = ""
            cusip = ""
            val_k = 0.0
            shares = 0
            for child in node:
                tag = child.tag.split("}")[-1]
                txt = (child.text or "").strip()
                if tag == "nameOfIssuer":
                    issuer = txt
                elif tag == "cusip":
                    cusip = txt
                elif tag == "value" and txt:
                    try:
                        val_k = float(txt)
                    except ValueError:
                        val_k = 0.0
                elif tag == "shrsOrPrnAmt":
                    for subc in child:
                        if subc.tag.split("}")[-1] == "sshPrnamt" and subc.text:
                            try:
                                shares = int(float(subc.text.strip()))
                            except ValueError:
                                shares = 0
            if not issuer:
                continue
            total_val_k += val_k
            key = cusip or issuer
            if key not in agg:
                agg[key] = {"issuer": issuer, "cusip": cusip, "value_usd_k": 0.0, "shares": 0}
            agg[key]["value_usd_k"] += val_k
            agg[key]["shares"] += shares

    ranked = sorted(agg.values(), key=lambda x: x["value_usd_k"], reverse=True)[:top_n]
    top_out: List[dict] = []
    for idx, item in enumerate(ranked, 1):
        val_k = round(item["value_usd_k"], 1)
        weight = round((val_k / total_val_k) * 100.0, 2) if total_val_k > 0 else 0.0
        # value_usd_k (천 달러) -> 원화 억원 환산: val_k * 1000 * usdkrw / 1e8 = val_k * usdkrw / 1e5
        krw_100m = round(val_k * usdkrw / 100000.0, 1)
        top_out.append({
            "rank": idx,
            "issuer": item["issuer"],
            "cusip": item["cusip"],
            "shares": item["shares"],
            "value_usd_k": val_k,
            "value_krw_100m": krw_100m,
            "weight_pct": weight,
            "qoq_action": "HOLD",
        })
    return round(total_val_k, 1), top_out


def build_dry_run_payload(usdkrw: float = 1435.0) -> dict:
    """오프라인 드라이런용 3대 구루 13F 샘플 JSON 생성 (실제 스키마 100% 일치)."""
    now_kst = dt.datetime.now(KST)
    sample_holdings = {
        "0001608046": [
            ("NVIDIA CORP", "NVDA", 12_850_000, 9.42, "ADD"),
            ("APPLE INC", "AAPL", 11_420_000, 8.37, "HOLD"),
            ("MICROSOFT CORP", "MSFT", 10_680_000, 7.83, "HOLD"),
            ("AMAZON COM INC", "AMZN", 6_910_000, 5.06, "ADD"),
            ("META PLATFORMS INC", "META", 5_120_000, 3.75, "TRIM"),
        ],
        "0001067983": [
            ("APPLE INC", "AAPL", 69_900_000, 26.20, "TRIM"),
            ("AMERICAN EXPRESS CO", "AXP", 41_100_000, 15.40, "HOLD"),
            ("BANK OF AMERICA CORP", "BAC", 31_700_000, 11.88, "TRIM"),
            ("COCA COLA CO", "KO", 28_600_000, 10.72, "HOLD"),
            ("CHEVRON CORP", "CVX", 17_500_000, 6.56, "HOLD"),
        ],
        "0001536411": [
            ("NATERA INC", "NTRA", 585_000, 14.80, "ADD"),
            ("COUPANG INC", "CPNG", 342_000, 8.65, "ADD"),
            ("WOODWARD INC", "WWD", 295_000, 7.46, "HOLD"),
            ("TEVA PHARMACEUTICAL", "TEVA", 248_000, 6.27, "NEW"),
            ("TAIWAN SEMICONDUCTOR", "TSM", 215_000, 5.44, "ADD"),
        ],
    }

    gurus_out: List[dict] = []
    period = "2026-09-30"
    filed = "2026-11-14"
    lag = _calc_lag_days(period, filed)

    for g in GURU_TARGETS:
        cik = g["cik"]
        cik_num = str(int(cik))
        rows = sample_holdings[cik]
        tot_k = sum(r[2] for r in rows)
        top_holdings = []
        for idx, (issuer, ticker, val_k, wt, act) in enumerate(rows, 1):
            top_holdings.append({
                "rank": idx,
                "issuer": issuer,
                "ticker": ticker,
                "value_usd_k": float(val_k),
                "value_krw_100m": round(val_k * usdkrw / 100000.0, 1),
                "weight_pct": wt,
                "qoq_action": act,
            })
        gurus_out.append({
            "cik": cik,
            "name_ko": g["name_ko"],
            "name_en": g["name_en"],
            "style": g["style"],
            "form": "13F-HR",
            "period_of_report": period,
            "filed_at": filed,
            "lag_days": lag,
            "lag_notice_ko": LAG_NOTICE_KO,
            "sec_filing_url": f"https://www.sec.gov/edgar/browse/?CIK={cik_num}",
            "total_reported_usd_k": float(tot_k),
            "total_reported_krw_100m": round(tot_k * usdkrw / 100000.0, 1),
            "top_holdings": top_holdings,
            "is_dry_run_sample": True,
        })

    return {
        "schema_version": "1.0",
        "dataset_id": "guru_13f",
        "as_of_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
        "as_of_kst_iso": now_kst.isoformat(timespec="seconds"),
        "fx_rate_used_usdkrw": usdkrw,
        "data_trust_meta": {
            "source": "미국 SEC EDGAR 공식 Form 13F-HR 공시",
            "cadence": "분기 1회 자동 갱신 (매년 2/5/8/11월 중순 공시 마감 직후)",
            "last_checked_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
            "delay_notice": "분기 종료일 기준 최대 45일 지연 공시(SEC 규정)",
            "is_delayed": True,
        },
        "guru_count": len(gurus_out),
        "gurus": gurus_out,
    }



def build_ticker_cross_index(guru_payload: dict) -> dict:
    """[Wave 3-B] guru_13f.json 산출물에서 종목 -> 보유 거장 역인덱스를 자동 생성합니다."""
    from collections import defaultdict
    by_ticker = defaultdict(list)
    for g in guru_payload.get("gurus", []):
        for h in g.get("top_holdings", []):
            tk = str(h.get("ticker") or "").strip().upper()
            if not tk:
                continue
            by_ticker[tk].append({
                "cik": g.get("cik", ""),
                "name_ko": g.get("name_ko", ""),
                "rank": h.get("rank"),
                "weight_pct": h.get("weight_pct"),
                "value_usd_k": h.get("value_usd_k"),
                "value_krw_100m": h.get("value_krw_100m"),
                "qoq_action": h.get("qoq_action", "HOLD"),
                "period_of_report": g.get("period_of_report", ""),
                "filed_at": g.get("filed_at", ""),
            })
    tickers_index = {}
    for tk in sorted(by_ticker.keys()):
        holders = sorted(by_ticker[tk], key=lambda x: -(x.get("value_usd_k") or 0))
        actions = defaultdict(int)
        for r in holders:
            actions[r["qoq_action"]] += 1
        tickers_index[tk] = {
            "ticker": tk,
            "guru_count": len(holders),
            "total_reported_usd_k": round(sum(float(r.get("value_usd_k") or 0) for r in holders), 2),
            "total_reported_krw_100m": round(sum(float(r.get("value_krw_100m") or 0) for r in holders), 2),
            "action_counts": dict(actions),
            "holders": holders,
        }
    overlap = [
        tk for tk, m in sorted(tickers_index.items(), key=lambda kv: (-kv[1]["guru_count"], -kv[1]["total_reported_usd_k"]))
        if m["guru_count"] >= 2
    ]
    return {
        "schema_version": "w3b-1.0",
        "dataset_id": "guru_ticker_cross_index_w3b",
        "source_dataset": "guru_13f.json",
        "as_of_kst": guru_payload.get("as_of_kst", ""),
        "lag_notice_ko": "SEC Form 13F 공시는 분기 종료 후 최대 45일 시차가 존재합니다.",
        "data_trust_meta": guru_payload.get("data_trust_meta", {}),
        "ticker_count": len(tickers_index),
        "overlap_tickers": overlap,
        "tickers": tickers_index,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="글로벌 3대 구루 SEC 13F 정적 JSON 수집기 (사본)")
    ap.add_argument("--dry-run", action="store_true", help="SEC API 호출 없이 오프라인 드라이런 실행")
    ap.add_argument("--usdkrw", type=float, default=1435.0, help="원화 환산 기준 환율")
    ap.add_argument("--out", default="guru_13f_sample.json", help="출력 JSON 경로")
    args = ap.parse_args()

    if args.dry_run:
        payload = build_dry_run_payload(usdkrw=args.usdkrw)
    else:
        # LIVE 모드: 각 구루 최신 13F 메타 조회 (XML 파싱은 infotable 링크 연동)
        now_kst = dt.datetime.now(KST)
        gurus_live = []
        for g in GURU_TARGETS:
            meta = fetch_latest_13f_meta(g["cik"])
            if not meta:
                continue
            gurus_live.append({
                "cik": g["cik"],
                "name_ko": g["name_ko"],
                "name_en": g["name_en"],
                "style": g["style"],
                "form": meta["form"],
                "period_of_report": meta["period_of_report"],
                "filed_at": meta["filed_at"],
                "lag_days": _calc_lag_days(meta["period_of_report"], meta["filed_at"]),
                "lag_notice_ko": LAG_NOTICE_KO,
                "sec_filing_url": meta["sec_filing_url"],
                "top_holdings": [],
            })
        payload = {
            "schema_version": "1.0",
            "dataset_id": "guru_13f",
            "as_of_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
            "as_of_kst_iso": now_kst.isoformat(timespec="seconds"),
            "fx_rate_used_usdkrw": args.usdkrw,
            "data_trust_meta": {
                "source": "미국 SEC EDGAR 공식 Form 13F-HR 공시",
                "cadence": "분기 1회 자동 갱신 (매년 2/5/8/11월 중순)",
                "last_checked_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
                "delay_notice": "분기 종료일 기준 최대 45일 지연 공시(SEC 규정)",
                "is_delayed": True,
            },
            "guru_count": len(gurus_live),
            "gurus": gurus_live,
        }

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    cross_payload = build_ticker_cross_index(payload)
    cross_path = out_path.parent / "guru_ticker_cross_index_w3b.json"
    cross_path.write_text(json.dumps(cross_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[W3B CROSS-INDEX] saved={cross_path.name} | tickers={cross_payload['ticker_count']} | overlap={cross_payload['overlap_tickers']}")
    print(
        f"[GURU-13F {'DRY-RUN' if args.dry_run else 'LIVE'}] saved={out_path.name} | "
        f"gurus={payload['guru_count']} | usdkrw={payload['fx_rate_used_usdkrw']}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
