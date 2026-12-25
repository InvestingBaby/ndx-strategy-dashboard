#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
v11 2단 구조 온도계 실측 엔진 & 제로 룩어헤드 백테스트 빌더 (scripts/build_temp_v11.py)

■ 설계 원칙 (제로 룩어헤드 엄수 · 과적합 금지 · 기존 JSON 100% 하위 호환)
1) 1층 — 레짐 필터 (추세 · 신용 방어막):
   - 장기 추세: 200일 이동평균선 (3거래일 연속 돌파/이탈 확정으로 단기 휩쏘 제거)
   - 신용 방어막: FRED BAA10Y (36년 일봉 신용스프레드) 20거래일 급등(>= +0.25%p) 또는 3년 롤링 신용점수 <= 25
   - 4대 레짐:
     * BULL_DIP       : 상승 추세 + 온도 <= 40 + 신용 안정 → 상승장 눌림목 (비중 100%)
     * BULL_TREND     : 상승 추세 + 온도 > 40 (또는 신용 경계) → 상승 추세 유지 (비중 100%)
     * BEAR_DEFENSE   : 하락 추세 + 신용경색 급등/경계 → 하락·신용경색 방어 (비중 0%, 현금 연 3%)
     * BEAR_STABILIZE : 하락 추세 + 신용 안정 → 하락장 진정 (온도 <= 35 시 50%, 그 외 0%)
   - 최소 5거래일 보유 버퍼(단, BEAR_DEFENSE 신용경색 발동 시 즉시 0% 대피).

2) 2층 — 저점 매수 온도계 (직교 4축 · 0~100 · CNN FG 및 RSI 공식에서 완전 제외):
   - credit    : 신용 스트레스 — FRED BAA10Y 3년(756일) 롤링 백분위 역방향 (스프레드 급등 = 낮은 온도)
   - panic     : 옵션·변동성 패닉 — Yahoo ^VIX 3년 롤링 백분위 역방향
                 (2021~2026 아웃오브샘플 검증에서 VIX 단독이 VIX+PCR 반분 대비 5구간 단조성·안정성 우위)
   - drawdown  : 가격 낙폭 — 52주(252거래일) 전고점 대비 낙폭 3년 롤링 백분위 정방향
   - valuation : 밸류에이션 — 0-lookahead PER 3년 롤링 백분위 정방향
                 (2016-12-23 이후 valuation_bands.json 인과 선행 PER, SPX 2016 이전은 2개월 지연 Shiller E,
                  NDX 2016 이전 데이터 부재 구간은 가용 3축 자동 재정규화)

■ 출력: data/temp_v11.json (market_data.json · gauge_backtest.json과 완전 독립)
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

CASH_ANNUAL_RATE = 0.03
CASH_DAILY_RET = (1.0 + CASH_ANNUAL_RATE) ** (1.0 / 252.0) - 1.0

ZONES_5_SPEC = [
    ("z0_25", "0~25 (극공포)", "레짐 확인 후 분할 매수", 0.0, 25.0),
    ("z25_40", "25~40 (공포·눌림)", "상승장 눌림목 적극 매수", 25.0, 40.0),
    ("z40_60", "40~60 (중립)", "기존 보유 유지", 40.0, 60.0),
    ("z60_75", "60~75 (낙관)", "추세 보유 · 신규 추격 자제", 60.0, 75.0),
    ("z75_100", "75~100 (과열)", "신규 일시불 자제 · 분할 대응", 75.0, 100.01),
]

REGIME_LABELS = {
    "BULL_DIP": "상승장 눌림목 (적극 매수)",
    "BULL_TREND": "상승 추세 (보유 유지)",
    "BEAR_DEFENSE": "하락·신용경색 방어 (칼날 차단)",
    "BEAR_STABILIZE": "하락장 진정 (저점 탐색)",
}

SHILLER_URLS = [
    "https://img1.wsimg.com/blobby/go/e5e77e0b-59d1-44d9-ab25-4763ac982e53/downloads/ie_data.xls",
    "http://www.econ.yale.edu/~shiller/data/ie_data.xls",
]


def _get_text(url: str, timeout: int = 25) -> str:
    r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=timeout)
    r.raise_for_status()
    return r.text


