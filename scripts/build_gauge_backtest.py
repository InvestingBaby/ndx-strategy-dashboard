#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
나스닥100 메인 간판 개편용 실측 데이터 엔진 (scripts/build_gauge_backtest.py)
- 100% 실측 · 엄격한 0-lookahead (미래 데이터 참조 0건)
- 생성 파일: data/gauge_backtest.json (기존 market_data.json 스키마와 완전 독립·하위 호환)
  1) d200_zones_6: 200일선 이격도 6구간별 3·6·12개월 실측 승률·평균·중앙값·표본수
  2) supertrend_series & supertrend_latest: Pivot Point SuperTrend(prd=2, factor=3.0, ATR=10) 0-lookahead
  3) strategy_curves: 4종 전략(bh, ma200, gauge_ma200, st_ma200) 누적 수익곡선(초기 100, 현금 연 3%)
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import math
import statistics
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

USER_AGENT = (
    "Mozilla/5.0 (compatible; Google-Agent; "
    "+https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"
)

ZONES_6 = [
    ("le_m20", "<= -20%", lambda d: d <= -20.0),
    ("m20_m10", "-20~-10%", lambda d: -20.0 < d <= -10.0),
    ("m10_0", "-10~0%", lambda d: -10.0 < d <= 0.0),
    ("p0_p10", "0~+10%", lambda d: 0.0 < d <= 10.0),
    ("p10_p20", "+10~+20%", lambda d: 10.0 < d <= 20.0),
    ("ge_p20", ">= +20%", lambda d: d > 20.0),
]

HORIZONS = [63, 126, 252]
CASH_ANNUAL_RATE = 0.03
CASH_DAILY_RET = (1.0 + CASH_ANNUAL_RATE) ** (1.0 / 252.0) - 1.0


def fetch_yahoo_ohlc(symbol: str, max_date: Optional[str] = None) -> List[Dict[str, Any]]:
    """Yahoo Finance chart API에서 전 기간 일봉 OHLC를 조회합니다."""
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{symbol}"
        f"?period1=497000000&period2=2000000000&interval=1d"
    )
    resp = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=30)
    resp.raise_for_status()
    result = resp.json()["chart"]["result"][0]
    timestamps = result["timestamp"]
    quote = result["indicators"]["quote"][0]
    opens = quote["open"]
    highs = quote["high"]
    lows = quote["low"]
    closes = quote["close"]

    by_date: Dict[str, Dict[str, Any]] = {}
    for ts, o, h, l, c in zip(timestamps, opens, highs, lows, closes):
        if c is None or h is None or l is None:
            continue
        d_str = dt.datetime.fromtimestamp(ts, dt.timezone(dt.timedelta(hours=-5))).strftime("%Y-%m-%d")
        if max_date and d_str > max_date:
            continue
        o_val = float(o) if o is not None else float(c)
        by_date[d_str] = {
            "d": d_str,
            "o": o_val,
            "h": float(h),
            "l": float(l),
            "c": float(c),
        }
    return [by_date[k] for k in sorted(by_date.keys())]


def compute_sma(values: List[float], window: int) -> List[Optional[float]]:
    out: List[Optional[float]] = [None] * len(values)
    running = 0.0
    for i, v in enumerate(values):
        running += v
        if i >= window:
            running -= values[i - window]
        if i >= window - 1:
            out[i] = running / window
    return out


def compute_rsi_wilder(closes: List[float], period: int = 14) -> List[Optional[float]]:
    n = len(closes)
    out: List[Optional[float]] = [None] * n
    if n <= period:
        return out
    gains = [0.0] * n
    losses = [0.0] * n
    for i in range(1, n):
        diff = closes[i] - closes[i - 1]
        if diff > 0:
            gains[i] = diff
        else:
            losses[i] = -diff
    avg_g = sum(gains[1 : period + 1]) / period
    avg_l = sum(losses[1 : period + 1]) / period
    out[period] = 100.0 if avg_l == 0 else 100.0 - 100.0 / (1.0 + avg_g / avg_l)
    for i in range(period + 1, n):
        avg_g = (avg_g * (period - 1) + gains[i]) / period
        avg_l = (avg_l * (period - 1) + losses[i]) / period
        out[i] = 100.0 if avg_l == 0 else 100.0 - 100.0 / (1.0 + avg_g / avg_l)
    return out


