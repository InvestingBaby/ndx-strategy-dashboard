#!/usr/bin/env python3
"""핵심전략 4장과 스윙전략 3종, 예전 1배 전략 4종을 매일 다시 계산합니다 (2027-01-02).

결과
  data/ib_core4.json          첫 화면 핵심전략 4장, 바이앤홀드 비교, 예전 전략 4종(온도계·변속기·간단·추세)
  data/ib_swing_top4.json     전략별 쪽(새 4장과 스윙 3종)의 성적
  data/ib_swing_signals.json  전략별 쪽의 신호 차트
계산: 신호가 나온 날의 다음 거래일 종가에 거래, 전량 전환 0.1%, 배당 포함, 세전.
      SGOV가 없던 2020년 전은 3개월 국채 금리, QLD가 없던 2006년 전은 QQQ 2배에서 이자와 보수를 뺀 값.
값이 이상하면 아무 파일도 쓰지 않고 어제 파일을 남깁니다. 문구는 scripts/core4_text.json에 있습니다.
"""
from __future__ import annotations

import bisect
import datetime as dt
import json
import math
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence

import requests

UA = {"User-Agent": "Mozilla/5.0 (compatible; site-data-bot)"}
COST = 0.0005  # 판 금액과 산 금액에 각각 0.05%, 전량 전환이면 0.1%
Num = Optional[float]
# 지난 검산값(2007-01-01~2026-12-30): 연수익, 최대 낙폭. 크게 다르면 시세가 깨진 것이므로 멈춘다.
PROOF = {"core_fast": (23.56, -44.61), "core_onoff": (21.28, -41.99), "core_x15": (18.19, -37.5), "step3_safe": (13.11, -26.64)}


# ---------- 자료 ----------
def yahoo(symbol: str, folder: Optional[Path] = None) -> Dict[str, Dict[str, float]]:
    """날짜별 종가 c, 수정 종가 a, 고가 h, 저가 l. 장이 끝나지 않은 오늘 값은 버린다."""
    if folder:
        raw = json.loads((folder / f"y_{symbol}.json").read_text())
    else:
        last: Optional[Exception] = None
        raw = None
        for wait in (3, 10, 25, 0):
            try:
                r = requests.get(f"https://query1.finance.yahoo.com/v8/finance/chart/{requests.utils.quote(symbol)}"
                                 "?period1=0&period2=2000000000&interval=1d&events=div%2Csplit", headers=UA, timeout=40)
                if r.status_code == 200:
                    raw = r.json()
                    break
                last = RuntimeError(f"HTTP {r.status_code} {symbol}")
            except (requests.RequestException, ValueError) as exc:
                last = exc
            if wait:
                time.sleep(wait)
        if raw is None:
            raise last or RuntimeError(symbol)
    x = raw["chart"]["result"][0]
    q = x["indicators"]["quote"][0]
    adj = x["indicators"].get("adjclose", [{"adjclose": q["close"]}])[0]["adjclose"]
    off = x["meta"].get("gmtoffset", 0)
    now = time.time()
    end = ((x["meta"].get("currentTradingPeriod") or {}).get("regular") or {}).get("end", 0)
    out: Dict[str, Dict[str, float]] = {}
    for t, c, a, h, l in zip(x["timestamp"], q["close"], adj, q["high"], q["low"]):
        if c is None or a is None:
            continue
        if not folder and now < end + 900 and dt.date.fromtimestamp(t + off) == dt.date.fromtimestamp(end + off):
            continue
        out[(dt.datetime(1970, 1, 1) + dt.timedelta(seconds=t + off)).strftime("%Y-%m-%d")] = {
            "c": float(c), "a": float(a), "h": float(h if h is not None else c), "l": float(l if l is not None else c)}
    return out


def rets(src: Dict[str, Dict[str, float]], days: List[str]) -> List[Num]:
    """수정 종가의 하루 수익률. 앞 거래일 값이 없으면 없음."""
    out: List[Num] = [None]
    for p, d in zip(days, days[1:]):
        out.append(src[d]["a"] / src[p]["a"] - 1 if d in src and p in src else None)
    return out


# ---------- 지표 ----------
def sma(x: Sequence[float], n: int) -> List[Num]:
    out: List[Num] = []
    s = 0.0
    for i, v in enumerate(x):
        s += v - (x[i - n] if i >= n else 0.0)
        out.append(s / n if i >= n - 1 else None)
    return out


