#!/usr/bin/env python3
"""첫 화면 열 전략(증시온도계, 증시신호등, 나머지 여덟)의 오늘 비율(주식:채권)과 성적을 매일 다시 계산합니다.

결과: data/strategies_{ndx,spx}.json(첫 화면과 전략별 쪽), data/strategies_sim_{ndx,spx}.json(전략별 쪽의 계산기)
규칙: 2026-12-26 확정. 증시온도계는 두 단계(100:0, 0:100), 나머지는 네 단계(100, 70, 40, 0).
      낙폭, PER, 마진대출, RSI, VIX에는 하락 추세 안전장치(GUARDED)가 함께 걸립니다.
체결: 신호 다음 거래일 종가, 비용 0.1%, 채권은 미국 3개월 국채 금리(SGOV 대용), 배당과 세금 제외.
규칙을 바꿀 때: 증시온도계는 stage_temp()와 LEVELS['temp'], 증시신호등은 stage_vote()와 LEVELS['temp_b']를 고치면 됩니다.
"""
from __future__ import annotations

import bisect
import datetime as dt
import json
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Tuple

import requests

VERSION = "2026-12-26b"
UA = {"User-Agent": "Mozilla/5.0 (compatible; site-data-bot)"}
START = "1991-01-02"
SINCE = "2011-01-10"
COST = 0.001
DAYS = 756
W4 = (1.0, 0.7, 0.4, 0.0)
W2 = (1.0, 0.0)
OURS = ("temp", "temp_b")
SLOW = "나쁜 조건이 5거래일 이어질 때"
FAST = "조건이 바뀌면 바로"
FAST_G = "조건이 바뀌면 바로, 하락 추세는 5거래일 확인"
GUARDED = ("dd", "pe", "aaii_md", "rsi", "vol")  # 하락 추세가 5거래일 이어지면 모두 채권으로 옮기는 전략

# id: (이름, 한 줄 규칙, 단계별 조건, 줄이는 속도, 단계 비율)
LEVELS: Dict[str, Tuple[str, str, Sequence[str], str, Sequence[float]]] = {
    "temp": ("증시온도계", "추세가 꺾이고 회사채 시장까지 불안할 때만 채권으로",
             ("하나라도 괜찮음", "추세 · 방향 · 신용 모두 나쁨"), FAST, W2),
    "temp_b": ("증시신호등", "네 신호가 투표해 주식 비율을 정함",
               ("좋은 신호 3개 이상", "좋은 신호 2개", "좋은 신호 1개", "좋은 신호 0개"), SLOW, W4),
    "fg25": ("공포탐욕지수", "탐욕 뒤 추세가 꺾이면 단계로 줄임",
             ("평소 · 25 이하", "75 이상", "75 찍은 뒤 200일선 아래", "여기에 200일선도 하락"), SLOW, W4),
    "ma200": ("200일선", "200일선에서 멀어질수록 줄임",
              ("200일선 위", "200일선 아래", "아래 + 200일선 하락", "여기에 5% 넘게 이탈"), SLOW, W4),
    "dd": ("고점 대비 하락", "−10%에 채우되 하락 추세면 채권",
           ("−10% 하락 뒤 계속 보유", "옛 고점 +20%", "옛 고점 +40%", "옛 고점 +60% 또는 하락 추세"), FAST_G, W4),
    "pe": ("PER 밴드", "비싸면 줄이고 하락 추세면 채권",
           ("PER 상위 20% 아님", "PER 상위 20%", "여기에 200일선 아래", "하락 추세"), SLOW, W4),
    "aaii_md": ("마진대출", "빚이 줄면 줄이고 하락 추세면 채권",
                ("전년보다 증가", "전년보다 감소", "여기에 200일선 아래", "여기에 200일선도 하락 또는 하락 추세"), FAST_G, W4),
    "supertrend": ("슈퍼트렌드", "하락 신호 수만큼 주식을 줄임",
                   ("하락 신호 0개", "하락 신호 1개", "하락 신호 2개", "셋 다 하락"), SLOW, W4),
    "rsi": ("RSI", "과열이면 줄이고 하락 추세면 채권",
            ("평소 · 30 이하", "70 이상", "70 찍은 뒤 200일선 아래", "하락 추세"), SLOW, W4),
    "vol": ("VIX 조절", "VIX만큼 줄이고 하락 추세면 채권",
            ("200일선 위 또는 VIX 20 미만", "200일선 아래 · VIX 20~30", "200일선 아래 · VIX 30~40", "200일선 아래 · VIX 40 이상 또는 하락 추세"), SLOW, W4),
}

