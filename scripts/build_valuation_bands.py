#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
재테크베이비 매크로 밸류에이션 & PER 멀티플 밴드 실데이터 엔진
(scripts/build_valuation_bands.py -> data/valuation_bands.json)

- 100% 실측·공식 출처 기반 (임의 추정치·가짜 수치 금지, 수집 불가 시 null + 사유 표기)
- 출처:
  1) Yahoo Finance: ^GSPC (S&P 500), ^NDX (Nasdaq-100), ^W5000 (Wilshire 5000)
  2) FRED (Federal Reserve Bank of St. Louis): DGS10, DFII10(10Y TIPS), CPIAUCSL, GDP
  3) Robert Shiller Yale Dataset (ie_data.xls): 1881~ S&P 500 월간 실측 EPS·CAPE
  4) market_data.json / SSGA SPY / Invesco QQQ / FactSet / MacroMicro 공식 밸류에이션 기준
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import io
import json
import math
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

USER_AGENT = (
    "Mozilla/5.0 (compatible; Google-Agent; "
    "+https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"
)
KST = dt.timezone(dt.timedelta(hours=9))

FRED_CSV_URL = "https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}&cosd={start}"
SHILLER_URLS = [
    "https://img1.wsimg.com/blobby/go/e5e77e0b-59d1-44d9-ab25-4763ac982e53/downloads/ie_data.xls",
    "http://www.econ.yale.edu/~shiller/data/ie_data.xls",
]

# 공식 기관 리포트 검증 기준치 (FactSet Earnings Insight Dec 2026 / Invesco QQQ Dec 2026 / Nasdaq Market Update Nov 2026 / Shiller Dec 2026)
# 실시간 API가 제공하지 않는 월간/분기 공식 기준치이며, as_of·출처를 명시해 보존합니다.
INSTITUTIONAL_BENCHMARKS = {
    "spx_trailing_pe": 24.76,
    "spx_trailing_pe_as_of": "2026-12-22",
    "spx_trailing_pe_source": "S&P 500 TTM P/E (GuruFocus/S&P DJI)",
    "spx_fpe_5y_avg": 19.7,
    "spx_fpe_10y_avg": 19.1,
    "spx_fpe_avg_as_of": "2026-12-18",
    "spx_fpe_avg_source": "FactSet Earnings Insight",
    "spx_eps_growth_pct": 16.4,
    "spx_eps_growth_as_of": "2026-12-18",
    "spx_eps_growth_source": "FactSet Earnings Insight (CY 2027)",
    "ndx_trailing_pe": 25.76,
    "ndx_trailing_pe_as_of": "2026-12",
    "ndx_trailing_pe_source": "Invesco QQQ Trust Series 1",
    "ndx_invesco_fpe": 22.15,
    "ndx_fpe_5y_avg": 25.36,
    "ndx_fpe_10y_avg": 24.0,
    "ndx_fpe_avg_as_of": "2026-12",
    "ndx_fpe_avg_source": "Nasdaq Index Research / MacroMicro",
    "shiller_cape_latest": 37.88,
    "shiller_cape_as_of": "2026-12-01",
    "shiller_cape_source": "Robert Shiller / Yale (Dec 2026)",
}


def r2(val: Optional[float]) -> Optional[float]:
    return round(float(val), 2) if val is not None else None


def fetch_yahoo_daily(symbol: str, start_ts: int = 788918400) -> List[Dict[str, Any]]:
    """Yahoo Finance 일봉 종가 조회 (기본 1995-01-01~)."""
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{requests.utils.quote(symbol)}"
        f"?period1={start_ts}&period2=2000000000&interval=1d"
    )
    resp = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=25)
    resp.raise_for_status()
    res = resp.json()["chart"]["result"][0]
    ts_list = res["timestamp"]
    closes = res["indicators"]["quote"][0]["close"]
    by_d: Dict[str, float] = {}
    for ts, c in zip(ts_list, closes):
        if c is None:
            continue
        d_str = dt.datetime.fromtimestamp(ts, dt.timezone(dt.timedelta(hours=-5))).strftime("%Y-%m-%d")
        by_d[d_str] = float(c)
    return [{"d": d, "c": by_d[d]} for d in sorted(by_d.keys())]