def rsi(x: Sequence[float], n: int) -> List[Num]:
    out: List[Num] = [None]
    u = v = 0.0
    for i in range(1, len(x)):
        d = x[i] - x[i - 1]
        a = 1.0 / n if i > 1 else 1.0
        u += (max(d, 0.0) - u) * a
        v += (max(-d, 0.0) - v) * a
        out.append(None if i < n else 100.0 if v == 0 else 100 - 100 / (1 + u / v))
    return out


def vol20(r: Sequence[float]) -> List[Num]:
    out: List[Num] = [None] * len(r)
    for i in range(20, len(r)):
        w = r[i - 19:i + 1]
        m = sum(w) / 20
        out[i] = math.sqrt(sum((z - m) ** 2 for z in w) / 19 * 252) * 100
    return out


def wait3(raw: Sequence[int]) -> List[int]:
    """같은 신호가 3거래일 이어져야 바꾼다."""
    out: List[int] = []
    cur = prev = raw[0]
    k = 0
    for x in raw:
        k = k + 1 if x == prev else 1
        prev = x
        if x != cur and k >= 3:
            cur = x
        out.append(cur)
    return out


def streak(raw: Sequence[int], cur: int) -> int:
    k = 0
    for x in reversed(raw):
        if x != raw[-1] or x == cur or k == 3:
            break
        k += 1
    return k


# ---------- 성적 ----------
def grow(w: Sequence[Sequence[float]], r: Sequence[Sequence[float]]) -> List[float]:
    """w는 그날 종가로 정한 비중. 다음 날 종가에 바꾸므로 그다음 날 수익부터 적용된다."""
    out = []
    for i in range(len(w)):
        h, p = w[max(0, i - 2)], w[max(0, i - 3)]
        out.append(sum(a * b for a, b in zip(h, r[i])) - sum(abs(a - b) for a, b in zip(h, p)) * COST)
    return out


def stat(g: Sequence[float], days: List[str], start: str, w: Optional[Sequence[Sequence[float]]] = None, end: str = "9999") -> Dict[str, Any]:
    a, b = bisect.bisect_left(days, start), bisect.bisect_right(days, end)
    v = top = 1.0
    low = 0.0
    yr: Dict[str, float] = {}
    for i in range(a, b):
        v *= 1 + g[i]
        top = max(top, v)
        low = min(low, v / top - 1)
        yr[days[i][:4]] = yr.get(days[i][:4], 1.0) * (1 + g[i])
    y = (dt.date.fromisoformat(days[b - 1]) - dt.date.fromisoformat(days[a])).days / 365.25
    c = (v ** (1 / y) - 1) * 100 if y > 0.95 else (v - 1) * 100
    n = sum(any(abs(p - q) > 1e-9 for p, q in zip(w[max(0, i - 1)], w[max(0, i - 2)])) for i in range(a, b)) if w else 0
    win = sum(x > 1 for x in yr.values())
    return {"cagr": round(c, 1), "mdd": round(low * 100, 1), "calmar": round(c / max(-low * 100, 1e-9), 2), "win_yrs": win, "tot_yrs": len(yr),
            "win_rate": round(win / len(yr) * 100, 1), "trades_yr": round(n / y, 1), "final_10m_man": round(v * 1000, 1), "multiple": round(v, 1),
            "_c": c, "_m": low * 100}


def months(g: Sequence[float], days: List[str], start: str) -> Dict[str, List[Any]]:
    """계산기와 비교 차트용 월별 자산. build_strategies.py의 equity()와 같은 모양."""
    a = bisect.bisect_left(days, start)
    e = 1.0
    o: Dict[str, List[Any]] = {"m": [days[a - 1][:7]], "e": [1.0], "h": [1000], "l": [1000], "x": [0]}
    box: List[float] = []
    for i in range(a, len(days)):
        e *= 1 + g[i]
        box.append(e)
        if i + 1 == len(days) or days[i + 1][:7] != days[i][:7]:
            top = low = 0.0
            for q in box:
                top = max(top, q)
                low = min(low, q / top - 1)
            for k, q2 in (("m", days[i][:7]), ("e", float(f"{e:.5g}")), ("h", round(max(box) / e * 1000)), ("l", round(min(box) / e * 1000)), ("x", round(low * 1000))):
                o[k].append(q2)
            box = []
    return o


def flips(w: Sequence[Any], days: List[str], start: str) -> List[List[Any]]:
    a = bisect.bisect_left(days, start)
    return [[start, w[a]]] + [[days[i], w[i]] for i in range(a + 1, len(w)) if w[i] != w[i - 1]]


