#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
미장온도계 v12 계산 엔진 (파일 이름과 temp_v11 필드는 화면 호환을 위해 그대로 둔다)

온도(0~100, 낮을수록 시장이 겁먹은 상태) = 아래 세 값의 3년(756거래일) 백분위 평균
  credit   : FRED BAA10Y 회사채 스프레드(역방향)
  panic    : VIX(역방향)
  drawdown : 52주 고점 대비 낙폭
국면 = 200일선(3거래일 연속 확인) + 신용 급등 여부

v12 변경(2026-12-26)
  - 밸류에이션 축 제거: 과거 선행 EPS가 1년 뒤 실제 EPS로 만들어져 있어 미래 데이터가 섞였다.
  - 신호가 확인된 다음 거래일 종가에 사는 것으로 계산하고 매매 금액당 0.1% 비용을 뺀다.
  - 현금 이자는 고정 3% 대신 미국 3개월 국채(FRED DTB3) 실제 금리를 쓴다.
  - 신호 표시는 하락이 끝난 뒤 고른 최저점이 아니라 처음 신호가 난 날이다.
  - 연속된 신호일은 한 사건으로 묶고(21거래일 이상 끊기면 새 사건) 아무 날 매수와 비교한다.

출력: data/temp_v11.json, data/scorecard.json(신호 성적표), data/signal_log.json(그날 값 누적 기록)
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import math
import statistics
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

USER_AGENT = (
    "Mozilla/5.0 (compatible; Google-Agent; "
    "+https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"
)

ENGINE_VERSION = "v12"
TRADE_COST = 0.001
EVENT_GAP = 21

ZONES_5_SPEC = [
    ("z0_25", "0~25 (매우 차가움)", "과거 기록 보기", 0.0, 25.0),
    ("z25_40", "25~40 (차가움)", "과거 기록 보기", 25.0, 40.0),
    ("z40_60", "40~60 (보통)", "과거 기록 보기", 40.0, 60.0),
    ("z60_75", "60~75 (따뜻함)", "과거 기록 보기", 60.0, 75.0),
    ("z75_100", "75~100 (뜨거움)", "과거 기록 보기", 75.0, 100.01),
]

REGIME_LABELS = {
    "BULL_DIP": "상승 추세 · 온도 낮음",
    "BULL_TREND": "상승 추세",
    "BEAR_DEFENSE": "하락 추세 · 신용 경계",
    "BEAR_STABILIZE": "하락 추세 · 신용 안정",
}

def _get_text(url: str, timeout: int = 25) -> str:
    r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=timeout)
    r.raise_for_status()
    return r.text


def fetch_yahoo_close(symbol: str, max_date: Optional[str] = None) -> Dict[str, float]:
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{symbol}"
        f"?period1=497000000&period2=2000000000&interval=1d"
    )
    for wait in (5, 15, 30, 0):
        r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=30)
        if r.status_code != 429 or not wait:
            break
        time.sleep(wait)
    r.raise_for_status()
    res = r.json()["chart"]["result"][0]
    ts = res["timestamp"]
    closes = res["indicators"]["quote"][0]["close"]
    out: Dict[str, float] = {}
    for t, c in zip(ts, closes):
        if c is None:
            continue
        d_str = dt.datetime.fromtimestamp(t, dt.timezone(dt.timedelta(hours=-5))).strftime("%Y-%m-%d")
        if max_date and d_str > max_date:
            continue
        out[d_str] = float(c)
    return out


def fetch_fred_csv(series_id: str) -> Dict[str, float]:
    url = f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={series_id}"
    # FRED는 브라우저를 흉내 낸 User-Agent를 막으므로 기본값으로 요청한다.
    r = requests.get(url, timeout=30)
    if r.status_code != 200:
        time.sleep(5)
        r = requests.get(url, headers={"User-Agent": "curl/8.5.0"}, timeout=30)
    r.raise_for_status()
    text = r.text
    out: Dict[str, float] = {}
    for line in text.splitlines()[1:]:
        parts = line.strip().split(",")
        if len(parts) >= 2 and parts[1] and parts[1] != ".":
            try:
                out[parts[0]] = float(parts[1])
            except ValueError:
                pass
    return out