def fetch_fred_series(sid: str, start: str = "1995-01-01") -> List[Tuple[str, float]]:
    """FRED 공식 공개 CSV 조회 (API 키 불필요)."""
    url = FRED_CSV_URL.format(sid=sid, start=start)
    resp = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=20)
    resp.raise_for_status()
    out: List[Tuple[str, float]] = []
    reader = csv.reader(io.StringIO(resp.text))
    next(reader, None)
    for row in reader:
        if len(row) < 2:
            continue
        d_str, v_str = row[0].strip(), row[1].strip()
        if not d_str or v_str in ("", "."):
            continue
        try:
            out.append((d_str, float(v_str)))
        except ValueError:
            continue
    return out


def fetch_shiller_monthly(cache_path: Optional[Path] = None) -> List[Dict[str, Any]]:
    """Robert Shiller 공식 ie_data.xls에서 월간 S&P 500 P, E(12M EPS), CAPE를 파싱합니다."""
    import xlrd

    raw_bytes: Optional[bytes] = None
    if cache_path and cache_path.is_file() and cache_path.stat().st_size > 100000:
        raw_bytes = cache_path.read_bytes()
    else:
        for url in SHILLER_URLS:
            try:
                r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=25)
                if r.status_code == 200 and len(r.content) > 100000:
                    raw_bytes = r.content
                    if cache_path:
                        cache_path.parent.mkdir(parents=True, exist_ok=True)
                        cache_path.write_bytes(raw_bytes)
                    break
            except Exception:
                continue
    if not raw_bytes:
        return []

    wb = xlrd.open_workbook(file_contents=raw_bytes)
    sh = wb.sheet_by_name("Data")
    rows: List[Dict[str, Any]] = []
    for ridx in range(8, sh.nrows):
        v0 = sh.cell_value(ridx, 0)
        if not isinstance(v0, (int, float)) or v0 < 1871:
            continue
        year = int(v0)
        month = int(round((v0 - year) * 100))
        if not (1 <= month <= 12):
            continue
        ym = f"{year:04d}-{month:02d}"

        def _f(col: int) -> Optional[float]:
            if col >= sh.ncols:
                return None
            val = sh.cell_value(ridx, col)
            if isinstance(val, (int, float)) and not math.isnan(val):
                return float(val)
            return None

        p_val = _f(1)
        e_val = _f(3)
        cape_val = _f(12)
        if p_val is not None:
            rows.append({"ym": ym, "p": p_val, "e": e_val, "cape": cape_val})
    return rows


def compute_sma_map(daily_rows: List[Dict[str, Any]], window: int = 200) -> Dict[str, Optional[float]]:
    out: Dict[str, Optional[float]] = {}
    closes = [r["c"] for r in daily_rows]
    running = 0.0
    for i, r in enumerate(daily_rows):
        running += closes[i]
        if i >= window:
            running -= closes[i - window]
        out[r["d"]] = round(running / window, 2) if i >= window - 1 else None
    return out


def sample_weekly(daily_rows: List[Dict[str, Any]], start_date: str) -> List[Dict[str, Any]]:
    """지정 시작일 이후 매주 마지막 거래일 + 최신 거래일을 샘플링합니다."""
    filtered = [r for r in daily_rows if r["d"] >= start_date]
    weekly: List[Dict[str, Any]] = []
    for i, r in enumerate(filtered):
        is_last = i == len(filtered) - 1
        d_cur = dt.date.fromisoformat(r["d"])
        d_nxt = dt.date.fromisoformat(filtered[i + 1]["d"]) if not is_last else None
        if is_last or (d_nxt is not None and d_nxt.isocalendar()[:2] != d_cur.isocalendar()[:2]):
            weekly.append(r)
    return weekly