def compute_rolling_percentile_causal(
    values: List[Optional[float]], window: int = 756, invert: bool = False
) -> List[Optional[float]]:
    """엄격한 0-lookahead 3년(756거래일) 롤링 백분위(0~100)."""
    n = len(values)
    out: List[Optional[float]] = [None] * n
    for i in range(n):
        v = values[i]
        if v is None:
            continue
        start = max(0, i - window + 1)
        hist = [x for x in values[start : i + 1] if x is not None]
        if len(hist) < min(252, window):
            continue
        le_cnt = sum(1 for x in hist if x <= v)
        pct = (le_cnt / len(hist)) * 100.0
        out[i] = round(100.0 - pct, 2) if invert else round(pct, 2)
    return out


def compute_pivot_supertrend_0lookahead(
    rows: List[Dict[str, Any]], prd: int = 2, factor: float = 3.0, atr_len: int = 10
) -> Tuple[List[Optional[int]], List[Optional[float]], List[Optional[str]]]:
    """
    Pivot Point SuperTrend (prd=2, factor=3.0, ATR=10) — 엄격한 0-lookahead 구현.
    bar i 시점에서 bar (i - prd)의 좌우 prd봉이 모두 확정되었을 때만 피벗을 갱신합니다.
    """
    n = len(rows)
    highs = [r["h"] for r in rows]
    lows = [r["l"] for r in rows]
    closes = [r["c"] for r in rows]

    # Wilder ATR(atr_len)
    tr = [0.0] * n
    for i in range(n):
        if i == 0:
            tr[i] = highs[i] - lows[i]
        else:
            tr[i] = max(
                highs[i] - lows[i],
                abs(highs[i] - closes[i - 1]),
                abs(lows[i] - closes[i - 1]),
            )
    atr: List[Optional[float]] = [None] * n
    if n >= atr_len:
        cur_atr = sum(tr[:atr_len]) / atr_len
        atr[atr_len - 1] = cur_atr
        for i in range(atr_len, n):
            cur_atr = (cur_atr * (atr_len - 1) + tr[i]) / atr_len
            atr[i] = cur_atr

    st_trend: List[Optional[int]] = [None] * n
    st_line: List[Optional[float]] = [None] * n
    st_signal: List[Optional[str]] = [None] * n

    center: Optional[float] = None
    prev_tup: Optional[float] = None
    prev_tdown: Optional[float] = None
    prev_trend: Optional[int] = None

    for i in range(n):
        # 0-lookahead pivot confirmation at bar i for candidate p = i - prd
        if i >= 2 * prd:
            p = i - prd
            win_h = highs[p - prd : p + prd + 1]
            win_l = lows[p - prd : p + prd + 1]
            ph = highs[p] if highs[p] == max(win_h) else None
            pl = lows[p] if lows[p] == min(win_l) else None
            last_pp = ph if ph is not None else pl
            if last_pp is not None:
                center = last_pp if center is None else (center * 2.0 + last_pp) / 3.0

        if center is None or atr[i] is None:
            continue

        up = center - factor * atr[i]
        dn = center + factor * atr[i]

        if prev_tup is None or prev_tdown is None or prev_trend is None:
            tup = up
            tdown = dn
            trend = 1 if closes[i] >= center else -1
        else:
            tup = max(up, prev_tup) if closes[i - 1] > prev_tup else up
            tdown = min(dn, prev_tdown) if closes[i - 1] < prev_tdown else dn
            if closes[i] > prev_tdown:
                trend = 1
            elif closes[i] < prev_tup:
                trend = -1
            else:
                trend = prev_trend

        sig: Optional[str] = None
        if prev_trend is not None and trend != prev_trend:
            sig = "BUY" if trend == 1 else "SELL"

        st_trend[i] = trend
        st_line[i] = round(tup if trend == 1 else tdown, 2)
        st_signal[i] = sig

        prev_tup = tup
        prev_tdown = tdown
        prev_trend = trend

    return st_trend, st_line, st_signal


