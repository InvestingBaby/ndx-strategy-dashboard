#!/usr/bin/env python3
"""
NASDAQ 100 (^NDX) Master Indicator & 8-Stage Portfolio Dashboard Updater
- Fetches 6 years of daily OHLC for ^NDX and ^VIX from Yahoo Finance
- Computes 120 MA, 200 MA, disparity %, and 14-day Wilder RSI
- Merges CNN Fear & Greed Index (official endpoint + historical archive mirror)
- Preserves/merges optional Put/Call Ratio, FINRA Margin Debt, P/E, and Forward P/E
- Implements the user's exact 104-week (730-day) LET peak/drawdown formula
- Fails safely without overwriting existing data/market_data.json on API error
"""

import csv
import io
import json
import os
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import requests

TICKER = os.environ.get("NASDAQ_TICKER", "^NDX").strip()
TICKER_NAMES = {
    "^NDX": "NASDAQ 100",
    "^IXIC": "NASDAQ Composite",
}
TICKER_NAME = TICKER_NAMES.get(TICKER, TICKER)

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
OUTPUT_PATH = DATA_DIR / "market_data.json"

DEFAULT_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
USER_AGENT = os.environ.get("HTTP_USER_AGENT", DEFAULT_UA)

CNN_FG_URL = "https://production.dataviz.cnn.io/index/fearandgreed/graphdata/2021-01-01"
ARCHIVE_FG_CSV_URL = (
    "https://raw.githubusercontent.com/whit3rabbit/fear-greed-data/main/fear-greed.csv"
)

KST = timezone(timedelta(hours=9))

# Verified baseline monthly FINRA Margin Debt ($ Billions) from YCharts / FINRA / MarketStryder
VERIFIED_MARGIN_DEBT_B: Dict[str, float] = {
    "2024-10": 815.37,
    "2024-11": 890.85,
    "2024-12": 899.17,
    "2025-01": 937.25,
    "2025-02": 918.14,
    "2025-03": 880.32,
    "2025-04": 850.56,
    "2025-05": 920.96,
    "2025-06": 1008.00,
    "2025-07": 1023.00,
    "2025-08": 1060.00,
    "2025-09": 1126.00,
    "2025-10": 1184.00,
    "2025-11": 1214.00,
    "2025-12": 1226.00,
    "2026-01": 1279.00,
    "2026-02": 1253.00,
    "2026-03": 1221.00,
    "2026-04": 1304.00,
    "2026-05": 1416.00,
    "2026-06": 1502.00,
    "2026-07": 1417.23,
    "2026-08": 1453.83,
    "2026-09": 1480.05,
    "2026-10": 1448.36,
    "2026-11": 1360.71,
}

# Verified baseline CBOE Equity Put/Call Ratio (YCharts / Cboe)
VERIFIED_PCR: Dict[str, float] = {
    "2026-11-10": 0.77,
    "2026-11-11": 0.59,
    "2026-11-12": 0.72,
    "2026-11-13": 0.63,
    "2026-11-16": 0.73,
    "2026-11-17": 0.71,
    "2026-11-18": 0.72,
    "2026-11-19": 0.62,
    "2026-11-20": 0.77,
    "2026-11-23": 0.55,
    "2026-11-24": 0.57,
    "2026-11-25": 0.64,
    "2026-11-27": 0.58,
    "2026-11-30": 0.57,
    "2026-12-01": 0.56,
    "2026-12-02": 0.55,
    "2026-12-03": 0.47,
    "2026-12-04": 0.64,
    "2026-12-07": 0.60,
    "2026-12-08": 0.61,
    "2026-12-09": 0.62,
    "2026-12-10": 0.63,
    "2026-12-11": 0.58,
    "2026-12-14": 0.67,
    "2026-12-15": 0.66,
}

# Verified baseline Forward P/E (MacroMicro NASDAQ 100 Forward PE, Dec 2026)
DEFAULT_VALUATION = {
    "pe_trailing": None,
    "fpe_forward": 25.22,
    "fpe_ma24m": 25.36,
    "fpe_source": "MacroMicro NASDAQ 100 FPE (2026-12)",
}