def clean(x: Dict[str, Any]) -> Dict[str, Any]:
    return {k: v for k, v in x.items() if k[0] != "_"}


# ---------- 규칙 ----------
def old4(c: List[float], hi: List[float], lo: List[float]) -> Dict[str, List[float]]:
    """예전 첫 화면의 1배 전략 4종. 주식 비중(0, 0.5, 1). 나머지는 현금(SGOV)."""
    m200, m180, m50, r10, r3 = sma(c, 200), sma(c, 180), sma(c, 50), rsi(c, 10), rsi(c, 3)
    o: Dict[str, List[float]] = {"temp": [], "gear3": [], "simple2": [], "trend180": []}
    hold = 0
    on = False
    for i, x in enumerate(c):
        up200 = m200[i] is not None and x > m200[i]  # type: ignore[operator]
        up180 = m180[i] is not None and x > m180[i]  # type: ignore[operator]
        r = 50.0 if r10[i] is None else r10[i]
        o["temp"].append((0.5 if r > 79 else 1.0) if up200 else (1.0 if r < 31 else 0.0))  # type: ignore[operator]
        if r3[i] is not None and r3[i] < 10:  # type: ignore[operator]
            hold = 15
        k = up180 or hold > 0
        hold -= hold > 0
        o["simple2"].append(1.0 if k else 0.0)
        o["gear3"].append(1.0 if k else 0.5 if m50[i] is not None and x > m50[i] else 0.0)  # type: ignore[operator]
        if m180[i] is not None:
            on = True if x > m180[i] * 1.01 else False if x < m180[i] * 0.99 else on  # type: ignore[operator]
        a = max(0, i - 4)
        top, low = max(hi[a:i + 1]), min(lo[a:i + 1])
        o["trend180"].append(1.0 if on or (top > low and -100 * (top - x) / (top - low) < -85) else 0.0)
    return o


def label(w: Sequence[float]) -> str:
    return " · ".join(f"{n} {round(v * 100)}%" for n, v in (("QLD", w[1]), ("QQQ", w[0]), ("SGOV", w[2])) if v > 0.005)