def fetch_yahoo_close(symbol: str, max_date: Optional[str] = None) -> Dict[str, float]:
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{symbol}"
        f"?period1=497000000&period2=2000000000&interval=1d"
    )
    r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=30)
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
    text = _get_text(url, timeout=30)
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


def fetch_shiller_monthly_e() -> Dict[str, float]:
    """Robert Shiller ie_data.xls에서 월별 S&P 500 명목 EPS(E)를 추출합니다."""
    try:
        import xlrd  # type: ignore
    except ImportError:
        return {}
    raw_bytes = None
    for url in SHILLER_URLS:
        try:
            r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=30)
            if r.status_code == 200 and len(r.content) > 50000:
                raw_bytes = r.content
                break
        except Exception:
            continue
    if not raw_bytes:
        return {}
    wb = xlrd.open_workbook(file_contents=raw_bytes)
    sh = wb.sheet_by_name("Data") if "Data" in wb.sheet_names() else wb.sheet_by_index(0)
    out: Dict[str, float] = {}
    for row_idx in range(8, sh.nrows):
        d_val = sh.cell_value(row_idx, 0)
        e_val = sh.cell_value(row_idx, 3)
        if not isinstance(d_val, (int, float)) or d_val < 1980:
            continue
        yr = int(d_val)
        mo = int(round((d_val - yr) * 100))
        if not (1 <= mo <= 12):
            continue
        if isinstance(e_val, (int, float)) and e_val > 0:
            out[f"{yr:04d}-{mo:02d}"] = float(e_val)
    return out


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


def build_causal_pe_series(
    dates: List[str],
    closes: List[float],
    ticker_key: str,
    vb_data: Optional[Dict[str, Any]],
    shiller_e: Dict[str, float],
) -> List[Optional[float]]:
    """
    엄격한 0-lookahead PER 시계열:
    - 2016-12-23 이후: valuation_bands.json의 인과 주간 eps_fwd 기반 선행 PER (당일 종가 / 직전 확정 eps_fwd)
    - SPX 2016-12-23 이전: 2개월 공시 지연 적용 Shiller 명목 EPS 기반 후행 PER
    - NDX 2016-12-23 이전: None (가용 3축 자동 재정규화)
    """
    vb_dates: List[str] = []
    vb_eps: List[float] = []
    if vb_data and ticker_key in vb_data:
        for row in vb_data[ticker_key].get("series") or []:
            if row.get("d") and row.get("eps_fwd") and float(row["eps_fwd"]) > 0:
                vb_dates.append(str(row["d"]))
                vb_eps.append(float(row["eps_fwd"]))

    pe_out: List[Optional[float]] = [None] * len(dates)
    ptr = -1
    for i, d_str in enumerate(dates):
        while ptr + 1 < len(vb_dates) and vb_dates[ptr + 1] <= d_str:
            ptr += 1
        pe_val: Optional[float] = None
        if ptr >= 0 and vb_eps[ptr] > 0:
            pe_val = closes[i] / vb_eps[ptr]
        elif ticker_key == "spx" and shiller_e:
            y, m = int(d_str[:4]), int(d_str[5:7])
            m -= 2
            if m <= 0:
                m += 12
                y -= 1
            e_val = shiller_e.get(f"{y:04d}-{m:02d}")
            if e_val and e_val > 0:
                pe_val = closes[i] / e_val
        if pe_val is not None and 3.0 <= pe_val <= 150.0:
            pe_out[i] = round(pe_val, 3)
    return pe_out


def eval_strategy(
    dates: List[str],
    closes: List[float],
    weights: List[float],
    start_idx: int,
) -> Dict[str, Any]:
    """엄격한 0-lookahead 일별 백테스트 (현금 대기 연 3.0% 복리)."""
    eq = 100.0
    peak = 100.0
    mdd = 0.0
    trades = 0
    prev_w = weights[start_idx]
    seg_start_eq = 100.0
    seg_wins = 0
    seg_total = 0
    daily_rets: List[float] = []

    for i in range(start_idx + 1, len(closes)):
        w_act = weights[i - 1]
        r_idx = closes[i] / closes[i - 1] - 1.0
        r_p = w_act * r_idx + (1.0 - w_act) * CASH_DAILY_RET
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
    var_r = (
        sum((x - mean_r) ** 2 for x in daily_rets) / (len(daily_rets) - 1)
        if len(daily_rets) > 1
        else 0.0
    )
    std_r = math.sqrt(var_r)
    sharpe = ((mean_r - CASH_DAILY_RET) / std_r) * math.sqrt(252.0) if std_r > 0 else 0.0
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