def fetch_fg_and_pcr() -> Tuple[Dict[str, float], Dict[str, float]]:
    fg: Dict[str, float] = {}
    pcr: Dict[str, float] = {}
    try:
        txt = _get_text(
            "https://raw.githubusercontent.com/whit3rabbit/fear-greed-data/main/fear-greed.csv",
            timeout=20,
        )
        for line in txt.splitlines()[1:]:
            parts = line.strip().split(",")
            if len(parts) >= 2 and parts[1]:
                try:
                    fg[parts[0]] = float(parts[1])
                except ValueError:
                    pass
    except Exception:
        pass

    try:
        r = requests.get(
            "https://production.dataviz.cnn.io/index/fearandgreed/graphdata/2021-01-01",
            headers={"User-Agent": USER_AGENT},
            timeout=20,
        )
        if r.status_code == 200:
            j = r.json()
            for row in (j.get("fear_and_greed_historical") or {}).get("data") or []:
                if row.get("y") is not None:
                    d_str = dt.datetime.fromtimestamp(row["x"] / 1000.0, dt.timezone.utc).strftime("%Y-%m-%d")
                    fg[d_str] = float(row["y"])
            for row in (j.get("put_call_options") or {}).get("data") or []:
                if row.get("y") is not None:
                    d_str = dt.datetime.fromtimestamp(row["x"] / 1000.0, dt.timezone.utc).strftime("%Y-%m-%d")
                    pcr[d_str] = float(row["y"])
    except Exception:
        pass
    return fg, pcr


def ffill_map(dates: List[str], raw_map: Dict[str, float], max_gap_days: int = 12) -> List[Optional[float]]:
    out: List[Optional[float]] = [None] * len(dates)
    last_v: Optional[float] = None
    last_d: Optional[dt.date] = None
    for i, d_str in enumerate(dates):
        if d_str in raw_map and raw_map[d_str] is not None:
            last_v = float(raw_map[d_str])
            last_d = dt.date.fromisoformat(d_str)
            out[i] = last_v
        elif last_v is not None and last_d is not None:
            if (dt.date.fromisoformat(d_str) - last_d).days <= max_gap_days:
                out[i] = last_v
    return out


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
    ag = sum(gains[1 : period + 1]) / period
    al = sum(losses[1 : period + 1]) / period
    out[period] = 100.0 if al == 0 else 100.0 - 100.0 / (1.0 + ag / al)
    for i in range(period + 1, n):
        ag = (ag * (period - 1) + gains[i]) / period
        al = (al * (period - 1) + losses[i]) / period
        out[i] = 100.0 if al == 0 else 100.0 - 100.0 / (1.0 + ag / al)
    return out