def build_d200_zones_6(
    closes: List[float], disp200: List[Optional[float]]
) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
    """200일선 이격도 6구간별 3·6·12개월 실측 통계(n, win_rate, avg, med)."""
    n_total = len(closes)
    zones_out: List[Dict[str, Any]] = []

    for key, label, pred in ZONES_6:
        idxs = [i for i, d in enumerate(disp200) if d is not None and pred(d)]
        horizons_stat: Dict[str, Dict[str, Any]] = {}
        for h in HORIZONS:
            rets = [
                (closes[i + h] / closes[i] - 1.0) * 100.0
                for i in idxs
                if i + h < n_total
            ]
            if rets:
                win_rate = round((sum(1 for r in rets if r > 0) / len(rets)) * 100.0, 1)
                avg_v = round(sum(rets) / len(rets), 2)
                med_v = round(statistics.median(rets), 2)
            else:
                win_rate, avg_v, med_v = 0.0, 0.0, 0.0
            horizons_stat[str(h)] = {
                "n": len(rets),
                "win_rate": win_rate,
                "avg": avg_v,
                "med": med_v,
            }
        zones_out.append(
            {
                "key": key,
                "label": label,
                "n_days": len(idxs),
                "h63": horizons_stat["63"],
                "h126": horizons_stat["126"],
                "h252": horizons_stat["252"],
            }
        )

    # Identify latest day's zone
    latest_d200 = next((d for d in reversed(disp200) if d is not None), 0.0)
    cur_zone = zones_out[2]  # fallback
    for z, (_, _, pred) in zip(zones_out, ZONES_6):
        if pred(latest_d200):
            cur_zone = z
            break
    current_summary = {
        "disp200": round(latest_d200, 2),
        "zone_key": cur_zone["key"],
        "zone_label": cur_zone["label"],
        "h63": cur_zone["h63"],
        "h126": cur_zone["h126"],
        "h252": cur_zone["h252"],
    }
    return zones_out, current_summary