def build_zones_5(closes: List[float], temp_v11: List[Optional[float]]) -> List[Dict[str, Any]]:
    """5개 온도 구간별 3·6·12개월 실측 승률·평균·중앙값·1천만원 12개월 평균 평가액."""
    n = len(closes)
    raw_zones: List[Dict[str, Any]] = []
    for zid, label, action, lo, hi in ZONES_5_SPEC:
        idxs = [i for i, t in enumerate(temp_v11) if t is not None and lo <= t < hi]
        stats_h: Dict[int, Tuple[float, float, float]] = {}
        for h in (63, 126, 252):
            rets = [(closes[i + h] / closes[i] - 1.0) * 100.0 for i in idxs if i + h < n]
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
    threshold: float = 30.0,
    min_cluster_gap_days: int = 50,
    max_items: int = 5,
) -> List[Dict[str, Any]]:
    """
    최근 3~5년 중 temp_v11 <= 30 대표 저점 타점 3~5곳 추출
    (동일 하락 클러스터 중복 제거, 각 클러스터의 로컬 최저온 거래일 채택).
    """
    n = len(dates)
    latest_dt = dt.date.fromisoformat(dates[-1])
    cutoff_5y = (latest_dt - dt.timedelta(days=int(365.25 * lookback_years))).isoformat()
    start_i = next((i for i, d in enumerate(dates) if d >= cutoff_5y), 0)

    cand = [i for i in range(start_i, n) if temp_v11[i] is not None and temp_v11[i] <= threshold]
    if not cand:
        return []

    # Group into clusters separated by >= min_cluster_gap_days trading days
    clusters: List[List[int]] = []
    cur_cl: List[int] = [cand[0]]
    for idx in cand[1:]:
        if idx - cur_cl[-1] <= min_cluster_gap_days:
            cur_cl.append(idx)
        else:
            clusters.append(cur_cl)
            cur_cl = [idx]
    clusters.append(cur_cl)

    # Pick local minimum temperature in each cluster (tie-break: lower close)
    picks: List[int] = []
    for cl in clusters:
        best_i = min(cl, key=lambda idx: (temp_v11[idx], closes[idx]))
        picks.append(best_i)

    # If more than max_items, keep the coldest max_items then sort chronologically
    if len(picks) > max_items:
        picks = sorted(
            sorted(picks, key=lambda idx: (temp_v11[idx], -idx))[:max_items]
        )

    out: List[Dict[str, Any]] = []
    for idx in picks:
        fwd6 = round((closes[idx + 126] / closes[idx] - 1.0) * 100.0, 2) if idx + 126 < n else None
        fwd12 = round((closes[idx + 252] / closes[idx] - 1.0) * 100.0, 2) if idx + 252 < n else None
        out.append(
            {
                "date": dates[idx],
                "price": round(closes[idx], 2),
                "temp_v11": temp_v11[idx],
                "regime": regimes[idx],
                "regime_label": REGIME_LABELS.get(regimes[idx], regimes[idx]),
                "fwd_6m_pct": fwd6,
                "fwd_12m_pct": fwd12,
            }
        )
    return out


