#!/usr/bin/env python3
"""
재테크베이비 | 나스닥 시장 온도계 - 데이터 업데이트 스크립트 (schema v2)

생성 파일
- data/market_data.json : 최근 5년 차트·카드용 데이터 (기존 v1 스키마 하위 호환 + 신규 필드)
- data/backtest.json    : 1985년~ 전체 일봉으로 미리 계산한 "지금 같은 날 샀다면?" 백테스트

데이터 소스 (API 키 불필요)
- Yahoo Finance chart API : ^NDX (1985~), ^VIX (1990~) 일봉
- CNN Fear & Greed graphdata : 공포탐욕지수, 풋/콜 비율, 세부 7개 지표
- CNN 공탐 아카이브 CSV (2011~, 커뮤니티 미러)
- FRED fredgraph.csv : BAMLH0A0HYM2(미 하이일드 스프레드), DGS10(미 10년물)
- data/manual_inputs.json : 무료 API가 없는 값(Forward P/E, 월별 마진 뎁트, PCR 기준값). 운영자가 직접 갱신

안전장치
- 나스닥 데이터를 못 받으면 종료코드 1로 끝나고 기존 파일을 그대로 둔다.
- 보조 소스가 실패하면 기존 JSON에 있던 값을 이어 쓰고 stale 표시만 한다. 값을 지어내지 않는다.
- 파일은 임시 파일에 쓴 뒤 교체한다(원자적 쓰기).
"""

import csv
import io
import json
import math
import os
import sys
import time
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import requests

# ----------------------------------------------------------------------------
# 설정
# ----------------------------------------------------------------------------
TICKER = os.environ.get("NASDAQ_TICKER", "^NDX").strip()
TICKER_NAMES = {"^NDX": "NASDAQ 100", "^IXIC": "NASDAQ Composite"}
TICKER_NAME = TICKER_NAMES.get(TICKER, TICKER)

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
OUTPUT_PATH = DATA_DIR / "market_data.json"
BACKTEST_PATH = DATA_DIR / "backtest.json"
MANUAL_PATH = DATA_DIR / "manual_inputs.json"

USER_AGENT = os.environ.get(
    "HTTP_USER_AGENT",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
)
CNN_FG_URL = "https://production.dataviz.cnn.io/index/fearandgreed/graphdata/2021-01-01"
ARCHIVE_FG_CSV_URL = "https://raw.githubusercontent.com/whit3rabbit/fear-greed-data/main/fear-greed.csv"
FRED_CSV_URL = "https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}&cosd={start}"

KST = timezone(timedelta(hours=9))
SERIES_ROWS = 1260          # 화면 차트용 최근 약 5년
HORIZONS = [5, 10, 21, 63, 126, 252]
HORIZON_LABELS = {5: "1주", 10: "2주", 21: "1개월", 63: "3개월", 126: "6개월", 252: "1년"}
EPISODE_GAP = 20            # 조건 충족일 간격이 20거래일 이상이면 새 구간
SMALL_SAMPLE_EPISODES = 10  # 독립 구간 10개 미만이면 표본 적음
WINDOW_104W = 504           # 104주 ≈ 504거래일 (백테스트용 롤링 고점)

# 8단계 매수전략 (값 변경 금지)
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

CNN_COMPONENTS = [
    ("market_momentum_sp500", "주가 모멘텀"),
    ("stock_price_strength", "주가 강도"),
    ("stock_price_breadth", "시장 폭"),
    ("put_call_options", "풋/콜 옵션"),
    ("market_volatility_vix", "변동성(VIX)"),
    ("junk_bond_demand", "정크본드 수요"),
    ("safe_haven_demand", "안전자산 수요"),
]

# 지표별 '업데이트 지연' 판정 기준(일)
STALE_DAYS = {"daily": 7, "monthly": 75, "manual": 45}


def log(msg: str) -> None:
    print(msg, file=sys.stderr)


# ----------------------------------------------------------------------------
# HTTP (타임아웃 + 3회 재시도, 지수 백오프)
# ----------------------------------------------------------------------------
def http_get(url: str, headers: Optional[dict] = None, timeout: int = 25) -> requests.Response:
    h = {"User-Agent": USER_AGENT}
    if headers:
        h.update(headers)
    last_exc: Optional[Exception] = None
    for attempt in range(3):
        try:
            resp = requests.get(url, headers=h, timeout=timeout)
            resp.raise_for_status()
            return resp
        except Exception as exc:  # noqa: BLE001
            last_exc = exc
            wait = 2 ** (attempt + 1)
            log(f"[RETRY {attempt + 1}/3] {url[:80]} -> {exc} (wait {wait}s)")
            time.sleep(wait)
    raise RuntimeError(f"GET failed after 3 tries: {url[:80]} ({last_exc})")


# ----------------------------------------------------------------------------
# 데이터 수집
# ----------------------------------------------------------------------------
def fetch_yahoo_ohlc(symbol: str) -> List[dict]:
    now = int(time.time()) + 86400
    url = (
        f"https://query1.finance.yahoo.com/v8/finance/chart/{requests.utils.quote(symbol)}"
        f"?period1=0&period2={now}&interval=1d&includePrePost=false&events=div%2Csplit"
    )
    payload = http_get(url, {"Accept": "application/json"}).json()
    results = payload.get("chart", {}).get("result")
    if not results:
        raise ValueError(f"Yahoo returned empty result for {symbol}")
    res = results[0]
    ts = res.get("timestamp") or []
    q = (res.get("indicators", {}).get("quote") or [{}])[0]
    gmtoff = int(res.get("meta", {}).get("gmtoffset", -18000))
    by_date: Dict[str, dict] = {}
    for t, o, h, l, c in zip(ts, q.get("open", []), q.get("high", []), q.get("low", []), q.get("close", [])):
        if t is None or c is None:
            continue
        d = datetime.fromtimestamp(t + gmtoff, tz=timezone.utc).strftime("%Y-%m-%d")
        cv = round(float(c), 2)
        by_date[d] = {
            "d": d,
            "o": round(float(o), 2) if o is not None else cv,
            "h": round(float(h), 2) if h is not None else cv,
            "l": round(float(l), 2) if l is not None else cv,
            "c": cv,
        }
    rows = [by_date[k] for k in sorted(by_date)]
    if len(rows) < 500:
        raise ValueError(f"Insufficient rows for {symbol}: {len(rows)}")
    return rows


FRED_API_URL = ("https://api.stlouisfed.org/fred/series/observations"
                "?series_id={sid}&observation_start={start}&file_type=json&api_key={key}")
# 클라우드 IP에서 브라우저 흉내 UA는 차단·지연되는 경우가 있어 정직한 UA부터 시도
FRED_UA_VARIANTS = ["curl/8.5.0", f"python-requests/{requests.__version__}", USER_AGENT]


def _parse_fred_csv(text: str) -> Dict[str, float]:
    out: Dict[str, float] = {}
    reader = csv.reader(io.StringIO(text))
    next(reader, None)
    for row in reader:
        if len(row) < 2:
            continue
        try:
            out[row[0]] = float(row[1])
        except ValueError:
            continue
    return out