# Bottom table from user's sheet: 나스닥 전고점대비 8단계 매수전략
STRATEGY_STAGES = [
    {"stage": -4, "drop": -0.30, "stock": 30, "bond": 0, "lev2x": 70},
    {"stage": -3, "drop": -0.20, "stock": 70, "bond": 0, "lev2x": 30},
    {"stage": -2, "drop": -0.12, "stock": 70, "bond": 30, "lev2x": 0},
    {"stage": -1, "drop": -0.08, "stock": 60, "bond": 40, "lev2x": 0},
    {"stage": 0, "drop": 0.00, "stock": 50, "bond": 50, "lev2x": 0},
    {"stage": 1, "drop": 0.08, "stock": 80, "bond": 20, "lev2x": 0},
    {"stage": 2, "drop": 0.12, "stock": 60, "bond": 40, "lev2x": 0},
    {"stage": 3, "drop": 0.15, "stock": 40, "bond": 60, "lev2x": 0},
]


def classify_fg(score: Optional[float]) -> Tuple[str, str]:
    if score is None:
        return "데이터 없음", "unknown"
    if score < 25:
        return "극단적 공포", "extreme_fear"
    if score < 45:
        return "공포", "fear"
    if score <= 55:
        return "중립", "neutral"
    if score < 75:
        return "탐욕", "greed"
    return "극단적 탐욕", "extreme_greed"


def fetch_yahoo_ohlc(symbol: str, range_str: str = "6y") -> List[dict]:
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{requests.utils.quote(symbol)}"
        f"?range={range_str}&interval=1d"
    )
    headers = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    resp = requests.get(url, headers=headers, timeout=20)
    resp.raise_for_status()
    payload = resp.json()
    results = payload.get("chart", {}).get("result")
    if not results:
        raise ValueError(f"Yahoo Finance returned empty result for {symbol}")

    res = results[0]
    timestamps = res.get("timestamp", [])
    q = res.get("indicators", {}).get("quote", [{}])[0]
    opens = q.get("open", [])
    highs = q.get("high", [])
    lows = q.get("low", [])
    closes = q.get("close", [])

    by_date: Dict[str, dict] = {}
    for ts, o, h, l, c in zip(timestamps, opens, highs, lows, closes):
        if ts is None or c is None:
            continue
        dt = datetime.fromtimestamp(ts, tz=timezone.utc).strftime("%Y-%m-%d")
        c_val = round(float(c), 2)
        by_date[dt] = {
            "d": dt,
            "o": round(float(o), 2) if o is not None else c_val,
            "h": round(float(h), 2) if h is not None else c_val,
            "l": round(float(l), 2) if l is not None else c_val,
            "c": c_val,
        }
    rows = [by_date[k] for k in sorted(by_date.keys())]
    if len(rows) < 250:
        raise ValueError(f"Insufficient rows for {symbol}: {len(rows)}")
    return rows


def compute_rsi_wilder(closes: List[float], period: int = 14) -> List[Optional[float]]:
    n = len(closes)
    rsis: List[Optional[float]] = [None] * n
    if n <= period:
        return rsis

    gains = [0.0] * n
    losses = [0.0] * n
    for i in range(1, n):
        diff = closes[i] - closes[i - 1]
        if diff > 0:
            gains[i] = diff
        else:
            losses[i] = -diff

    avg_gain = sum(gains[1 : period + 1]) / period
    avg_loss = sum(losses[1 : period + 1]) / period
    if avg_loss == 0:
        rsis[period] = 100.0
    else:
        rsis[period] = round(100.0 - (100.0 / (1.0 + avg_gain / avg_loss)), 2)

    for i in range(period + 1, n):
        avg_gain = (avg_gain * (period - 1) + gains[i]) / period
        avg_loss = (avg_loss * (period - 1) + losses[i]) / period
        if avg_loss == 0:
            rsis[i] = 100.0
        else:
            rsis[i] = round(100.0 - (100.0 / (1.0 + avg_gain / avg_loss)), 2)
    return rsis


def fetch_fg_from_archive() -> Dict[str, float]:
    headers = {"User-Agent": USER_AGENT, "Accept": "text/csv,text/plain,*/*"}
    resp = requests.get(ARCHIVE_FG_CSV_URL, headers=headers, timeout=25)
    resp.raise_for_status()
    fg_map: Dict[str, float] = {}
    reader = csv.DictReader(io.StringIO(resp.text))
    for row in reader:
        dt = (row.get("Date") or "").strip()
        val = (row.get("Fear Greed") or "").strip()
        if not dt or not val:
            continue
        try:
            fg_map[dt] = round(float(val), 2)
        except ValueError:
            continue
    return fg_map


