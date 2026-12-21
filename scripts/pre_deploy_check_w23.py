#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
InvestingBaby Pre-Deploy Verification Gate (Wave 2~3 Draft — v3.0)
[사본/드라이런 전용] LIVE 폴더 GitHub 푸시 직전 Wave 2~3 통합 무결성 검증 게이트.

검증 항목:
  1) Wave 2-A: market_data SSOT 핵심 필드 + ssot_temperature 단일화 + daily_diff 3줄 요약 + thermometer_score
  2) Wave 2-B: etf_overlap_sample.json (ETF 3종+, QQQ 구형 0.20% 차단, 중첩률 대칭성 0~100%)
  3) Wave 3-A: goal_solver_constants_w3a.json (5모드 필수 키 + tax_constants + macro_defaults)
  4) Wave 3-B: guru_ticker_cross_index_w3b.json (tickers 인덱스, guru_count 정합성, 45일 시차 명시)
  5) 공통: NaN/Infinity 리터럴 0건 + data_trust_meta 4대 필수 키 검증
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any, Dict, List, Tuple

NAN_INF_RE = re.compile(r"(?<![A-Za-z0-9_\"'])(NaN|Infinity|-Infinity)(?![A-Za-z0-9_\"'])")
TRUST_META_REQUIRED = ("source", "cadence", "last_checked_kst", "delay_notice")
REQUIRED_SOLVER_MODES = (
    "target_asset",
    "monthly_contribution",
    "required_return",
    "time_to_goal",
    "dividend_fire",
)


def load_json_checked(path: Path, errors: List[str]) -> Tuple[Any, str]:
    if not path.exists() or not path.is_file():
        errors.append(f"[MISSING] 필수 파일 없음: {path.name}")
        return None, ""
    raw = path.read_text(encoding="utf-8", errors="replace")
    if not raw.strip():
        errors.append(f"[EMPTY] 빈 JSON 파일: {path.name}")
        return None, raw
    if NAN_INF_RE.search(raw):
        errors.append(f"[NAN_INF] {path.name}에 NaN/Infinity 리터럴 감지")
    try:
        return json.loads(raw), raw
    except Exception as exc:
        errors.append(f"[JSON_ERR] {path.name} 파싱 실패: {exc}")
        return None, raw


def check_trust_meta(obj: Any, label: str, errors: List[str]) -> None:
    if not isinstance(obj, dict):
        errors.append(f"[TRUST_META] {label}: dict 아님")
        return
    for key in TRUST_META_REQUIRED:
        if not obj.get(key):
            errors.append(f"[TRUST_META] {label}: 필수 키 누락 '{key}'")


def validate_w2a_ssot(data: Any, errors: List[str]) -> None:
    if not isinstance(data, dict):
        errors.append("[W2A] SSOT 루트가 dict 아님")
        return
    for k in ("meta", "latest", "ssot_temperature", "daily_diff", "data_trust_meta", "as_of_kst", "market_close_date"):
        if k not in data:
            errors.append(f"[W2A] SSOT 필수 키 누락: '{k}'")

    temp = data.get("ssot_temperature") or {}
    if not isinstance(temp.get("score"), (int, float)) or not (0 <= float(temp["score"]) <= 100):
        errors.append(f"[W2A] ssot_temperature.score 범위 오류: {temp.get('score')}")

    dd = data.get("daily_diff") or {}
    bullets = dd.get("bullets") or []
    if len(bullets) != 3:
        errors.append(f"[W2A] daily_diff.bullets는 정확히 3줄이어야 함 (현재 {len(bullets)}줄)")
    if dd.get("method") != "rule_based_no_llm":
        errors.append(f"[W2A] daily_diff.method는 rule_based_no_llm 권장 (현재 {dd.get('method')})")
    if not isinstance(dd.get("thermometer_score"), (int, float)):
        errors.append("[W2A] daily_diff.thermometer_score 누락")

    dtm = data.get("data_trust_meta") or {}
    for sub in ("market_temperature", "m7_sectors", "spx_valuation", "rates_fx"):
        check_trust_meta(dtm.get(sub), f"W2A.data_trust_meta.{sub}", errors)


def validate_w2b_etf(data: Any, errors: List[str]) -> None:
    if not isinstance(data, dict):
        errors.append("[W2B] ETF overlap 루트가 dict 아님")
        return
    check_trust_meta(data.get("data_trust_meta"), "W2B.data_trust_meta", errors)
    etfs = data.get("etfs") or {}
    if len(etfs) < 3:
        errors.append(f"[W2B] ETF 개수 부족 (최소 3개, 현재 {len(etfs)})")
    qqq = etfs.get("QQQ") or {}
    if qqq.get("expense_ratio_pct") == 0.20:
        errors.append("[W2B] QQQ 구형 보수 0.20% 감지 — 0.18%로 갱신 필요")

    mat = data.get("pairwise_overlap_pct_top10") or {}
    names = list(etfs.keys())
    for a in names:
        row = mat.get(a)
        if not isinstance(row, dict):
            errors.append(f"[W2B] overlap 행 누락: {a}")
            continue
        for b in names:
            v_ab = row.get(b)
            v_ba = (mat.get(b) or {}).get(a)
            if not isinstance(v_ab, (int, float)) or not (0.0 <= float(v_ab) <= 100.0):
                errors.append(f"[W2B] overlap 범위 오류 ({a},{b})={v_ab}")
            elif v_ab != v_ba:
                errors.append(f"[W2B] overlap 대칭성 위반 ({a},{b})={v_ab} vs ({b},{a})={v_ba}")