def fetch_fred(series_id: str, start: str = "2015-01-01") -> Tuple[Dict[str, float], str]:
    """FRED 시계열. 반환: (값, 사용 경로). 모든 경로 실패 시 RuntimeError."""
    errors: List[str] = []
    key = os.environ.get("FRED_API_KEY", "").strip()
    if key:  # 선택: GitHub Secrets에 FRED_API_KEY를 넣으면 공식 API 사용
        try:
            r = requests.get(FRED_API_URL.format(sid=series_id, start=start, key=key), timeout=(10, 30))
            r.raise_for_status()
            out = {o["date"]: float(o["value"]) for o in r.json().get("observations", [])
                   if o.get("value") not in (None, ".", "")}
            if out:
                return out, "api"
            errors.append("api: empty")
        except Exception as exc:  # noqa: BLE001
            errors.append(f"api: {type(exc).__name__}")
    url = FRED_CSV_URL.format(sid=series_id, start=start)
    for ua in FRED_UA_VARIANTS:
        try:
            r = requests.get(url, headers={"User-Agent": ua, "Accept": "text/csv,*/*"}, timeout=(10, 30))
            r.raise_for_status()
            out = _parse_fred_csv(r.text)
            if out:
                return out, f"csv[{ua.split('/')[0]}]"
            errors.append(f"csv[{ua[:12]}]: empty")
        except Exception as exc:  # noqa: BLE001
            errors.append(f"csv[{ua[:12]}]: {type(exc).__name__}")
            log(f"[RETRY] FRED {series_id} UA={ua[:20]} -> {type(exc).__name__}")
    raise RuntimeError(f"FRED {series_id} 실패: " + "; ".join(errors))


def fetch_yahoo_close(symbol: str) -> Dict[str, float]:
    return {r["d"]: r["c"] for r in fetch_yahoo_ohlc(symbol)}


def fetch_fg_archive() -> Dict[str, float]:
    text = http_get(ARCHIVE_FG_CSV_URL, {"Accept": "text/csv,text/plain,*/*"}).text
    out: Dict[str, float] = {}
    for row in csv.DictReader(io.StringIO(text)):
        d = (row.get("Date") or "").strip()
        v = (row.get("Fear Greed") or "").strip()
        if d and v:
            try:
                out[d] = round(float(v), 2)
            except ValueError:
                pass
    return out


def fetch_cnn() -> Tuple[Dict[str, float], Dict[str, float], Dict[str, dict], Optional[str]]:
    headers = {
        "Accept": "application/json, text/plain, */*",
        "Referer": "https://edition.cnn.com/",
        "Origin": "https://edition.cnn.com",
    }
    payload = http_get(CNN_FG_URL, headers).json()

    def series_map(key: str, nd: int) -> Dict[str, float]:
        m: Dict[str, float] = {}
        for pt in (payload.get(key) or {}).get("data", []) or []:
            x, y = pt.get("x"), pt.get("y")
            if x is None or y is None:
                continue
            d = datetime.fromtimestamp(x / 1000.0, tz=timezone.utc).strftime("%Y-%m-%d")
            m[d] = round(float(y), nd)
        return m

    fg_map = series_map("fear_and_greed_historical", 2)
    latest = payload.get("fear_and_greed") or {}
    as_of = None
    if latest.get("score") is not None and latest.get("timestamp"):
        as_of = str(latest["timestamp"])[:10]
        if len(as_of) == 10 and as_of[4] == "-":
            fg_map[as_of] = round(float(latest["score"]), 2)
    pcr_map = series_map("put_call_options", 3)

    comps: Dict[str, dict] = {}
    for key, label in CNN_COMPONENTS:
        c = payload.get(key) or {}
        if c.get("score") is None:
            continue
        comps[key] = {"label": label, "score": round(float(c["score"]), 1), "rating": c.get("rating")}
    return fg_map, pcr_map, comps, as_of


# ----------------------------------------------------------------------------
# 입력 파일
# ----------------------------------------------------------------------------
def load_manual() -> dict:
    if not MANUAL_PATH.exists():
        log(f"[WARN] {MANUAL_PATH} 없음 - 수동 입력값 없이 진행")
        return {}
    try:
        return json.loads(MANUAL_PATH.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] manual_inputs.json 파싱 실패: {exc}")
        return {}


def load_existing() -> dict:
    """기존 market_data.json에서 누적 시계열(fg, pcr, hy, t10)과 마지막 성공값을 읽는다."""
    out = {"fg": {}, "pcr": {}, "hy": {}, "t10": {}, "fg_components": None, "metrics": {}}
    if not OUTPUT_PATH.exists():
        return out
    try:
        raw = json.loads(OUTPUT_PATH.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] 기존 JSON 파싱 실패: {exc}")
        return out
    for r in raw.get("series", []):
        d = r.get("d")
        if not d:
            continue
        for k in ("fg", "pcr", "hy", "t10"):
            if r.get(k) is not None:
                out[k][d] = float(r[k])
    out["fg_components"] = raw.get("fg_components")
    out["metrics"] = raw.get("metrics", {})
    return out


# ----------------------------------------------------------------------------
# 지표 계산
# ----------------------------------------------------------------------------
def sma(values: List[float], n: int) -> List[Optional[float]]:
    out: List[Optional[float]] = [None] * len(values)
    s = 0.0
    for i, v in enumerate(values):
        s += v
        if i >= n:
            s -= values[i - n]
        if i >= n - 1:
            out[i] = s / n
    return out


def rsi_wilder(closes: List[float], period: int = 14) -> List[Optional[float]]:
    n = len(closes)
    out: List[Optional[float]] = [None] * n
    if n <= period:
        return out
    gains = [0.0] * n
    losses = [0.0] * n
    for i in range(1, n):
        diff = closes[i] - closes[i - 1]
        gains[i] = diff if diff > 0 else 0.0
        losses[i] = -diff if diff < 0 else 0.0
    ag = sum(gains[1 : period + 1]) / period
    al = sum(losses[1 : period + 1]) / period
    out[period] = 100.0 if al == 0 else 100.0 - 100.0 / (1.0 + ag / al)
    for i in range(period + 1, n):
        ag = (ag * (period - 1) + gains[i]) / period
        al = (al * (period - 1) + losses[i]) / period
        out[i] = 100.0 if al == 0 else 100.0 - 100.0 / (1.0 + ag / al)
    return out


def rolling_max(values: List[float], n: int) -> List[float]:
    from collections import deque

    out: List[float] = []
    dq: deque = deque()
    for i, v in enumerate(values):
        while dq and values[dq[-1]] <= v:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - n:
            dq.popleft()
        out.append(values[dq[0]])
    return out


def align_to_dates(dates: List[str], src: Dict[str, float], max_gap_days: int) -> List[Optional[float]]:
    """거래일 기준으로 정렬. 해당 날짜 값이 없으면 max_gap_days 이내의 직전 값만 사용."""
    keys = sorted(src)
    out: List[Optional[float]] = []
    j = 0
    last_d, last_v = None, None
    for d in dates:
        while j < len(keys) and keys[j] <= d:
            last_d, last_v = keys[j], src[keys[j]]
            j += 1
        if d in src:
            out.append(src[d])
        elif last_d is not None:
            gap = (datetime.strptime(d, "%Y-%m-%d") - datetime.strptime(last_d, "%Y-%m-%d")).days
            out.append(last_v if 0 <= gap <= max_gap_days else None)
        else:
            out.append(None)
    return out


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