def compute_axis_correlations(
    p_credit: List[Optional[float]],
    p_panic: List[Optional[float]],
    p_dd: List[Optional[float]],
    p_val: List[Optional[float]],
) -> Dict[str, float]:
    axes = [("credit", p_credit), ("panic", p_panic), ("drawdown", p_dd), ("valuation", p_val)]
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
    vb_data: Optional[Dict[str, Any]],
    shiller_e: Dict[str, float],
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
    pe = build_causal_pe_series(dates, closes, ticker_key, vb_data, shiller_e)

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

    # v11 Tier 2: Orthogonal 4-axis thermometer (0=극공포/저점, 100=과열)
    p_credit = rolling_pct_causal(baa, 756, invert=True)
    p_panic = p_vix
    p_drawdown = p_dd
    p_valuation = rolling_pct_causal(pe, 756, invert=False)

    temp_v11: List[Optional[float]] = [None] * n
    for i in range(n):
        comps = [x for x in (p_credit[i], p_panic[i], p_drawdown[i], p_valuation[i]) if x is not None]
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
            "bh": {"label": "Buy & Hold (100% 보유)", **eval_strategy(dates, closes, w_bh, s_idx)},
            "ma200": {"label": "200일선 단독", **eval_strategy(dates, closes, w_ma200, s_idx)},
            "v10": {"label": "기존 v10 (게이지+200일선)", **eval_strategy(dates, closes, w_v10, s_idx)},
            "v11": {"label": "v11 2단 구조 온도계", **eval_strategy(dates, closes, w_v11, s_idx)},
        }
        if s_idx < idx_fg:
            fg_res = eval_strategy(dates, closes, w_fg, idx_fg)
            fg_yrs = round((dt.date.fromisoformat(dates[-1]) - dt.date.fromisoformat(dates[idx_fg])).days / 365.25, 1)
            strats["fg"] = {
                "label": "공탐(FG) 단독 (2011~ 실측)",
                **fg_res,
                "actual_start_date": dates[idx_fg],
                "actual_years": fg_yrs,
                "note": f"CNN 공탐 실측 개시일({dates[idx_fg]}) 기준 {fg_yrs}년 구간",
            }
        else:
            strats["fg"] = {"label": "공탐(FG) 단독", **eval_strategy(dates, closes, w_fg, s_idx)}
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

    # Representative low-temp callouts (recent 5Y, temp_v11 <= 30)
    callouts_3y = build_callouts_recent(
        dates, closes, temp_v11, regimes, lookback_years=5, threshold=30.0, min_cluster_gap_days=50, max_items=5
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
            "valuation": p_valuation[-1],
        },
    }

    return {
        "current": current,
        "axis_correlations": compute_axis_correlations(p_credit, p_panic, p_drawdown, p_valuation),
        "zones_5": zones_5,
        "callouts_3y": callouts_3y,
        "series": series_5y,
        "backtest_compare": backtest_compare,
    }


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
    shiller_e = fetch_shiller_monthly_e()

    vb_data: Optional[Dict[str, Any]] = None
    if valuation_bands_path and valuation_bands_path.is_file():
        vb_data = json.loads(valuation_bands_path.read_text(encoding="utf-8"))

    ndx_obj = build_ticker_v11("ndx", ndx_raw, vix_raw, baa_raw, hy_oas_raw, fg_raw, vb_data, shiller_e)
    spx_obj = build_ticker_v11("spx", spx_raw, vix_raw, baa_raw, hy_oas_raw, fg_raw, vb_data, shiller_e)

    latest_date = ndx_obj["current"]["date"]
    now_kst = dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST")

    payload: Dict[str, Any] = {
        "meta": {
            "schema_version": 1,
            "engine": "v11_two_tier_thermometer",
            "generated_at_kst": now_kst,
            "latest_date": latest_date,
            "zero_lookahead": True,
            "cash_annual_rate_pct": 3.0,
            "panic_axis_selection": "VIX 단독 채택 (2021~2026 OOS 검증 결과 VIX+PCR 반분 대비 5구간 단조성 및 36년 연속성 우위)",
            "credit_axis_note": "36년 백테스트·롤링 백분위는 FRED BAA10Y(1986~) 일봉 실측, current.hy_oas는 FRED BAMLH0A0HYM2 최신 실측 병기",
            "valuation_axis_note": "2016-12-23 이후 valuation_bands.json 인과 선행 PER, SPX 2016 이전은 2개월 공시 지연 Shiller E, NDX 2016 이전은 가용 3축 자동 재정규화",
            "excluded_from_v11": ["CNN Fear & Greed", "RSI(14)"],
            "source_label": f"출처: Yahoo Finance·FRED·Shiller, {int(latest_date[5:7])}/{int(latest_date[8:10])}",
        },
        "spx": spx_obj,
        "ndx": ndx_obj,
    }

    output_path.parent.mkdir(parents=True, exist_ok=True)
    tmp = output_path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(output_path)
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
        print("  [최근 5년 대표 저점 타점 (t11 <= 30)]")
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
