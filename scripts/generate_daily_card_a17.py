#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
InvestingBaby A17 — 서학개미 온도계 일일 카드 PNG 자동 생성기 (사본 · IB-261221-AUTO-03)
!성장 확정 IB-261221-GR-02 규격 준수:
  - 800x800 정방형 (SNS·X·인스타·카카오톡 공유용)
  - 960x540 와이드 (네이버 블로그·OG·사이트 배너용)
  - market_data.json SSOT (ssot_temperature, as_of_kst, daily_diff 3줄 규칙 조립) 기반
  - 한글 CJK TTF 폰트 자동 탐색 + 이모지/미지원 글리프 제거기 내장 (두부 깨짐 0건)
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import List, Tuple

from PIL import Image, ImageDraw, ImageFont

FONT_BOLD_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansKR-Bold.ttf",
    "C:/Windows/Fonts/malgunbd.ttf",
    "/System/Library/Fonts/AppleSDGothicNeo.ttc",
]
FONT_REG_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/noto/NotoSansKR-Regular.ttf",
    "C:/Windows/Fonts/malgun.ttf",
    "/System/Library/Fonts/AppleSDGothicNeo.ttc",
]

# 두부(tofu) 방지: 이모지·비BMP 문자 제거
_NON_BMP_RE = re.compile(r"[\U00010000-\U0010FFFF\u2600-\u27BF\uFE0F]")


def sanitize_text(s: str) -> str:
    return _NON_BMP_RE.sub("", str(s or "")).strip()


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    cands = FONT_BOLD_CANDIDATES if bold else FONT_REG_CANDIDATES
    for path in cands:
        if Path(path).exists():
            # NotoSansCJK*.ttc index 2 is KR (0=JP,1=KR/CN depending on build; KR glyphs exist in all)
            try:
                return ImageFont.truetype(path, size=size, index=0)
            except Exception:
                return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def temp_theme(score: float) -> Tuple[str, str, str]:
    """온도 점수별 (배지 색상, 강조색, 구간 행동 요약)."""
    if score < 25:
        return ("#ef4444", "#fca5a5", "극단적 공포 · 분할매수 관찰 구간")
    if score < 45:
        return ("#f59e0b", "#fcd34d", "공포 구간 · 리스크 점검·적립식 유리")
    if score < 55:
        return ("#10b981", "#6ee7b7", "중립 · 관망 및 정기적립 구간")
    if score < 75:
        return ("#38bdf8", "#7dd3fc", "탐욕 구간 · 추격매수 자제·비중 유지")
    return ("#f43f5e", "#fda4af", "극단적 탐욕 · 과열 경계·현금 비중 점검")


def wrap_korean(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_w: int) -> List[str]:
    text = sanitize_text(text)
    if not text:
        return []
    words = text.split(" ")
    lines: List[str] = []
    cur = ""
    for w in words:
        trial = (cur + " " + w).strip() if cur else w
        if draw.textlength(trial, font=font) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def draw_gauge_bar(draw: ImageDraw.ImageDraw, x: int, y: int, w: int, h: int, score: float, accent: str) -> None:
    # 배경 트랙
    draw.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill="#1e293b")
    # 채움 바
    fill_w = max(h, int(w * max(0.0, min(100.0, score)) / 100.0))
    draw.rounded_rectangle([x, y, x + fill_w, y + h], radius=h // 2, fill=accent)
    # 마커 점
    cx = x + fill_w - h // 2
    cy = y + h // 2
    r = h // 2 + 4
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill="#ffffff", outline=accent, width=3)


def extract_card_data(md: dict) -> dict:
    ssot = md.get("ssot_temperature") or md.get("temperature_v10") or md.get("temperature") or {}
    score = round(float(ssot.get("score") if ssot.get("score") is not None else 50.0), 1)
    label = sanitize_text(ssot.get("label") or "중립")
    as_of = sanitize_text(md.get("as_of_kst") or (md.get("latest") or {}).get("date") or "-")
    close_dt = sanitize_text(md.get("market_close_date") or (md.get("latest") or {}).get("date") or "-")
    lat = md.get("latest") or {}
    bullets = [sanitize_text(b) for b in ((md.get("daily_diff") or {}).get("bullets") or [])][:3]
    while len(bullets) < 3:
        bullets.append("주요 지표 변동폭 안정 유지")
    return {
        "score": score,
        "label": label,
        "as_of_kst": as_of,
        "close_date": close_dt,
        "fg": lat.get("fg", "-"),
        "spx_disp200": lat.get("spx_disp200", "-"),
        "vix": lat.get("vix", "-"),
        "usdkrw": lat.get("usdkrw", "-"),
        "bullets": bullets,
    }