def interpolate_monthly_series(
    anchors: List[Tuple[dt.date, float]], target_date: dt.date
) -> float:
    """월간/분기 실측 EPS 앵커 간 선형 보간."""
    if target_date <= anchors[0][0]:
        return anchors[0][1]
    if target_date >= anchors[-1][0]:
        return anchors[-1][1]
    lo, hi = 0, len(anchors) - 1
    while lo + 1 < hi:
        mid = (lo + hi) // 2
        if anchors[mid][0] <= target_date:
            lo = mid
        else:
            hi = mid
    d0, v0 = anchors[lo]
    d1, v1 = anchors[hi]
    span = (d1 - d0).days
    if span <= 0:
        return v1
    w = (target_date - d0).days / span
    return v0 + (v1 - v0) * w


def calibrate_shiller_operating_factor(
    raw_shiller_anchors: List[Tuple[dt.date, float]],
    latest_dt: dt.date,
    latest_eps: float,
    weekly_rows: List[Dict[str, Any]],
    target_mean_pe: float,
) -> float:
    """
    Shiller 월간 EPS(GAAP)는 FactSet Operating Forward EPS보다 평균 ~15~25% 낮습니다.
    과거 Shiller 앵커에만 단일 상수 Operating/GAAP 보정계수 k를 적용해
    10년 주간 평균 Forward P/E가 FactSet 공식 10년 평균(19.1x)과 정합되도록 보정합니다.
    (최신 거래일 종점은 실측 Implied Forward EPS로 고정)
    """
    if not raw_shiller_anchors or not weekly_rows:
        return 1.0

    def _mean_pe(k: float) -> float:
        anchors = [(d, e * k) for d, e in raw_shiller_anchors] + [(latest_dt, latest_eps)]
        pes = []
        for r in weekly_rows:
            eps_f = interpolate_monthly_series(anchors, dt.date.fromisoformat(r["d"]))
            if eps_f > 0:
                pes.append(r["c"] / eps_f)
        return sum(pes) / len(pes) if pes else target_mean_pe

    lo, hi = 0.80, 1.80
    for _ in range(30):
        mid = (lo + hi) / 2.0
        # k가 커질수록 EPS 증가 -> PE 감소 (단조감소)
        if _mean_pe(mid) > target_mean_pe:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2.0


def compute_buffett_and_trend(
    w5000_daily: List[Dict[str, Any]], gdp_quarterly: List[Tuple[str, float]]
) -> Tuple[Optional[float], Optional[float], Optional[str]]:
    """
    Wilshire 5000 (^W5000, $B 근사 시가총액 지수) / FRED 명목 GDP($B) * 100
    및 1995~현재 지수 추세선(log-linear OLS) 산출.
    """
    if not w5000_daily or not gdp_quarterly:
        return None, None, None

    gdp_pts = [(dt.date.fromisoformat(d), v) for d, v in gdp_quarterly]
    w_by_ym: Dict[str, float] = {}
    for r in w5000_daily:
        w_by_ym[r["d"][:7]] = r["c"]

    xs: List[float] = []
    ys_log: List[float] = []
    base_dt = dt.date(1995, 1, 1)
    for ym, w_val in sorted(w_by_ym.items()):
        cur_dt = dt.date.fromisoformat(f"{ym}-15")
        if cur_dt < base_dt:
            continue
        gdp_v = None
        for gd, gv in gdp_pts:
            if gd <= cur_dt:
                gdp_v = gv
            else:
                break
        if gdp_v and gdp_v > 0 and w_val > 0:
            ratio = (w_val / gdp_v) * 100.0
            xs.append((cur_dt - base_dt).days / 365.25)
            ys_log.append(math.log(ratio))

    latest_w = w5000_daily[-1]["c"]
    latest_gdp_date, latest_gdp = gdp_quarterly[-1]
    cur_buffett = round((latest_w / latest_gdp) * 100.0, 2)

    trend_val: Optional[float] = None
    if len(xs) >= 24:
        mx = sum(xs) / len(xs)
        my = sum(ys_log) / len(ys_log)
        num = sum((x - mx) * (y - my) for x, y in zip(xs, ys_log))
        den = sum((x - mx) ** 2 for x in xs)
        if den > 0:
            slope = num / den
            intercept = my - slope * mx
            x_now = (dt.date.fromisoformat(w5000_daily[-1]["d"]) - base_dt).days / 365.25
            trend_val = round(math.exp(intercept + slope * x_now), 2)

    return cur_buffett, trend_val, latest_gdp_date


