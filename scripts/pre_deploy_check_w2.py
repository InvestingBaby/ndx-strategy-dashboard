#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
InvestingBaby Pre-Deploy Verification Gate (Wave 2 Draft — v2.0)
[사본/드라이런 전용] LIVE 폴더 GitHub 푸시 직전 데이터·정적 무결성 통합 검증 게이트.

확장 체크 항목 (A15 v1.0 + Wave 2 SSOT/Stage3 통합):
  1) data/market_data.json SSOT 9대 핵심 필드 + NaN/Infinity 0건 + ssot_temperature 단일화 검증
  2) Stock Analysis 벤치마크 4종 data_trust_meta (source, cadence, last_checked_kst, delay_notice) 검증
  3) A17 daily_diff (규칙 기반 3줄 요약) + data/econ_calendar_kst.json (verified bool) 스키마 검증
  4) Stage 3 신규 정적 JSON 검증 (존재 시 자동 검증, --require-stage3 시 필수):
     - data/kr_cpi_fx.json (2023-11 이후 연속성 및 필수 필드)
     - data/guru_13f.json (국민연금/버크셔/듀케인 3대 구루 + 45일 시차 명시 필드)
  5) data/backtest.json 5종 필수 키 + analogs/combos 행 수 검증
  6) 주요 HTML/JS 구문 오류·깨진 로컬 링크·QQQ 0.20% 구형 보수 표기 잔존 경고
  7) 오류 1건 이상 시 exit 1로 배포 차단 (복구 후 재실행 시 exit 0 통과)
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List, Tuple

NAN_INF_RE = re.compile(r"(?<![A-Za-z0-9_\"'])(NaN|Infinity|-Infinity)(?![A-Za-z0-9_\"'])")
QQQ_LEGACY_RE = re.compile(r"QQQ[^\n]{0,60}0\.20%", re.IGNORECASE)
TRUST_META_REQUIRED = ("source", "cadence", "last_checked_kst", "delay_notice")
REQUIRED_GURU_CIKS = ("0001608046", "0001067983", "0001536411")


def _check_json_file(path: Path, errors: List[str], optional: bool = False) -> Tuple[Any, str]:
    if not path.exists() or not path.is_file():
        if not optional:
            errors.append(f"필수 파일 누락: {path.name}")
        return None, ""
    raw = path.read_text(encoding="utf-8", errors="replace")
    if not raw.strip():
        errors.append(f"빈 JSON 파일: {path.name}")
        return None, raw
    if NAN_INF_RE.search(raw):
        errors.append(f"NaN/Infinity 리터럴 감지: {path.name}")
    try:
        data = json.loads(raw)
    except Exception as exc:
        errors.append(f"JSON 문법 오류({path.name}): {exc}")
        return None, raw
    return data, raw


def _validate_trust_meta_block(meta_obj: Any, label: str, errors: List[str]) -> None:
    if not isinstance(meta_obj, dict):
        errors.append(f"{label}: data_trust_meta 누락 또는 dict 아님")
        return
    miss = [k for k in TRUST_META_REQUIRED if not str(meta_obj.get(k, "")).strip()]
    if miss:
        errors.append(f"{label}: data_trust_meta 필수 키 누락({', '.join(miss)})")



def _check_a17_cards(live_dir: Path, errors: List[str], warnings: List[str]) -> None:
    """A17 일일 카드 PNG 존재·용량(>10KB)·정확한 해상도(800x800, 960x540) IHDR 헤더 검증."""
    import struct
    cards_dir = live_dir / "data" / "cards"
    if not cards_dir.exists():
        return
    expected = {
        "daily_card_800x800.png": (800, 800),
        "daily_card_960x540.png": (960, 540),
    }
    for fname, (ew, eh) in expected.items():
        fp = cards_dir / fname
        if not fp.exists():
            warnings.append(f"A17 카드 PNG 미존재: {fname}")
            continue
        raw = fp.read_bytes()
        if len(raw) < 10240 or raw[:8] != b"\x89PNG\r\n\x1a\n":
            errors.append(f"A17 카드 PNG 손상 또는 용량 부족({fname}): {len(raw)}B")
            continue
        w, h = struct.unpack(">II", raw[16:24])
        if (w, h) != (ew, eh):
            errors.append(f"A17 카드 해상도 불일치({fname}): {w}x{h} != {ew}x{eh}")