def compute_peak_info_730d(rows: List[dict], threshold: float = 0.12) -> dict:
    """기존 Google Sheets LET 수식 이식(변경 금지)."""
    if not rows:
        return {}
    latest_dt = datetime.strptime(rows[-1]["d"], "%Y-%m-%d")
    cutoff = (latest_dt - timedelta(days=730)).strftime("%Y-%m-%d")
    win = [r for r in rows if r["d"] >= cutoff] or rows[-504:]
    run_max, max_high = 0.0, -1.0
    max_high_row = win[-1]
    drop_days = []
    for r in win:
        run_max = max(run_max, r["h"])
        if r["h"] > max_high:
            max_high, max_high_row = r["h"], r
        if run_max > 0 and (run_max - r["l"]) / run_max >= threshold:
            drop_days.append(r)
    if not drop_days:
        peak_row, last_drop = max_high_row, None
    else:
        last_drop = drop_days[-1]
        target_low = last_drop["l"]
        cands = [r for r in win if r["d"] <= last_drop["d"] and r["h"] >= target_low * (1.0 + threshold)]
        peak_row = cands[-1] if cands else max_high_row
    close = rows[-1]["c"]
    return {
        "threshold_pct": round(threshold * 100, 1),
        "peak_date": peak_row["d"],
        "peak_high": peak_row["h"],
        "drawdown_pct": round((close / peak_row["h"] - 1.0) * 100.0, 2),
        "last_drop_date": last_drop["d"] if last_drop else None,
        "last_drop_low": last_drop["l"] if last_drop else None,
        "high_104w_date": max_high_row["d"],
        "high_104w": max_high_row["h"],
        "drawdown_104w_pct": round((close / max_high_row["h"] - 1.0) * 100.0, 2),
    }


def detect_stage(dd_pct: float) -> int:
    if dd_pct <= -30:
        return -4
    if dd_pct <= -20:
        return -3
    if dd_pct <= -12:
        return -2
    if dd_pct <= -8:
        return -1
    if dd_pct < 8:
        return 0
    if dd_pct < 12:
        return 1
    if dd_pct < 15:
        return 2
    return 3


def pct_rank(hist: List[float], value: Optional[float]) -> Optional[float]:
    vals = [v for v in hist if v is not None and not math.isnan(v)]
    if value is None or not vals:
        return None
    below = sum(1 for v in vals if v < value)
    equal = sum(1 for v in vals if v == value)
    return round((below + 0.5 * equal) / len(vals) * 100.0, 1)


def r2(x: Optional[float], nd: int = 2) -> Optional[float]:
    return None if x is None or (isinstance(x, float) and math.isnan(x)) else round(x, nd)


def months_between(a: date, b: date) -> int:
    return (b.year - a.year) * 12 + (b.month - a.month)


def parse_asof(s: Optional[str]) -> Optional[date]:
    if not s:
        return None
    try:
        if len(s) == 7:
            return datetime.strptime(s + "-01", "%Y-%m-%d").date()
        return datetime.strptime(s[:10], "%Y-%m-%d").date()
    except ValueError:
        return None


def metric(value, source: str, as_of: Optional[str], kind: str, today: date) -> dict:
    d = parse_asof(as_of)
    stale = True if d is None else (today - d).days > STALE_DAYS[kind]
    return {"value": value, "source": source, "as_of": as_of, "stale": stale}


def next_update_kst(now: datetime) -> str:
    """다음 예약 실행: KST 월~토 07:30"""
    cand = now.replace(hour=7, minute=30, second=0, microsecond=0)
    if cand <= now:
        cand += timedelta(days=1)
    while cand.weekday() == 6:  # 일요일 제외
        cand += timedelta(days=1)
    return cand.strftime("%Y-%m-%d %H:%M KST")


# ----------------------------------------------------------------------------
# 백테스트
# ----------------------------------------------------------------------------
def episodes_of(idx: List[int]) -> List[List[int]]:
    eps: List[List[int]] = []
    for i in idx:
        if not eps or i - eps[-1][-1] >= EPISODE_GAP:
            eps.append([i])
        else:
            eps[-1].append(i)
    return eps


def percentile(sorted_vals: List[float], q: float) -> Optional[float]:
    if not sorted_vals:
        return None
    k = (len(sorted_vals) - 1) * q
    f, c = math.floor(k), math.ceil(k)
    if f == c:
        return sorted_vals[int(k)]
    return sorted_vals[f] + (sorted_vals[c] - sorted_vals[f]) * (k - f)


def stats_for(mask_idx: List[int], fwd: Dict[int, List[Optional[float]]]) -> dict:
    out = {}
    for h in HORIZONS:
        vals = [fwd[h][i] for i in mask_idx if fwd[h][i] is not None]
        if not vals:
            out[str(h)] = {"avg": None, "win": None, "p10": None, "n": 0}
            continue
        sv = sorted(vals)
        out[str(h)] = {
            "avg": round(sum(vals) / len(vals) * 100, 2),
            "win": round(sum(1 for v in vals if v > 0) / len(vals) * 100, 1),
            "p10": round(percentile(sv, 0.10) * 100, 2),
            "n": len(vals),
        }
    return out


def baseline_for(avail_idx: List[int], fwd: Dict[int, List[Optional[float]]]) -> dict:
    out = {}
    for h in HORIZONS:
        vals = [fwd[h][i] for i in avail_idx if fwd[h][i] is not None]
        out[str(h)] = round(sum(vals) / len(vals) * 100, 2) if vals else None
    return out