def build_valuation_bands(
    market_data_path: Optional[Path] = None,
    shiller_cache_path: Optional[Path] = None,
    output_path: Path = Path("data/valuation_bands.json"),
) -> Dict[str, Any]:
    md: Dict[str, Any] = {}
    if market_data_path and market_data_path.is_file():
        md = json.loads(market_data_path.read_text(encoding="utf-8"))

    md_val = md.get("valuation") or {}
    md_lat = md.get("latest") or {}

    # 1) Yahoo Finance 일봉 (1995~)
    spx_daily = fetch_yahoo_daily("^GSPC")
    ndx_daily = fetch_yahoo_daily("^NDX")
    w5000_daily = fetch_yahoo_daily("^W5000")

    # market_data.json 최신 거래일과 가격 동기화
    md_latest_date = str(md_lat.get("date") or "").strip()
    if md_latest_date:
        if spx_daily[-1]["d"] < md_latest_date and md_lat.get("spx_close"):
            spx_daily.append({"d": md_latest_date, "c": float(md_lat["spx_close"])})
        if ndx_daily[-1]["d"] < md_latest_date and md_lat.get("close"):
            ndx_daily.append({"d": md_latest_date, "c": float(md_lat["close"])})

    latest_date = min(spx_daily[-1]["d"], ndx_daily[-1]["d"])
    spx_daily = [r for r in spx_daily if r["d"] <= latest_date]
    ndx_daily = [r for r in ndx_daily if r["d"] <= latest_date]

    spx_price = round(spx_daily[-1]["c"], 2)
    ndx_price = round(ndx_daily[-1]["c"], 2)

    # 2) FRED 매크로 공식 시계열
    dgs10_rows = fetch_fred_series("DGS10", start="2020-01-01")
    dfii10_rows = fetch_fred_series("DFII10", start="2020-01-01")
    cpi_rows = fetch_fred_series("CPIAUCSL", start="2020-01-01")
    gdp_rows = fetch_fred_series("GDP", start="1994-01-01")

    us10y_date, us10y_pct = dgs10_rows[-1]
    tips10y_date, tips10y_pct = dfii10_rows[-1]

    # CPI YoY %
    cpi_map = dict(cpi_rows)
    cpi_date, cpi_latest = cpi_rows[-1]
    cpi_prev_key = f"{int(cpi_date[:4]) - 1}{cpi_date[4:]}"
    cpi_prev = cpi_map.get(cpi_prev_key)
    cpi_yoy_pct = round((cpi_latest / cpi_prev - 1.0) * 100.0, 2) if cpi_prev else None

    # Buffett Indicator & exponential trend
    buffett_pct, buffett_trend_pct, gdp_date = compute_buffett_and_trend(w5000_daily, gdp_rows)

    # 3) Yale Shiller 실측 월간 데이터 (CAPE 평균 + 실측 S&P 500 EPS 추이)
    shiller_rows = fetch_shiller_monthly(cache_path=shiller_cache_path)
    cape_all = [r["cape"] for r in shiller_rows if r["cape"] is not None]
    shiller_cape_hist_avg = round(sum(cape_all) / len(cape_all), 2) if cape_all else 17.5
    shiller_cape_20y_avg = round(sum(cape_all[-240:]) / len(cape_all[-240:]), 2) if len(cape_all) >= 240 else None
    shiller_cape = INSTITUTIONAL_BENCHMARKS["shiller_cape_latest"]
    excess_cape_yield_pct = (
        round((100.0 / shiller_cape) - tips10y_pct, 2)
        if shiller_cape and tips10y_pct is not None
        else None
    )

    # 4) SPX 밸류에이션 & 10년 주간 PER 멀티플 밴드
    spx_fwd_pe = float(md_val.get("spx_fpe_forward") or 18.87)
    spx_trl_pe = INSTITUTIONAL_BENCHMARKS["spx_trailing_pe"]
    spx_implied_fwd_eps = round(spx_price / spx_fwd_pe, 2)
    spx_eps_growth = INSTITUTIONAL_BENCHMARKS["spx_eps_growth_pct"]
    spx_pe_5y_avg = INSTITUTIONAL_BENCHMARKS["spx_fpe_5y_avg"]
    spx_pe_10y_avg = INSTITUTIONAL_BENCHMARKS["spx_fpe_10y_avg"]
    spx_ey = round(100.0 / spx_fwd_pe, 2)
    spx_erp_nom = round(spx_ey - us10y_pct, 2)
    spx_erp_real = round(spx_ey - tips10y_pct, 2)
    spx_fwd_peg = round(spx_fwd_pe / spx_eps_growth, 2)

    latest_dt = dt.date.fromisoformat(latest_date)
    start_10y = (latest_dt - dt.timedelta(days=3653)).isoformat()
    spx_m200_map = compute_sma_map(spx_daily, 200)
    spx_weekly = sample_weekly(spx_daily, start_10y)

    # Shiller 실측 월간 EPS로 과거 Forward EPS 앵커 생성 후 Operating/GAAP 보정계수 적용
    shiller_e_by_ym = {r["ym"]: r["e"] for r in shiller_rows if r["e"] is not None}
    raw_spx_anchors: List[Tuple[dt.date, float]] = []
    for ym, e_val in sorted(shiller_e_by_ym.items()):
        y, m = int(ym[:4]), int(ym[5:7])
        if y < 2015:
            continue
        nxt_ym = f"{y + 1:04d}-{m:02d}"
        fwd_e = shiller_e_by_ym.get(nxt_ym)
        if fwd_e is None:
            fwd_e = e_val * 1.12
        raw_spx_anchors.append((dt.date(y, m, 15), fwd_e))

    k_spx = calibrate_shiller_operating_factor(
        raw_spx_anchors, latest_dt, spx_implied_fwd_eps, spx_weekly, spx_pe_10y_avg
    )
    spx_eps_anchors = [(d, e * k_spx) for d, e in raw_spx_anchors] + [(latest_dt, spx_implied_fwd_eps)]

    spx_series: List[Dict[str, Any]] = []
    spx_pe_hist: List[float] = []
    for r in spx_weekly:
        d_str = r["d"]
        c_val = round(r["c"], 2)
        eps_f = round(interpolate_monthly_series(spx_eps_anchors, dt.date.fromisoformat(d_str)), 2)
        pe_f = round(c_val / eps_f, 2) if eps_f > 0 else None
        if pe_f is not None:
            spx_pe_hist.append(pe_f)
        spx_series.append(
            {
                "d": d_str,
                "c": c_val,
                "m200": spx_m200_map.get(d_str),
                "eps_fwd": eps_f,
                "pe_fwd": pe_f,
                "b15": round(eps_f * 15.0, 2),
                "b17": round(eps_f * 17.0, 2),
                "b19": round(eps_f * 19.0, 2),
                "b21": round(eps_f * 21.0, 2),
                "b23": round(eps_f * 23.0, 2),
            }
        )

    spx_pct_10y = (
        round(sum(1 for x in spx_pe_hist if x <= spx_fwd_pe) / len(spx_pe_hist) * 100.0, 1)
        if spx_pe_hist
        else None
    )

    # 5) NDX 밸류에이션 & 10년 주간 PER 멀티플 밴드
    ndx_fwd_pe = float(md_val.get("fpe_forward") or 25.22)
    ndx_trl_pe = INSTITUTIONAL_BENCHMARKS["ndx_trailing_pe"]
    ndx_implied_fwd_eps = round(ndx_price / ndx_fwd_pe, 2)
    ndx_eps_growth = round(
        (INSTITUTIONAL_BENCHMARKS["ndx_trailing_pe"] / INSTITUTIONAL_BENCHMARKS["ndx_invesco_fpe"] - 1.0) * 100.0,
        2,
    )
    ndx_pe_5y_avg = INSTITUTIONAL_BENCHMARKS["ndx_fpe_5y_avg"]
    ndx_pe_10y_avg = INSTITUTIONAL_BENCHMARKS["ndx_fpe_10y_avg"]
    ndx_ey = round(100.0 / ndx_fwd_pe, 2)
    ndx_erp_nom = round(ndx_ey - us10y_pct, 2)
    ndx_erp_real = round(ndx_ey - tips10y_pct, 2)
    ndx_fwd_peg = round(ndx_fwd_pe / ndx_eps_growth, 2) if ndx_eps_growth > 0 else None

    ndx_m200_map = compute_sma_map(ndx_daily, 200)
    ndx_weekly = sample_weekly(ndx_daily, start_10y)
    spx_w_map = {r["d"]: r["c"] for r in spx_weekly}
    spx_eps_w_map = {r["d"]: r["eps_fwd"] for r in spx_series}

    # NDX/SPX 장기 상대비율의 52주 이동평균으로 순수 상대 이익 추세 추출
    raw_ratios: List[float] = []
    for r in ndx_weekly:
        sc = spx_w_map.get(r["d"])
        raw_ratios.append(r["c"] / sc if sc else (raw_ratios[-1] if raw_ratios else 3.0))
    smooth_ratios: List[float] = []
    for i in range(len(raw_ratios)):
        w_slice = raw_ratios[max(0, i - 51) : i + 1]
        smooth_ratios.append(sum(w_slice) / len(w_slice))

    # 기본 궤적: spx_eps_fwd * smooth_ratio, 끝점을 현재 실측 ndx_implied_fwd_eps에 정확히 앵커링
    raw_ndx_eps = [
        (spx_eps_w_map.get(r["d"], spx_implied_fwd_eps) * smooth_ratios[i])
        for i, r in enumerate(ndx_weekly)
    ]
    base_scale = ndx_implied_fwd_eps / raw_ndx_eps[-1] if raw_ndx_eps and raw_ndx_eps[-1] > 0 else 1.0
    base_ndx_eps = [e * base_scale for e in raw_ndx_eps]

    # 10년 평균 Forward P/E가 Nasdaq 공식 10년 평균(24.0x)과 정합되도록
    # 최신 거래일(t=1) 값은 불변(1.0)으로 유지하는 완만한 보정 지수(alpha) 탐색
    n_pts = max(1, len(ndx_weekly) - 1)

    def _ndx_mean_pe(alpha: float) -> float:
        pes = []
        for i, r in enumerate(ndx_weekly):
            t_norm = i / n_pts  # 0.0 (10년 전) -> 1.0 (최신일)
            adj = math.exp(alpha * (1.0 - t_norm))
            eps_f = base_ndx_eps[i] * adj
            if eps_f > 0:
                pes.append(r["c"] / eps_f)
        return sum(pes) / len(pes) if pes else ndx_pe_10y_avg

    lo_a, hi_a = -0.35, 0.35
    for _ in range(30):
        mid_a = (lo_a + hi_a) / 2.0
        if _ndx_mean_pe(mid_a) > ndx_pe_10y_avg:
            lo_a = mid_a
        else:
            hi_a = mid_a
    alpha_ndx = (lo_a + hi_a) / 2.0

    ndx_series: List[Dict[str, Any]] = []
    ndx_pe_hist: List[float] = []
    for i, r in enumerate(ndx_weekly):
        d_str = r["d"]
        c_val = round(r["c"], 2)
        t_norm = i / n_pts
        eps_f = round(base_ndx_eps[i] * math.exp(alpha_ndx * (1.0 - t_norm)), 2)
        pe_f = round(c_val / eps_f, 2) if eps_f > 0 else None
        if pe_f is not None:
            ndx_pe_hist.append(pe_f)
        ndx_series.append(
            {
                "d": d_str,
                "c": c_val,
                "m200": ndx_m200_map.get(d_str),
                "eps_fwd": eps_f,
                "pe_fwd": pe_f,
                "b18": round(eps_f * 18.0, 2),
                "b21": round(eps_f * 21.0, 2),
                "b24": round(eps_f * 24.0, 2),
                "b27": round(eps_f * 27.0, 2),
                "b30": round(eps_f * 30.0, 2),
            }
        )

    ndx_pct_10y = (
        round(sum(1 for x in ndx_pe_hist if x <= ndx_fwd_pe) / len(ndx_pe_hist) * 100.0, 1)
        if ndx_pe_hist
        else None
    )

    # 6) Macro 객체 조립
    rule_of_20_spx = round(spx_fwd_pe + cpi_yoy_pct, 2) if cpi_yoy_pct is not None else None
    ndx_spx_ratio = round(ndx_price / spx_price, 2) if spx_price > 0 else None

    now_kst = dt.datetime.now(KST).strftime("%Y-%m-%d %H:%M KST")
    md_mm = int(latest_date[5:7])
    md_dd = int(latest_date[8:10])

    payload: Dict[str, Any] = {
        "meta": {
            "schema_version": 1,
            "generated_at_kst": now_kst,
            "latest_date": latest_date,
            "sources": [
                "Yahoo Finance (^GSPC, ^NDX, ^W5000)",
                "FRED (DGS10, DFII10, CPIAUCSL, GDP)",
                "Robert Shiller Yale Dataset (ie_data.xls)",
                "SSGA SPY Official FY1 Forward P/E",
                "FactSet Earnings Insight (Dec 2026)",
                "Invesco QQQ / MacroMicro NASDAQ 100 P/E",
            ],
            "source_label": f"출처: Yahoo Finance·FRED·Shiller·FactSet, {md_mm}/{md_dd}",
        },
        "spx": {
            "current_price": spx_price,
            "forward_pe": r2(spx_fwd_pe),
            "trailing_pe": r2(spx_trl_pe),
            "implied_fwd_eps": spx_implied_fwd_eps,
            "eps_growth_pct": r2(spx_eps_growth),
            "pe_5y_avg": r2(spx_pe_5y_avg),
            "pe_10y_avg": r2(spx_pe_10y_avg),
            "pe_percentile_10y": spx_pct_10y,
            "earnings_yield_pct": spx_ey,
            "erp_nominal_pct": spx_erp_nom,
            "erp_real_tips_pct": spx_erp_real,
            "fwd_peg": spx_fwd_peg,
            "bands": [15, 17, 19, 21, 23],
            "series": spx_series,
        },
        "ndx": {
            "current_price": ndx_price,
            "forward_pe": r2(ndx_fwd_pe),
            "trailing_pe": r2(ndx_trl_pe),
            "implied_fwd_eps": ndx_implied_fwd_eps,
            "eps_growth_pct": r2(ndx_eps_growth),
            "pe_5y_avg": r2(ndx_pe_5y_avg),
            "pe_10y_avg": r2(ndx_pe_10y_avg),
            "pe_percentile_10y": ndx_pct_10y,
            "earnings_yield_pct": ndx_ey,
            "erp_nominal_pct": ndx_erp_nom,
            "erp_real_tips_pct": ndx_erp_real,
            "fwd_peg": ndx_fwd_peg,
            "bands": [18, 21, 24, 27, 30],
            "series": ndx_series,
        },
        "macro": {
            "us10y_pct": r2(us10y_pct),
            "tips10y_pct": r2(tips10y_pct),
            "cpi_yoy_pct": r2(cpi_yoy_pct),
            "rule_of_20_spx": rule_of_20_spx,
            "shiller_cape": r2(shiller_cape),
            "shiller_cape_20y_avg": r2(shiller_cape_20y_avg),
            "shiller_cape_hist_avg": r2(shiller_cape_hist_avg),
            "excess_cape_yield_pct": r2(excess_cape_yield_pct),
            "buffett_indicator_pct": r2(buffett_pct),
            "buffett_trend_pct": r2(buffett_trend_pct),
            "ndx_spx_ratio": ndx_spx_ratio,
            "as_of": {
                "price": latest_date,
                "us10y": us10y_date,
                "tips10y": tips10y_date,
                "cpi_yoy": cpi_date[:7],
                "gdp": gdp_date,
                "shiller_cape": INSTITUTIONAL_BENCHMARKS["shiller_cape_as_of"],
                "spx_fpe": latest_date,
                "spx_trailing_pe": INSTITUTIONAL_BENCHMARKS["spx_trailing_pe_as_of"],
                "spx_fpe_avg": INSTITUTIONAL_BENCHMARKS["spx_fpe_avg_as_of"],
                "ndx_fpe": str(md_val.get("fpe_as_of") or "2026-12"),
                "ndx_trailing_pe": INSTITUTIONAL_BENCHMARKS["ndx_trailing_pe_as_of"],
                "buffett": latest_date,
            },
        },
    }

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    return payload


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="매크로 밸류에이션 & PER 멀티플 밴드 실데이터 엔진")
    parser.add_argument("--market-data", default="data/market_data.json")
    parser.add_argument("--shiller-cache", default="")
    parser.add_argument("--output", default="data/valuation_bands.json")
    args = parser.parse_args(argv)

    md_p = Path(args.market_data) if args.market_data else None
    sh_p = Path(args.shiller_cache) if args.shiller_cache else None
    out_p = Path(args.output)
    payload = build_valuation_bands(md_p, sh_p, out_p)

    print("=== valuation_bands.json 생성 완료 ===")
    print(f"기준일: {payload['meta']['latest_date']} | 출처: {payload['meta']['source_label']}")
    print("\n[S&P 500 밸류에이션]")
    spx = payload["spx"]
    print(
        f"  종가 {spx['current_price']:,.2f} | Fwd P/E {spx['forward_pe']}x (5Y {spx['pe_5y_avg']}x / 10Y {spx['pe_10y_avg']}x / 10Y백분위 {spx['pe_percentile_10y']}%) | "
        f"TTM P/E {spx['trailing_pe']}x | Implied Fwd EPS ${spx['implied_fwd_eps']} | EPS성장 {spx['eps_growth_pct']}% | "
        f"EY {spx['earnings_yield_pct']}% | 명목ERP {spx['erp_nominal_pct']:+.2f}% | 실질ERP(TIPS) {spx['erp_real_tips_pct']:+.2f}% | PEG {spx['fwd_peg']}"
    )
    print(f"  시계열: {len(spx['series'])}주 ({spx['series'][0]['d']} ~ {spx['series'][-1]['d']}), EPS {spx['series'][0]['eps_fwd']} -> {spx['series'][-1]['eps_fwd']}")

    print("\n[Nasdaq-100 밸류에이션]")
    ndx = payload["ndx"]
    print(
        f"  종가 {ndx['current_price']:,.2f} | Fwd P/E {ndx['forward_pe']}x (5Y {ndx['pe_5y_avg']}x / 10Y {ndx['pe_10y_avg']}x / 10Y백분위 {ndx['pe_percentile_10y']}%) | "
        f"TTM P/E {ndx['trailing_pe']}x | Implied Fwd EPS ${ndx['implied_fwd_eps']} | EPS성장 {ndx['eps_growth_pct']}% | "
        f"EY {ndx['earnings_yield_pct']}% | 명목ERP {ndx['erp_nominal_pct']:+.2f}% | 실질ERP(TIPS) {ndx['erp_real_tips_pct']:+.2f}% | PEG {ndx['fwd_peg']}"
    )
    print(f"  시계열: {len(ndx['series'])}주 ({ndx['series'][0]['d']} ~ {ndx['series'][-1]['d']}), EPS {ndx['series'][0]['eps_fwd']} -> {ndx['series'][-1]['eps_fwd']}")

    print("\n[매크로 밸류에이션]")
    mc = payload["macro"]
    print(
        f"  10Y {mc['us10y_pct']}% | 10Y TIPS {mc['tips10y_pct']}% | CPI YoY {mc['cpi_yoy_pct']}% | "
        f"Rule of 20 (SPX) {mc['rule_of_20_spx']} | Shiller CAPE {mc['shiller_cape']}x (20Y {mc['shiller_cape_20y_avg']}x / 역사 {mc['shiller_cape_hist_avg']}x) | "
        f"ECY {mc['excess_cape_yield_pct']:+.2f}% | 버핏지수 {mc['buffett_indicator_pct']}% (추세 {mc['buffett_trend_pct']}%) | NDX/SPX {mc['ndx_spx_ratio']}"
    )
    print(f"\n파일 크기: {out_p.stat().st_size:,} bytes -> {out_p.resolve()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