def run_strategy_sim(
    dates: List[str],
    closes: List[float],
    weights: List[float],
    start_idx: int,
) -> Dict[str, Any]:
    """
    엄격한 0-lookahead 일별 백테스트 (초기값 100, 현금 대기 연 3% 단기채).
    weights[t-1] (전일 종가 확정 비중)을 당일 t 수익률에 적용.
    """
    eq = 100.0
    peak = 100.0
    mdd = 0.0
    trades = 0
    seg_start_eq = 100.0
    seg_wins = 0
    seg_total = 0

    weekly_equity: List[Dict[str, Any]] = [{"d": dates[start_idx], "v": 100.0}]
    prev_w = weights[start_idx]

    for i in range(start_idx + 1, len(closes)):
        w_active = weights[i - 1]
        ndx_ret = closes[i] / closes[i - 1] - 1.0
        port_ret = w_active * ndx_ret + (1.0 - w_active) * CASH_DAILY_RET
        eq *= 1.0 + port_ret
        if eq > peak:
            peak = eq
        dd = (eq / peak - 1.0) * 100.0
        if dd < mdd:
            mdd = dd

        cur_w = weights[i]
        if abs(cur_w - prev_w) > 1e-9:
            trades += 1
            if prev_w > 0.0:
                seg_total += 1
                if eq > seg_start_eq:
                    seg_wins += 1
            seg_start_eq = eq
            prev_w = cur_w

        # Sample weekly (every Friday or last trading day of week, plus final day)
        is_last = i == len(closes) - 1
        d_cur = dt.date.fromisoformat(dates[i])
        d_nxt = dt.date.fromisoformat(dates[i + 1]) if not is_last else None
        if is_last or (d_nxt is not None and d_nxt.isocalendar()[:2] != d_cur.isocalendar()[:2]):
            weekly_equity.append({"d": dates[i], "v": round(eq, 2)})

    # Close final open segment for win_rate calculation
    if prev_w > 0.0:
        seg_total += 1
        if eq > seg_start_eq:
            seg_wins += 1

    years = (
        dt.date.fromisoformat(dates[-1]) - dt.date.fromisoformat(dates[start_idx])
    ).days / 365.25
    total_ret = (eq / 100.0 - 1.0) * 100.0
    cagr = ((eq / 100.0) ** (1.0 / years) - 1.0) * 100.0 if years > 0 else 0.0
    win_rate = round((seg_wins / seg_total) * 100.0, 1) if seg_total > 0 else 0.0

    return {
        "start_date": dates[start_idx],
        "end_date": dates[-1],
        "years": round(years, 1),
        "final_equity": round(eq, 2),
        "total_return_pct": round(total_ret, 2),
        "cagr_pct": round(cagr, 2),
        "mdd_pct": round(mdd, 2),
        "trades": trades,
        "win_rate": win_rate,
        "current_weight": round(weights[-1], 2),
        "equity": weekly_equity,
    }