def build_backtest(dates, close, fg, rsi, dd, below200, fwd, cur) -> dict:
    n = len(dates)
    has = {
        "fg": [fg[i] is not None for i in range(n)],
        "rsi": [rsi[i] is not None for i in range(n)],
        "dd": [dd[i] is not None for i in range(n)],
        "ma": [below200[i] is not None for i in range(n)],
    }
    cur_zone = classify_fg(cur["fg"])[1]
    cond_fn = {
        "fg": lambda i: classify_fg(fg[i])[1] == cur_zone,
        "rsi": lambda i: cur["rsi"] is not None and rsi[i] <= cur["rsi"],
        "dd": lambda i: cur["dd"] is not None and dd[i] <= cur["dd"],
        "ma": lambda i: bool(below200[i]),
    }
    cond_label = {
        "fg": f"공탐 '{classify_fg(cur['fg'])[0]}' 구간",
        "rsi": f"RSI ≤ {cur['rsi']:.1f}" if cur["rsi"] is not None else "RSI",
        "dd": f"104주 고점 대비 ≤ {cur['dd']:.1f}%" if cur["dd"] is not None else "낙폭",
        "ma": "200일선 아래",
    }
    keys = ["fg", "rsi", "dd", "ma"]
    combos = {}
    for m in range(1, 16):
        sel = [k for b, k in enumerate(keys) if m & (1 << b)]
        if "fg" in sel and cur["fg"] is None:
            continue
        avail = [i for i in range(n) if all(has[k][i] for k in sel)]
        hit = [i for i in avail if all(cond_fn[k](i) for k in sel)]
        eps = episodes_of(hit)
        combos["+".join(sel)] = {
            "label": " & ".join(cond_label[k] for k in sel),
            "period_start": dates[avail[0]] if avail else None,
            "n_days": len(hit),
            "n_episodes": len(eps),
            "small_sample": len(eps) < SMALL_SAMPLE_EPISODES,
            "stats": stats_for(hit, fwd),
            "baseline": baseline_for(avail, fwd),
            "recent_episodes": [
                {
                    "start": dates[e[0]],
                    "days": len(e),
                    "close": close[e[0]],
                    "ret63": r2(fwd[63][e[0]] * 100 if fwd[63][e[0]] is not None else None),
                    "ret252": r2(fwd[252][e[0]] * 100 if fwd[252][e[0]] is not None else None),
                }
                for e in eps[-12:]
            ][::-1],
        }

    def table(key: str, series, rules) -> List[dict]:
        avail = [i for i in range(n) if series[i] is not None]
        rows = []
        for label, op, th in rules:
            hit = [i for i in avail if (series[i] <= th if op == "le" else series[i] >= th)]
            eps = episodes_of(hit)
            rows.append(
                {
                    "label": label,
                    "op": op,
                    "th": th,
                    "n_days": len(hit),
                    "n_episodes": len(eps),
                    "small_sample": len(eps) < SMALL_SAMPLE_EPISODES,
                    "stats": stats_for(hit, fwd),
                    "episodes": [
                        {
                            "start": dates[e[0]],
                            "days": len(e),
                            "value": r2(series[e[0]], 1),
                            "ret21": r2(fwd[21][e[0]] * 100 if fwd[21][e[0]] is not None else None),
                            "ret63": r2(fwd[63][e[0]] * 100 if fwd[63][e[0]] is not None else None),
                            "ret252": r2(fwd[252][e[0]] * 100 if fwd[252][e[0]] is not None else None),
                        }
                        for e in eps[-30:]
                    ][::-1],
                }
            )
        return rows

    tables = {
        "fg": {
            "title": "공포탐욕지수",
            "period_start": next((dates[i] for i in range(n) if fg[i] is not None), None),
            "baseline": baseline_for([i for i in range(n) if fg[i] is not None], fwd),
            "rows": table("fg", fg, [("≤ 10", "le", 10), ("≤ 20", "le", 20), ("≤ 25", "le", 25), ("≤ 30", "le", 30),
                                     ("≤ 45", "le", 45), ("≥ 55", "ge", 55), ("≥ 75", "ge", 75)]),
        },
        "rsi": {
            "title": "RSI(14)",
            "period_start": next((dates[i] for i in range(n) if rsi[i] is not None), None),
            "baseline": baseline_for([i for i in range(n) if rsi[i] is not None], fwd),
            "rows": table("rsi", rsi, [("≤ 20", "le", 20), ("≤ 25", "le", 25), ("≤ 30", "le", 30), ("≤ 35", "le", 35),
                                       ("≤ 40", "le", 40), ("≥ 70", "ge", 70), ("≥ 80", "ge", 80)]),
        },
        "dd": {
            "title": "104주 고점 대비 하락률(%)",
            "period_start": next((dates[i] for i in range(n) if dd[i] is not None), None),
            "baseline": baseline_for([i for i in range(n) if dd[i] is not None], fwd),
            "rows": table("dd", dd, [("≤ -5%", "le", -5), ("≤ -8%", "le", -8), ("≤ -12%", "le", -12),
                                     ("≤ -20%", "le", -20), ("≤ -30%", "le", -30)]),
        },
    }

    # 가장 닮은 과거 국면: (공탐, RSI, 낙폭) 표준화 유클리드 거리
    analogs: List[dict] = []
    cand = [i for i in range(n - 252) if fg[i] is not None and rsi[i] is not None and dd[i] is not None]
    if cand and None not in (cur["fg"], cur["rsi"], cur["dd"]):
        def sd(vals):
            m = sum(vals) / len(vals)
            return math.sqrt(sum((v - m) ** 2 for v in vals) / len(vals)) or 1.0

        s_fg, s_rsi, s_dd = sd([fg[i] for i in cand]), sd([rsi[i] for i in cand]), sd([dd[i] for i in cand])
        scored = sorted(
            cand,
            key=lambda i: ((fg[i] - cur["fg"]) / s_fg) ** 2 + ((rsi[i] - cur["rsi"]) / s_rsi) ** 2 + ((dd[i] - cur["dd"]) / s_dd) ** 2,
        )
        picked: List[int] = []
        for i in scored:
            if all(abs(i - j) >= 60 for j in picked):
                picked.append(i)
            if len(picked) == 3:
                break
        for i in picked:
            dist = math.sqrt(((fg[i] - cur["fg"]) / s_fg) ** 2 + ((rsi[i] - cur["rsi"]) / s_rsi) ** 2 + ((dd[i] - cur["dd"]) / s_dd) ** 2)
            analogs.append(
                {
                    "date": dates[i],
                    "fg": r2(fg[i], 1),
                    "rsi": r2(rsi[i], 1),
                    "dd": r2(dd[i], 1),
                    "close": close[i],
                    "ret63": r2(fwd[63][i] * 100),
                    "ret252": r2(fwd[252][i] * 100),
                    "distance": r2(dist, 3),
                }
            )

    return {
        "current": {
            "fg": r2(cur["fg"], 1),
            "fg_zone": cur_zone,
            "fg_label": classify_fg(cur["fg"])[0],
            "rsi": r2(cur["rsi"], 1),
            "dd": r2(cur["dd"], 2),
            "below200": cur["below200"],
        },
        "combos": combos,
        "tables": tables,
        "analogs": analogs,
    }