Num = Optional[float]


# ---------- 자료 ----------
def _get(url: str, headers: Optional[Dict[str, str]] = None) -> requests.Response:
    last: Optional[Exception] = None
    for wait in (3, 10, 25, 0):
        try:
            r = requests.get(url, headers=headers, timeout=40)
            if r.status_code == 200:
                return r
            last = RuntimeError(f"HTTP {r.status_code} {url}")
        except requests.RequestException as exc:
            last = exc
        if wait:
            time.sleep(wait)
    raise last or RuntimeError(url)


def yahoo(symbol: str, period1: int) -> List[Tuple[str, float, float, float]]:
    r = _get(f"https://query1.finance.yahoo.com/v8/finance/chart/{symbol}?period1={period1}&period2=2000000000&interval=1d", UA)
    res = r.json()["chart"]["result"][0]
    q = res["indicators"]["quote"][0]
    rows: Dict[str, Tuple[str, float, float, float]] = {}
    for t, h, lo, c in zip(res["timestamp"], q["high"], q["low"], q["close"]):
        if h is None or lo is None or c is None:
            continue
        d = (dt.datetime(1970, 1, 1) + dt.timedelta(seconds=t - 5 * 3600)).strftime("%Y-%m-%d")
        rows[d] = (d, float(h), float(lo), float(c))
    return [rows[d] for d in sorted(rows)]