def fetch_fg_and_pcr_from_cnn() -> Tuple[Dict[str, float], Dict[str, float]]:
    headers = {
        "User-Agent": USER_AGENT,
        "Accept": "application/json, text/plain, */*",
        "Referer": "https://edition.cnn.com/",
        "Origin": "https://edition.cnn.com",
    }
    resp = requests.get(CNN_FG_URL, headers=headers, timeout=20)
    resp.raise_for_status()
    payload = resp.json()

    fg_map: Dict[str, float] = {}
    for pt in payload.get("fear_and_greed_historical", {}).get("data", []):
        x_ms, y_val = pt.get("x"), pt.get("y")
        if x_ms is None or y_val is None:
            continue
        dt = datetime.fromtimestamp(x_ms / 1000.0, tz=timezone.utc).strftime("%Y-%m-%d")
        fg_map[dt] = round(float(y_val), 2)

    latest_fg = payload.get("fear_and_greed", {})
    if latest_fg.get("score") is not None and latest_fg.get("timestamp"):
        ts_str = str(latest_fg["timestamp"])[:10]
        if len(ts_str) == 10 and ts_str[4] == "-":
            fg_map[ts_str] = round(float(latest_fg["score"]), 2)

    pcr_map: Dict[str, float] = {}
    for pt in payload.get("put_call_options", {}).get("data", []):
        x_ms, y_val = pt.get("x"), pt.get("y")
        if x_ms is None or y_val is None:
            continue
        dt = datetime.fromtimestamp(x_ms / 1000.0, tz=timezone.utc).strftime("%Y-%m-%d")
        pcr_map[dt] = round(float(y_val), 3)

    return fg_map, pcr_map


def load_existing_json(path: Path) -> Tuple[Dict[str, float], Dict[str, float], Dict[str, float], dict]:
    if not path.exists():
        return {}, {}, {}, {}
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
        fg, pcr, md = {}, {}, {}
        for row in raw.get("series", []):
            d = row.get("d")
            if not d:
                continue
            if row.get("fg") is not None:
                fg[d] = float(row["fg"])
            if row.get("pcr") is not None:
                pcr[d] = float(row["pcr"])
        for m in raw.get("margin_debt_monthly", []):
            if m.get("month") and m.get("value_b") is not None:
                md[m["month"]] = float(m["value_b"])
        return fg, pcr, md, raw.get("valuation", {})
    except Exception as exc:
        print(f"[WARN] Could not parse existing {path}: {exc}", file=sys.stderr)
        return {}, {}, {}, {}


def compute_peak_info_730d(rows: List[dict], threshold: float = 0.12) -> dict:
    """
    Exact Python port of user's Google Sheets LET formula:
    - Uses last 730 calendar days of NDX (High, Low, Close)
    - Computes running max of High (runMax)
    - Finds dates where (runMax - Low) / runMax >= threshold
    - If none: uses date of overall max High
    - Else: lastDropDay = latest such date, targetLow = Low on lastDropDay
            peakDate = latest date <= lastDropDay where High >= targetLow * (1 + threshold)
    """
    if not rows:
        return {}
    latest_dt = datetime.strptime(rows[-1]["d"], "%Y-%m-%d")
    cutoff = (latest_dt - timedelta(days=730)).strftime("%Y-%m-%d")
    win = [r for r in rows if r["d"] >= cutoff]
    if not win:
        win = rows[-504:]

    run_max = 0.0
    drop_days = []
    max_high = -1.0
    max_high_row = win[-1]

    for r in win:
        h, l = r["h"], r["l"]
        run_max = max(run_max, h)
        if h > max_high:
            max_high = h
            max_high_row = r
        if run_max > 0 and (run_max - l) / run_max >= threshold:
            drop_days.append(r)

    if not drop_days:
        peak_row = max_high_row
    else:
        last_drop = drop_days[-1]
        target_low = last_drop["l"]
        candidates = [
            r for r in win if r["d"] <= last_drop["d"] and r["h"] >= target_low * (1.0 + threshold)
        ]
        peak_row = candidates[-1] if candidates else max_high_row

    # Also compute overall 104-week (730d) high for reference
    latest_close = rows[-1]["c"]
    dd_from_peak = round((latest_close / peak_row["h"] - 1.0) * 100.0, 2)
    dd_from_104w = round((latest_close / max_high_row["h"] - 1.0) * 100.0, 2)

    return {
        "threshold_pct": round(threshold * 100, 1),
        "peak_date": peak_row["d"],
        "peak_high": peak_row["h"],
        "drawdown_pct": dd_from_peak,
        "high_104w_date": max_high_row["d"],
        "high_104w": max_high_row["h"],
        "drawdown_104w_pct": dd_from_104w,
    }