# ----------------------------------------------------------------------------
# 메인 빌드
# ----------------------------------------------------------------------------
def build() -> Tuple[dict, dict]:
    now = datetime.now(KST)
    today = now.date()
    manual = load_manual()
    old = load_existing()
    sources: List[str] = []

    ndx = fetch_yahoo_ohlc(TICKER)  # 실패 시 예외 -> 기존 파일 보존
    sources.append(f"Yahoo Finance {TICKER}")
    try:
        vix_rows = fetch_yahoo_ohlc("^VIX")
        vix_src = {r["d"]: r["c"] for r in vix_rows}
        sources.append("Yahoo Finance ^VIX")
        vix_ok = True
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] VIX 실패: {exc}")
        vix_src, vix_ok = {}, False

    # 공포탐욕 (기존 누적 -> 아카이브 -> CNN 순으로 덮어쓰기)
    fg_src: Dict[str, float] = dict(old["fg"])
    pcr_src: Dict[str, float] = dict((manual.get("pcr_daily") or {}).get("values", {}))
    pcr_src.update(old["pcr"])
    fg_components, fg_asof, cnn_ok = old["fg_components"], None, False
    try:
        arch = fetch_fg_archive()
        fg_src.update(arch)
        sources.append("CNN F&G archive (2011~)")
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] F&G 아카이브 실패: {exc}")
    try:
        cnn_fg, cnn_pcr, comps, fg_asof = fetch_cnn()
        fg_src.update(cnn_fg)
        pcr_src.update(cnn_pcr)
        if comps:
            fg_components = {"as_of": fg_asof, "items": comps}
        sources.append("CNN Fear & Greed API")
        cnn_ok = True
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] CNN API 실패(기존 값 유지): {exc}")

    # FRED
    hy_src, t10_src = dict(old["hy"]), dict(old["t10"])
    hy_ok = t10_ok = False
    hy_source, t10_source = old["metrics"].get("hy", {}).get("source", "FRED BAMLH0A0HYM2"), \
        old["metrics"].get("t10", {}).get("source", "FRED DGS10")
    try:
        vals, how = fetch_fred("BAMLH0A0HYM2")
        hy_src.update(vals)
        hy_source = "FRED BAMLH0A0HYM2"
        sources.append(f"FRED BAMLH0A0HYM2 ({how})")
        hy_ok = True
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] FRED HY 실패(기존 값 유지): {exc}")
    try:
        vals, how = fetch_fred("DGS10")
        t10_src.update(vals)
        t10_source = "FRED DGS10"
        sources.append(f"FRED DGS10 ({how})")
        t10_ok = True
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN] FRED DGS10 실패: {exc} -> Yahoo ^TNX로 대체")
        try:
            tnx = fetch_yahoo_close("^TNX")  # CBOE 10년물 금리지수(값 = 수익률 %)
            t10_src.update({d: round(v, 3) for d, v in tnx.items() if d >= "2015-01-01"})
            t10_source = "Yahoo Finance ^TNX (CBOE 10년물 금리지수)"
            sources.append(t10_source)
            t10_ok = True
        except Exception as exc2:  # noqa: BLE001
            log(f"[WARN] ^TNX 대체도 실패(기존 값 유지): {exc2}")

    # 마진 뎁트 / Forward P/E (수동 입력)
    md_cfg = manual.get("margin_debt_monthly_b") or {}
    md_merged = {k: float(v) for k, v in (md_cfg.get("values") or {}).items()}
    fpe_cfg = manual.get("forward_pe") or {}

    # ---- 전체 기간 지표 ----
    dates = [r["d"] for r in ndx]
    close = [r["c"] for r in ndx]
    high = [r["h"] for r in ndx]
    n = len(ndx)
    ma120 = sma(close, 120)
    ma200 = sma(close, 200)
    rsi = rsi_wilder(close, 14)
    rmax = rolling_max(high, WINDOW_104W)
    dd = [(close[i] / rmax[i] - 1.0) * 100.0 if i >= 250 else None for i in range(n)]
    vix = align_to_dates(dates, vix_src, 3)
    fg = align_to_dates(dates, fg_src, 3)
    pcr = align_to_dates(dates, pcr_src, 3)
    hy = align_to_dates(dates, hy_src, 4)
    t10 = align_to_dates(dates, t10_src, 4)
    md_months = sorted(md_merged)

    def md_for(d: str) -> Optional[float]:
        ym = d[:7]
        for m in reversed(md_months):
            if m <= ym:
                return round(md_merged[m], 2)
        return None

    below200 = [None if ma200[i] is None else close[i] < ma200[i] for i in range(n)]
    fwd = {h: [(close[i + h] / close[i] - 1.0) if i + h < n else None for i in range(n)] for h in HORIZONS}

    # ---- 차트용 series (최근 5년) ----
    series = []
    for i in range(max(0, n - SERIES_ROWS), n):
        c = close[i]
        series.append(
            {
                "d": dates[i], "o": ndx[i]["o"], "h": ndx[i]["h"], "l": ndx[i]["l"], "c": c,
                "m120": r2(ma120[i]), "m200": r2(ma200[i]),
                "d120": r2((c / ma120[i] - 1) * 100) if ma120[i] else None,
                "d200": r2((c / ma200[i] - 1) * 100) if ma200[i] else None,
                "rsi": r2(rsi[i]), "vix": r2(vix[i]), "fg": r2(fg[i]), "pcr": r2(pcr[i], 3),
                "md": md_for(dates[i]), "dd": r2(dd[i]), "hy": r2(hy[i]), "t10": r2(t10[i]),
            }
        )

    L = series[-1]
    P = series[-2]

    def back(field: str, k: int) -> Optional[float]:
        vals = [r for r in series if r.get(field) is not None]
        return vals[-1 - k][field] if len(vals) > k else None

    fg_latest = back("fg", 0)
    fg_label, fg_zone = classify_fg(fg_latest)
    md_list = [{"month": m, "value_b": md_merged[m]} for m in md_months]
    md_latest = md_list[-1] if md_list else None
    md_mom = md_yoy = None
    if len(md_list) >= 2:
        md_mom = round((md_list[-1]["value_b"] / md_list[-2]["value_b"] - 1) * 100, 2)
    if md_latest:
        prev_y = f"{int(md_latest['month'][:4]) - 1}{md_latest['month'][4:]}"
        if prev_y in md_merged:
            md_yoy = round((md_latest["value_b"] / md_merged[prev_y] - 1) * 100, 2)

    peak_info = compute_peak_info_730d([dict(d=r["d"], h=r["h"], l=r["l"], c=r["c"]) for r in series], 0.12)
    stage = detect_stage(peak_info["drawdown_104w_pct"])

    hy_vals = [r["hy"] for r in series if r["hy"] is not None]
    hy_latest = hy_vals[-1] if hy_vals else None
    hy_chg20 = round((hy_vals[-1] - hy_vals[-21]) * 100, 0) if len(hy_vals) > 21 else None
    t10_latest = back("t10", 0)
    vix_latest = back("vix", 0)
    vix20 = [r["vix"] for r in series[-20:] if r["vix"] is not None]
    vix_jump = round((vix20[-1] / min(vix20) - 1) * 100, 1) if vix20 else None
    pcr_latest = back("pcr", 0)
    pcr20 = [r["pcr"] for r in series[-20:] if r["pcr"] is not None]
    pcr_ma20 = round(sum(pcr20) / len(pcr20), 3) if pcr20 else None

    latest = {
        "date": L["d"], "close": L["c"], "change_pct": r2((L["c"] / P["c"] - 1) * 100),
        "ma120": L["m120"], "ma200": L["m200"], "disp120": L["d120"], "disp200": L["d200"],
        "rsi": L["rsi"], "vix": vix_latest, "fg": fg_latest,
        "fg_diff": r2(fg_latest - back("fg", 1)) if fg_latest is not None and back("fg", 1) is not None else None,
        "fg_label": fg_label, "fg_zone": fg_zone,
        "fg_prev": back("fg", 1), "fg_1w": back("fg", 5), "fg_1m": back("fg", 21), "fg_1y": back("fg", 252),
        "pcr": pcr_latest, "pcr_ma20": pcr_ma20,
        "md_month": md_latest["month"] if md_latest else None, "md_b": md_latest["value_b"] if md_latest else None,
        "md_mom_pct": md_mom, "md_yoy_pct": md_yoy,
        "hy": hy_latest, "hy_chg20_bp": hy_chg20, "t10": t10_latest, "vix_jump20_pct": vix_jump,
        "dd104": peak_info["drawdown_104w_pct"], "stage": stage,
        "dd_1w": r2((L["c"] / series[-6]["c"] - 1) * 100) if len(series) > 6 else None,
        "chg_1m": r2((L["c"] / series[-22]["c"] - 1) * 100) if len(series) > 22 else None,
    }

    fpe = fpe_cfg.get("value")
    fpe_ma = fpe_cfg.get("ma24m")
    valuation = {
        "pe_trailing": None,
        "fpe_forward": fpe,
        "fpe_ma24m": fpe_ma,
        "fpe_source": f"{fpe_cfg.get('source', '-')} ({fpe_cfg.get('as_of', '-')})",
        "fpe_as_of": fpe_cfg.get("as_of"),
        "discount_pct": round((fpe / fpe_ma - 1) * 100, 2) if fpe and fpe_ma else None,
    }

    # ---- 백분위 / 온도 ----
    i_fg11 = [fg[i] for i in range(n) if fg[i] is not None]
    percentiles = {
        "fg_since2011": pct_rank(i_fg11, fg_latest),
        "fg_start": next((dates[i] for i in range(n) if fg[i] is not None), None),
        "rsi_since1985": pct_rank([v for v in rsi if v is not None], L["rsi"]),
        "vix_since1990": pct_rank([v for v in vix if v is not None], vix_latest),
        "dd_since1985": pct_rank([v for v in dd if v is not None], dd[-1]),
        "ndx_start": dates[0],
    }
    last5 = series  # 최근 5년
    comp = {}

    def tcomp(key, label, field, cur, invert=False):
        p = pct_rank([r[field] for r in last5 if r.get(field) is not None], cur)
        if p is None:
            return
        comp[key] = {"label": label, "value": cur, "pct": p, "heat": round(100 - p, 1) if invert else p, "inverted": invert}

    tcomp("rsi", "RSI(14)", "rsi", L["rsi"])
    tcomp("disp200", "200일 이격도", "d200", L["d200"])
    tcomp("fg", "공포탐욕지수", "fg", fg_latest)
    tcomp("vix", "VIX(역방향)", "vix", vix_latest, True)
    tcomp("pcr", "풋/콜 비율(역방향)", "pcr", pcr_latest, True)
    temp_score = round(sum(c["heat"] for c in comp.values()) / len(comp), 1) if comp else None

    def temp_label(s):
        if s is None:
            return "데이터 없음"
        return "매우 차가움" if s < 20 else "차가움" if s < 40 else "보통" if s < 60 else "뜨거움" if s < 80 else "과열"

    temperature = {
        "score": temp_score,
        "label": temp_label(temp_score),
        "components": comp,
        "method": "RSI·200일 이격도·공탐은 최근 5년 백분위 그대로, VIX·PCR은 (100-백분위)로 바꾼 뒤 동일 가중 평균. 0=극단적 냉각(공포), 100=과열(탐욕).",
    }

    # ---- 체크리스트 6 ----
    checklist = [
        {"id": "fpe", "label": "Forward P/E가 24개월 평균보다 낮음", "section": "s1",
         "pass": None if valuation["discount_pct"] is None else valuation["discount_pct"] < 0,
         "value": None if valuation["discount_pct"] is None else f"{fpe:.2f}배 vs {fpe_ma:.2f}배 ({valuation['discount_pct']:+.1f}%)"},
        {"id": "ma200", "label": "종가가 200일선 아래", "section": "s3",
         "pass": None if L["m200"] is None else L["c"] < L["m200"],
         "value": None if L["d200"] is None else f"이격도 {L['d200']:+.2f}%"},
        {"id": "fg", "label": "공포탐욕지수 25 이하", "section": "s2",
         "pass": None if fg_latest is None else fg_latest <= 25,
         "value": None if fg_latest is None else f"{fg_latest:.1f} ({fg_label})"},
        {"id": "rsi", "label": "RSI(14) 30 이하", "section": "s3",
         "pass": None if L["rsi"] is None else L["rsi"] <= 30,
         "value": None if L["rsi"] is None else f"{L['rsi']:.1f}"},
        {"id": "dd", "label": "104주 고점 대비 -12% 이하", "section": "s6",
         "pass": peak_info["drawdown_104w_pct"] <= -12, "value": f"{peak_info['drawdown_104w_pct']:+.2f}%"},
        {"id": "vix", "label": "VIX 25 이상", "section": "s2",
         "pass": None if vix_latest is None else vix_latest >= 25,
         "value": None if vix_latest is None else f"{vix_latest:.2f}"},
    ]

    # ---- 스트레스 체크리스트 ----
    def st(cond_alert, cond_watch):
        return "alert" if cond_alert else "watch" if cond_watch else "ok"

    stress = [
        {"id": "ma200", "label": "나스닥 200일선 이탈",
         "status": "unknown" if L["m200"] is None else st(L["c"] < L["m200"], False),
         "value": None if L["m200"] is None else f"{L['c']:,.0f} vs 200일선 {L['m200']:,.0f}"},
        {"id": "fg", "label": "공포탐욕지수 25 이하",
         "status": "unknown" if fg_latest is None else st(False, fg_latest <= 25),
         "value": None if fg_latest is None else f"{fg_latest:.1f}"},
        {"id": "vix", "label": "VIX 20일 내 +30% 이상 급등",
         "status": "unknown" if vix_jump is None else st(False, vix_jump >= 30),
         "value": None if vix_jump is None else f"20일 저점 대비 {vix_jump:+.1f}% (현재 {vix_latest:.2f})"},
        {"id": "hy", "label": "미 하이일드 스프레드 (20영업일 +40bp↑ Watch · 4.0%↑ Alert)",
         "status": "unknown" if hy_latest is None else st(hy_latest >= 4.0, (hy_chg20 or 0) >= 40),
         "value": None if hy_latest is None else f"{hy_latest:.2f}% (20영업일 {hy_chg20:+.0f}bp)" if hy_chg20 is not None else f"{hy_latest:.2f}%"},
        {"id": "t10", "label": "미 10년물 국채금리 5% 이상",
         "status": "unknown" if t10_latest is None else st(False, t10_latest >= 5.0),
         "value": None if t10_latest is None else f"{t10_latest:.2f}%"},
    ]

    regime = {"fg_zone": fg_zone, "trend": None if L["m200"] is None else ("below" if L["c"] < L["m200"] else "above")}

    # ---- 출처·기준일 ----
    def last_date(field):
        vals = [r["d"] for r in series if r.get(field) is not None]
        return vals[-1] if vals else None

    metrics = {
        "ndx": metric(L["c"], f"Yahoo Finance {TICKER}", L["d"], "daily", today),
        "vix": metric(vix_latest, "Yahoo Finance ^VIX", last_date("vix"), "daily", today),
        "fg": metric(fg_latest, "CNN Fear & Greed", last_date("fg"), "daily", today),
        "pcr": metric(pcr_latest, "CNN Fear & Greed (put_call_options)", last_date("pcr"), "daily", today),
        "hy": metric(hy_latest, hy_source, last_date("hy"), "daily", today),
        "t10": metric(t10_latest, t10_source, last_date("t10"), "daily", today),
        "md": metric(md_latest["value_b"] if md_latest else None, md_cfg.get("source", "FINRA (manual)"),
                     md_latest["month"] if md_latest else None, "monthly", today),
        "fpe": metric(fpe, fpe_cfg.get("source", "manual"), fpe_cfg.get("as_of"), "manual", today),
        "fg_components": metric(None, "CNN Fear & Greed", (fg_components or {}).get("as_of"), "daily", today),
    }
    for k, ok in (("vix", vix_ok), ("fg", cnn_ok), ("hy", hy_ok), ("t10", t10_ok)):
        metrics[k]["fetched_this_run"] = ok

    market = {
        "meta": {
            "schema_version": 2,
            "ticker": TICKER,
            "ticker_name": TICKER_NAME,
            "updated_at_kst": now.strftime("%Y-%m-%d %H:%M KST"),
            "next_update_kst": next_update_kst(now),
            "latest_date": L["d"],
            "sources": sources,
            "total_records": len(series),
            "history_start": dates[0],
        },
        "latest": latest,
        "peak_info": peak_info,
        "valuation": valuation,
        "strategy_stages": STRATEGY_STAGES,
        "margin_debt_monthly": md_list,
        "fg_components": fg_components,
        "percentiles": percentiles,
        "temperature": temperature,
        "checklist": checklist,
        "stress": stress,
        "regime": regime,
        "metrics": metrics,
        "series": series,
    }

    cur = {"fg": fg[-1], "rsi": rsi[-1], "dd": dd[-1], "below200": below200[-1]}
    bt = build_backtest(dates, close, fg, rsi, dd, below200, fwd, cur)
    bt["meta"] = {
        "generated_at_kst": now.strftime("%Y-%m-%d %H:%M KST"),
        "latest_date": dates[-1],
        "ndx_start": dates[0],
        "fg_start": percentiles["fg_start"],
        "horizons": HORIZONS,
        "horizon_labels": HORIZON_LABELS,
        "definition": (
            "진입=조건 충족일 종가, 수익률=h거래일 후 종가/진입 종가-1. 평균은 조건 충족 전체 일수 기준, "
            "승률은 수익률>0 비율, 최악은 하위 10% 분위수, 기준선은 같은 기간 전체 일수 평균. "
            f"조건 충족일 사이 간격이 {EPISODE_GAP}거래일 이상이면 새 독립 구간, 독립 구간 {SMALL_SAMPLE_EPISODES}개 미만은 표본 적음. "
            "낙폭은 104주(504거래일) 최고가 대비 종가 기준. 배당 제외 가격지수. 과거 성과는 미래를 보장하지 않음."
        ),
    }
    return market, bt