def build(out_dir: Path = Path("data"), folder: Optional[Path] = None) -> Dict[str, Any]:
    T = json.loads((Path(__file__).resolve().parent / "core4_text.json").read_text(encoding="utf-8"))
    Q, L, S, B, N, V = (yahoo(s, folder) for s in ("QQQ", "QLD", "SGOV", "^IRX", "^NDX", "^VIX"))
    P, G = yahoo("SPY", folder), yahoo("^GSPC", folder)
    last = max(Q)
    if not (last in L and last in S and last in N and last in P and last in G):
        raise RuntimeError(f"{last} 시세가 모두 나오지 않았습니다")
    days = [d for d in sorted(N) if d <= last]
    bill: Dict[str, float] = {}
    v = 0.0
    for d in sorted(set(days) | set(B)):
        v = B[d]["c"] if d in B else v
        bill[d] = v / 100 / 252
    cash = [bill[d] for d in days]
    nd = rets(N, days)
    q = [(a if a is not None else b) or 0.0 for a, b in zip(rets(Q, days), nd)]
    l = [a if a is not None else 2 * x - c - 0.0095 / 252 for a, x, c in zip(rets(L, days), q, cash)]
    l[0] = 0.0
    s = [a if a is not None else c for a, c in zip(rets(S, days), cash)]
    R = list(zip(q, l, s))
    px = [1.0]
    for x in q[1:]:
        px.append(px[-1] * (1 + x))
    k = Q[last]["a"] / px[-1]
    px = [x * k for x in px]
    m, m50, hv, r14 = sma(px, 200), sma(px, 50), vol20(q), rsi(px, 14)
    n = len(px)
    up = [b is not None and a > b for a, b in zip(px, m)]
    H = [999.0 if z is None else z for z in hv]

    def gear(hi: float) -> List[int]:
        return [2 if u and z < hi else 0 if not u and z >= 25 else 1 for u, z in zip(up, H)]
    raw = {"step3_simple": [2 if u else 0 for u in up], "step3_balance": gear(25), "step3_max": gear(35), "core_onoff": [2 if u and z < 35 else 0 for u, z in zip(up, H)]}
    raw["step3_safe"], raw["core_x15"] = raw["step3_balance"], raw["step3_max"]
    code = {i: wait3(z) for i, z in raw.items()}
    back = [b is not None and r is not None and a > b and r > 50 and z < 30 for a, b, r, z in zip(px, m50, r14, H)]
    code["core_fast"] = [1 if c == 0 and b else c for c, b in zip(code["step3_max"], back)]
    raw["core_fast"] = raw["step3_max"]
    full = {2: (0.0, 1.0, 0.0), 1: (1.0, 0.0, 0.0), 0: (0.0, 0.0, 1.0)}
    mix = {"step3_safe": {2: (0.0, 0.5, 0.5), 1: (0.5, 0.0, 0.5), 0: full[0]}, "core_x15": {2: (0.5, 0.5, 0.0), 1: (0.5, 0.0, 0.5), 0: full[0]}}
    W = {i: [mix.get(i, full)[c] for c in z] for i, z in code.items()}
    g = {i: grow(w, R) for i, w in W.items()}

    for i, (c0, m0) in PROOF.items():
        t = stat(g[i], days, "2007-01-01", None, "2026-12-30")
        if abs(t["_c"] - c0) > 0.3 or abs(t["_m"] - m0) > 0.6:
            raise RuntimeError(f"{i} 검산값과 다릅니다: {t['_c']:.2f}/{t['_m']:.2f}, 기준 {c0}/{m0}")

    base = int(last[:4]) - (0 if last[5:] >= "12-28" else 1)
    begin = {"30y": f"{base - 29}-01-01", "20y": f"{base - 19}-01-01", "10y": f"{base - 9}-01-01", "5y": f"{base - 4}-01-01"}
    gap, hnow = (px[-1] / m[-1] - 1) * 100, H[-1]  # type: ignore[operator]
    me = [i for i in range(n) if days[i] >= begin["10y"] and (i + 1 == n or days[i + 1][:7] != days[i][:7])]

    def curve(z: Sequence[float]) -> List[float]:
        e, a, o = 1.0, bisect.bisect_left(days, begin["10y"]), {}
        for i in range(a, n):
            e *= 1 + z[i]
            o[i] = round(e, 3)
        return [o[i] for i in me]

    def bench(z: Sequence[float]) -> Dict[str, Any]:
        return {p: clean(stat(z, days, a)) for p, a in begin.items()}
    cond = f"지금 200일선 {gap:+.2f}%, 변동성 {hnow:.1f}%".replace("-", "−")
    hint = {
        "step3_simple": "200일선을 3거래일 " + ("밑돌면 SGOV" if code["step3_simple"][-1] else "웃돌면 QLD"),
        "core_onoff": "200일선 위이고 변동성 35% 미만인 날이 3거래일 이어지면 QLD" if not code["core_onoff"][-1] else "200일선을 밑돌거나 변동성 35%를 넘은 날이 3거래일 이어지면 SGOV",
        "core_fast": {0: "50일선 위, RSI 50 초과, 변동성 30% 미만이 모두 맞으면 바로 QQQ", 1: "200일선 위로 3거래일이면 QLD, 빠른 복귀 조건이 깨지면 SGOV", 2: "200일선을 밑돌거나 변동성 35%를 넘은 날이 3거래일 이어지면 줄임"}[code["core_fast"][-1]],
    }
    items = []
    for z in T["strategies"]:
        i = z["id"]
        w = W[i][-1]
        c = code[i][-1]
        st = {p: clean(stat(g[i], days, a, W[i])) for p, a in begin.items()}
        yr = {y: round((math.prod(1 + g[i][j] for j in range(n) if days[j][:4] == y) - 1) * 100, 1)
              for y in ("2000", "2001", "2002", "2008", "2020", "2022", "2023", "2024", "2025", "2026")}
        name = {2: "공격", 1: "완충", 0: "대피"}[c]
        it = {**z, "trigger_hint": hint.get(i, "200일선 위이고 변동성이 기준 아래인 날이 3거래일 이어지면 QLD 진입" if c < 2 else "200일선을 밑돌거나 변동성이 기준을 넘은 날이 3거래일 이어지면 줄임") + f" ({cond})",
              "now": {"date": last, "signal": f"{name} ({label(w).split(' ')[0] if c else 'SGOV'})", "tone": {2: "up", 1: "gd", 0: "dn"}[c], "alloc": label(w),
                      "qld_pct": round(w[1] * 100), "qqq_pct": round(w[0] * 100), "safe_pct": round(w[2] * 100), "safe_etf": "SGOV", "confirm_days": 3, "confirm_streak": streak(raw[i], code["step3_max"][-1] if i == "core_fast" else c)},
              "stats": st, "crisis": yr, "curve_10y": curve(g[i])}
        if i == "step3_max":
            it["badge"] = f"10년 연 {st['10y']['cagr']}%"
            it["weakness"] = f"변동성 허용폭(35%)이 넓어 20년 동안 최대 {st['20y']['mdd']}%, 30년 동안 최대 {st['30y']['mdd']}%까지 줄었던 적이 있음"
        items.append(it)
    top = {
        "updated_at": last, "period_start": {p: int(a[:4]) for p, a in begin.items()},
        "source": f"Yahoo Finance 수정종가 (1997~{last} · 신호 다음 날 종가 매매 · 왕복 0.1% 반영 · 세전 · QLD 상장 2006-06 전은 나스닥100으로 계산한 값)",
        "disclaimer": "과거 백테스트 기준이며 미래 수익을 보장하지 않습니다. 투자 판단과 책임은 본인에게 있습니다.",
        "basis_note": "신호 다음 날 종가에 사고판 것으로 매일 다시 계산합니다.", "fix_note": "2027-01-01에 계산을 바로잡았습니다(전에는 신호 당일 종가 기준).",
        "market_now": {"ndx_vs_200ma_pct": round(gap, 2), "vol20_pct": round(hnow, 1), "vix": round(V[max(V)]["c"], 1), "bond_shield": "SGOV"},
        "benchmark_qqq": bench(q), "benchmark_qld": bench(l),
        "curve_10y_dates": [days[i] for i in me], "curve_10y_qqq": curve(q), "strategies": items,
    }
    a = bisect.bisect_left(days, "2000-01-03")
    sig: Dict[str, Any] = {"meta": {"updated_at": last, "start_date": days[a], "ticker": "QQQ", "ticker_label": "QQQ (나스닥100 ETF)",
                                    "source": "Yahoo Finance QQQ 수정종가 일봉 (3거래일 연속 확인 · 다음 날 종가 리밸런싱)"},
                           "d": days[a:], "c": [round(x, 2) for x in px[a:]], "m": [round(x, 2) for x in m[a:]],  # type: ignore[arg-type]
                           "g": [round((x / y - 1) * 100, 2) for x, y in zip(px[a:], m[a:])], "v": [round(x, 1) for x in H[a:]], "strategies": {}}  # type: ignore[operator]
    for it in items:
        c2 = code[it["id"]]
        e = [c2[j - 1] for j in range(a, n)]  # 산 날 기준이라 신호보다 하루 뒤
        sig["strategies"][it["id"]] = {"init": e[0], "cur": e[-1], "flips": [[j, e[j - 1], e[j]] for j in range(1, len(e)) if e[j] != e[j - 1]]}

    # 첫 화면
    by = {it["id"]: it for it in items}
    y1, m6 = (dt.date.fromisoformat(last) - dt.timedelta(days=x) for x in (365, 182))
    short = {"1y": y1.isoformat(), "6m": m6.isoformat()}

    def bm(z: Sequence[float], dd: List[str]) -> Dict[str, Any]:
        o = {}
        for p, a0 in {**begin, **short}.items():
            t = stat(z, dd, a0)
            o[p] = {"cagr": t["cagr"] if p not in short else round((math.prod(1 + z[j] for j in range(bisect.bisect_right(dd, a0), len(dd))) - 1) * 100, 1), "mdd": t["mdd"]}
        return o
    core = {"as_of": last, "since": begin["20y"][:4], "generated_at_kst": dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST"),
            "basis": "신호 다음 날 종가, 전량 전환 0.1%, 배당 포함, 세전", "cards": [], "sim": {}, "old": {}}
    for i in T["home"]:
        it = by[i]
        f = flips([label(w) for w in W[i]], days, begin["20y"])
        core["cards"].append({"id": i, "slug": it["slug"], "name": it["name"], "who": it["who"], "today": it["now"]["alloc"], "w": [it["now"]["qld_pct"], it["now"]["qqq_pct"], it["now"]["safe_pct"]],
                              "changed": f[-1][0], "prev": f[-2][1] if len(f) > 1 else "", **{p: {x: it["stats"][p][x] for x in ("cagr", "mdd", "trades_yr")} for p in ("20y", "10y", "5y")}})
        core["sim"][i] = {x: y for x, y in months(g[i], days, begin["20y"]).items() if x in ("m", "e")}

    for tk, idx, etf, dd in (("ndx", N, Q, days), ("spx", G, P, [d for d in sorted(G) if "1985-10-01" <= d <= last])):
        e1 = rets(etf, dd)
        sr = [x if x is not None else 0.0 for x in rets(idx, dd)]
        sr = [x if x is not None else y for x, y in zip(e1, sr)]
        c3 = [1.0]  # ETF 수정 종가, 상장 전은 지수로 이어 붙인 값
        for x in sr[1:]:
            c3.append(c3[-1] * (1 + x))
        src = [etf[d] if d in etf else idx[d] for d in dd]
        sm = dict(zip(days, s))
        sc = [sm.get(d, 0.0) for d in dd]
        r2 = [(x, 0.0, y) for x, y in zip(sr, sc)]
        hs = {p: stat(sr, dd, begin[p]) for p in ("20y", "10y")}
        block: Dict[str, Any] = {"bm": bm(sr, dd), "strategies": [], "sim": {"hold": months(sr, dd, "1991-01-02")}}
        for i, z2 in old4(c3, [x * o3["h"] / o3["c"] for x, o3 in zip(c3, src)], [x * o3["l"] / o3["c"] for x, o3 in zip(c3, src)]).items():
            w2 = [(x, 0.0, 1 - x) for x in z2]
            g2 = grow(w2, r2)
            t20, t10 = stat(g2, dd, begin["20y"], w2), stat(g2, dd, begin["10y"], w2)
            f2 = flips(z2, dd, "1991-01-02")
            a2 = bisect.bisect_left(dd, begin["20y"])
            block["strategies"].append({**T["old"][i], "id": i, "w": z2[-1], "from": begin["20y"][:4], "cagr": t20["cagr"], "mdd": t20["mdd"], "calmar": t20["calmar"],
                                        "stock_avg": round(sum(z2[a2:]) / (len(z2) - a2) * 100), "per_year": t20["trades_yr"], "late_cagr": t20["cagr"], "late_mdd": t20["mdd"], "late_calmar": t20["calmar"],
                                        "cagr10": t10["cagr"], "mdd10": t10["mdd"], "hold_cagr": hs["20y"]["cagr"], "hold_mdd": hs["20y"]["mdd"], "flips": f2})
            block["sim"][i] = months(g2, dd, "1991-01-02")
        core["old"][tk] = block

    check(top, sig, core)
    out_dir.mkdir(parents=True, exist_ok=True)
    made = {"ib_swing_top4.json": top, "ib_swing_signals.json": sig, "ib_core4.json": core}
    text = {k2: json.dumps(v2, ensure_ascii=False, separators=(",", ":"), allow_nan=False) for k2, v2 in made.items()}
    for name2, t2 in text.items():
        tmp = (out_dir / name2).with_suffix(".tmp")
        tmp.write_text(t2, encoding="utf-8")
        tmp.replace(out_dir / name2)
    return made


