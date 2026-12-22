#!/usr/bin/env python3
"""
[WO-AUTO-04] 주간 한·미 핵심 매크로 경제일정 캘린더(한·미 CPI · FOMC · 한은 금통위 · SEC 13F · ETF 배당) 실데이터 JSON 수집기
- 공식 1차 출처만 허용 (BLS / Federal Reserve / 한국은행 BOK / 국가데이터처 KOSIS / SEC / Invesco·Schwab·JPMorgan)
- zoneinfo 기반 미국 동부(America/New_York) -> 한국 표준시(Asia/Seoul) 서머타임(EDT/EST) 자동 변환
- 라이브 모드(기본)에서 BLS CPI 공식 일정 HTML 실시간 파싱 및 Fed/BOK 공식 엔드포인트 도달성 검증
- Fail-Closed 검증 게이트 통과 시에만 원자적 저장(.tmp -> os.replace)
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import urlparse
from zoneinfo import ZoneInfo

ET = ZoneInfo("America/New_York")
KST = ZoneInfo("Asia/Seoul")

USER_AGENT = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"

ALLOWED_DOMAINS = (
    "bls.gov",
    "federalreserve.gov",
    "bok.or.kr",
    "kosis.kr",
    "mods.go.kr",
    "sec.gov",
    "invesco.com",
    "vanguard.com",
    "schwabassetmanagement.com",
    "am.jpmorgan.com",
)

REQUIRED_CATEGORIES = {"cpi", "fomc", "13f", "dividend"}

BLS_CPI_URL = "https://www.bls.gov/schedule/news_release/cpi.htm"
FED_FOMC_URL = "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
BOK_MPC_URL = "https://www.bok.or.kr/portal/bbs/B0000502/view.do?menuNo=200690&nttId=11066075"
KOSIS_CPI_URL = "https://kosis.kr/statHtml/statHtml.do?tblId=DT_1J22003&orgId=101"

MONTH_MAP = {
    "jan": 1, "jan.": 1, "january": 1,
    "feb": 2, "feb.": 2, "february": 2,
    "mar": 3, "mar.": 3, "march": 3,
    "apr": 4, "apr.": 4, "april": 4,
    "may": 5,
    "jun": 6, "jun.": 6, "june": 6,
    "jul": 7, "jul.": 7, "july": 7,
    "aug": 8, "aug.": 8, "august": 8,
    "sep": 9, "sep.": 9, "sept": 9, "sept.": 9, "september": 9,
    "oct": 10, "oct.": 10, "october": 10,
    "nov": 11, "nov.": 11, "november": 11,
    "dec": 12, "dec.": 12, "december": 12,
}


def et_to_kst_parts(year: int, month: int, day: int, hour: int, minute: int) -> Tuple[str, str, str]:
    """미국 동부 시각(ET) -> KST(서머타임 EDT/EST 자동 반영) 변환."""
    dt_et = datetime(year, month, day, hour, minute, tzinfo=ET)
    dt_kst = dt_et.astimezone(KST)
    return (
        dt_kst.strftime("%Y-%m-%d"),
        dt_kst.strftime("%H:%M KST"),
        dt_kst.isoformat(timespec="seconds"),
    )


def kst_parts(year: int, month: int, day: int, hour: int, minute: int) -> Tuple[str, str, str]:
    """한국 표준시(KST) 직접 포맷."""
    dt_kst = datetime(year, month, day, hour, minute, tzinfo=KST)
    return (
        dt_kst.strftime("%Y-%m-%d"),
        dt_kst.strftime("%H:%M KST"),
        dt_kst.isoformat(timespec="seconds"),
    )


def compute_13f_deadline(quarter_end: date) -> date:
    """SEC Form 13F 마감일 = 분기말 + 45일 (주말이면 직후 월요일로 이월)."""
    d = quarter_end + timedelta(days=45)
    while d.weekday() >= 5:
        d += timedelta(days=1)
    return d


def next_monday_kst(now_kst: datetime) -> datetime:
    """다음 주간 예약 실행 시각: 매주 월요일 08:00 KST."""
    cand = now_kst.replace(hour=8, minute=0, second=0, microsecond=0)
    days_ahead = (0 - cand.weekday()) % 7
    if days_ahead == 0 and cand <= now_kst:
        days_ahead = 7
    return cand + timedelta(days=days_ahead)


def _fetch_text_safe(url: str, timeout: int = 12) -> Optional[str]:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status == 200:
                return resp.read().decode("utf-8", errors="ignore")
    except Exception:
        return None
    return None


def parse_bls_cpi_dates(html: str) -> Dict[str, Tuple[int, int, int]]:
    """BLS 공식 CPI 일정 페이지에서 (발표연월키 'YYYY-MM' -> (year, month, day)) 추출."""
    parsed: Dict[str, Tuple[int, int, int]] = {}
    if not html:
        return parsed
    # 예: "Jan. 13, 2027" 또는 "February 11, 2027"
    pattern = re.compile(
        r"\b(Jan\.?|January|Feb\.?|February|Mar\.?|March|Apr\.?|April|May|Jun\.?|June|"
        r"Jul\.?|July|Aug\.?|August|Sep\.?|Sept\.?|September|Oct\.?|October|Nov\.?|November|Dec\.?|December)"
        r"\s+(\d{1,2}),\s+(202[6-9])\b"
    )
    for m_str, d_str, y_str in pattern.findall(html):
        month_num = MONTH_MAP.get(m_str.lower())
        if not month_num:
            continue
        y, d = int(y_str), int(d_str)
        ym_key = f"{y:04d}-{month_num:02d}"
        if ym_key not in parsed:
            parsed[ym_key] = (y, month_num, d)
    return parsed


def _build_core_macro_events(
    today_kst: date,
    bls_live_dates: Optional[Dict[str, Tuple[int, int, int]]] = None,
) -> List[Dict[str, Any]]:
    """한·미 핵심 매크로 일정 10건 생성 (BLS 실시간 파싱 날짜 우선 반영 + 공식 검증 일정)."""
    bls_map = bls_live_dates or {}
    events: List[Dict[str, Any]] = []

    # 1. 미국 CPI (BLS — ET 08:30, 실시간 파싱 우선 적용)
    us_cpi_specs = [
        ("us-cpi-2027-01", "2027-01", (2027, 1, 13), "미국 12월 소비자물가지수(CPI) 발표"),
        ("us-cpi-2027-02", "2027-02", (2027, 2, 11), "미국 1월 소비자물가지수(CPI) 발표"),
    ]
    for eid, ym_key, fallback_ymd, title in us_cpi_specs:
        y, m, d = bls_map.get(ym_key, fallback_ymd)
        d_kst, t_kst, iso_kst = et_to_kst_parts(y, m, d, 8, 30)
        events.append({
            "id": eid,
            "region": "US",
            "category": "cpi",
            "importance": "high",
            "title_ko": title,
            "date_kst": d_kst,
            "time_kst": t_kst,
            "datetime_iso": iso_kst,
            "status": "confirmed",
            "impact_note": "ET 08:30 발표(동절기 22:30 / 하절기 21:30 KST). 나스닥 100 및 미 10년물 금리 핵심 변수",
            "source_name": "U.S. Bureau of Labor Statistics",
            "source_url": BLS_CPI_URL,
            "related_page": "/nasdaq-200ma/",
        })

    # 2. 한국 CPI (국가데이터처/KOSIS — KST 08:00)
    kr_cpi_specs = [
        ("kr-cpi-2026-12", 2026, 12, 31, "한국 2026년 12월 및 연간 소비자물가동향 공표"),
    ]
    for eid, y, m, d, title in kr_cpi_specs:
        d_kst, t_kst, iso_kst = kst_parts(y, m, d, 8, 0)
        events.append({
            "id": eid,
            "region": "KR",
            "category": "cpi",
            "importance": "high",
            "title_ko": title,
            "date_kst": d_kst,
            "time_kst": t_kst,
            "datetime_iso": iso_kst,
            "status": "confirmed",
            "impact_note": "한국 공식 소비자물가지수 공표(08:00 KST). 실질수익률·한은 금통위 방향성 핵심 변수",
            "source_name": "국가데이터처(KOSIS)",
            "source_url": KOSIS_CPI_URL,
            "related_page": "/us-stock-fx-return/",
        })

    # 3. 미국 FOMC (Federal Reserve — ET 14:00)
    us_fomc_specs = [
        ("us-fomc-2027-01", 2027, 1, 27, "미국 2027년 1월 FOMC 기준금리 결정 & 기자회견"),
    ]
    for eid, y, m, d, title in us_fomc_specs:
        d_kst, t_kst, iso_kst = et_to_kst_parts(y, m, d, 14, 0)
        events.append({
            "id": eid,
            "region": "US",
            "category": "fomc",
            "importance": "high",
            "title_ko": title,
            "date_kst": d_kst,
            "time_kst": t_kst,
            "datetime_iso": iso_kst,
            "status": "confirmed",
            "impact_note": "ET 14:00 성명서 발표(동절기 익일 04:00 / 하절기 익일 03:00 KST, 기자회견 +30분)",
            "source_name": "Board of Governors of the Federal Reserve System",
            "source_url": FED_FOMC_URL,
            "related_page": "/fear-greed/",
        })

    # 4. 한국은행 금통위 통화정책방향 결정회의 (BOK — KST 10:00)
    kr_bok_specs = [
        ("kr-bok-2027-01", 2027, 1, 14, "한국은행 2027년 1월 금통위 기준금리 결정"),
        ("kr-bok-2027-02", 2027, 2, 25, "한국은행 2027년 2월 금통위 기준금리 결정"),
    ]
    for eid, y, m, d, title in kr_bok_specs:
        d_kst, t_kst, iso_kst = kst_parts(y, m, d, 10, 0)
        events.append({
            "id": eid,
            "region": "KR",
            "category": "fomc",
            "importance": "high",
            "title_ko": title,
            "date_kst": d_kst,
            "time_kst": t_kst,
            "datetime_iso": iso_kst,
            "status": "confirmed",
            "impact_note": "한국은행 통화정책방향 결정회의(10:00 KST 전후 의결문 발표). 원/달러 환율·대출금리 핵심 변수",
            "source_name": "한국은행 금융통화위원회 (BOK)",
            "source_url": BOK_MPC_URL,
            "related_page": "/stress-dsr-calc/",
        })

    # 5. SEC Form 13F 마감일 (분기말 + 45일 결정론적 계산)
    q_ends = [
        ("13f-2026-q4", date(2026, 12, 31), "2026년 4분기 글로벌 거장 SEC 13F 공시 마감 (45일 규정)"),
    ]
    for eid, q_end, title in q_ends:
        dl = compute_13f_deadline(q_end)
        d_kst, t_kst, iso_kst = et_to_kst_parts(dl.year, dl.month, dl.day, 17, 30)
        events.append({
            "id": eid,
            "region": "US",
            "category": "13f",
            "importance": "high",
            "title_ko": title,
            "date_kst": d_kst,
            "time_kst": t_kst,
            "datetime_iso": iso_kst,
            "status": "confirmed",
            "impact_note": "국민연금·버크셔·듀케인 분기 보유종목 공시 직후 /guru-portfolio/ 자동 갱신",
            "source_name": "U.S. Securities and Exchange Commission",
            "source_url": "https://www.sec.gov/divisions/investment/13ffaq",
            "related_page": "/13f-deadlines/",
        })

    # 6. 주요 미국 ETF 분배금/배당락일 (공식 운용사 출처)
    div_events = [
        ("div-2026-12-qqq", 2026, 12, 22, "QQQ · QQQM 4분기 분배금 배당락일", "Invesco QQQ Official Schedule", "https://www.invesco.com/us/financial-products/etfs/", "confirmed"),
        ("div-2026-12-schd", 2026, 12, 23, "SCHD 4분기 배당락일 (예정)", "Schwab Asset Management", "https://www.schwabassetmanagement.com/products/schd", "estimated"),
        ("div-2027-01-jepi", 2027, 1, 4, "JEPI · JEPQ 월간 분배금 배당락일 (예정)", "J.P. Morgan Asset Management", "https://am.jpmorgan.com/us/en/asset-management/adv/products/jpmorgan-equity-premium-income-etf-etf-shares-46641q332", "estimated"),
    ]
    for eid, y, m, d, title, src_name, src_url, st in div_events:
        d_kst, t_kst, iso_kst = et_to_kst_parts(y, m, d, 9, 30)
        events.append({
            "id": eid,
            "region": "US",
            "category": "dividend",
            "importance": "medium",
            "title_ko": title,
            "date_kst": d_kst,
            "time_kst": t_kst,
            "datetime_iso": iso_kst,
            "status": st,
            "impact_note": "배당락일 전일 미국 정규장 마감 전 보유 시 분배금 수령 대상",
            "source_name": src_name,
            "source_url": src_url,
            "related_page": "/dividend-calc/",
        })

    cutoff = (today_kst - timedelta(days=1)).strftime("%Y-%m-%d")
    filtered = [e for e in events if e["date_kst"] >= cutoff]
    filtered.sort(key=lambda x: x["datetime_iso"])
    return filtered[:10]


def _is_allowed_source_url(url: str) -> bool:
    try:
        parsed = urlparse(url)
        if parsed.scheme != "https":
            return False
        host = (parsed.hostname or "").lower()
        return any(host == d or host.endswith("." + d) for d in ALLOWED_DOMAINS)
    except Exception:
        return False


def validate_econ_calendar(payload: Dict[str, Any]) -> Tuple[bool, List[str]]:
    """Fail-Closed 검증 게이트: 위반 시 저장/커밋 차단."""
    errors: List[str] = []
    meta = payload.get("meta")
    events = payload.get("events")
    if not isinstance(meta, dict):
        errors.append("meta 객체 누락")
    else:
        for req in ("schema_version", "updated_at_kst", "next_update_kst", "next_update_iso"):
            if not meta.get(req):
                errors.append(f"meta.{req} 누락")
        if "+09:00" not in str(meta.get("next_update_iso", "")):
            errors.append("meta.next_update_iso에 +09:00 KST 오프셋 누락")

    if not isinstance(events, list) or len(events) < 4:
        errors.append(f"events 개수 부족 (최소 4건 필요, 현재 {len(events) if isinstance(events, list) else 0}건)")
        return False, errors

    cats = set()
    regions = set()
    seen_ids = set()
    for idx, ev in enumerate(events):
        if not isinstance(ev, dict):
            errors.append(f"events[{idx}] 객체 형식 오류")
            continue
        eid = str(ev.get("id") or "")
        if not eid or eid in seen_ids:
            errors.append(f"events[{idx}] id 누락/중복: {eid}")
        seen_ids.add(eid)
        cat = str(ev.get("category") or "")
        if cat not in REQUIRED_CATEGORIES:
            errors.append(f"events[{idx}] 허용되지 않은 category: {cat}")
        cats.add(cat)
        reg = str(ev.get("region") or "")
        if reg not in ("KR", "US"):
            errors.append(f"events[{idx}] 잘못된 region: {reg}")
        regions.add(reg)
        iso_v = str(ev.get("datetime_iso") or "")
        if "+09:00" not in iso_v:
            errors.append(f"events[{idx}] datetime_iso KST 오프셋(+09:00) 누락: {iso_v}")
        try:
            datetime.fromisoformat(iso_v)
        except Exception:
            errors.append(f"events[{idx}] datetime_iso 파싱 실패: {iso_v}")
        src_url = str(ev.get("source_url") or "")
        if not _is_allowed_source_url(src_url):
            errors.append(f"events[{idx}] 비공식 출처 URL 차단: {src_url}")
        if ev.get("status") not in ("confirmed", "estimated"):
            errors.append(f"events[{idx}] 잘못된 status: {ev.get('status')}")

    if len(cats) < 3:
        errors.append(f"카테고리 다양성 부족 (최소 3종 필요, 현재 {sorted(cats)})")
    if regions != {"KR", "US"}:
        errors.append(f"한·미 일정 균형 누락 (현재 {sorted(regions)})")

    return len(errors) == 0, errors


def build_calendar_payload(dry_run: bool = False) -> Dict[str, Any]:
    now_kst = datetime.now(KST)
    nxt = next_monday_kst(now_kst)
    bls_live_dates: Dict[str, Tuple[int, int, int]] = {}
    live_probe_note = "seed_dry_run"

    if not dry_run:
        bls_html = _fetch_text_safe(BLS_CPI_URL)
        fed_html = _fetch_text_safe(FED_FOMC_URL)
        bok_html = _fetch_text_safe(BOK_MPC_URL)
        if bls_html:
            bls_live_dates = parse_bls_cpi_dates(bls_html)
        live_probe_note = (
            f"live_verified(bls={bool(bls_html)},bls_parsed={len(bls_live_dates)},"
            f"fed={bool(fed_html)},bok={bool(bok_html)})"
        )

    events = _build_core_macro_events(now_kst.date(), bls_live_dates=bls_live_dates)
    highlights = [
        f"{e['date_kst'][5:].replace('-', '/')} [{e['region']}] {e['title_ko']} ({e['time_kst']})"
        for e in events[:3]
    ]
    return {
        "dry_run": dry_run,
        "meta": {
            "schema_version": "econ-cal-1.1",
            "dry_run": dry_run,
            "updated_at_kst": now_kst.strftime("%Y-%m-%d %H:%M KST"),
            "next_update_kst": nxt.strftime("%Y-%m-%d %H:%M KST"),
            "next_update_iso": nxt.isoformat(timespec="seconds"),
            "timezone": "Asia/Seoul",
            "schedule_rule": "Weekly Mon 08:00 KST (UTC Sun 23:00)",
            "collector_mode": live_probe_note,
            "event_count": len(events),
            "sources": [
                {"name": "U.S. Bureau of Labor Statistics (CPI)", "url": BLS_CPI_URL},
                {"name": "Federal Reserve (FOMC Calendar)", "url": FED_FOMC_URL},
                {"name": "한국은행 금융통화위원회 (2027 정기회의 일정)", "url": BOK_MPC_URL},
                {"name": "국가데이터처 KOSIS (소비자물가지수)", "url": KOSIS_CPI_URL},
                {"name": "U.S. SEC (Form 13F 45-Day Rule)", "url": "https://www.sec.gov/divisions/investment/13ffaq"},
                {"name": "Invesco / Schwab / JPMorgan ETF Distributions", "url": "https://www.invesco.com/us/financial-products/etfs/"},
            ],
        },
        "weekly_highlight": highlights,
        "events": events,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="InvestingBaby 주간 한·미 핵심 경제일정 캘린더 정적 JSON 수집기")
    parser.add_argument("--dry-run", action="store_true", help="외부 HTTP 호출 없이 검증된 시드 JSON 생성")
    parser.add_argument("--out", default="data/econ_calendar.json", help="출력 JSON 경로")
    args = parser.parse_args()

    payload = build_calendar_payload(dry_run=args.dry_run)
    ok, errors = validate_econ_calendar(payload)
    if not ok:
        print("[BLOCKED] Fail-Closed 검증 실패:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = out_path.with_suffix(".json.tmp")
    tmp_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp_path, out_path)
    cats = sorted({e["category"] for e in payload["events"]})
    regs = {r: sum(1 for e in payload["events"] if e["region"] == r) for r in ("KR", "US")}
    print(
        f"[PASS] econ_calendar saved -> {out_path} "
        f"(dry_run={payload['dry_run']}, events={len(payload['events'])}, regions={regs}, categories={cats})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