def atomic_write(path: Path, obj: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(path)



# ----------------------------------------------------------------------------
# v10.0 확장 수집기: S&P 500 5년 OHLC · 원/달러 · 장단기금리차(10Y-2Y) · M7 · 11개 섹터 · 블로그/쇼츠 실 썸네일
# ----------------------------------------------------------------------------
CONTENT_FEED_PATH = DATA_DIR / "content_feed.json"
WINDOW_52W = 252
M7_TICKERS = ["NVDA", "AAPL", "MSFT", "AMZN", "GOOGL", "META", "TSLA"]
SECTOR_ETFS = [
    ("XLK", "기술"), ("XLF", "금융"), ("XLV", "헬스케어"), ("XLY", "임의소비재"),
    ("XLC", "커뮤니케이션"), ("XLI", "산업재"), ("XLP", "필수소비재"), ("XLE", "에너지"),
    ("XLU", "유틸리티"), ("XLRE", "부동산"), ("XLB", "소재"),
]

def _build_ohlc_series_v10(rows: List[dict], keep: int = SERIES_ROWS) -> List[dict]:
    if not rows:
        return []
    closes = [r["c"] for r in rows]
    highs = [r["h"] for r in rows]
    m50 = sma(closes, 50)
    m120 = sma(closes, 120)
    m200 = sma(closes, 200)
    hi52 = rolling_max(highs, WINDOW_52W)
    out = []
    start = max(0, len(rows) - keep)
    for i in range(start, len(rows)):
        c = closes[i]
        d200 = r2((c / m200[i] - 1.0) * 100.0) if m200[i] else None
        dd52 = r2((c / hi52[i] - 1.0) * 100.0) if hi52[i] else None
        out.append({
            "d": rows[i]["d"],
            "o": r2(rows[i]["o"]),
            "h": r2(rows[i]["h"]),
            "l": r2(rows[i]["l"]),
            "c": r2(c),
            "m50": r2(m50[i]),
            "m120": r2(m120[i]),
            "m200": r2(m200[i]),
            "d200": d200,
            "dd52": dd52,
        })
    return out

def _fetch_latest_snapshot(symbol: str) -> Optional[dict]:
    try:
        rows = fetch_yahoo_ohlc(symbol)
        if len(rows) < 2:
            return None
        cur, prev = rows[-1], rows[-2]
        chg = r2((cur["c"] / prev["c"] - 1.0) * 100.0) if prev["c"] else 0.0
        return {"symbol": symbol, "date": cur["d"], "close": r2(cur["c"]), "chg": chg}
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] snapshot {symbol} failed: {exc}")
        return None