def build_dataset() -> dict:
    ndx_rows = fetch_yahoo_ohlc(TICKER, "6y")
    vix_rows = fetch_yahoo_ohlc("^VIX", "6y")
    vix_map = {r["d"]: r["c"] for r in vix_rows}

    fg_map, pcr_map, md_map, old_val = load_existing_json(OUTPUT_PATH)
    # Seed verified baselines
    pcr_merged = {**VERIFIED_PCR, **pcr_map}
    md_merged = {**VERIFIED_MARGIN_DEBT_B, **md_map}
    sources = ["Yahoo Finance ^NDX & ^VIX"]

    try:
        arch_fg = fetch_fg_from_archive()
        if arch_fg:
            fg_map.update(arch_fg)
            sources.append("CNN F&G Archive")
    except Exception as exc:
        print(f"[WARN] Archive F&G fetch skipped: {exc}", file=sys.stderr)

    try:
        cnn_fg, cnn_pcr = fetch_fg_and_pcr_from_cnn()
        if cnn_fg:
            fg_map.update(cnn_fg)
            sources.append("CNN Live API")
        if cnn_pcr:
            pcr_merged.update(cnn_pcr)
            sources.append("CNN Put/Call")
    except Exception as exc:
        print(f"[WARN] Direct CNN API fetch skipped: {exc}", file=sys.stderr)

    closes = [r["c"] for r in ndx_rows]
    rsis = compute_rsi_wilder(closes, 14)

    fg_dates = sorted(fg_map.keys())
    fg_idx = 0
    last_fg_date, last_fg_val = None, None

    md_months = sorted(md_merged.keys())

    series = []
    for i, r in enumerate(ndx_rows):
        dt, c = r["d"], r["c"]
        ma120 = round(sum(closes[i - 119 : i + 1]) / 120.0, 2) if i >= 119 else None
        ma200 = round(sum(closes[i - 199 : i + 1]) / 200.0, 2) if i >= 199 else None
        disp120 = round((c / ma120 - 1.0) * 100.0, 2) if ma120 else None
        disp200 = round((c / ma200 - 1.0) * 100.0, 2) if ma200 else None

        while fg_idx < len(fg_dates) and fg_dates[fg_idx] <= dt:
            last_fg_date = fg_dates[fg_idx]
            last_fg_val = fg_map[last_fg_date]
            fg_idx += 1

        fg_val = None
        if dt in fg_map:
            fg_val = fg_map[dt]
        elif last_fg_date is not None and last_fg_val is not None:
            gap = (datetime.strptime(dt, "%Y-%m-%d") - datetime.strptime(last_fg_date, "%Y-%m-%d")).days
            if 0 <= gap <= 3:
                fg_val = last_fg_val

        ym = dt[:7]
        md_val = None
        for m in reversed(md_months):
            if m <= ym:
                md_val = round(md_merged[m], 2)
                break

        series.append(
            {
                "d": dt,
                "o": r["o"],
                "h": r["h"],
                "l": r["l"],
                "c": c,
                "m120": ma120,
                "m200": ma200,
                "d120": disp120,
                "d200": disp200,
                "rsi": rsis[i],
                "vix": vix_map.get(dt),
                "fg": fg_val,
                "pcr": pcr_merged.get(dt),
                "md": md_val,
            }
        )

    clean_series = [row for row in series if row["m200"] is not None]
    if len(clean_series) > 1300:
        clean_series = clean_series[-1300:]

    latest = clean_series[-1]
    prev = clean_series[-2]
    change_pct = round((latest["c"] / prev["c"] - 1.0) * 100.0, 2) if prev["c"] else 0.0

    fg_valid = [r for r in clean_series if r["fg"] is not None]
    fg_latest = fg_valid[-1]["fg"] if fg_valid else None
    fg_prev = fg_valid[-2]["fg"] if len(fg_valid) >= 2 else None
    fg_diff = round(fg_latest - fg_prev, 2) if fg_latest is not None and fg_prev is not None else 0.0
    fg_label, fg_zone = classify_fg(fg_latest)

    vix_valid = [r for r in clean_series if r["vix"] is not None]
    vix_latest = vix_valid[-1]["vix"] if vix_valid else None

    pcr_valid = [r for r in clean_series if r["pcr"] is not None]
    pcr_latest = pcr_valid[-1]["pcr"] if pcr_valid else None

    # Margin Debt YoY calculation
    md_list = [{"month": m, "value_b": md_merged[m]} for m in sorted(md_merged.keys())]
    md_latest = md_list[-1] if md_list else None
    md_yoy_pct = None
    md_mom_pct = None
    if len(md_list) >= 2:
        md_mom_pct = round((md_list[-1]["value_b"] / md_list[-2]["value_b"] - 1.0) * 100.0, 2)
    if md_latest:
        y_prev = f"{int(md_latest['month'][:4]) - 1}{md_latest['month'][4:]}"
        if y_prev in md_merged:
            md_yoy_pct = round((md_latest["value_b"] / md_merged[y_prev] - 1.0) * 100.0, 2)

    peak_info = compute_peak_info_730d(clean_series, threshold=0.12)
    valuation = {**DEFAULT_VALUATION, **(old_val or {})}

    now_kst = datetime.now(KST).strftime("%Y-%m-%d %H:%M KST")

    return {
        "meta": {
            "ticker": TICKER,
            "ticker_name": TICKER_NAME,
            "updated_at_kst": now_kst,
            "latest_date": latest["d"],
            "sources": sources,
            "total_records": len(clean_series),
        },
        "latest": {
            "date": latest["d"],
            "close": latest["c"],
            "change_pct": change_pct,
            "ma120": latest["m120"],
            "ma200": latest["m200"],
            "disp120": latest["d120"],
            "disp200": latest["d200"],
            "rsi": latest["rsi"],
            "vix": vix_latest,
            "fg": fg_latest,
            "fg_diff": fg_diff,
            "fg_label": fg_label,
            "fg_zone": fg_zone,
            "pcr": pcr_latest,
            "md_month": md_latest["month"] if md_latest else None,
            "md_b": md_latest["value_b"] if md_latest else None,
            "md_mom_pct": md_mom_pct,
            "md_yoy_pct": md_yoy_pct,
        },
        "peak_info": peak_info,
        "valuation": valuation,
        "strategy_stages": STRATEGY_STAGES,
        "margin_debt_monthly": md_list,
        "series": clean_series,
    }


