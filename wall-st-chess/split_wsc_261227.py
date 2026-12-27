#!/usr/bin/env python3
"""
Wall St. Chess 대용량 단일 HTML 자동 분리기 — 2026-12-27
15MB+ index.html 안의 대용량 <script> 블록(예: window.MOF24, 인라인 base64 에셋)을
외부 JS 파일(assets/wsc_part_XX.js, 각 최대 5MB)로 찢어 index.html을 500KB 이하로 가볍게 만듭니다.

사용법:
  python split_wsc_261227.py "H:\\내 드라이브\\01 INVESTING BABY\\03 GITHUB\\LIVE\\wall-st-chess\\index.html"
"""
import os
import re
import shutil
import sys
from datetime import datetime

THRESHOLD_BYTES = 200_000   # 200KB 이상 인라인 <script>만 분리
TARGET_FOLDER_NAME = "assets"
CACHE_VER = "261227"


def split_html(target: str) -> None:
    if not os.path.isfile(target):
        print(f"[ERROR] 파일 없음: {target}")
        sys.exit(1)

    with open(target, "r", encoding="utf-8") as f:
        src = f.read()

    orig_mb = len(src.encode("utf-8")) / (1024 * 1024)
    print(f"[INFO] 원본 크기: {orig_mb:.2f} MB")

    base_dir = os.path.dirname(os.path.abspath(target))
    assets_dir = os.path.join(base_dir, TARGET_FOLDER_NAME)
    os.makedirs(assets_dir, exist_ok=True)

    extracted = []
    counter = 0

    def replacer(m: re.Match) -> str:
        nonlocal counter
        open_tag, body, close_tag = m.group(1), m.group(2), m.group(3)
        # 이미 src= 속성이 있는 외부 스크립트는 그대로 유지
        if re.search(r"\bsrc\s*=", open_tag, flags=re.I):
            return m.group(0)
        b_len = len(body.encode("utf-8"))
        if b_len < THRESHOLD_BYTES:
            return m.group(0)

        counter += 1
        # 주요 데이터 이름 추론 (MOF24 등)
        name_m = re.search(r"window\.([A-Za-z0-9_]+)\s*=", body[:200])
        slug = name_m.group(1).lower() if name_m else f"part_{counter:02d}"
        filename = f"wsc_{slug}.js"
        out_path = os.path.join(assets_dir, filename)
        with open(out_path, "w", encoding="utf-8") as out_f:
            out_f.write(body)
        extracted.append((filename, b_len / (1024 * 1024)))
        print(f"[SPLIT] {TARGET_FOLDER_NAME}/{filename} ({b_len / (1024 * 1024):.2f} MB)")
        return f'<script src="{TARGET_FOLDER_NAME}/{filename}?v={CACHE_VER}"></script>'

    # <script ...>...</script> 탐색
    new_html = re.sub(
        r"(<script\b[^>]*>)(.*?)(</script>)",
        replacer,
        src,
        flags=re.S | re.I,
    )

    if not extracted:
        print("[INFO] 200KB 이상 인라인 <script>가 없어 분리하지 않았습니다.")
        return

    stamp = datetime.now().strftime("%y%m%d_%H%M%S")
    backup = f"{target}.pre_split_{stamp}"
    shutil.copy2(target, backup)
    with open(target, "w", encoding="utf-8") as f:
        f.write(new_html)

    new_kb = len(new_html.encode("utf-8")) / 1024
    print(f"[DONE] 백업 생성: {backup}")
    print(f"[DONE] 경량화된 index.html: {new_kb:.1f} KB (분리 파일 {len(extracted)}개)")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("사용법: python split_wsc_261227.py <index.html 경로>")
        sys.exit(1)
    split_html(sys.argv[1])