def validate_w3a_solver(data: Any, errors: List[str]) -> None:
    if not isinstance(data, dict):
        errors.append("[W3A] goal solver 상수 루트가 dict 아님")
        return
    check_trust_meta(data.get("data_trust_meta"), "W3A.data_trust_meta", errors)
    tax = data.get("tax_constants") or {}
    for tk in ("overseas_stock_capital_gains_deduction_krw", "overseas_stock_capital_gains_tax_rate", "domestic_dividend_withholding_tax_rate"):
        if tk not in tax or not isinstance(tax[tk], (int, float)):
            errors.append(f"[W3A] tax_constants 필수 키 누락/오류: '{tk}'")
    macro = data.get("macro_defaults") or {}
    for mk in ("default_inflation_pct", "default_usdkrw", "default_annual_return_pct"):
        if mk not in macro or not isinstance(macro[mk], (int, float)):
            errors.append(f"[W3A] macro_defaults 필수 키 누락/오류: '{mk}'")
    modes = data.get("modes") or {}
    for mode in REQUIRED_SOLVER_MODES:
        mobj = modes.get(mode)
        if not isinstance(mobj, dict) or not mobj.get("required_inputs"):
            errors.append(f"[W3A] 5모드 역산 상수 누락/오류: '{mode}'")


def validate_w3b_cross(data: Any, errors: List[str]) -> None:
    if not isinstance(data, dict):
        errors.append("[W3B] 13F 교차 인덱스 루트가 dict 아님")
        return
    if "45일" not in str(data.get("lag_notice_ko") or ""):
        errors.append("[W3B] lag_notice_ko에 45일 시차 안내 문구 필수")
    tickers = data.get("tickers") or {}
    if not isinstance(tickers, dict) or len(tickers) == 0:
        errors.append("[W3B] tickers 인덱스 비어있음")
        return
    if data.get("ticker_count") != len(tickers):
        errors.append(f"[W3B] ticker_count 불일치: 선언={data.get('ticker_count')} 실제={len(tickers)}")
    for tk, meta in tickers.items():
        holders = meta.get("holders") or []
        if meta.get("guru_count") != len(holders):
            errors.append(f"[W3B] {tk}: guru_count 불일치")
        for h in holders:
            if not h.get("cik") or not h.get("period_of_report"):
                errors.append(f"[W3B] {tk}: holder 필수 필드(cik/period_of_report) 누락")


def run_gate(data_dir: Path) -> Tuple[bool, List[str], Dict[str, Any]]:
    errors: List[str] = []
    stats: Dict[str, Any] = {}

    ssot, _ = load_json_checked(data_dir / "market_data_ssot_w23_sample.json", errors)
    if ssot is not None:
        validate_w2a_ssot(ssot, errors)
        stats["w2a_score"] = (ssot.get("ssot_temperature") or {}).get("score")
        stats["w2a_bullets"] = len((ssot.get("daily_diff") or {}).get("bullets") or [])

    etf, _ = load_json_checked(data_dir / "etf_overlap_sample.json", errors)
    if etf is not None:
        validate_w2b_etf(etf, errors)
        stats["w2b_etf_count"] = len(etf.get("etfs") or {})

    solver, _ = load_json_checked(data_dir / "goal_solver_constants_w3a.json", errors)
    if solver is not None:
        validate_w3a_solver(solver, errors)
        stats["w3a_mode_count"] = len(solver.get("modes") or {})

    cross, _ = load_json_checked(data_dir / "guru_ticker_cross_index_w3b.json", errors)
    if cross is not None:
        validate_w3b_cross(cross, errors)
        stats["w3b_ticker_count"] = cross.get("ticker_count")
        stats["w3b_overlap_count"] = len(cross.get("overlap_tickers") or [])

    return len(errors) == 0, errors, stats


def main() -> int:
    parser = argparse.ArgumentParser(description="Wave 2~3 Pre-Deploy Check Gate (Draft v3.0)")
    parser.add_argument("--data-dir", required=True, help="검증 대상 JSON 디렉터리")
    args = parser.parse_args()

    ok, errors, stats = run_gate(Path(args.data_dir))
    print(f"=== pre_deploy_check_w23_draft.py v3.0 ===")
    print(f"STATS: {json.dumps(stats, ensure_ascii=False)}")
    if ok:
        print("RESULT: PASS (errors=0)")
        return 0
    print(f"RESULT: BLOCKED (errors={len(errors)})")
    for e in errors:
        print(f"  - {e}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