def rolling_pct_causal(
    values: List[Optional[float]],
    window: int = 756,
    invert: bool = False,
    min_obs: int = 252,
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
        if len(hist) < min_obs:
            continue
        pct = (sum(1 for x in hist if x <= v) / len(hist)) * 100.0
        out[i] = round(100.0 - pct, 2) if invert else round(pct, 2)
    return out


def eval_strategy(
    dates: List[str],
    closes: List[float],
    weights: List[float],
    start_idx: int,
    cash: List[float],
) -> Dict[str, Any]:
    """t일 종가 신호 -> t+1일 종가 체결 -> t+2일 수익부터 반영. 매매 비용과 실제 단기금리 반영."""
    eq = 100.0
    peak = 100.0
    mdd = 0.0
    trades = 0
    prev_w = weights[start_idx]
    seg_start_eq = 100.0
    seg_wins = 0
    seg_total = 0
    daily_rets: List[float] = []
    cash_rets: List[float] = []

    for i in range(start_idx + 1, len(closes)):
        w_act = weights[max(i - 2, start_idx)]
        w_old = weights[max(i - 3, start_idx)]
        r_idx = closes[i] / closes[i - 1] - 1.0
        r_p = w_act * r_idx + (1.0 - w_act) * cash[i - 1] - abs(w_act - w_old) * TRADE_COST
        cash_rets.append(cash[i - 1])
        daily_rets.append(r_p)
        eq *= 1.0 + r_p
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

    if prev_w > 0.0:
        seg_total += 1
        if eq > seg_start_eq:
            seg_wins += 1

    years = (dt.date.fromisoformat(dates[-1]) - dt.date.fromisoformat(dates[start_idx])).days / 365.25
    cagr = ((eq / 100.0) ** (1.0 / years) - 1.0) * 100.0 if years > 0 else 0.0
    mean_r = sum(daily_rets) / len(daily_rets) if daily_rets else 0.0
    mean_c = sum(cash_rets) / len(cash_rets) if cash_rets else 0.0
    var_r = (
        sum((x - mean_r) ** 2 for x in daily_rets) / (len(daily_rets) - 1)
        if len(daily_rets) > 1
        else 0.0
    )
    std_r = math.sqrt(var_r)
    sharpe = ((mean_r - mean_c) / std_r) * math.sqrt(252.0) if std_r > 0 else 0.0
    calmar = cagr / abs(mdd) if mdd < 0 else 0.0
    win_rate = (seg_wins / seg_total) * 100.0 if seg_total > 0 else 0.0

    return {
        "cagr": round(cagr, 2),
        "mdd": round(mdd, 2),
        "sharpe": round(sharpe, 2),
        "calmar": round(calmar, 2),
        "trades": trades,
        "win_rate": round(win_rate, 1),
        "final_equity": round(eq, 2),
    }


def group_events(flags: List[bool], gap: int = EVENT_GAP) -> List[int]:
    """연속된 신호를 한 사건으로 묶어 첫날 위치만 돌려준다."""
    out: List[int] = []
    last = -(10**9)
    for i, f in enumerate(flags):
        if f:
            if i - last > gap:
                out.append(i)
            last = i
    return out


def fwd_ret(closes: List[float], i: int, h: int) -> Optional[float]:
    """신호 다음 거래일 종가에 사서 h거래일 뒤 수익률(%)."""
    if i + 1 + h >= len(closes):
        return None
    return (closes[i + 1 + h] / closes[i + 1] - 1.0) * 100.0


def summarize(vals: List[float]) -> Optional[Dict[str, Any]]:
    if not vals:
        return None
    v = sorted(vals)
    pos = 0.1 * (len(v) - 1)
    lo = int(pos)
    p10 = v[lo] + (v[min(lo + 1, len(v) - 1)] - v[lo]) * (pos - lo)
    return {
        "n": len(v),
        "median": round(statistics.median(v), 1),
        "avg": round(sum(v) / len(v), 1),
        "p10": round(p10, 1),
        "win": round(sum(1 for x in v if x > 0) / len(v) * 100.0, 1),
    }


def build_zones_5(closes: List[float], temp_v11: List[Optional[float]]) -> List[Dict[str, Any]]:
    """5개 온도 구간별 3·6·12개월 실측 승률·평균·중앙값·1천만원 12개월 평균 평가액."""
    raw_zones: List[Dict[str, Any]] = []
    valid = [i for i, t in enumerate(temp_v11) if t is not None]
    any_3m = summarize([r for r in (fwd_ret(closes, i, 63) for i in valid) if r is not None])
    any_12m = summarize([r for r in (fwd_ret(closes, i, 252) for i in valid) if r is not None])
    for zid, label, action, lo, hi in ZONES_5_SPEC:
        flags = [t is not None and lo <= t < hi for t in temp_v11]
        idxs = [i for i, f in enumerate(flags) if f]
        ev = group_events(flags)
        stats_h: Dict[int, Tuple[float, float, float]] = {}
        for h in (63, 126, 252):
            rets = [r for r in (fwd_ret(closes, i, h) for i in idxs) if r is not None]
            if rets:
                w = round((sum(1 for r in rets if r > 0) / len(rets)) * 100.0, 1)
                a = round(sum(rets) / len(rets), 2)
                m = round(statistics.median(rets), 2)
            else:
                w, a, m = 0.0, 0.0, 0.0
            stats_h[h] = (w, a, m)
        w3, a3, m3 = stats_h[63]
        w6, a6, m6 = stats_h[126]
        w12, a12, m12 = stats_h[252]
        raw_zones.append(
            {
                "id": zid,
                "label": label,
                "action": action,
                "days": len(idxs),
                "events": len(ev),
                "ev_3m": summarize([r for r in (fwd_ret(closes, i, 63) for i in ev) if r is not None]),
                "ev_12m": summarize([r for r in (fwd_ret(closes, i, 252) for i in ev) if r is not None]),
                "any_3m": any_3m,
                "any_12m": any_12m,
                "win_3m": w3,
                "avg_3m": a3,
                "med_3m": m3,
                "win_6m": w6,
                "avg_6m": a6,
                "med_6m": m6,
                "win_12m": w12,
                "avg_12m": a12,
                "med_12m": m12,
                "krw_10m_12m_avg": int(round(10_000_000 * (1.0 + a12 / 100.0))),
            }
        )
    hot_avg_12m = raw_zones[-1]["avg_12m"]
    for z in raw_zones:
        z["spread_vs_hot_12m_pct"] = round(z["avg_12m"] - hot_avg_12m, 2)
    return raw_zones


def build_callouts_recent(
    dates: List[str],
    closes: List[float],
    temp_v11: List[Optional[float]],
    regimes: List[str],
    lookback_years: int = 5,
    threshold: float = 25.0,
) -> List[Dict[str, Any]]:
    """온도가 threshold 이하로 처음 내려간 날을 모두 표시한다(잘 맞은 것만 고르지 않는다)."""
    cutoff = (dt.date.fromisoformat(dates[-1]) - dt.timedelta(days=int(365.25 * lookback_years))).isoformat()
    out: List[Dict[str, Any]] = []
    for idx in group_events([t is not None and t <= threshold for t in temp_v11]):
        if dates[idx] < cutoff:
            continue
        f3, f6, f12 = (fwd_ret(closes, idx, h) for h in (63, 126, 252))
        out.append(
            {
                "date": dates[idx],
                "price": round(closes[idx], 2),
                "temp_v11": temp_v11[idx],
                "regime": regimes[idx],
                "regime_label": REGIME_LABELS.get(regimes[idx], regimes[idx]),
                "fwd_3m_pct": None if f3 is None else round(f3, 1),
                "fwd_6m_pct": None if f6 is None else round(f6, 1),
                "fwd_12m_pct": None if f12 is None else round(f12, 1),
            }
        )
    return out


def build_signal_card(
    dates: List[str],
    closes: List[float],
    temps: List[Optional[float]],
    values: List[Optional[float]],
    test: Any,
    rule: str,
) -> Dict[str, Any]:
    """한 신호의 사건별 결과와 같은 기간 아무 날 매수 비교."""
    spans = (("r1m", 21), ("r3m", 63), ("r6m", 126), ("r12m", 252))
    valid = [i for i, v in enumerate(values) if v is not None]
    ev = group_events([v is not None and bool(test(v)) for v in values])
    rows: List[Dict[str, Any]] = []
    for i in ev:
        row: Dict[str, Any] = {"date": dates[i], "price": round(closes[i], 2), "temp": temps[i], "value": round(values[i], 2)}
        for k, h in spans:
            r = fwd_ret(closes, i, h)
            row[k] = None if r is None else round(r, 1)
        after = closes[i + 1 : i + 254]
        row["mdd12m"] = round(min((x / closes[i + 1] - 1.0) * 100.0 for x in after), 1) if after else None
        row["done12m"] = i + 253 < len(closes)
        rows.append(row)
    return {
        "rule": rule,
        "from": dates[valid[0]],
        "events_n": len(ev),
        "events": rows,
        "summary": {k: summarize([r[k] for r in rows if r[k] is not None]) for k, _ in spans},
        "any_day": {
            k: summarize([r for r in (fwd_ret(closes, i, h) for i in valid) if r is not None]) for k, h in spans
        },
    }


def dca_compare(
    dates: List[str], closes: List[float], cash: List[float], flags: List[bool], start: str
) -> Optional[Dict[str, Any]]:
    """매달 같은 돈: 바로 매수 / 신호까지 현금으로 모았다가 매수 / 전체 금액을 첫날 매수(원금 1당 결과)."""
    s = next((i for i, d in enumerate(dates) if d >= start), None)
    if s is None:
        return None
    n = 0
    now_sh = wait_sh = wait_cash = 0.0
    for i in range(s, len(dates)):
        if i > s:
            wait_cash *= 1.0 + cash[i - 1]
        if i == s or dates[i][:7] != dates[i - 1][:7]:
            n += 1
            now_sh += 1.0 / closes[i]
            wait_cash += 1.0
        if i > s and flags[i - 1] and wait_cash > 0:
            wait_sh += wait_cash / closes[i]
            wait_cash = 0.0
    last = closes[-1]
    return {
        "from": dates[s],
        "months": n,
        "dca_now": round(now_sh * last / n, 2),
        "wait_signal": round((wait_sh * last + wait_cash) / n, 2),
        "lump_day1": round(last / closes[s], 2),
    }


def compute_axis_correlations(
    p_credit: List[Optional[float]],
    p_panic: List[Optional[float]],
    p_dd: List[Optional[float]],
) -> Dict[str, float]:
    axes = [("credit", p_credit), ("panic", p_panic), ("drawdown", p_dd)]
    out: Dict[str, float] = {}
    for a_i in range(len(axes)):
        for b_i in range(a_i + 1, len(axes)):
            k1, s1 = axes[a_i]
            k2, s2 = axes[b_i]
            pairs = [(x, y) for x, y in zip(s1, s2) if x is not None and y is not None]
            if len(pairs) < 30:
                continue
            xs = [p[0] for p in pairs]
            ys = [p[1] for p in pairs]
            mx, my = sum(xs) / len(xs), sum(ys) / len(ys)
            num = sum((x - mx) * (y - my) for x, y in pairs)
            den = math.sqrt(sum((x - mx) ** 2 for x in xs) * sum((y - my) ** 2 for y in ys))
            out[f"{k1}_vs_{k2}"] = round(num / den, 3) if den > 0 else 0.0
    return out


def build_ticker_v11(
    ticker_key: str,
    raw_close: Dict[str, float],
    vix_raw: Dict[str, float],
    baa_raw: Dict[str, float],
    hy_oas_raw: Dict[str, float],
    fg_raw: Dict[str, float],
    tbill_raw: Dict[str, float],
) -> Dict[str, Any]:
    dates = sorted(raw_close.keys())
    closes = [raw_close[d] for d in dates]
    n = len(dates)

    ma200 = compute_sma(closes, 200)
    disp200 = [
        round((closes[i] / ma200[i] - 1.0) * 100.0, 2) if ma200[i] else None
        for i in range(n)
    ]
    rsi14 = compute_rsi_wilder(closes, 14)
    dd252 = [
        round((closes[i] / max(closes[i - 251 : i + 1]) - 1.0) * 100.0, 2) if i >= 251 else None
        for i in range(n)
    ]

    vix = ffill_map(dates, vix_raw, 12)
    baa = ffill_map(dates, baa_raw, 12)
    hy_oas = ffill_map(dates, hy_oas_raw, 15)
    fg = ffill_map(dates, fg_raw, 12)
    cash: List[float] = []
    for x in ffill_map(dates, tbill_raw, 12):
        cash.append(x / 100.0 / 252.0 if x is not None else (cash[-1] if cash else 0.0))

    # v10 composite (exact match to build_gauge_backtest.py for fair head-to-head)
    p_rsi = rolling_pct_causal(rsi14, 756, invert=False)
    p_d200 = rolling_pct_causal(disp200, 756, invert=False)
    p_vix = rolling_pct_causal(vix, 756, invert=True)
    p_dd = rolling_pct_causal(dd252, 756, invert=False)
    temp_v10: List[Optional[float]] = [
        round((p_rsi[i] + p_d200[i] + p_vix[i] + p_dd[i]) / 4.0, 1)
        if None not in (p_rsi[i], p_d200[i], p_vix[i], p_dd[i])
        else None
        for i in range(n)
    ]

    # v12 온도: 3개 축 평균 (0=차가움, 100=뜨거움)
    p_credit = rolling_pct_causal(baa, 756, invert=True)
    p_panic = p_vix
    p_drawdown = p_dd

    temp_v11: List[Optional[float]] = [None] * n
    for i in range(n):
        comps = [x for x in (p_credit[i], p_panic[i], p_drawdown[i]) if x is not None]
        if len(comps) >= 3:
            temp_v11[i] = round(sum(comps) / len(comps), 1)

    baa_chg20 = [
        round(baa[i] - baa[i - 20], 3)
        if (i >= 20 and baa[i] is not None and baa[i - 20] is not None)
        else 0.0
        for i in range(n)
    ]

    # Common 36Y start where MA200, v10, and v11 are all valid
    idx_36y = next(
        i for i in range(n) if ma200[i] is not None and temp_v10[i] is not None and temp_v11[i] is not None
    )
    latest_dt = dt.date.fromisoformat(dates[-1])
    d_10y = (latest_dt - dt.timedelta(days=int(365.25 * 10))).isoformat()
    d_5y = (latest_dt - dt.timedelta(days=int(365.25 * 5))).isoformat()
    idx_10y = next(i for i, d in enumerate(dates) if d >= d_10y)
    idx_5y = next(i for i, d in enumerate(dates) if d >= d_5y)
    idx_fg = next(i for i in range(n) if fg[i] is not None)

    # Build strategy weights
    w_bh = [1.0] * n
    w_ma200 = [1.0 if (ma200[i] is not None and closes[i] > ma200[i]) else 0.0 for i in range(n)]

    w_v10 = [0.0] * n
    for i in range(idx_36y, n):
        ab = closes[i] > ma200[i]
        tv = temp_v10[i] if temp_v10[i] is not None else 50.0
        w_v10[i] = (0.70 if tv > 80.0 else 1.00) if ab else (1.00 if tv < 25.0 else 0.35)

    # FG standalone (contrarian hysteresis: FG <= 25 -> 100%, FG >= 75 -> 0%, else hold)
    w_fg = [1.0] * n
    cur_fg_w = 1.0
    for i in range(idx_fg, n):
        f_val = fg[i]
        if f_val is not None:
            if f_val <= 25.0:
                cur_fg_w = 1.0
            elif f_val >= 75.0:
                cur_fg_w = 0.0
        w_fg[i] = cur_fg_w

    # v11 Two-Tier Engine (Tier 1 Regime Filter + Tier 2 Thermometer)
    w_v11 = [0.0] * n
    regimes = ["BULL_TREND"] * n
    bull_state = True
    consec_above = 0
    consec_below = 0
    cur_w = 1.0
    hold_days = 0

    for i in range(idx_36y, n):
        if closes[i] > ma200[i]:
            consec_above += 1
            consec_below = 0
        else:
            consec_below += 1
            consec_above = 0

        if not bull_state and consec_above >= 3:
            bull_state = True
        elif bull_state and consec_below >= 3:
            bull_state = False

        t11 = temp_v11[i] if temp_v11[i] is not None else 50.0
        cred = p_credit[i] if p_credit[i] is not None else 50.0
        c_shock = (baa_chg20[i] >= 0.25) or (cred <= 25.0)

        if bull_state:
            regimes[i] = "BULL_DIP" if (t11 <= 40.0 and not c_shock) else "BULL_TREND"
            target = 1.0
        else:
            if c_shock:
                regimes[i] = "BEAR_DEFENSE"
                target = 0.0
            else:
                regimes[i] = "BEAR_STABILIZE"
                target = 0.50 if t11 <= 35.0 else 0.0

        if abs(target - cur_w) > 1e-9:
            if hold_days >= 5 or (target == 0.0 and c_shock):
                cur_w = target
                hold_days = 0
            else:
                hold_days += 1
        else:
            hold_days += 1
        w_v11[i] = cur_w

    # Backtest comparison across 36Y / 10Y / 5Y
    def build_period_compare(s_idx: int, period_label: str) -> Dict[str, Any]:
        yrs = round((dt.date.fromisoformat(dates[-1]) - dt.date.fromisoformat(dates[s_idx])).days / 365.25, 1)
        strats: Dict[str, Any] = {
            "bh": {"label": "Buy & Hold (100% 보유)", **eval_strategy(dates, closes, w_bh, s_idx, cash)},
            "ma200": {"label": "200일선 단독", **eval_strategy(dates, closes, w_ma200, s_idx, cash)},
            "v10": {"label": "옛 온도 v10", **eval_strategy(dates, closes, w_v10, s_idx, cash)},
            "v11": {"label": "미장온도계 규칙", **eval_strategy(dates, closes, w_v11, s_idx, cash)},
        }
        if s_idx < idx_fg:
            fg_res = eval_strategy(dates, closes, w_fg, idx_fg, cash)
            fg_yrs = round((dt.date.fromisoformat(dates[-1]) - dt.date.fromisoformat(dates[idx_fg])).days / 365.25, 1)
            strats["fg"] = {
                "label": "공탐(FG) 단독 (2011~ 실측)",
                **fg_res,
                "actual_start_date": dates[idx_fg],
                "actual_years": fg_yrs,
                "note": f"CNN 공탐 실측 개시일({dates[idx_fg]}) 기준 {fg_yrs}년 구간",
            }
        else:
            strats["fg"] = {"label": "공탐(FG) 단독", **eval_strategy(dates, closes, w_fg, s_idx, cash)}
        return {
            "label": period_label,
            "start_date": dates[s_idx],
            "end_date": dates[-1],
            "years": yrs,
            "strategies": strats,
        }

    backtest_compare = {
        "y36": build_period_compare(idx_36y, "36년 장기"),
        "y10": build_period_compare(idx_10y, "최근 10년"),
        "y5": build_period_compare(idx_5y, "최근 5년"),
    }

    # Zones 5 (full valid v11 history)
    zones_5 = build_zones_5(closes, temp_v11)

    # Representative low-temp callouts (최근 5년, 온도 25 이하로 처음 내려간 날 전부)
    callouts_3y = build_callouts_recent(
        dates, closes, temp_v11, regimes, lookback_years=5, threshold=25.0
    )

    # Recent 5-year daily series for chart overlay
    series_5y = [
        {
            "d": dates[i],
            "c": round(closes[i], 2),
            "m200": round(ma200[i], 2) if ma200[i] is not None else None,
            "t11": temp_v11[i],
            "regime": regimes[i],
        }
        for i in range(idx_5y, n)
        if temp_v11[i] is not None
    ]

    latest_hy = next((x for x in reversed(hy_oas) if x is not None), None)
    cur_regime = regimes[-1]
    current = {
        "date": dates[-1],
        "price": round(closes[-1], 2),
        "temp_v11": temp_v11[-1],
        "regime_code": cur_regime,
        "regime_label": REGIME_LABELS.get(cur_regime, cur_regime),
        "target_weight_pct": int(round(w_v11[-1] * 100)),
        "ma200_pct": disp200[-1],
        "hy_oas": round(latest_hy, 2) if latest_hy is not None else None,
        "baa10y": round(baa[-1], 2) if baa[-1] is not None else None,
        "components": {
            "credit": p_credit[-1],
            "panic": p_panic[-1],
            "drawdown": p_drawdown[-1],
        },
    }

    signals = {
        "temp_le_25": build_signal_card(dates, closes, temp_v11, temp_v11, lambda v: v <= 25.0, "온도가 25 이하로 처음 내려간 날"),
        "temp_ge_75": build_signal_card(dates, closes, temp_v11, temp_v11, lambda v: v >= 75.0, "온도가 75 이상으로 처음 올라간 날"),
        "fg_le_25": build_signal_card(dates, closes, temp_v11, fg, lambda v: v <= 25.0, "공포탐욕지수가 25 이하로 처음 내려간 날"),
        "ma200_break": build_signal_card(dates, closes, temp_v11, disp200, lambda v: v < 0.0, "종가가 200일선 아래로 처음 내려간 날"),
        "ma200_recover": build_signal_card(dates, closes, temp_v11, disp200, lambda v: v > 0.0, "종가가 200일선 위로 처음 올라온 날"),
    }
    cold = [t is not None and t <= 25.0 for t in temp_v11]
    fear = [f is not None and f <= 25.0 for f in fg]
    scorecard = {
        "signals": signals,
        "monthly_10y": {
            "temp_le_25": dca_compare(dates, closes, cash, cold, d_10y),
            "fg_le_25": dca_compare(dates, closes, cash, fear, d_10y),
        },
        "monthly_all": {
            "temp_le_25": dca_compare(dates, closes, cash, cold, dates[idx_36y]),
            "fg_le_25": dca_compare(dates, closes, cash, fear, dates[idx_fg]),
        },
        "fg_latest": None if fg[-1] is None else round(fg[-1], 1),
    }

    return {
        "scorecard": scorecard,
        "current": current,
        "axis_correlations": compute_axis_correlations(p_credit, p_panic, p_drawdown),
        "zones_5": zones_5,
        "callouts_3y": callouts_3y,
        "series": series_5y,
        "backtest_compare": backtest_compare,
    }


def write_json(path: Path, obj: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(path)


def append_signal_log(
    path: Path,
    payload: Dict[str, Any],
    scorecard: Dict[str, Any],
    now_kst: str,
) -> None:
    """그날 화면에 나간 값을 한 줄씩 쌓는다. 이미 있는 날짜는 고치지 않는다."""
    rows: List[Dict[str, Any]] = json.loads(path.read_text(encoding="utf-8")) if path.is_file() else []
    day = payload["ndx"]["current"]["date"]
    if any(r["date"] == day for r in rows):
        return
    row: Dict[str, Any] = {"date": day, "saved_at_kst": now_kst, "version": ENGINE_VERSION, "fg": scorecard["ndx"]["fg_latest"]}
    md_path = path.with_name("market_data.json")
    val = (json.loads(md_path.read_text(encoding="utf-8")).get("valuation") or {}) if md_path.is_file() else {}
    for tk, pe_key in (("ndx", "fpe_forward"), ("spx", "spx_fpe_forward")):
        cur = payload[tk]["current"]
        row[tk] = {
            "price": cur["price"],
            "temp": cur["temp_v11"],
            "regime": cur["regime_code"],
            "forward_pe": val.get(pe_key),
        }
    rows.append(row)
    write_json(path, rows)


def build_temp_v11(
    valuation_bands_path: Optional[Path] = Path("data/valuation_bands.json"),
    output_path: Path = Path("data/temp_v11.json"),
    max_date: Optional[str] = None,
) -> Dict[str, Any]:
    ndx_raw = fetch_yahoo_close("^NDX", max_date=max_date)
    spx_raw = fetch_yahoo_close("^GSPC", max_date=max_date)
    vix_raw = fetch_yahoo_close("^VIX", max_date=max_date)
    baa_raw = fetch_fred_csv("BAA10Y")
    hy_oas_raw = fetch_fred_csv("BAMLH0A0HYM2")
    fg_raw, _pcr_raw = fetch_fg_and_pcr()
    tbill_raw = fetch_fred_csv("DTB3")

    ndx_obj = build_ticker_v11("ndx", ndx_raw, vix_raw, baa_raw, hy_oas_raw, fg_raw, tbill_raw)
    spx_obj = build_ticker_v11("spx", spx_raw, vix_raw, baa_raw, hy_oas_raw, fg_raw, tbill_raw)

    latest_date = ndx_obj["current"]["date"]
    scorecard = {"ndx": ndx_obj.pop("scorecard"), "spx": spx_obj.pop("scorecard")}
    now_kst = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST")

    payload: Dict[str, Any] = {
        "meta": {
            "schema_version": 1,
            "engine": "v12_three_axis_thermometer",
            "version": ENGINE_VERSION,
            "changelog": [{"date": "2026-12-26", "version": "v12", "note": "미래 데이터가 섞인 밸류에이션 축 제거, 다음 날 종가 체결과 비용 반영, 처음 신호가 난 날 표시"}],
            "generated_at_kst": now_kst,
            "latest_date": latest_date,
            "zero_lookahead": True,
            "cash_rate": "FRED DTB3",
            "trade_cost_pct": 0.1,
            "execution": "신호 다음 거래일 종가",
            "panic_axis_selection": "VIX 단독 채택 (2021~2026 OOS 검증 결과 VIX+PCR 반분 대비 5구간 단조성 및 36년 연속성 우위)",
            "credit_axis_note": "36년 백테스트·롤링 백분위는 FRED BAA10Y(1986~) 일봉 실측, current.hy_oas는 FRED BAMLH0A0HYM2 최신 실측 병기",
            "excluded_from_v11": ["CNN Fear & Greed", "RSI(14)", "선행 PER"],
            "source_label": f"출처: Yahoo Finance·FRED, {int(latest_date[5:7])}/{int(latest_date[8:10])}",
        },
        "spx": spx_obj,
        "ndx": ndx_obj,
    }

    card = {
        "meta": {
            "version": ENGINE_VERSION,
            "generated_at_kst": now_kst,
            "latest_date": latest_date,
            "event_rule": f"신호가 {EVENT_GAP}거래일 넘게 끊겼다가 다시 나오면 새 사건으로 셉니다",
            "entry_rule": "신호 다음 거래일 종가 매수, 배당·세금 제외",
            "backfilled": "2026-12-26 이전 신호는 현재 규칙으로 거꾸로 계산한 기록입니다",
            "source_label": payload["meta"]["source_label"] + " · CNN",
        },
        **scorecard,
    }
    write_json(output_path, payload)
    write_json(output_path.with_name("scorecard.json"), card)
    append_signal_log(output_path.with_name("signal_log.json"), payload, scorecard, now_kst)
    return payload


def main(argv: Optional[List[str]] = None) -> int:
    ap = argparse.ArgumentParser(description="v11 2단 구조 온도계 실측 엔진")
    ap.add_argument("--valuation-bands", default="data/valuation_bands.json")
    ap.add_argument("--output", default="data/temp_v11.json")
    ap.add_argument("--max-date", default="")
    args = ap.parse_args(argv)

    vb_p = Path(args.valuation_bands)
    out_p = Path(args.output)
    payload = build_temp_v11(
        valuation_bands_path=vb_p if vb_p.is_file() else None,
        output_path=out_p,
        max_date=args.max_date.strip() or None,
    )

    print(f"=== temp_v11.json 생성 완료 ({out_p.stat().st_size:,} bytes) ===")
    for tk in ("ndx", "spx"):
        obj = payload[tk]
        cur = obj["current"]
        print(
            f"\n[{tk.upper()}] {cur['date']} 종가 {cur['price']:,.2f} | "
            f"v11={cur['temp_v11']} | {cur['regime_code']} ({cur['regime_label']}) | "
            f"200MA {cur['ma200_pct']:+.2f}% | HY OAS {cur['hy_oas']}% | 구성={cur['components']}"
        )
        print(f"  축간 상관계수: {obj['axis_correlations']}")
        print("  [5구간 실측 성적표]")
        for z in obj["zones_5"]:
            print(
                f"    {z['label']:16s} ({z['days']:4d}일) | "
                f"3M {z['win_3m']:5.1f}%({z['avg_3m']:+6.2f}%) | "
                f"6M {z['win_6m']:5.1f}%({z['avg_6m']:+6.2f}%) | "
                f"12M {z['win_12m']:5.1f}%({z['avg_12m']:+6.2f}%, 중위 {z['med_12m']:+6.2f}%, "
                f"1천만→{z['krw_10m_12m_avg']:,}원, 과열대비 {z['spread_vs_hot_12m_pct']:+.2f}%p)"
            )
        print("  [최근 5년 대표 저점 타점 (온도 25 이하)]")
        for c in obj["callouts_3y"]:
            print(
                f"    {c['date']} | {c['price']:,.2f} | t11={c['temp_v11']} | {c['regime']} | "
                f"6M={c['fwd_6m_pct']} | 12M={c['fwd_12m_pct']}"
            )
        print("  [전략 백테스트 비교]")
        for pk in ("y36", "y10", "y5"):
            p = obj["backtest_compare"][pk]
            print(f"    -- {p['label']} ({p['start_date']} ~ {p['end_date']}, {p['years']}년) --")
            for sk in ("bh", "ma200", "v10", "fg", "v11"):
                s = p["strategies"][sk]
                note = f" [{s['note']}]" if s.get("note") else ""
                print(
                    f"      {sk:5s} | CAGR {s['cagr']:6.2f}% | MDD {s['mdd']:7.2f}% | "
                    f"Sh {s['sharpe']:4.2f} | Cal {s['calmar']:4.2f} | Tr {s['trades']:3d} | Win {s['win_rate']:5.1f}%{note}"
                )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