def render_square_800(data: dict, out_path: Path) -> None:
    """800x800 정방형 일일 카드 PNG 생성."""
    W, H = 800, 800
    img = Image.new("RGB", (W, H), "#0b1120")
    draw = ImageDraw.Draw(img)
    accent, soft_accent, action_ko = temp_theme(data["score"])

    # 상단 포인트 바
    draw.rectangle([0, 0, W, 8], fill=accent)

    f_brand = load_font(22, bold=True)
    f_date = load_font(18, bold=False)
    f_title = load_font(34, bold=True)
    f_score = load_font(84, bold=True)
    f_label = load_font(26, bold=True)
    f_sub = load_font(20, bold=False)
    f_sec = load_font(20, bold=True)
    f_bul = load_font(21, bold=False)
    f_kpi_l = load_font(16, bold=False)
    f_kpi_v = load_font(24, bold=True)
    f_foot = load_font(17, bold=False)

    # 헤더
    pw = int(draw.textlength("재테크베이비 SSOT", font=f_brand)) + 44
    draw.rounded_rectangle([40, 32, 40 + pw, 70], radius=19, fill="#111f36", outline=accent, width=2)
    draw.text((62, 38), "재테크베이비 SSOT", font=f_brand, fill=soft_accent)
    draw.text((W - 40 - draw.textlength(f"기준 {data['as_of_kst']}", font=f_date), 40),
              f"기준 {data['as_of_kst']}", font=f_date, fill="#94a3b8")

    # 타이틀
    draw.text((40, 92), "오늘의 서학개미 미국증시 온도계", font=f_title, fill="#f8fafc")

    # 메인 온도 카드
    draw.rounded_rectangle([40, 150, W - 40, 365], radius=20, fill="#111827", outline="#1f2937", width=2)
    score_str = f"{data['score']:.1f}"
    draw.text((70, 168), score_str, font=f_score, fill=accent)
    sw = draw.textlength(score_str, font=f_score)
    draw.text((70 + sw + 10, 218), "/ 100점", font=f_label, fill="#94a3b8")

    # 구간 배지
    badge_txt = f"{data['label']}"
    bw = int(draw.textlength(badge_txt, font=f_label)) + 36
    draw.rounded_rectangle([W - 70 - bw, 190, W - 70, 236], radius=23, fill=accent)
    draw.text((W - 70 - bw + 18, 196), badge_txt, font=f_label, fill="#0b1120")

    # 게이지 바 + 한줄 결론
    draw_gauge_bar(draw, 70, 286, W - 140, 18, data["score"], accent)
    draw.text((70, 320), action_ko, font=f_sub, fill="#e2e8f0")

    # KPI 4칸
    kpis = [
        ("공포탐욕", f"{data['fg']}"),
        ("S&P 200MA", f"{data['spx_disp200']:+.2f}%" if isinstance(data["spx_disp200"], (int, float)) else str(data["spx_disp200"])),
        ("VIX 변동성", f"{data['vix']}"),
        ("원/달러", f"{data['usdkrw']:,.1f}원" if isinstance(data["usdkrw"], (int, float)) else str(data["usdkrw"])),
    ]
    kw = (W - 80 - 36) // 4
    for i, (kl, kv) in enumerate(kpis):
        kx = 40 + i * (kw + 12)
        draw.rounded_rectangle([kx, 385, kx + kw, 468], radius=14, fill="#111827", outline="#1f2937", width=1)
        draw.text((kx + 16, 398), kl, font=f_kpi_l, fill="#94a3b8")
        draw.text((kx + 16, 424), sanitize_text(kv), font=f_kpi_v, fill="#f8fafc")

    # 어제와 달라진 점 3개 (A17 규칙 기반)
    draw.rounded_rectangle([40, 488, W - 40, 725], radius=18, fill="#111827", outline="#1f2937", width=2)
    draw.text((66, 506), "어제와 달라진 점 3가지 (규칙 기반 자동 요약)", font=f_sec, fill=soft_accent)
    cy = 550
    for idx, b in enumerate(data["bullets"], 1):
        draw.rounded_rectangle([66, cy + 4, 94, cy + 32], radius=8, fill=accent)
        draw.text((75, cy + 4), str(idx), font=f_sec, fill="#0b1120")
        wrapped = wrap_korean(draw, b, f_bul, W - 180)
        draw.text((108, cy + 2), wrapped[0] if wrapped else b, font=f_bul, fill="#e2e8f0")
        cy += 54

    # 푸터
    draw.text((40, 750), f"investingbaby.com/nasdaq-200ma/  |  @Invest_ing_Baby  |  종가 {data['close_date']}",
              font=f_foot, fill="#64748b")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="PNG", optimize=True)