def fred(series: str) -> Dict[str, float]:
    # FRED는 브라우저를 흉내 낸 이름을 막으므로 기본 이름으로 요청한다.
    out: Dict[str, float] = {}
    for line in _get(f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={series}").text.splitlines()[1:]:
        p = line.strip().split(",")
        if len(p) >= 2 and p[1] not in ("", "."):
            out[p[0]] = float(p[1])
    return out


def fear_greed() -> Dict[str, float]:
    out: Dict[str, float] = {}
    try:
        for line in _get("https://raw.githubusercontent.com/whit3rabbit/fear-greed-data/main/fear-greed.csv").text.splitlines()[1:]:
            p = line.strip().split(",")
            if len(p) >= 2 and p[1]:
                out[p[0]] = float(p[1])
    except Exception:  # noqa: BLE001
        pass
    try:
        r = requests.get("https://production.dataviz.cnn.io/index/fearandgreed/graphdata/2021-01-01", headers=UA, timeout=20)
        if r.status_code == 200:
            for row in (r.json().get("fear_and_greed_historical") or {}).get("data") or []:
                if row.get("y") is not None:
                    out[dt.datetime.fromtimestamp(row["x"] / 1000, dt.timezone.utc).strftime("%Y-%m-%d")] = float(row["y"])
    except Exception:  # noqa: BLE001
        pass
    if len(out) < 3000:
        raise RuntimeError("공포탐욕지수 과거 값이 부족합니다")
    return out


def earnings() -> Dict[str, float]:
    """S&P 500의 발표된 1년 이익. 그 달 끝에서 다섯 달 늦춰 쓴다."""
    lines = _get("https://raw.githubusercontent.com/datasets/s-and-p-500/main/data/data.csv").text.splitlines()
    k = lines[0].split(",").index("Earnings")
    out: Dict[str, float] = {}
    for line in lines[1:]:
        p = line.split(",")
        if len(p) > k and p[k] and float(p[k]) != 0:
            out[add_months(p[0], 6)] = float(p[k])
    return out


def recessions() -> List[List[str]]:
    """미국 공식 침체 기간(FRED USREC). 못 받으면 확정된 과거 기간만 쓴다."""
    try:
        out: List[List[str]] = []
        on = False
        for d, v in sorted(fred("USREC").items()):
            if v >= 1 and not on:
                out.append([d[:7], d[:7]])
            elif v >= 1:
                out[-1][1] = d[:7]
            on = v >= 1
        return [x for x in out if x[1] >= "1991"]
    except Exception:  # noqa: BLE001
        return [["1990-08", "1991-03"], ["2001-04", "2001-11"], ["2008-01", "2009-06"], ["2020-03", "2020-04"]]


def crashes(dates: List[str], c: List[float]) -> List[List[Any]]:
    """큰 하락 네 번: 이름, 바닥 날짜, 고점에서 바닥까지 하락률."""
    out = []
    for name, a, b in (("닷컴 버블", "2000-01", "2003-04"), ("금융위기", "2007-07", "2009-07"), ("코로나", "2020-01", "2020-06"), ("금리 인상", "2021-10", "2023-02")):
        top, low = 0.0, (0.0, "")
        for i in range(bisect.bisect_left(dates, a), bisect.bisect_left(dates, b)):
            top = max(top, c[i])
            low = min(low, (c[i] / top - 1, dates[i]))
        out.append([name, low[1], round(low[0] * 100)])
    return out


def add_months(d: str, n: int) -> str:
    y, m = int(d[:4]), int(d[5:7]) - 1 + n
    return f"{y + m // 12:04d}-{m % 12 + 1:02d}-01"


# ---------- 도구 ----------
def align(dates: List[str], src: Dict[str, float], limit: Optional[int] = 8) -> List[Num]:
    """그날까지 나온 마지막 값. limit 거래일 넘게 비면 없음."""
    out: Dict[str, Num] = {}
    v: Num = None
    gap = 0
    want = set(dates)
    for d in sorted(want | set(src)):
        if d in src:
            v, gap = src[d], 0
        else:
            gap += 1
            if limit is not None and gap > limit:
                v = None
        if d in want:
            out[d] = v
    return [out[d] for d in dates]


def sma(x: List[float], n: int) -> List[Num]:
    out: List[Num] = [None] * len(x)
    s = 0.0
    for i, v in enumerate(x):
        s += v
        if i >= n:
            s -= x[i - n]
        if i >= n - 1:
            out[i] = s / n
    return out


def rank_pct(x: List[Num], window: int, least: int) -> List[Num]:
    out: List[Num] = [None] * len(x)
    box: List[float] = []
    for i, v in enumerate(x):
        if v is not None:
            bisect.insort(box, v)
        if i >= window and x[i - window] is not None:
            box.pop(bisect.bisect_left(box, x[i - window]))
        if v is not None and len(box) >= least:
            out[i] = round(bisect.bisect_right(box, v) / len(box) * 100, 2)
    return out


def rsi14(c: List[float], p: int = 14) -> List[Num]:
    out: List[Num] = [None] * len(c)
    g = l = 0.0
    for i in range(1, len(c)):
        u, d = max(c[i] - c[i - 1], 0.0), max(c[i - 1] - c[i], 0.0)
        if i <= p:
            g += u / p
            l += d / p
        else:
            g, l = (g * (p - 1) + u) / p, (l * (p - 1) + d) / p
        if i >= p:
            out[i] = 100.0 if l == 0 else 100 - 100 / (1 + g / l)
    return out


def supertrend(rows: Sequence[Tuple[str, float, float, float]], n: int = 10, f: float = 3.0) -> Tuple[List[int], List[float]]:
    tr = [rows[0][1] - rows[0][2]]
    for i in range(1, len(rows)):
        _, h, lo, _c = rows[i]
        pc = rows[i - 1][3]
        tr.append(max(h - lo, abs(h - pc), abs(lo - pc)))
    atr = [sum(tr[:n]) / n] * n
    for i in range(n, len(rows)):
        atr.append((atr[-1] * (n - 1) + tr[i]) / n)
    up: List[float] = []
    dn: List[float] = []
    s, state, line = 1, [1], []
    for i, (_, h, lo, c) in enumerate(rows):
        m = (h + lo) / 2
        u, d = m + f * atr[i], m - f * atr[i]
        if i:
            pc = rows[i - 1][3]
            u = u if u < up[-1] or pc > up[-1] else up[-1]
            d = d if d > dn[-1] or pc < dn[-1] else dn[-1]
        up.append(u)
        dn.append(d)
        if i:
            if s == 1 and c < d:
                s = 0
            elif s == 0 and c > u:
                s = 1
            state.append(s)
        line.append(d if s else u)
    return state, line


def weekly(rows: Sequence[Tuple[str, float, float, float]]) -> List[Tuple[str, float, float, float]]:
    """금요일로 끝나는 주봉. 이름표가 금요일이라 그 주가 끝나야 쓰인다."""
    out: List[List[Any]] = []
    for d, h, lo, c in rows:
        x = dt.date.fromisoformat(d)
        fri = (x + dt.timedelta(days=(4 - x.weekday()) % 7)).isoformat()
        if out and out[-1][0] == fri:
            out[-1][1], out[-1][2], out[-1][3] = max(out[-1][1], h), min(out[-1][2], lo), c
        else:
            out.append([fri, h, lo, c])
    return [tuple(x) for x in out]  # type: ignore[misc]


def slow(n: List[int]) -> List[int]:
    """줄일 때는 5거래일 연속 확인된 단계까지만, 늘릴 때는 바로."""
    c = 0
    out = []
    for i, x in enumerate(n):
        c = x if x < c else max(c, min(n[max(0, i - 4):i + 1]))
        out.append(c)
    return out


# ---------- 규칙 ----------
def stage_temp(c: List[float], ma: List[Num], baa: List[Num], credit: List[Num]) -> Tuple[List[int], List[List[bool]]]:
    """추세가 꺾였고(200일선 아래 + 선도 하락) 신용까지 나쁠 때만 채권. 신호등 셋도 함께 돌려준다."""
    on, cur, held = True, 0, 99
    out, lamps = [], []
    for i in range(len(c)):
        below = ma[i] is not None and c[i] < ma[i]
        fall = i >= 20 and ma[i] is not None and ma[i - 20] is not None and ma[i] < ma[i - 20]
        if ma[i] is not None and c[i] > ma[i]:
            on = True
        elif below and fall:
            on = False
        jump = i >= 20 and baa[i] is not None and baa[i - 20] is not None and round(baa[i] - baa[i - 20], 3) >= 0.25
        bad = jump or (credit[i] is not None and credit[i] <= 25)
        want = 1 if (not on and bad) else 0
        if want != cur and (held >= 5 or want > cur):
            cur, held = want, 0
        else:
            held += 1
        out.append(cur)
        lamps.append([bool(below), bool(fall), bool(bad)])
    return out, lamps


def month_last_session(d: str) -> str:
    """그 달의 마지막 거래일. 평일인데 쉬는 경우는 메모리얼데이(5월)와 성금요일(3월)뿐이다."""
    y, m = int(d[:4]), int(d[5:7])
    x = dt.date(y + m // 12, m % 12 + 1, 1) - dt.timedelta(days=1)
    a, b, c = y % 19, y // 100, y % 100
    h = (19 * a + b - b // 4 - (b - (b + 8) // 25 + 1) // 3 + 15) % 30
    k = (32 + 2 * (b % 4) + 2 * (c // 4) - h - c % 4) % 7
    q = h + k - 7 * ((a + 11 * h + 22 * k) // 451) + 114
    good_friday = dt.date(y, q // 31, q % 31 + 1) - dt.timedelta(days=2)
    while x.weekday() > 4 or x == good_friday or (m == 5 and x.weekday() == 0 and x.day > 24):
        x -= dt.timedelta(days=1)
    return x.isoformat()


def momentum(dates: List[str], c: List[float], cash: List[float]) -> Tuple[List[bool], Tuple[Num, Num]]:
    """12개월 수익률이 3개월 국채보다 높은가. 매달 마지막 거래일에 정하고 다음 달 말일까지 유지한다."""
    good, out, ends = True, [], []  # ends: (월말 지수, 월말 국채 누적)
    bill, now = 1.0, (None, None)
    for i, d in enumerate(dates):
        bill *= 1 + cash[i]
        if (dates[i + 1][:7] != d[:7]) if i + 1 < len(dates) else d >= month_last_session(d):
            ends.append((c[i], bill))
            if len(ends) > 12:
                now = (c[i] / ends[-13][0] - 1, bill / ends[-13][1] - 1)
                good = now[0] > now[1]
            else:
                good = False
        out.append(good)
    return out, now


def stage_vote(votes: List[List[bool]]) -> List[int]:
    """좋은 신호 3개 이상 100, 2개 70, 1개 40, 0개 0."""
    return slow([max(0, 3 - sum(v)) for v in votes])


def stage_armed(sig: List[Num], lo: float, hi: float, below: List[bool], fall: List[bool]) -> List[int]:
    armed = False
    out = []
    for i, x in enumerate(sig):
        x = 50.0 if x is None else x
        if x <= lo:
            armed = False
        elif x >= hi:
            armed = True
        out.append(2 + int(fall[i]) if armed and below[i] else int(x >= hi))
    return out


def stage_drop(c: List[float]) -> Tuple[List[int], List[float]]:
    top, ref = 0.0, c[0]
    out, drop = [], []
    for x in c:
        top = max(top, x)
        if x <= top * 0.9:
            ref = top
        out.append(sum(x >= ref * k for k in (1.2, 1.4, 1.6)))
        drop.append((x / top - 1) * 100)
    return out, drop


# ---------- 성적 ----------
def equity(dates: List[str], c: List[float], cash: List[float], w: List[float], start: str) -> Dict[str, Any]:
    """계산기용 월별 자산. e 월말 값, h·l 그 달 최고·최저(월말 값 대비 천분율), x 그 달 안의 최대 낙폭(천분율).
    시작 달을 어디로 잡아도 하루 단위 최대 낙폭을 정확히 다시 계산할 수 있다."""
    i0 = bisect.bisect_left(dates, start)
    e, out = 1.0, {"m": [dates[i0 - 1][:7]], "e": [1.0], "h": [1000], "l": [1000], "x": [0]}
    day: List[float] = []
    for i in range(i0, len(c)):
        v, pv = w[i - 2], w[i - 3]
        e *= 1 + v * (c[i] / c[i - 1] - 1) + (1 - v) * cash[i - 1] - abs(v - pv) * COST
        day.append(e)
        if i + 1 == len(c) or dates[i + 1][:7] != dates[i][:7]:
            top, worst = 0.0, 0.0
            for q in day:
                top = max(top, q)
                worst = min(worst, q / top - 1)
            for k, q in (("m", dates[i][:7]), ("e", float(f"{e:.5g}")), ("h", round(max(day) / e * 1000)), ("l", round(min(day) / e * 1000)), ("x", round(worst * 1000))):
                out[k].append(q)
            day = []
    return out


def performance(dates: List[str], c: List[float], cash: List[float], w: List[float], start: str) -> Dict[str, Any]:
    i0 = bisect.bisect_left(dates, start)
    e = peak = 1.0
    worst = held = 0.0
    moves = 0
    for i in range(i0, len(c)):
        v, pv = w[i - 2], w[i - 3]
        e *= 1 + v * (c[i] / c[i - 1] - 1) + (1 - v) * cash[i - 1] - abs(v - pv) * COST
        peak = max(peak, e)
        worst = min(worst, e / peak - 1)
        held += v
        moves += abs(v - pv) > 1e-9
    years = (dt.date.fromisoformat(dates[-1]) - dt.date.fromisoformat(dates[i0])).days / 365.25
    cagr = (e ** (1 / years) - 1) * 100
    return {"cagr": round(cagr, 1), "mdd": round(worst * 100, 1), "calmar": round(cagr / max(-worst * 100, 1e-9), 3),
            "stock_avg": round(held / (len(c) - i0) * 100), "per_year": round(moves / years, 1)}


def build_index(rows: List[Tuple[str, float, float, float]], raw: Dict[str, Any], tk: str) -> Dict[str, Any]:
    dates = [r[0] for r in rows]
    c = [r[3] for r in rows]
    n = len(c)
    ma = sma(c, 200)
    below = [m is not None and x < m for x, m in zip(c, ma)]
    fall = [i >= 20 and ma[i - 20] is not None and ma[i] < ma[i - 20] for i in range(n)]  # type: ignore[operator]
    vix, baa, fg = (align(dates, raw[k]) for k in ("vix", "baa", "fg"))
    cash_y = align(dates, raw["tbill"], None)
    cash = [(v or 0.0) / 100 / 252 for v in cash_y]
    credit = [None if v is None else round(100 - v, 2) for v in rank_pct(baa, 756, 252)]
    rsi = rsi14(c)
    pe_rank = align(dates, raw["pe_rank"], None)
    margin = align(dates, raw["margin_yoy"], None)
    st, st_line = supertrend(rows)
    wk = weekly(rows)
    wst, _ = supertrend(wk)
    wdir = align(dates, {w[0]: float(s) for w, s in zip(wk, wst)}, None)

    s_temp, lamps = stage_temp(c, ma, baa, credit)
    s_dd, drop = stage_drop(c)
    both = [1 + int(b) + int(b and f) for b, f in zip(below, fall)]
    five_off = [b and x / m - 1 <= -0.05 if m else False for b, x, m in zip(below, c, ma)]
    ma50 = sma(c, 50)
    mom, mom_now = momentum(dates, c, cash)
    low60 = [min((x for x in rsi[max(0, i - 59):i + 1] if x is not None), default=None) if i >= 59 else None for i in range(n)]
    votes = [[a is not None and b is not None and a > b, m, k is not None and k > 25, q is not None and q <= 30]
             for a, b, m, k, q in zip(ma50, ma, mom, credit, low60)]
    stages = {
        "temp": s_temp,
        "temp_b": stage_vote(votes),
        "fg25": slow(stage_armed(fg, 25, 75, below, fall)),
        "ma200": slow([0 if not b else 1 if not f else 3 if o else 2 for b, f, o in zip(below, fall, five_off)]),
        "dd": s_dd,
        "pe": slow([k if p is not None and p >= 80 else 0 for k, p in zip(both, pe_rank)]),
        "aaii_md": [k if m is not None and m <= 0 else 0 for k, m in zip(both, margin)],
        "supertrend": slow([int(s == 0) + int(w == 0) + int(b) for s, w, b in zip(st, wdir, below)]),
        "rsi": slow(stage_armed(rsi, 30, 70, below, fall)),
        "vol": slow([sum((v or 0) >= k for k in (20, 30, 40)) if b else 0 for b, v in zip(below, vix)]),
    }
    # 안전장치: 200일선 아래이고 200일선도 내려가는 날이 5거래일 이어지면 주식 0. 하나라도 풀리면 그날 바로 원래 규칙으로.
    guard = slow([3 if b and f else 0 for b, f in zip(below, fall)])
    for sid in GUARDED:
        stages[sid] = [max(a, g) for a, g in zip(stages[sid], guard)]
    one = [1.0] * n
    hold = performance(dates, c, cash, one, START)
    hold11 = performance(dates, c, cash, one, SINCE)
    first = max(0, n - DAYS)
    items = []
    sim: Dict[str, Any] = {"latest_date": dates[-1], "hold": equity(dates, c, cash, one, START)}
    for sid, (name, rule, when, speed, share) in LEVELS.items():
        w = [share[k] for k in stages[sid]]
        full = performance(dates, c, cash, w, SINCE if sid == "fg25" else START)
        late = performance(dates, c, cash, w, SINCE)
        since = SINCE if sid == "fg25" else START
        sim[sid] = equity(dates, c, cash, w, since)
        flips = [[since, w[bisect.bisect_left(dates, since)]]] + [[dates[i], w[i]] for i in range(1, n) if w[i] != w[i - 1] and dates[i] > since]
        h = hold11 if sid == "fg25" else hold
        items.append({
            "id": sid, "name": name, "rule": rule, "speed": speed,
            "levels": [{"w": s, "when": t} for s, t in zip(share, when)],
            "w": w[-1], "from": "2011" if sid == "fg25" else "1991", **full,
            "late_cagr": late["cagr"], "late_mdd": late["mdd"], "late_calmar": late["calmar"],
            "hold_cagr": h["cagr"], "hold_mdd": h["mdd"],
            "flips": flips,
        })
    ours = [s for s in items if s["id"] in OURS]
    long_ = [s for s in items if s["id"] != "fg25"]

    def place(t: Dict[str, Any], group: List[Dict[str, Any]], key: str) -> List[int]:
        """[등수, 같은 값인 다른 전략 수, 비교한 전략 수]. 화면에 쓰는 소수 첫째 자리로 비교한다."""
        return [1 + sum(s[key] > t[key] for s in group), sum(s[key] == t[key] for s in group) - 1, len(group)]

    rank = {t["id"]: {"long": place(t, long_, "cagr"), "late": place(t, items, "late_cagr")} for t in ours}

    def r(x: List[Any], k: int = 0) -> List[Any]:
        return [None if v is None else (round(v, k) if k else round(v)) for v in x[first:]]

    # 증시온도계가 채권으로 옮긴 횟수와, 그중 더 낮은 값에 되산 횟수(체결은 신호 다음 거래일 종가)
    for s in ours[:1]:
        away = back = 0
        sold: Num = None
        for d, x in s["flips"][1:]:
            i = min(bisect.bisect_left(dates, d) + 1, n - 1)
            if x == 0:
                sold = c[i]
            elif sold is not None:
                away, back, sold = away + 1, back + int(c[i] < sold), None
        s["moves_done"], s["moves_won"] = away, back
    week = [i for i in range(n) if dates[i] >= START and (i + 1 == n or dt.date.fromisoformat(dates[i + 1]).isocalendar()[1] != dt.date.fromisoformat(dates[i]).isocalendar()[1])]
    big = 1 if c[-1] < 20000 else 0
    return {
        "meta": {
            "version": VERSION, "index": tk, "latest_date": dates[-1],
            "generated_at_kst": dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST"),
            "start": START, "since": SINCE, "cost_pct": 0.1,
            "note": "신호 다음 거래일 종가에 거래. 1999년 전 QQQ와 2020년 전 SGOV는 지수와 3개월 국채 금리로 대신 계산",
        },
        "rank": rank,
        "hold": {"cagr": hold["cagr"], "mdd": hold["mdd"], "late_cagr": hold11["cagr"], "late_mdd": hold11["mdd"]},
        "lamps": {"trend": lamps[-1][0], "slope": lamps[-1][1], "credit": lamps[-1][2],
                  "gap": round((c[-1] / ma[-1] - 1) * 100, 1),  # type: ignore[operator]
                  "slope20": round((ma[-1] / ma[-21] - 1) * 100, 2),  # type: ignore[operator]
                  "baa": baa[-1], "baa20": None if baa[-1] is None or baa[-21] is None else round(baa[-1] - baa[-21], 2)},
        "votes": {"on": votes[-1], "gap50": round((ma50[-1] / ma[-1] - 1) * 100, 1),  # type: ignore[operator]
                  "r12": None if mom_now[0] is None else round(mom_now[0] * 100, 1), "t12": None if mom_now[1] is None else round(mom_now[1] * 100, 1),
                  "credit": None if credit[-1] is None else round(100 - credit[-1]), "low60": None if low60[-1] is None else round(low60[-1])},
        "strategies": items, "sim": sim,
        "d": [x.replace("-", "")[2:] for x in dates[first:]],
        "c": r(c, big), "ma": r(ma, big), "st": r(st_line, big), "sd": st[first:],
        "rsi": r(rsi, 1), "vix": r(vix, 1), "fg": r(fg), "dd": r(drop, 1), "baa": r(baa, 2),
        "wd": [dates[i].replace("-", "")[2:] for i in week], "wc": [float(f"{c[i]:.5g}") for i in week], "wm": [float(f"{ma[i]:.5g}") for i in week],  # type: ignore[str-format]
        "wv": [None if vix[i] is None else round(vix[i], 1) for i in week], "wr": [None if rsi[i] is None else round(rsi[i], 1) for i in week],  # type: ignore[arg-type]
        "wf": [None if fg[i] is None or dates[i] < SINCE else round(fg[i]) for i in week], "wx": [round(drop[i], 1) for i in week],  # type: ignore[arg-type]
        "recession": raw["recession"], "crash": crashes(dates, c),
        "pe_now": raw["pe_now"], "pe_cut": raw["pe_cut"],
        "margin": raw["margin_bars"], "yoy": raw["yoy_bars"], "pe": raw["pe_month"],
    }


def build_all(out_dir: Path = Path("data")) -> Dict[str, Any]:
    ndx = yahoo("%5ENDX", 497000000)
    spx = yahoo("%5EGSPC", 0)
    raw: Dict[str, Any] = {
        "vix": {r[0]: r[3] for r in yahoo("%5EVIX", 497000000)},
        "baa": fred("BAA10Y"), "tbill": fred("DTB3"), "fg": fear_greed(),
    }
    # PER: S&P 500 종가 / 발표된 1년 이익, 10년(2,520거래일) 순위
    sd = [r[0] for r in spx]
    eps = align(sd, earnings(), None)
    pe = [None if e is None else r[3] / e for r, e in zip(spx, eps)]
    raw["pe_rank"] = {d: v for d, v in zip(sd, rank_pct(pe, 2520, 1260)) if v is not None}
    recent = sorted(v for v in pe[-2520:] if v is not None)
    raw["pe_now"] = round(pe[-1], 1)  # type: ignore[arg-type]
    raw["pe_cut"] = round(recent[-(-len(recent) * 4 // 5) - 1], 1)  # 오늘 기준 PER 상위 20%가 시작되는 배수
    month: Dict[str, List[Any]] = {}
    for r, e in zip(spx, eps):
        if r[0] >= "1991" and e:
            month[r[0][:7]] = [r[0][:7], round(r[3]), round(e, 1)]
    raw["pe_month"] = list(month.values())
    # 마진대출: 전년 대비, 분기 끝에서 75일 뒤부터 사용
    m = sorted(fred("BOGZ1FL663067003Q").items())
    raw["margin_yoy"] = {}
    for i in range(4, len(m)):
        use = (dt.date.fromisoformat(add_months(m[i][0], 3)) + dt.timedelta(days=75)).isoformat()
        raw["margin_yoy"][use] = m[i][1] / m[i - 4][1] - 1
    raw["margin_bars"] = [[d[:7], round(v / 1000)] for d, v in m if d >= "2014"]
    raw["yoy_bars"] = [[m[i][0][:7], round((m[i][1] / m[i - 4][1] - 1) * 100, 1)] for i in range(4, len(m)) if m[i][0] >= "1991"]
    raw["recession"] = recessions()

    result = {}
    for tk, rows in (("ndx", ndx), ("spx", spx)):
        obj = build_index(rows, raw, tk)
        check(obj)
        result[tk] = obj
    out_dir.mkdir(parents=True, exist_ok=True)
    files = {f"strategies_{tk}.json": obj for tk, obj in result.items()}
    files.update({f"strategies_sim_{tk}.json": obj.pop("sim") for tk, obj in result.items()})
    for name, obj in files.items():
        p = out_dir / name
        tmp = p.with_suffix(".tmp")
        tmp.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False), encoding="utf-8")
        tmp.replace(p)
    return result


def check(obj: Dict[str, Any]) -> None:
    """값이 이상하면 새 파일을 쓰지 않고 어제 파일을 남긴다."""
    if len(obj["d"]) != DAYS or len(obj["strategies"]) != len(LEVELS):
        raise RuntimeError("전략 자료 길이가 맞지 않습니다")
    for s in obj["strategies"]:
        if not (-20 < s["cagr"] < 40 and -95 < s["mdd"] < 0) or s["w"] not in W4:
            raise RuntimeError(f"전략 값이 범위를 벗어났습니다: {s['id']}")
    for k in ("vix", "baa", "fg"):
        if obj[k][-1] is None:
            raise RuntimeError(f"{k} 최신 값이 없습니다")


if __name__ == "__main__":
    for key, val in build_all().items():
        print(key, val["meta"]["latest_date"], val["rank"], val["hold"], val["lamps"])
        for s in val["strategies"]:
            print(f"  {s['id']:10s} {s['w']:.1f} {s['cagr']:5.1f} {s['mdd']:6.1f} | 2011~ {s['late_cagr']:5.1f} {s['late_mdd']:6.1f}")