def collect_v10_extras(market: dict, existing: dict) -> None:
    """market_data.json에 v10.0 확장 필드(S&P500, USD/KRW, 52W낙폭, 10Y-2Y, M7, 11섹터, v10 종합온도) 안전 병합"""
    # 1) NDX 52주 전고점 대비 낙폭 추가
    try:
        series = market.get("series") or []
        if series:
            win = series[-WINDOW_52W:]
            hi_row = max(win, key=lambda x: x.get("h") or x.get("c") or 0)
            hi52 = float(hi_row.get("h") or hi_row.get("c") or 0)
            cur_c = float(series[-1]["c"])
            dd52_ndx = r2((cur_c / hi52 - 1.0) * 100.0) if hi52 else None
            market["peak_info"]["high_52w"] = r2(hi52)
            market["peak_info"]["high_52w_date"] = hi_row["d"]
            market["peak_info"]["drawdown_52w_pct"] = dd52_ndx
            market["latest"]["dd52"] = dd52_ndx
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] NDX 52w calc failed: {exc}")

    # 2) S&P 500 (^GSPC) 5년 OHLC
    spx_series = existing.get("spx_series") or []
    try:
        spx_raw = fetch_yahoo_ohlc("^GSPC")
        spx_series = _build_ohlc_series_v10(spx_raw, SERIES_ROWS)
        if spx_series:
            last_spx = spx_series[-1]
            prev_spx = spx_series[-2] if len(spx_series) >= 2 else last_spx
            spx_chg = r2((last_spx["c"] / prev_spx["c"] - 1.0) * 100.0) if prev_spx["c"] else 0.0
            spx_win = spx_series[-WINDOW_52W:]
            spx_hi = max(spx_win, key=lambda x: x.get("h") or x.get("c") or 0)
            market["latest"]["spx_close"] = last_spx["c"]
            market["latest"]["spx_chg"] = spx_chg
            market["latest"]["spx_m200"] = last_spx["m200"]
            market["latest"]["spx_disp200"] = last_spx["d200"]
            market["latest"]["spx_dd52"] = last_spx["dd52"]
            market["latest"]["spx_high52"] = spx_hi["h"]
            market["latest"]["spx_high52_date"] = spx_hi["d"]
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] ^GSPC fetch failed (keep existing): {exc}")
    market["spx_series"] = spx_series

    # 3) 원/달러 환율 (KRW=X) 5년 일봉
    fx_series = existing.get("fx_series") or []
    try:
        fx_raw = fetch_yahoo_ohlc("KRW=X")
        fx_series = [{"d": r["d"], "c": r2(r["c"])} for r in fx_raw[-SERIES_ROWS:]]
        if fx_series:
            cur_fx = fx_series[-1]["c"]
            prev_fx = fx_series[-2]["c"] if len(fx_series) >= 2 else cur_fx
            market["latest"]["usdkrw"] = cur_fx
            market["latest"]["usdkrw_chg"] = r2((cur_fx / prev_fx - 1.0) * 100.0) if prev_fx else 0.0
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] KRW=X fetch failed: {exc}")
    market["fx_series"] = fx_series

    # 4) 미국 2년물 국채금리 (DGS2) -> 10Y-2Y 장단기 금리차
    try:
        t2_map, _ = fetch_fred("DGS2", "2020-01-01")
        if t2_map:
            last_t2_d = sorted(t2_map.keys())[-1]
            t2_val = r2(t2_map[last_t2_d])
            t10_val = market["latest"].get("t10")
            market["latest"]["t2"] = t2_val
            market["latest"]["spread_10_2"] = r2(t10_val - t2_val) if (t10_val is not None and t2_val is not None) else None
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] FRED DGS2 fetch failed: {exc}")

    # 5) M7 등락 티커 & 11개 섹터 미니 히트맵
    m7_out = []
    for sym in M7_TICKERS:
        snap = _fetch_latest_snapshot(sym)
        if snap:
            m7_out.append(snap)
    market["m7"] = m7_out if m7_out else (existing.get("m7") or [])

    sec_out = []
    for sym, ko_name in SECTOR_ETFS:
        snap = _fetch_latest_snapshot(sym)
        if snap:
            snap["name"] = ko_name
            sec_out.append(snap)
    market["sectors"] = sec_out if sec_out else (existing.get("sectors") or [])

    # 6) v10.0 공신력 5대 지표 종합 온도 (공포탐욕 · S&P200MA이격 · VIX안정 · 하이일드신용 · S&P선행PER)
    try:
        L = market["latest"]
        fg_s = L.get("fg")
        spx_d200_hist = [r["d200"] for r in spx_series if r.get("d200") is not None]
        spx_d200_p = pct_rank(spx_d200_hist, L.get("spx_disp200")) if spx_d200_hist else None
        pcts = market.get("percentiles") or {}
        vix_pct = pcts.get("vix") if pcts.get("vix") is not None else pcts.get("vix_since1990")
        vix_stab = r2(100.0 - float(vix_pct)) if vix_pct is not None else None
        hy_hist = [r["hy"] for r in (market.get("series") or []) if r.get("hy") is not None]
        hy_p = pct_rank(hy_hist, L.get("hy")) if hy_hist and L.get("hy") is not None else None
        hy_stab = r2(100.0 - hy_p) if hy_p is not None else None
        # S&P 500 선행 PER (실측값만 사용 — 미수신 시 21.5 하드코딩 금지 및 점수 제외)
        spx_fpe = (market.get("valuation") or {}).get("spx_fpe_forward")
        fpe_score = r2(max(0.0, min(100.0, (float(spx_fpe) - 14.0) / 12.0 * 100.0))) if spx_fpe is not None else None
        fpe_desc = f"S&P 500 선행 PER ({spx_fpe}x) 밸류에이션 온도" if spx_fpe is not None else "S&P 500 선행 PER (미수신 — 평균 제외)"
        parts = [
            {"key": "fg", "label": "공포탐욕", "score": r2(fg_s), "desc": "CNN Fear & Greed (0 극공포 ~ 100 극탐욕)"},
            {"key": "spx_ma200", "label": "S&P 200MA", "score": r2(spx_d200_p), "desc": "S&P 500 200일선 이격도 5년 백분위"},
            {"key": "vix_stab", "label": "VIX 안정도", "score": vix_stab, "desc": "VIX 낮을수록(안정) 높은 점수 (역산 백분위)"},
            {"key": "hy_credit", "label": "신용위험(HY)", "score": hy_stab, "desc": "미국 하이일드 스프레드 안정도 (낮을수록 안전)"},
            {"key": "spx_fpe", "label": "S&P 선행PER", "score": fpe_score, "desc": fpe_desc},
        ]
        valid = [p["score"] for p in parts if p["score"] is not None]
        score_v10 = round(sum(valid) / len(valid)) if valid else market["temperature"]["score"]
        market["temperature_v10"] = {"score": score_v10, "components": parts}
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] temperature_v10 calc failed: {exc}")