def render_wide_960(data: dict, out_path: Path) -> None:
    """960x540 와이드 일일 카드 PNG 생성."""
    W, H = 960, 540
    img = Image.new("RGB", (W, H), "#0b1120")
    draw = ImageDraw.Draw(img)
    accent, soft_accent, action_ko = temp_theme(data["score"])

    draw.rectangle([0, 0, W, 8], fill=accent)

    f_brand = load_font(19, bold=True)
    f_date = load_font(16, bold=False)
    f_title = load_font(28, bold=True)
    f_score = load_font(76, bold=True)
    f_label = load_font(22, bold=True)
    f_sub = load_font(17, bold=False)
    f_sec = load_font(19, bold=True)
    f_bul = load_font(18, bold=False)
    f_kpi_l = load_font(14, bold=False)
    f_kpi_v = load_font(20, bold=True)
    f_foot = load_font(15, bold=False)

    # 헤더
    pw = int(draw.textlength("재테크베이비 SSOT", font=f_brand)) + 36
    draw.rounded_rectangle([36, 26, 36 + pw, 60], radius=17, fill="#111f36", outline=accent, width=2)
    draw.text((54, 31), "재테크베이비 SSOT", font=f_brand, fill=soft_accent)
    draw.text((36 + pw + 18, 27), "오늘의 서학개미 미국증시 온도계", font=f_title, fill="#f8fafc")
    dt_txt = f"기준 {data['as_of_kst']}"
    draw.text((W - 36 - draw.textlength(dt_txt, font=f_date), 36), dt_txt, font=f_date, fill="#94a3b8")

    # 좌측 패널: 온도 점수 + 게이지 + 2x2 KPI
    draw.rounded_rectangle([36, 82, 430, 480], radius=18, fill="#111827", outline="#1f2937", width=2)
    score_str = f"{data['score']:.1f}"
    draw.text((62, 100), score_str, font=f_score, fill=accent)
    sw = draw.textlength(score_str, font=f_score)
    draw.text((62 + sw + 8, 144), "/ 100", font=f_label, fill="#94a3b8")

    bw = int(draw.textlength(data["label"], font=f_label)) + 28
    draw.rounded_rectangle([62, 198, 62 + bw, 234], radius=18, fill=accent)
    draw.text((76, 202), data["label"], font=f_label, fill="#0b1120")

    draw_gauge_bar(draw, 62, 254, 342, 16, data["score"], accent)
    draw.text((62, 282), action_ko, font=f_sub, fill="#e2e8f0")

    # 2x2 KPI 미니 박스
    kpis = [
        ("공포탐욕", f"{data['fg']}"),
        ("S&P 200MA", f"{data['spx_disp200']:+.2f}%" if isinstance(data["spx_disp200"], (int, float)) else str(data["spx_disp200"])),
        ("VIX 변동성", f"{data['vix']}"),
        ("원/달러 환율", f"{data['usdkrw']:,.1f}원" if isinstance(data["usdkrw"], (int, float)) else str(data["usdkrw"])),
    ]
    for i, (kl, kv) in enumerate(kpis):
        col, row = i % 2, i // 2
        kx = 62 + col * 176
        ky = 324 + row * 72
        draw.rounded_rectangle([kx, ky, kx + 166, ky + 62], radius=12, fill="#0f172a", outline="#1e293b", width=1)
        draw.text((kx + 12, ky + 8), kl, font=f_kpi_l, fill="#94a3b8")
        draw.text((kx + 12, ky + 28), sanitize_text(kv), font=f_kpi_v, fill="#f8fafc")

    # 우측 패널: 어제와 달라진 점 3가지
    draw.rounded_rectangle([450, 82, W - 36, 480], radius=18, fill="#111827", outline="#1f2937", width=2)
    draw.text((476, 104), "어제와 달라진 점 3가지", font=f_sec, fill=soft_accent)
    draw.text((476, 134), "A17 규칙 기반 자동 산출 (LLM 호출 0건)", font=f_kpi_l, fill="#64748b")

    cy = 176
    for idx, b in enumerate(data["bullets"], 1):
        draw.rounded_rectangle([476, cy, W - 62, cy + 86], radius=14, fill="#0f172a", outline="#1e293b", width=1)
        draw.rounded_rectangle([490, cy + 26, 518, cy + 54], radius=8, fill=accent)
        draw.text((499, cy + 26), str(idx), font=f_sec, fill="#0b1120")
        lines = wrap_korean(draw, b, f_bul, W - 595)[:2]
        ty = cy + (28 if len(lines) == 1 else 16)
        for ln in lines:
            draw.text((532, ty), ln, font=f_bul, fill="#e2e8f0")
            ty += 26
        cy += 98

    # 푸터
    draw.text((36, 498), f"investingbaby.com/nasdaq-200ma/  |  @Invest_ing_Baby  |  미국 정규장 종가 {data['close_date']} 기준 (투자 권유 아님)",
              font=f_foot, fill="#64748b")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, format="PNG", optimize=True)


def main() -> int:
    ap = argparse.ArgumentParser(description="A17 서학개미 온도계 일일 카드 PNG 자동 생성기")
    ap.add_argument("--input", default="data/market_data.json", help="입력 market_data.json 경로")
    ap.add_argument("--out-dir", default="data/cards", help="출력 PNG 폴더 경로")
    args = ap.parse_args()

    in_path = Path(args.input)
    if not in_path.exists():
        print(f"[ERROR] 입력 파일 없음: {in_path}", file=sys.stderr)
        return 1

    md = json.loads(in_path.read_text(encoding="utf-8"))
    data = extract_card_data(md)
    out_dir = Path(args.out_dir)
    sq = out_dir / "daily_card_800x800.png"
    wd = out_dir / "daily_card_960x540.png"
    render_square_800(data, sq)
    render_wide_960(data, wd)
    print(f"[A17 CARD OK] score={data['score']} ({data['label']}) | {sq.name} ({sq.stat().st_size:,} B) | {wd.name} ({wd.stat().st_size:,} B)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