def main() -> int:
    try:
        dataset = build_dataset()
    except Exception as exc:
        print(f"[ERROR] Update failed; preserving existing {OUTPUT_PATH}: {exc}", file=sys.stderr)
        return 1

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp_path = OUTPUT_PATH.with_suffix(".json.tmp")
    tmp_path.write_text(json.dumps(dataset, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp_path.replace(OUTPUT_PATH)

    l = dataset["latest"]
    p = dataset["peak_info"]
    print(
        f"[OK] {dataset['meta']['ticker']} ({l['date']}): {l['close']:,.2f} ({l['change_pct']:+.2f}%) | "
        f"120MA: {l['ma120']:,.2f} ({l['disp120']:+.2f}%) | 200MA: {l['ma200']:,.2f} ({l['disp200']:+.2f}%) | "
        f"RSI: {l['rsi']} | VIX: {l['vix']} | F&G: {l['fg']} ({l['fg_label']}) | PCR: {l['pcr']} | "
        f"MD: ${l['md_b']}B ({l['md_yoy_pct']:+.2f}% YoY) | "
        f"104w High: {p['high_104w']:,.2f} ({p['high_104w_date']}, {p['drawdown_104w_pct']:+.2f}%) | "
        f"Rows: {dataset['meta']['total_records']}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