def run_pre_deploy_check(
    live_dir: Path,
    strict_market: bool = True,
    require_stage3: bool = False,
) -> Tuple[bool, Dict[str, Any]]:
    live_dir = Path(live_dir)
    errors: List[str] = []
    warnings: List[str] = []
    summary: Dict[str, Any] = {
        "gate_version": "v2.0-w2-draft",
        "live_dir": str(live_dir),
        "as_of": {},
        "missing_fields": [],
        "backtest_rows": 0,
        "checked_files": [],
        "errors": errors,
        "warnings": warnings,
    }

    # 1) market_data.json SSOT 9대 필드 + data_trust_meta + A17 daily_diff
    md_path = live_dir / "data" / "market_data.json"
    md, _ = _check_json_file(md_path, errors)
    if isinstance(md, dict):
        summary["checked_files"].append("data/market_data.json")
        m7 = md.get("m7") or []
        secs = md.get("sectors") or []
        val = md.get("valuation") or {}
        lat = md.get("latest") or {}
        spx_ser = md.get("spx_series") or []
        ssot_temp = md.get("ssot_temperature")
        temp_v10 = md.get("temperature_v10") or {}
        missing: List[str] = []

        if len(m7) < 7:
            missing.append(f"m7({len(m7)}/7)")
        if len(secs) < 11:
            missing.append(f"sectors({len(secs)}/11)")
        if lat.get("spx_disp200") is None:
            missing.append("spx_disp200")
        if len(spx_ser) < 200:
            missing.append(f"spx_series({len(spx_ser)}<200)")
        if val.get("spx_fpe_forward") is None:
            missing.append("spx_fpe_forward")
        if lat.get("t2") is None:
            missing.append("t2")
        if lat.get("spread_10_2") is None:
            missing.append("spread_10_2")
        if lat.get("usdkrw") is None:
            missing.append("usdkrw")
        if not str(md.get("as_of_kst") or "").strip():
            missing.append("as_of_kst")

        # SSOT 시장온도 단일화 검증
        if not isinstance(ssot_temp, dict) or ssot_temp.get("score") is None:
            missing.append("ssot_temperature.score")
        else:
            sc = ssot_temp.get("score")
            if not isinstance(sc, (int, float)) or not (0 <= float(sc) <= 100):
                errors.append(f"ssot_temperature.score 범위 오류: {sc}")
            if temp_v10.get("score") is not None and round(float(sc), 1) != round(float(temp_v10["score"]), 1):
                errors.append(
                    f"시장온도 불일치 감지: ssot_temperature({sc}) != temperature_v10({temp_v10['score']})"
                )

        # Stock Analysis 4종 data_trust_meta 검증
        dtm = md.get("data_trust_meta")
        if isinstance(dtm, dict):
            for widget_key in ("market_temperature", "m7_sectors", "spx_valuation", "rates_fx"):
                _validate_trust_meta_block(dtm.get(widget_key), f"market_data.data_trust_meta.{widget_key}", errors)
        else:
            errors.append("market_data.json: data_trust_meta 누락")

        # A17 규칙 기반 daily_diff 검증
        dd = md.get("daily_diff")
        if isinstance(dd, dict):
            bullets = dd.get("bullets") or []
            if not isinstance(bullets, list) or len(bullets) < 1:
                errors.append("market_data.json: daily_diff.bullets 비어 있음")
            if dd.get("method") != "rule_based_no_llm":
                warnings.append(f"daily_diff.method 비표준 값: {dd.get('method')}")
        else:
            errors.append("market_data.json: A17 daily_diff 필드 누락")

        summary["missing_fields"] = missing
        summary["as_of"] = {
            "as_of_kst": md.get("as_of_kst") or "-",
            "market_close_date": md.get("market_close_date") or lat.get("date") or "-",
            "spx": (spx_ser[-1].get("d") or spx_ser[-1].get("date") if spx_ser and isinstance(spx_ser[-1], dict) else "-"),
        }
        if missing and strict_market:
            errors.append("market_data.json 필수 SSOT 지표 결측: " + ", ".join(missing))

    # 2) backtest.json 검증
    bt_path = live_dir / "data" / "backtest.json"
    bt, _ = _check_json_file(bt_path, errors)
    if isinstance(bt, dict):
        summary["checked_files"].append("data/backtest.json")
        req_keys = ("current", "combos", "tables", "analogs", "meta")
        miss_bt = [k for k in req_keys if k not in bt]
        if miss_bt:
            errors.append("backtest.json 필수 키 누락: " + ", ".join(miss_bt))
        analogs = bt.get("analogs") or []
        combos = bt.get("combos") or {}
        summary["backtest_rows"] = len(analogs)
        if not isinstance(analogs, list) or len(analogs) < 1:
            errors.append("backtest.json analogs 행 수 부족(0건)")
        if not isinstance(combos, dict) or len(combos) < 5:
            errors.append(f"backtest.json combos 키 부족({len(combos) if isinstance(combos, dict) else 0}개)")
    elif bt is not None:
        errors.append("backtest.json 최상위 타입이 dict가 아닙니다")

    # 3) A17 econ_calendar_kst.json 검증 (존재 시)
    ec_path = live_dir / "data" / "econ_calendar_kst.json"
    ec, _ = _check_json_file(ec_path, errors, optional=not require_stage3)
    if isinstance(ec, dict):
        summary["checked_files"].append("data/econ_calendar_kst.json")
        events = ec.get("events")
        if not isinstance(events, list):
            errors.append("econ_calendar_kst.json: events 리스트 누락")
        else:
            for idx, ev in enumerate(events):
                if not isinstance(ev, dict) or not isinstance(ev.get("verified"), bool):
                    errors.append(f"econ_calendar_kst.json: events[{idx}].verified bool 누락")
                    break

    # 4) Stage 3 kr_cpi_fx.json 검증 (Testfolio 2023.11 중단 공백 보완 확인)
    cpi_path = live_dir / "data" / "kr_cpi_fx.json"
    cpi_data, _ = _check_json_file(cpi_path, errors, optional=not require_stage3)
    if isinstance(cpi_data, dict):
        summary["checked_files"].append("data/kr_cpi_fx.json")
        _validate_trust_meta_block(cpi_data.get("data_trust_meta"), "kr_cpi_fx.json", errors)
        rows = cpi_data.get("monthly") or []
        if not isinstance(rows, list) or len(rows) < 12:
            errors.append(f"kr_cpi_fx.json: monthly 행 수 부족({len(rows) if isinstance(rows, list) else 0}건)")
        else:
            post_2311 = [r for r in rows if isinstance(r, dict) and str(r.get("ym", "")) > "2023-11"]
            if not post_2311:
                errors.append("kr_cpi_fx.json: 2023-11 이후 연속 데이터 없음(공백 미해소)")
            latest_row = rows[-1]
            for k in ("ym", "cpi_index", "cpi_yoy_pct", "usdkrw_avg"):
                if latest_row.get(k) is None:
                    errors.append(f"kr_cpi_fx.json: 최신 월({latest_row.get('ym')}) {k} 결측")

    # 5) Stage 3 guru_13f.json 검증 (국민연금·버크셔·듀케인 + 45일 시차 명시)
    g13_path = live_dir / "data" / "guru_13f.json"
    g13_data, _ = _check_json_file(g13_path, errors, optional=not require_stage3)
    if isinstance(g13_data, dict):
        summary["checked_files"].append("data/guru_13f.json")
        _validate_trust_meta_block(g13_data.get("data_trust_meta"), "guru_13f.json", errors)
        gurus = g13_data.get("gurus") or []
        ciks_found = {str(g.get("cik", "")).zfill(10) for g in gurus if isinstance(g, dict)}
        miss_ciks = [c for c in REQUIRED_GURU_CIKS if c not in ciks_found]
        if miss_ciks:
            errors.append(f"guru_13f.json: 필수 구루 CIK 누락({', '.join(miss_ciks)})")
        for g in gurus:
            if not isinstance(g, dict):
                continue
            gname = g.get("name_ko") or g.get("cik") or "unknown"
            for req_k in ("period_of_report", "filed_at", "lag_days", "lag_notice_ko", "sec_filing_url"):
                if g.get(req_k) in (None, ""):
                    errors.append(f"guru_13f.json({gname}): {req_k} 누락")
            if "45일" not in str(g.get("lag_notice_ko") or ""):
                errors.append(f"guru_13f.json({gname}): lag_notice_ko에 '45일' 시차 고지 누락")
            holdings = g.get("top_holdings") or []
            if len(holdings) < 1:
                errors.append(f"guru_13f.json({gname}): top_holdings 비어 있음")

    # 6) 주요 HTML / JS 구문·링크·QQQ 0.20% 잔존 체크
    node_bin = shutil.which("node")
    js_path = live_dir / "monetize_config.js"
    if js_path.exists():
        summary["checked_files"].append("monetize_config.js")
        if node_bin:
            p = subprocess.run([node_bin, "--check", str(js_path)], capture_output=True, text=True, timeout=10)
            if p.returncode != 0:
                errors.append(f"JS 구문 오류(monetize_config.js): {(p.stderr or '').strip()[:160]}")
    else:
        warnings.append("monetize_config.js 미존재")

    for rel_html in ("index.html", "etf-compare/index.html"):
        hp = live_dir / rel_html
        if not hp.exists():
            if rel_html == "index.html":
                errors.append("필수 파일 누락: index.html")
            else:
                warnings.append(f"선택 파일 미존재: {rel_html}")
            continue
        summary["checked_files"].append(rel_html)
        htxt = hp.read_text(encoding="utf-8", errors="replace")
        if "<html" not in htxt.lower() or "</html>" not in htxt.lower():
            errors.append(f"HTML 구조 불완전: {rel_html}")
        if QQQ_LEGACY_RE.search(htxt):
            warnings.append(f"QQQ 0.20% 구형 보수 표기 잔존 감지: {rel_html}")
        for m in re.finditer(r'(?:href|src)=["\']([^"\']+)["\']', htxt, re.I):
            ref = m.group(1).strip()
            if not ref or ref.startswith(("http://", "https://", "//", "#", "mailto:", "tel:", "javascript:", "data:")):
                continue
            ref_clean = ref.split("?", 1)[0].split("#", 1)[0]
            if not ref_clean or ref_clean.endswith("/"):
                continue
            target = (live_dir / ref_clean.lstrip("/")) if ref_clean.startswith("/") else (hp.parent / ref_clean)
            if not target.exists():
                warnings.append(f"로컬 참조 미확인({rel_html}): {ref_clean}")

    _check_a17_cards(live_dir, errors, warnings)
    ok = len(errors) == 0
    summary["ok"] = ok
    return ok, summary


def main() -> int:
    ap = argparse.ArgumentParser(description="InvestingBaby Wave 2 Pre-Deploy Verification Gate")
    ap.add_argument("target_dir", nargs="?", default=".", help="검증할 LIVE(또는 스테이징) 폴더 경로")
    ap.add_argument("--require-stage3", action="store_true", help="kr_cpi_fx.json / guru_13f.json / econ_calendar_kst.json 필수 검증")
    ap.add_argument("--json-out", default="", help="검증 요약 JSON 저장 경로")
    args = ap.parse_args()

    ok, rep = run_pre_deploy_check(Path(args.target_dir), require_stage3=args.require_stage3)
    print(
        f"[PRE-DEPLOY GATE v2.0] {'PASS' if ok else 'BLOCKED'} | "
        f"files={len(rep['checked_files'])} | as_of={rep['as_of']} | "
        f"missing={rep['missing_fields']} | backtest_analogs={rep['backtest_rows']}"
    )
    for w in rep["warnings"][:10]:
        print(f"  [WARN] {w}")
    for e in rep["errors"]:
        print(f"  [FAIL] {e}")
    if args.json_out:
        Path(args.json_out).write_text(json.dumps(rep, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