def check(top: Dict[str, Any], sig: Dict[str, Any], core: Dict[str, Any]) -> None:
    if len(core["cards"]) != 4 or len(top["strategies"]) != 7 or len({len(sig[k]) for k in "dcmgv"}) != 1:
        raise RuntimeError("전략 수나 길이가 맞지 않습니다")
    for z in top["strategies"]:
        for p, t in z["stats"].items():
            if not (0 < t["cagr"] < 45 and -90 < t["mdd"] < 0):
                raise RuntimeError(f"{z['id']} {p} 값이 범위를 벗어났습니다")
    if (dt.date.today() - dt.date.fromisoformat(core["as_of"])).days > 6:
        raise RuntimeError("시세가 6일 넘게 늦습니다")


if __name__ == "__main__":
    import sys
    r0 = build(Path(sys.argv[1]) if len(sys.argv) > 1 else Path("data"), Path(sys.argv[2]) if len(sys.argv) > 2 else None)
    for c0 in r0["ib_core4.json"]["cards"]:
        print(r0["ib_core4.json"]["as_of"], c0["name"], c0["today"], c0["changed"], c0["prev"], c0["20y"], c0["10y"], c0["5y"])
    for k0, b0 in r0["ib_core4.json"]["old"].items():
        print(k0, b0["bm"])
        for s0 in b0["strategies"]:
            print("  ", s0["id"], s0["w"], s0["cagr"], s0["mdd"], s0["cagr10"], s0["mdd10"], s0["per_year"])
    for s0 in r0["ib_swing_top4.json"]["strategies"]:
        print(s0["id"], s0["now"]["alloc"], s0["now"]["confirm_streak"], {p: (t["cagr"], t["mdd"], t["trades_yr"]) for p, t in s0["stats"].items()}, s0["trigger_hint"])