def build_gauge_backtest(
    market_data_path: Optional[Path] = None,
    output_path: Path = Path("data/gauge_backtest.json"),
) -> Dict[str, Any]:
    """전체 실측 데이터 엔진을 실행해 data/gauge_backtest.json을 생성합니다."""
    max_date: Optional[str] = None
    series_start_5y = "2021-12-15"
    if market_data_path and market_data_path.is_file():
        md = json.loads(market_data_path.read_text(encoding="utf-8"))
        max_date = str(
            (md.get("meta") or {}).get("latest_date")
            or (md.get("latest") or {}).get("date")
            or ""
        ).strip() or None
        ser = md.get("series") or []
        if ser:
            series_start_5y = str(ser[0].get("d") or series_start_5y)

    ndx_rows = fetch_yahoo_ohlc("^NDX", max_date=max_date)
    vix_rows = fetch_yahoo_ohlc("^VIX", max_date=max_date)
    vix_map = {r["d"]: r["c"] for r in vix_rows}

    # market_data.json과 기준일·종가 100% 동기화 (Yahoo 최신 바 누락/지연 시 보완)
    if market_data_path and market_data_path.is_file():
        md_sync = json.loads(market_data_path.read_text(encoding="utf-8"))
        ndx_by_d = {r["d"]: r for r in ndx_rows}
        for row in md_sync.get("series") or []:
            d_str = str(row.get("d") or "").strip()
            if not d_str or (max_date and d_str > max_date):
                continue
            if d_str not in ndx_by_d and row.get("c") is not None:
                c_val = float(row["c"])
                ndx_by_d[d_str] = {
                    "d": d_str,
                    "o": float(row.get("o") if row.get("o") is not None else c_val),
                    "h": float(row.get("h") if row.get("h") is not None else c_val),
                    "l": float(row.get("l") if row.get("l") is not None else c_val),
                    "c": c_val,
                }
            if d_str not in vix_map and row.get("vix") is not None:
                vix_map[d_str] = float(row["vix"])
        ndx_rows = [ndx_by_d[k] for k in sorted(ndx_by_d.keys())]

    dates = [r["d"] for r in ndx_rows]
    closes = [r["c"] for r in ndx_rows]
    n = len(ndx_rows)

    ma200 = compute_sma(closes, 200)
    disp200: List[Optional[float]] = [
        round((closes[i] / ma200[i] - 1.0) * 100.0, 2) if ma200[i] else None
        for i in range(n)
    ]
    rsi14 = compute_rsi_wilder(closes, 14)

    # 52-week drawdown (causal)
    dd252: List[Optional[float]] = [None] * n
    for i in range(n):
        if i >= 251:
            hi = max(closes[i - 251 : i + 1])
            dd252[i] = round((closes[i] / hi - 1.0) * 100.0, 2)

    vix_aligned: List[Optional[float]] = [vix_map.get(d) for d in dates]

    # 3-year (756d) strictly 0-lookahead rolling composite temperature (0~100)
    p_rsi = compute_rolling_percentile_causal(rsi14, 756, invert=False)
    p_d200 = compute_rolling_percentile_causal(disp200, 756, invert=False)
    p_vix = compute_rolling_percentile_causal(vix_aligned, 756, invert=True)
    p_dd = compute_rolling_percentile_causal(dd252, 756, invert=False)

    temp_3y: List[Optional[float]] = [None] * n
    for i in range(n):
        comps = [x for x in (p_rsi[i], p_d200[i], p_vix[i], p_dd[i]) if x is not None]
        if len(comps) == 4:
            temp_3y[i] = round(sum(comps) / 4.0, 1)

    # 1) 6-zone 200MA disparity statistics (full 1985~ history)
    d200_zones_6, current_zone = build_d200_zones_6(closes, disp200)

    # 2) Pivot Point SuperTrend (prd=2, factor=3.0, ATR=10) 0-lookahead
    st_trend, st_line, st_signal = compute_pivot_supertrend_0lookahead(
        ndx_rows, prd=2, factor=3.0, atr_len=10
    )

    supertrend_series = []
    last_sig = None
    last_sig_date = None
    last_sig_price = None
    for i in range(n):
        if st_signal[i] is not None:
            last_sig = st_signal[i]
            last_sig_date = dates[i]
            last_sig_price = round(closes[i], 2)
        if dates[i] >= series_start_5y and st_trend[i] is not None:
            supertrend_series.append(
                {
                    "d": dates[i],
                    "st_trend": st_trend[i],
                    "st_line": st_line[i],
                    "st_signal": st_signal[i],
                }
            )

    supertrend_latest = {
        "date": dates[-1],
        "close": round(closes[-1], 2),
        "st_trend": st_trend[-1],
        "st_trend_label": "상승 추세" if st_trend[-1] == 1 else "하락 추세",
        "st_line": st_line[-1],
        "st_signal": st_signal[-1],
        "last_signal": last_sig,
        "last_signal_date": last_sig_date,
        "last_signal_price": last_sig_price,
    }

    # 3) 4 strategy curves (common start where MA200, SuperTrend, and 3Y temp are all valid)
    start_idx = next(
        i
        for i in range(n)
        if ma200[i] is not None and st_trend[i] is not None and temp_3y[i] is not None
    )

    w_bh = [1.0] * n
    w_ma200 = [0.0] * n
    w_gauge_ma200 = [0.0] * n
    w_st_ma200 = [0.0] * n

    for i in range(start_idx, n):
        above_200 = closes[i] > ma200[i]
        t_val = temp_3y[i] if temp_3y[i] is not None else 50.0
        w_ma200[i] = 1.0 if above_200 else 0.0
        if above_200:
            w_gauge_ma200[i] = 0.70 if t_val > 80.0 else 1.00
        else:
            w_gauge_ma200[i] = 1.00 if t_val < 25.0 else 0.35
        w_st_ma200[i] = 1.0 if (st_trend[i] == 1 and above_200) else 0.0

    strategy_curves = {
        "bh": {
            "label": "Buy & Hold (100% 보유)",
            **run_strategy_sim(dates, closes, w_bh, start_idx),
        },
        "ma200": {
            "label": "200일선 단독 (종가 > 200MA)",
            **run_strategy_sim(dates, closes, w_ma200, start_idx),
        },
        "gauge_ma200": {
            "label": "종합온도(3년 롤링) + 200일선 조합",
            **run_strategy_sim(dates, closes, w_gauge_ma200, start_idx),
        },
        "st_ma200": {
            "label": "슈퍼트렌드 + 200일선 교차 (MDD 방어형)",
            **run_strategy_sim(dates, closes, w_st_ma200, start_idx),
        },
    }

    now_kst = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST")
    payload = {
        "meta": {
            "schema_version": 1,
            "generated_at_kst": now_kst,
            "latest_date": dates[-1],
            "ndx_start": dates[0],
            "ndx_total_days": n,
            "backtest_start": dates[start_idx],
            "backtest_end": dates[-1],
            "zero_lookahead": True,
            "cash_annual_rate_pct": 3.0,
            "supertrend_params": {"prd": 2, "factor": 3.0, "atr": 10},
            "source_label": f"출처: Yahoo Finance, {int(dates[-1][5:7])}/{int(dates[-1][8:10])}",
        },
        "current_zone": current_zone,
        "d200_zones_6": d200_zones_6,
        "supertrend_latest": supertrend_latest,
        "supertrend_series": supertrend_series,
        "strategy_curves": strategy_curves,
    }

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    return payload


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="나스닥100 메인 간판 실측 데이터 엔진")
    parser.add_argument(
        "--market-data",
        default="data/market_data.json",
        help="기준일 동기화용 market_data.json 경로",
    )
    parser.add_argument(
        "--output",
        default="data/gauge_backtest.json",
        help="출력 JSON 경로 (기본값: data/gauge_backtest.json)",
    )
    args = parser.parse_args(argv)

    md_path = Path(args.market_data)
    out_path = Path(args.output)
    payload = build_gauge_backtest(md_path if md_path.exists() else None, out_path)

    print("=== gauge_backtest.json 생성 완료 ===")
    print(f"기간: {payload['meta']['ndx_start']} ~ {payload['meta']['latest_date']} ({payload['meta']['ndx_total_days']}거래일)")
    print(f"전략 백테스트 기간: {payload['meta']['backtest_start']} ~ {payload['meta']['backtest_end']}")
    print(f"현재 이격도 구간: {payload['current_zone']['zone_label']} ({payload['current_zone']['disp200']:+.2f}%)")
    print(f"슈퍼트렌드 최신: {payload['supertrend_latest']}")
    print("\n[200일선 이격도 6구간 실측]")
    for z in payload["d200_zones_6"]:
        print(
            f"  {z['label']:10s} (n={z['n_days']:4d}) | "
            f"3M: {z['h63']['win_rate']:5.1f}% (avg {z['h63']['avg']:+6.2f}%, med {z['h63']['med']:+6.2f}%) | "
            f"6M: {z['h126']['win_rate']:5.1f}% (avg {z['h126']['avg']:+6.2f}%, med {z['h126']['med']:+6.2f}%) | "
            f"12M: {z['h252']['win_rate']:5.1f}% (avg {z['h252']['avg']:+6.2f}%, med {z['h252']['med']:+6.2f}%)"
        )
    print("\n[4종 전략 누적 수익곡선 (초기 100, 현금 연 3%)]")
    for k, s in payload["strategy_curves"].items():
        print(
            f"  {k:12s} | 총수익 {s['total_return_pct']:+9.2f}% | CAGR {s['cagr_pct']:6.2f}% | "
            f"MDD {s['mdd_pct']:7.2f}% | 매매 {s['trades']:4d}회 | 승률 {s['win_rate']:5.1f}% | 현재비중 {s['current_weight']*100:.0f}%"
        )
    print(f"\n파일 크기: {out_path.stat().st_size:,} bytes -> {out_path.resolve()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
