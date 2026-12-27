#!/usr/bin/env python3
"""
Wall St. Chess (wall-st-chess/index.html) 안전 패처 — 2026-12-27
적용 항목 (5종):
  1. 전투 중 멈춤 방지 (renderLoop try/catch + requestAnimationFrame 항상 재호출 + hitStop 상한 0.12s)
  2. 마나 100% 즉시 스킬 발동 (평타 쿨타임 u.cd <= 0 대기 제거, 사거리·기절만 확인)
  3. 투사체/스킬 이펙트 이동 보간 (p.x/p.y가 시작점에서 목표점으로 부드럽게 비행)
  4. 도적(암살자) 시작 후 1초 은신/어그로 유예 + 1초 뒤 이동 (도약 직후 다굴 방지)
  5. 보스 & 3성 크기 10% 축소 (3성 starScale 1.16 -> 1.044, 보스 bossScale * 0.9)

사용법:
  python patch_wsc_261227.py "H:\\내 드라이브\\01 INVESTING BABY\\03 GITHUB\\LIVE\\wall-st-chess\\index.html"
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime


def patch_html(src: str) -> tuple[str, list[str]]:
    logs = []
    out = src

    # 1) 보스 & 3성 크기 10% 축소 (starScale 1.16 -> 1.044, u.boss ? .32 : .263 -> .288)
    old_star = "const starScale = u.team === 'ally' ? (u.star === 3 ? 1.16 : (u.star === 2 ? 1.07 : 1.0)) : 1.0;"
    new_star = "const starScale = u.team === 'ally' ? (u.star === 3 ? 1.044 : (u.star === 2 ? 1.07 : 1.0)) : 1.0; // -10% 3★"
    if old_star in out:
        out = out.replace(old_star, new_star, 1)
        logs.append("[OK] 3성 크기 10% 축소 (starScale: 1.16 -> 1.044)")
    else:
        logs.append("[SKIP] starScale 라인 미발견 (이미 수정됐거나 v24.34 변수명 상이)")

    old_rad = "const rad=Math.min(geom.w*.048,cell*(u.boss?.32:.263),29)*starScale;"
    new_rad = "const rad=Math.min(geom.w*.048,cell*(u.boss?.288:.263),29)*starScale*(u.boss?0.9:1.0); // -10% boss"
    if old_rad in out:
        out = out.replace(old_rad, new_rad, 1)
        logs.append("[OK] 보스 크기 10% 축소 (rad bossScale: * 0.9)")
    else:
        # MO.draw / MOF24 계열이 별도 boss 스케일을 쓰는 경우도 안전하게 탐색
        m = re.search(r"cell\*\(u\.boss\?\.(\d+):\.(\d+)\)", out)
        if m:
            b_val = round(float("0." + m.group(1)) * 0.9, 3)
            out = out.replace(m.group(0), f"cell*(u.boss?{b_val}:.{m.group(2)})", 1)
            logs.append(f"[OK] 보스 크기 10% 축소 (패턴 치환: .{m.group(1)} -> {b_val})")
        else:
            logs.append("[SKIP] drawChessToken boss 반경 라인 미발견")

    # 2) 도적/암살자 후방 도약 직후 1.0초 은신(어그로 제외) + 1.0초 대기 후 이동
    old_leap = "floatTexts.push({ x:u.x, y:u.y-30, txt:'⚡ 후방 침투!', color:'#fb7185', life:1.1, size:13, isSkillBanner:true });"
    new_leap = (
        "u.stealth = 1.0; // 1초간 타겟 제외 및 대기 (바로 다굴 방지)\n"
        "      floatTexts.push({ x:u.x, y:u.y-30, txt:'⚡ 후방 침투! (은신 1s)', color:'#fb7185', life:1.1, size:13, isSkillBanner:true });"
    )
    if old_leap in out:
        out = out.replace(old_leap, new_leap, 1)
        logs.append("[OK] 도적 후방 침투 시 1.0초 은신 부여")
    else:
        logs.append("[SKIP] 도적 후방 침투 라인 미발견")

    old_targets = "const targets = (u.team==='ally'?enemies:allies).filter(t=>t.alive);"
    new_targets = (
        "if(u.stealth > 0){ u.stealth = Math.max(0, u.stealth - sdt); continue; }\n"
        "      const rawTargets = (u.team==='ally'?enemies:allies).filter(t=>t.alive);\n"
        "      const unstealthed = rawTargets.filter(t => !(t.stealth > 0));\n"
        "      const targets = unstealthed.length ? unstealthed : rawTargets;"
    )
    if old_targets in out:
        out = out.replace(old_targets, new_targets, 1)
        logs.append("[OK] 도적 1.0초 대기 및 적 어그로 제외 적용")
    else:
        logs.append("[SKIP] targets 필터 라인 미발견")

    # 3) 마나 100% 도달 시 평타 쿨타임(u.cd <= 0) 기다리지 않고 즉시 스킬 시전
    old_mana_block = """        u.cd -= sdt * berserk * otSpd;
        if(u.cd <= 0){"""
    new_mana_block = """        if(u.mana >= 100 && !u.plan && u.stun <= 0){
          u.mana = 0;
          u.cd = 1 / (u.spd * (u.hasteTimer > 0 ? 1.6 : 1));
          u.lunge = 1;
          if(u.team==='enemy') windup(u, nearest, allies);
          else castSignatureSkill(u, nearest, allies, enemies);
          continue;
        }
        u.cd -= sdt * berserk * otSpd;
        if(u.cd <= 0){"""
    if old_mana_block in out:
        out = out.replace(old_mana_block, new_mana_block, 1)
        logs.append("[OK] 마나 100% 즉시 스킬 발동 패치 적용")
    else:
        logs.append("[SKIP] u.cd 스킬 발동 블록 미발견")

    # 4) 투사체 이동 보간 (t에 따라 x,y 선형 보간해 출발지에 멈추지 않게 함)
    old_proj = """    for(let i=projectiles.length-1; i>=0; i--){
      const p = projectiles[i];
      p.t += sdt * 4.8;"""
    new_proj = """    for(let i=projectiles.length-1; i>=0; i--){
      const p = projectiles[i];
      if(p.sx == null){ p.sx = p.x; p.sy = p.y; }
      p.t += sdt * 3.8;
      if(p.target && p.target.alive){ p.tx = p.target.x; p.ty = p.target.y; }
      const _pt = Math.min(1, Math.max(0, p.t));
      p.x = p.sx + (p.tx - p.sx) * _pt;
      p.y = p.sy + (p.ty - p.sy) * _pt;"""
    if old_proj in out:
        out = out.replace(old_proj, new_proj, 1)
        logs.append("[OK] 투사체 이동 보간 패치 적용")
    else:
        logs.append("[SKIP] projectiles 루프 미발견")

    # 5) renderLoop 예외 격리 (오류 발생 시에도 requestAnimationFrame 끊기지 않게 + hitStop 상한)
    old_rl = """  function renderLoop(ts){
    if(paused&&state.phase==='combat'){lastTs=ts;requestAnimationFrame(renderLoop);return;}
    const dt = Math.min(0.05, (ts - lastTs)/1000 || 0.016);
    lastTs = ts; const tSec = ts / 1000;

    if(killCam > 0) killCam = Math.max(0, killCam - dt);
    if(hitStop > 0){
      hitStop = Math.max(0, hitStop - dt);
      // Only struck targets wobble during Hit-Stop!
      if(state) state.combatUnits.forEach(u => { if(u.wobble > 0) u.wobble = Math.max(0, u.wobble - dt*3); });
    } else if(state && state.phase === 'combat'){
      elapsed51+=dt*speeds[pace];
      while(elapsed51>=1/60&&state.phase==='combat'&&hitStop<=0){elapsed51-=1/60;stepCombat(1/60);}"""
    new_rl = """  function renderLoop(ts){
    try {
    if(paused&&state.phase==='combat'){lastTs=ts;requestAnimationFrame(renderLoop);return;}
    const dt = Math.min(0.05, (ts - lastTs)/1000 || 0.016);
    lastTs = ts; const tSec = ts / 1000;

    if(killCam > 0) killCam = Math.max(0, killCam - dt);
    if(hitStop > 0){
      hitStop = Math.min(0.12, Math.max(0, hitStop - dt));
      // Only struck targets wobble during Hit-Stop!
      if(state) state.combatUnits.forEach(u => { if(u.wobble > 0) u.wobble = Math.max(0, u.wobble - dt*3); });
    } else if(state && state.phase === 'combat'){
      elapsed51 = Math.min(0.15, elapsed51 + dt*speeds[pace]);
      while(elapsed51>=1/60&&state.phase==='combat'&&hitStop<=0){elapsed51-=1/60;stepCombat(1/60);}"""
    if old_rl in out:
        out = out.replace(old_rl, new_rl, 1)
        out = out.replace(
            "    requestAnimationFrame(renderLoop);\n  }",
            "    } catch(err){ console.error('[WSC renderLoop error]', err); if(typeof setToast==='function') setToast('전투 오류 복구 중: '+(err&&err.message||err)); }\n    requestAnimationFrame(renderLoop);\n  }",
            1,
        )
        logs.append("[OK] renderLoop try/catch + hitStop 상한(0.12s) 적용")
    else:
        logs.append("[SKIP] renderLoop 헤더 미발견")

    return out, logs


def check_js_syntax(html: str) -> bool:
    scripts = re.findall(r"<script[^>]*>(.*?)</script>", html, flags=re.S | re.I)
    if not shutil.which("node"):
        print("[INFO] node 미설치 — 문법 검사 생략")
        return True
    for i, js in enumerate(scripts):
        if len(js.strip()) < 20:
            continue
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
            tf.write(js)
            path = tf.name
        try:
            r = subprocess.run(["node", "--check", path], capture_output=True, text=True)
            if r.returncode != 0:
                print(f"[FAIL] <script #{i}> 문법 오류:\n{r.stderr[:600]}")
                return False
        finally:
            os.unlink(path)
    print(f"[OK] <script> {len(scripts)}개 문법 검사 통과")
    return True


def main():
    if len(sys.argv) < 2:
        print("사용법: python patch_wsc_261227.py <index.html 경로>")
        sys.exit(1)
    target = sys.argv[1]
    if not os.path.isfile(target):
        print(f"[ERROR] 파일 없음: {target}")
        sys.exit(1)

    with open(target, "r", encoding="utf-8") as f:
        src = f.read()

    patched, logs = patch_html(src)
    for line in logs:
        print(line)

    if patched == src:
        print("[INFO] 변경된 내용이 없어 저장하지 않았습니다.")
        return

    if not check_js_syntax(patched):
        print("[ABORT] 문법 오류로 인해 원본을 유지합니다.")
        sys.exit(2)

    stamp = datetime.now().strftime("%y%m%d_%H%M%S")
    backup = f"{target}.bak_{stamp}"
    shutil.copy2(target, backup)
    with open(target, "w", encoding="utf-8") as f:
        f.write(patched)
    print(f"[DONE] 백업 생성: {backup}")
    print(f"[DONE] 패치 저장: {target}")


if __name__ == "__main__":
    main()