def fetch_content_feed_v10() -> Optional[dict]:
    """네이버 블로그 RSS & 유튜브 쇼츠 실제 썸네일 수집 -> data/content_feed.json"""
    import re
    import xml.etree.ElementTree as ET
    now_str = datetime.now(KST).strftime("%Y-%m-%d %H:%M KST")
    blogs, shorts = [], []

    # 1) Naver Blog RSS
    try:
        rss_xml = http_get("https://rss.blog.naver.com/investingbaby.xml", timeout=15).text
        root = ET.fromstring(rss_xml)
        for item in root.findall(".//item")[:4]:
            title = (item.findtext("title") or "").strip()
            link = (item.findtext("link") or "https://blog.naver.com/investingbaby").strip()
            pub = (item.findtext("pubDate") or "")[:16]
            desc = item.findtext("description") or ""
            m_img = re.search(r'<img[^>]+src=["\']([^"\']+)["\']', desc)
            thumb = m_img.group(1) if m_img else ""
            blogs.append({"title": title, "url": link, "date": pub, "thumb": thumb, "cat": "미국주식"})
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] Naver RSS failed: {exc}")

    # 2) YouTube @investingbaby/shorts HTML scrape for latest 4 Shorts videoIds
    try:
        yt_html = http_get("https://www.youtube.com/@Invest_ing_Baby/shorts", timeout=15).text
        vids = []
        for m in re.finditer(r'"videoId":"([a-zA-Z0-9_-]{11})"', yt_html):
            vid = m.group(1)
            if vid not in vids:
                vids.append(vid)
            if len(vids) >= 4:
                break
        for idx, vid in enumerate(vids):
            shorts.append({
                "videoId": vid,
                "title": f"재테크베이비 최신 쇼츠 #{idx + 1}",
                "url": f"https://www.youtube.com/shorts/{vid}",
                "thumb": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg",
            })
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] YouTube Shorts fetch failed: {exc}")

    if not blogs and not shorts:
        return None
    return {"updated_at_kst": now_str, "blogs": blogs, "shorts": shorts}


def main() -> int:
    try:
        market, bt = build()
    except Exception as exc:  # noqa: BLE001
        log(f"[ERROR] 업데이트 실패 - 기존 파일 보존: {exc}")
        return 1
    collect_v10_extras(market, load_existing())
    atomic_write(BACKTEST_PATH, bt)
    atomic_write(OUTPUT_PATH, market)
    try:
        feed = fetch_content_feed_v10()
        if feed:
            atomic_write(CONTENT_FEED_PATH, feed)
    except Exception as exc:  # noqa: BLE001
        log(f"[WARN v10] content_feed write skipped: {exc}")
    l, p, t = market["latest"], market["peak_info"], market["temperature"]
    size_kb = OUTPUT_PATH.stat().st_size // 1024
    print(
        f"[OK] {market['meta']['ticker']} {l['date']} {l['close']:,.2f} ({l['change_pct']:+.2f}%) | "
        f"200MA {l['ma200']:,.2f} ({l['disp200']:+.2f}%) | RSI {l['rsi']} | VIX {l['vix']} | "
        f"F&G {l['fg']} ({l['fg_label']}) | PCR {l['pcr']} | HY {l['hy']} | 10Y {l['t10']} | "
        f"104w {p['high_104w']:,.2f} ({p['drawdown_104w_pct']:+.2f}%) stage {l['stage']} | "
        f"Temp {t['score']} | rows {len(market['series'])} | {size_kb}KB | src {', '.join(market['meta']['sources'])}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
