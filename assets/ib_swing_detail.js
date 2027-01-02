/* 스윙·레버리지 전략 개별 상세 페이지 렌더러 (ib_swing_top4.json + ib_swing_signals.json 연동) 2026-12-31 V1.32 */
(function () {
  'use strict';
  var root = document.getElementById('ibSwingDetail');
  if (!root) return;
  var TARGET_ID = root.getAttribute('data-swing-id') || 'step3_balance';
  var DATA_URL = '/data/ib_swing_top4.json?v=20270102v136';
  var SIG_URL = '/data/ib_swing_signals.json?v=20270102v136';
  var SLUG_MAP = {
    step3_simple: 'swing-simple',
    step3_balance: 'swing-balance',
    step3_safe: 'swing-safe',
    step3_max: 'swing-max',
    core_fast: 'fast-return',
    core_onoff: 'on-off',
    core_x15: 'full-power-15'
  };
  var CORE = { core_fast: 1, core_onoff: 1, core_x15: 1, step3_safe: 1 };
  var state = { period: CORE[TARGET_ID] ? '20y' : '10y', sigRange: '3y', investMan: 1000, data: null, signals: null };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function numOk(v) { return typeof v === 'number' && isFinite(v); }
  function fmtMan(man) {
    var n = Number(man);
    if (!isFinite(n)) return '미확인';
    if (n >= 10000) return (n / 10000).toFixed(2) + '억 원';
    return Math.round(n).toLocaleString('ko-KR') + '만 원';
  }
  function fmtPct(v) {
    var n = Number(v);
    if (!isFinite(n)) return '-';
    return (n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }
  function track(ev, params) {
    try {
      if (typeof window.ibTrackEvent === 'function') window.ibTrackEvent(ev, params || {});
      else if (typeof window.gtag === 'function') window.gtag('event', ev, params || {});
    } catch (e) {}
  }

  function isLightMode() {
    return document.documentElement.classList.contains('light');
  }

  function regimeInfo(sid, code) {
    if (sid === 'step3_simple') {
      if (code === 2) return { short: 'QLD 100%', label: '공격 (QLD 100%)', cls: 's2' };
      return { short: 'SGOV 100%', label: '대피 (SGOV 100%)', cls: 's0' };
    }
    if (sid === 'core_onoff') return code === 2 ? { short: 'QLD 100%', label: '켜기 (QLD 100%)', cls: 's2' } : { short: 'SGOV 100%', label: '끄기 (SGOV 100%)', cls: 's0' };
    if (sid === 'core_x15') {
      if (code === 2) return { short: 'QLD 50%·QQQ 50%', label: '공격 1.5배', cls: 's2' };
      if (code === 1) return { short: 'QQQ 50%·SGOV 50%', label: '완충 절반', cls: 's1' };
      return { short: 'SGOV 100%', label: '대피 (SGOV 100%)', cls: 's0' };
    }
    if (sid === 'step3_safe') {
      if (code === 2) return { short: 'QLD 50%·SGOV 50%', label: '공격 50% (QLD 50%)', cls: 's2' };
      if (code === 1) return { short: 'QQQ 50%·SGOV 50%', label: '완충 50% (QQQ 50%)', cls: 's1' };
      return { short: 'SGOV 100%', label: '전면 대피 (SGOV 100%)', cls: 's0' };
    }
    if (code === 2) return { short: 'QLD 100%', label: '공격 (QLD 100%)', cls: 's2' };
    if (code === 1) return { short: 'QQQ 100%', label: '완충 (QQQ 100%)', cls: 's1' };
    return { short: 'SGOV 100%', label: '대피 (SGOV 100%)', cls: 's0' };
  }

  function flipAction(sid, fromC, toC) {
    var fShort = regimeInfo(sid, fromC).short.split(' ')[0];
    var tShort = regimeInfo(sid, toC).short.split(' ')[0];
    if (toC > fromC) {
      return {
        kind: 'buy',
        tri: '▲',
        badge: toC === 2 ? '▲ BUY 진입' : '▲ BUY 전환',
        shortTag: 'BUY',
        move: fShort + ' → ' + regimeInfo(sid, toC).short
      };
    }
    if (toC === 0) {
      return {
        kind: 'sell',
        tri: '▼',
        badge: '▼ SELL 대피',
        shortTag: 'SELL',
        move: fShort + ' → SGOV 100%'
      };
    }
    return {
      kind: 'trim',
      tri: '▼',
      badge: '▼ 감속 (QQQ)',
      shortTag: '감속',
      move: fShort + ' → ' + regimeInfo(sid, toC).short
    };
  }

  function buildHeldArray(totalLen, initState, flips) {
    var held = new Int8Array(totalLen);
    var cur = initState;
    var fIdx = 0;
    for (var i = 0; i < totalLen; i++) {
      while (fIdx < flips.length && flips[fIdx][0] === i) {
        cur = flips[fIdx][2];
        fIdx++;
      }
      held[i] = cur;
    }
    return held;
  }

  function renderSignalChart(box, readEl, histEl, metaEl, sigData, sid, stratObj) {
    if (!box || !sigData || !sigData.strategies || !sigData.strategies[sid]) {
      if (box) box.innerHTML = '<p class="ibsd-guide" style="padding:14px">시그널 차트 데이터를 불러오는 중입니다.</p>';
      return;
    }
    var dates = sigData.d || [];
    var closes = sigData.c || [];
    var ma200 = sigData.m || [];
    var gaps = sigData.g || [];
    var vols = sigData.v || [];
    var N = dates.length;
    if (N < 10) return;

    var stSig = sigData.strategies[sid];
    var flips = stSig.flips || [];
    var heldAll = buildHeldArray(N, stSig.init, flips);

    var rangeDays = state.sigRange === '1y' ? 252 :
      (state.sigRange === '3y' ? 756 :
      (state.sigRange === '5y' ? 1260 :
      (state.sigRange === '10y' ? 2520 : N)));
    var sIdx = Math.max(0, N - rangeDays);
    var eIdx = N - 1;
    var span = eIdx - sIdx + 1;

    var light = isLightMode();
    var C_UP = light ? '#059669' : '#22c55e';
    var C_MID = light ? '#d97706' : '#f59e0b';
    var C_DN = light ? '#dc2626' : '#ef4444';
    var C_MA = light ? '#475569' : '#cbd5e1';
    var C_SUB = light ? '#0284c7' : '#38bdf8';
    var C_GRID = light ? 'rgba(15,23,42,0.08)' : 'rgba(148,163,184,0.12)';
    var C_DIV = light ? 'rgba(15,23,42,0.14)' : 'rgba(148,163,184,0.22)';
    var C_TXT = light ? '#475569' : '#94a3b8';
    var C_STROKE = light ? '#ffffff' : '#0b1220';
    var BAND_MID = light ? 'rgba(217,119,6,0.10)' : 'rgba(245,158,11,0.11)';
    var BAND_DN = light ? 'rgba(220,38,38,0.10)' : 'rgba(239,68,68,0.13)';

    function colOf(st) { return st === 2 ? C_UP : (st === 1 ? C_MID : C_DN); }

    var W = Math.max(300, Math.round(box.clientWidth || 760));
    var isMob = W < 520;
    var H = isMob ? 360 : 410;
    var PL = isMob ? 8 : 12;
    var PR = isMob ? 56 : 64;
    var PT = 22;
    var PB = 26;
    var GAP_H = 30;
    var MAIN_H = isMob ? 190 : 220;
    var SUB_T = PT + MAIN_H + GAP_H;
    var SUB_H = H - SUB_T - PB;
    var PW = W - PL - PR;

    // Slice visible flips
    var visFlips = [];
    var flipByGlobalIdx = {};
    for (var fi = 0; fi < flips.length; fi++) {
      var fl = flips[fi];
      if (fl[0] >= sIdx && fl[0] <= eIdx) {
        visFlips.push(fl);
        flipByGlobalIdx[fl[0]] = fl;
      }
    }

    var rangeLabel = state.sigRange === '1y' ? '최근 1년' :
      (state.sigRange === '3y' ? '최근 3년' :
      (state.sigRange === '5y' ? '최근 5년' :
      (state.sigRange === '10y' ? '최근 10년' : '전체 (2000~' + dates[eIdx].slice(0, 4) + ')')));
    if (metaEl) {
      metaEl.textContent = 'QQQ 일봉 · ' + rangeLabel + ' 전환 ' + visFlips.length + '회';
    }

    // Price scale (use log scale for 10y/all, linear for 1y/3y/5y)
    var useLog = (state.sigRange === '10y' || state.sigRange === 'all');
    var pMin = Infinity, pMax = -Infinity;
    for (var i = sIdx; i <= eIdx; i++) {
      var pv = closes[i], mv = ma200[i];
      if (pv < pMin) pMin = pv;
      if (pv > pMax) pMax = pv;
      if (mv < pMin) pMin = mv;
      if (mv > pMax) pMax = mv;
    }
    var pLo = useLog ? Math.log(Math.max(1, pMin)) : pMin;
    var pHi = useLog ? Math.log(Math.max(1, pMax)) : pMax;
    var pPad = (pHi - pLo) * 0.11 || 0.2;
    pLo -= pPad; pHi += pPad;

    function xOf(gIdx) { return PL + ((gIdx - sIdx) / Math.max(1, span - 1)) * PW; }
    function yP(val) {
      var v = useLog ? Math.log(Math.max(1, val)) : val;
      return PT + (1 - (v - pLo) / (pHi - pLo)) * MAIN_H;
    }

    // Sub-panel scale
    var isGapSub = (sid === 'step3_simple'), only35 = sid === 'core_onoff', has35 = only35 || sid === 'step3_max' || sid === 'core_fast' || sid === 'core_x15', LINE = only35 ? 35 : 25;
    var subArr = isGapSub ? gaps : vols;
    var sMin = Infinity, sMax = -Infinity;
    for (var j = sIdx; j <= eIdx; j++) {
      var sv = subArr[j];
      if (sv < sMin) sMin = sv;
      if (sv > sMax) sMax = sv;
    }
    if (isGapSub) {
      sMin = Math.min(sMin, -8);
      sMax = Math.max(sMax, 8);
    } else {
      sMin = 0;
      sMax = Math.max(sMax * 1.08, has35 ? 42 : 34);
    }
    var sPad = isGapSub ? (sMax - sMin) * 0.1 : 0;
    sMin -= sPad; sMax += sPad;
    function yS(val) { return SUB_T + (1 - (val - sMin) / Math.max(0.01, sMax - sMin)) * SUB_H; }

    var uid = 'ibsg_' + sid + '_' + Math.floor(Math.random() * 100000);
    var svgParts = [];

    // 1. Defs (clipPaths for sub-panel threshold fills)
    var defs = '<defs>';
    if (isGapSub) {
      var yZero = yS(0);
      defs += '<clipPath id="' + uid + '_pos"><rect x="' + PL + '" y="' + SUB_T + '" width="' + PW + '" height="' + Math.max(0, yZero - SUB_T).toFixed(1) + '"/></clipPath>';
      defs += '<clipPath id="' + uid + '_neg"><rect x="' + PL + '" y="' + yZero.toFixed(1) + '" width="' + PW + '" height="' + Math.max(0, SUB_T + SUB_H - yZero).toFixed(1) + '"/></clipPath>';
    } else {
      var y25 = yS(LINE);
      defs += '<clipPath id="' + uid + '_hi25"><rect x="' + PL + '" y="' + SUB_T + '" width="' + PW + '" height="' + Math.max(0, y25 - SUB_T).toFixed(1) + '"/></clipPath>';
    }
    defs += '</defs>';
    svgParts.push(defs);

    // 2. Regime vertical background bands (only for state 1 & state 0)
    var bStart = sIdx;
    var bState = heldAll[sIdx];
    for (var bi = sIdx + 1; bi <= eIdx + 1; bi++) {
      var curS = bi <= eIdx ? heldAll[bi] : -1;
      if (curS !== bState) {
        if (bState === 1 || bState === 0) {
          var bx1 = xOf(bStart);
          var bx2 = xOf(Math.min(eIdx, bi));
          var bw = Math.max(1.5, bx2 - bx1);
          svgParts.push('<rect x="' + bx1.toFixed(1) + '" y="' + PT + '" width="' + bw.toFixed(1) + '" height="' + MAIN_H + '" fill="' + (bState === 0 ? BAND_DN : BAND_MID) + '"/>');
        }
        bStart = bi;
        bState = curS;
      }
    }

    // 3. Main panel horizontal grid & Y-axis labels
    var pTicks = 4;
    for (var pt = 0; pt <= pTicks; pt++) {
      var frac = pt / pTicks;
      var yy = PT + frac * MAIN_H;
      var rawV = pHi - frac * (pHi - pLo);
      var dispV = useLog ? Math.exp(rawV) : rawV;
      svgParts.push('<line x1="' + PL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + yy.toFixed(1) + '" stroke="' + C_GRID + '" stroke-width="1"/>');
      svgParts.push('<text x="' + (W - PR + 6) + '" y="' + (yy + 4).toFixed(1) + '" fill="' + C_TXT + '" font-size="' + (isMob ? 10 : 11) + '">$' + (dispV >= 100 ? Math.round(dispV) : dispV.toFixed(0)) + '</text>');
    }

    // Main panel top-left label
    svgParts.push('<text x="' + (PL + 4) + '" y="' + (PT - 6) + '" fill="' + C_TXT + '" font-size="' + (isMob ? 10.5 : 11.5) + '" font-weight="700">QQQ 일봉 가격' + (useLog ? ' (로그)' : '') + ' · 200일선 · BUY/SELL 전환</text>');

    // 4. Sampling step for ultra-fast SVG paths on long windows (keep every flip exact)
    var step = span > 2600 ? 3 : (span > 1300 ? 2 : 1);
    function sampleIndices() {
      var arr = [];
      for (var k = sIdx; k <= eIdx; k++) {
        if (k === sIdx || k === eIdx || (k - sIdx) % step === 0 || flipByGlobalIdx[k] || flipByGlobalIdx[k + 1] || flipByGlobalIdx[k - 1]) {
          arr.push(k);
        }
      }
      return arr;
    }
    var idxs = sampleIndices();

    // 5. 200-day MA dashed line
    var maPath = [];
    for (var mi = 0; mi < idxs.length; mi++) {
      var gk = idxs[mi];
      maPath.push((mi === 0 ? 'M' : 'L') + xOf(gk).toFixed(1) + ',' + yP(ma200[gk]).toFixed(1));
    }
    svgParts.push('<path d="' + maPath.join(' ') + '" fill="none" stroke="' + C_MA + '" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.82"/>');

    // 6. Regime-colored price line segments
    var segPts = [];
    var segState = heldAll[idxs[0]];
    for (var pi = 0; pi < idxs.length; pi++) {
      var gpi = idxs[pi];
      var stNow = heldAll[gpi];
      var ptStr = xOf(gpi).toFixed(1) + ',' + yP(closes[gpi]).toFixed(1);
      if (stNow !== segState && segPts.length > 0) {
        segPts.push(ptStr);
        svgParts.push('<path d="M' + segPts.join(' L') + '" fill="none" stroke="' + colOf(segState) + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>');
        segPts = [ptStr];
        segState = stNow;
      } else {
        segPts.push(ptStr);
      }
    }
    if (segPts.length > 1) {
      svgParts.push('<path d="M' + segPts.join(' L') + '" fill="none" stroke="' + colOf(segState) + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>');
    }

    // 7. BUY / SELL Transition Markers (triangles + non-overlapping labels on 1y/3y)
    var showTags = (visFlips.length <= 14 && (state.sigRange === '1y' || state.sigRange === '3y'));
    var lastTagX = -999;
    for (var mfi = 0; mfi < visFlips.length; mfi++) {
      var mfl = visFlips[mfi];
      var mIdx = mfl[0], fC = mfl[1], tC = mfl[2];
      var act = flipAction(sid, fC, tC);
      var mx = xOf(mIdx);
      var my = yP(closes[mIdx]);
      var sz = isMob ? 5.2 : 6.0;
      if (act.kind === 'buy') {
        var ty = Math.min(PT + MAIN_H - 6, my + 12);
        var pts = mx.toFixed(1) + ',' + (ty - sz).toFixed(1) + ' ' +
          (mx - sz).toFixed(1) + ',' + (ty + sz * 0.85).toFixed(1) + ' ' +
          (mx + sz).toFixed(1) + ',' + (ty + sz * 0.85).toFixed(1);
        svgParts.push('<polygon points="' + pts + '" fill="' + C_UP + '" stroke="' + C_STROKE + '" stroke-width="1.4"/>');
        if (showTags && mx - lastTagX > (isMob ? 34 : 42) && mx > PL + 16 && mx < W - PR - 16) {
          var ly = Math.min(PT + MAIN_H - 2, ty + sz + 11);
          svgParts.push('<text x="' + mx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" fill="' + C_UP + '" font-size="' + (isMob ? 9.5 : 10.5) + '" font-weight="800">BUY</text>');
          lastTagX = mx;
        }
      } else {
        var fillC = act.kind === 'sell' ? C_DN : C_MID;
        var dy = Math.max(PT + 8, my - 12);
        var dpts = mx.toFixed(1) + ',' + (dy + sz).toFixed(1) + ' ' +
          (mx - sz).toFixed(1) + ',' + (dy - sz * 0.85).toFixed(1) + ' ' +
          (mx + sz).toFixed(1) + ',' + (dy - sz * 0.85).toFixed(1);
        svgParts.push('<polygon points="' + dpts + '" fill="' + fillC + '" stroke="' + C_STROKE + '" stroke-width="1.4"/>');
        if (showTags && mx - lastTagX > (isMob ? 34 : 42) && mx > PL + 16 && mx < W - PR - 16) {
          var dly = Math.max(PT + 10, dy - sz - 4);
          svgParts.push('<text x="' + mx.toFixed(1) + '" y="' + dly.toFixed(1) + '" text-anchor="middle" fill="' + fillC + '" font-size="' + (isMob ? 9.5 : 10.5) + '" font-weight="800">' + act.shortTag + '</text>');
          lastTagX = mx;
        }
      }
    }

    // 8. Latest Price dot & Right Y-axis Pill Badge
    var lastX = xOf(eIdx);
    var lastPY = yP(closes[eIdx]);
    var lastCol = colOf(heldAll[eIdx]);
    svgParts.push('<circle cx="' + lastX.toFixed(1) + '" cy="' + lastPY.toFixed(1) + '" r="4.2" fill="' + lastCol + '" stroke="' + C_STROKE + '" stroke-width="1.6"/>');
    var pBadgeY = Math.max(PT + 9, Math.min(PT + MAIN_H - 9, lastPY));
    svgParts.push('<rect x="' + (W - PR + 3) + '" y="' + (pBadgeY - 9).toFixed(1) + '" width="' + (PR - 6) + '" height="18" rx="5" fill="' + lastCol + '"/>');
    svgParts.push('<text x="' + (W - PR + 3 + (PR - 6) / 2).toFixed(1) + '" y="' + (pBadgeY + 4).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="' + (isMob ? 9.5 : 10.5) + '" font-weight="800">$' + closes[eIdx].toFixed(0) + '</text>');

    // 9. Panel Divider & Sub-panel Title
    var divY = PT + MAIN_H + 8;
    svgParts.push('<line x1="' + PL + '" y1="' + divY + '" x2="' + (W - PR) + '" y2="' + divY + '" stroke="' + C_DIV + '" stroke-width="1"/>');
    var subTitle = isGapSub ? '200일선 대비 괴리율 (%) · 0% 기준선' :
      (only35 ? '20일 연환산 변동성 (%) · 35% 기준선' : has35 ? '20일 연환산 변동성 (%) · 25% 대피 / 35% 감속 기준' : '20일 연환산 변동성 (%) · 25% 기준선');
    svgParts.push('<text x="' + (PL + 4) + '" y="' + (SUB_T - 6) + '" fill="' + C_TXT + '" font-size="' + (isMob ? 10.5 : 11.5) + '" font-weight="700">' + subTitle + '</text>');

    // 10. Sub-panel grid, area fill, threshold lines, and curve
    var subPts = [];
    for (var si = 0; si < idxs.length; si++) {
      var gsi = idxs[si];
      subPts.push(xOf(gsi).toFixed(1) + ',' + yS(subArr[gsi]).toFixed(1));
    }
    var subLineD = 'M' + subPts.join(' L');

    if (isGapSub) {
      var y0 = yS(0);
      var areaPosD = subLineD + ' L' + xOf(eIdx).toFixed(1) + ',' + y0.toFixed(1) + ' L' + xOf(sIdx).toFixed(1) + ',' + y0.toFixed(1) + ' Z';
      svgParts.push('<path d="' + areaPosD + '" fill="' + (light ? 'rgba(5,150,105,0.14)' : 'rgba(34,197,94,0.15)') + '" clip-path="url(#' + uid + '_pos)"/>');
      svgParts.push('<path d="' + areaPosD + '" fill="' + (light ? 'rgba(220,38,38,0.18)' : 'rgba(239,68,68,0.24)') + '" clip-path="url(#' + uid + '_neg)"/>');
      svgParts.push('<line x1="' + PL + '" y1="' + y0.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + y0.toFixed(1) + '" stroke="' + C_DN + '" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.85"/>');
      svgParts.push('<text x="' + (PL + 4) + '" y="' + (y0 - 4).toFixed(1) + '" fill="' + C_DN + '" font-size="10" font-weight="700">0%</text>');
    } else {
      var y25v = yS(LINE);
      var areaHiD = subLineD + ' L' + xOf(eIdx).toFixed(1) + ',' + y25v.toFixed(1) + ' L' + xOf(sIdx).toFixed(1) + ',' + y25v.toFixed(1) + ' Z';
      svgParts.push('<path d="' + areaHiD + '" fill="' + (light ? 'rgba(220,38,38,0.16)' : 'rgba(239,68,68,0.22)') + '" clip-path="url(#' + uid + '_hi25)"/>');
      svgParts.push('<line x1="' + PL + '" y1="' + y25v.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + y25v.toFixed(1) + '" stroke="' + C_MID + '" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.9"/>');
      svgParts.push('<text x="' + (PL + 4) + '" y="' + (y25v - 4).toFixed(1) + '" fill="' + C_MID + '" font-size="10" font-weight="700">' + LINE + '%</text>');
      if (has35 && !only35) {
        var y35v = yS(35);
        svgParts.push('<line x1="' + PL + '" y1="' + y35v.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + y35v.toFixed(1) + '" stroke="' + C_DN + '" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.9"/>');
        svgParts.push('<text x="' + (PL + 4) + '" y="' + (y35v - 4).toFixed(1) + '" fill="' + C_DN + '" font-size="10" font-weight="700">35%</text>');
      }
    }

    // Bottom axis line of sub-panel
    svgParts.push('<line x1="' + PL + '" y1="' + (SUB_T + SUB_H) + '" x2="' + (W - PR) + '" y2="' + (SUB_T + SUB_H) + '" stroke="' + C_GRID + '" stroke-width="1"/>');
    svgParts.push('<path d="' + subLineD + '" fill="none" stroke="' + C_SUB + '" stroke-width="1.8" stroke-linejoin="round"/>');

    // Latest sub-panel dot & Right Y-axis Pill Badge
    var lastSubVal = subArr[eIdx];
    var lastSY = yS(lastSubVal);
    var subBadgeCol = isGapSub ? (lastSubVal >= 0 ? C_UP : C_DN) : (lastSubVal >= LINE ? C_DN : C_SUB);
    svgParts.push('<circle cx="' + lastX.toFixed(1) + '" cy="' + lastSY.toFixed(1) + '" r="3.8" fill="' + subBadgeCol + '" stroke="' + C_STROKE + '" stroke-width="1.4"/>');
    var sBadgeY = Math.max(SUB_T + 9, Math.min(SUB_T + SUB_H - 9, lastSY));
    var sBadgeTxt = isGapSub ? ((lastSubVal >= 0 ? '+' : '') + lastSubVal.toFixed(1) + '%') : (lastSubVal.toFixed(1) + '%');
    svgParts.push('<rect x="' + (W - PR + 3) + '" y="' + (sBadgeY - 9).toFixed(1) + '" width="' + (PR - 6) + '" height="18" rx="5" fill="' + subBadgeCol + '"/>');
    svgParts.push('<text x="' + (W - PR + 3 + (PR - 6) / 2).toFixed(1) + '" y="' + (sBadgeY + 4).toFixed(1) + '" text-anchor="middle" fill="#ffffff" font-size="' + (isMob ? 9.5 : 10) + '" font-weight="800">' + sBadgeTxt + '</text>');

    // 11. X-axis date ticks
    var xCount = isMob ? 4 : 6;
    var lastLabelX = -999;
    for (var xi = 0; xi <= xCount; xi++) {
      var gi = Math.round(sIdx + (xi / xCount) * (span - 1));
      var xx = xOf(gi);
      if (xx - lastLabelX > (isMob ? 56 : 70) && xx < W - PR - 14) {
        var lbl = (state.sigRange === '1y' || state.sigRange === '3y') ? dates[gi].slice(0, 7).replace('-', '.') : dates[gi].slice(0, 4);
        svgParts.push('<text x="' + xx.toFixed(1) + '" y="' + (H - 6) + '" fill="' + C_TXT + '" font-size="' + (isMob ? 10 : 11) + '">' + lbl + '</text>');
        lastLabelX = xx;
      }
    }

    // 12. Interactive Crosshair overlay elements
    svgParts.push(
      '<line class="ibsg-cx" x1="0" y1="' + PT + '" x2="0" y2="' + (SUB_T + SUB_H) + '" stroke="' + C_SUB + '" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>' +
      '<circle class="ibsg-dp" cx="0" cy="0" r="4.5" fill="' + C_SUB + '" stroke="' + C_STROKE + '" stroke-width="1.6" opacity="0"/>' +
      '<circle class="ibsg-ds" cx="0" cy="0" r="3.8" fill="' + C_SUB + '" stroke="' + C_STROKE + '" stroke-width="1.4" opacity="0"/>'
    );

    box.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(stratObj.name) + ' BUY·SELL 전환 시그널 차트">' +
        svgParts.join('') +
      '</svg>';

    var svg = box.querySelector('svg');
    var cxEl = box.querySelector('.ibsg-cx');
    var dpEl = box.querySelector('.ibsg-dp');
    var dsEl = box.querySelector('.ibsg-ds');

    function updateRead(gIdx, isHover) {
      gIdx = Math.max(sIdx, Math.min(eIdx, gIdx));
      var stCode = heldAll[gIdx];
      var rInf = regimeInfo(sid, stCode);
      var gSign = gaps[gIdx] >= 0 ? '+' : '';
      var nearFlip = flipByGlobalIdx[gIdx] || flipByGlobalIdx[gIdx - 1] || flipByGlobalIdx[gIdx + 1];
      var evHtml = '';
      if (nearFlip) {
        var fa = flipAction(sid, nearFlip[1], nearFlip[2]);
        evHtml = '<span class="sr-ev ' + fa.kind + '">' + esc(fa.badge) + ' (' + esc(dates[nearFlip[0]]) + ')</span>';
      }
      if (readEl) {
        readEl.innerHTML =
          '<b>' + esc(dates[gIdx]) + '</b>' +
          '<span>QQQ <b>$' + closes[gIdx].toFixed(2) + '</b></span>' +
          '<span>200일선 <b>' + gSign + gaps[gIdx].toFixed(2) + '%</b></span>' +
          '<span>변동성 <b>' + vols[gIdx].toFixed(1) + '%</b></span>' +
          '<span class="sr-pill ' + rInf.cls + '">보유: ' + esc(rInf.short) + '</span>' +
          evHtml;
      }
      if (cxEl && dpEl && dsEl) {
        if (isHover) {
          var hx = xOf(gIdx).toFixed(1);
          cxEl.setAttribute('x1', hx); cxEl.setAttribute('x2', hx); cxEl.setAttribute('opacity', '0.85');
          dpEl.setAttribute('cx', hx); dpEl.setAttribute('cy', yP(closes[gIdx]).toFixed(1));
          dpEl.setAttribute('fill', colOf(stCode)); dpEl.setAttribute('opacity', '1');
          dsEl.setAttribute('cx', hx); dsEl.setAttribute('cy', yS(subArr[gIdx]).toFixed(1)); dsEl.setAttribute('opacity', '1');
        } else {
          cxEl.setAttribute('opacity', '0');
          dpEl.setAttribute('opacity', '0');
          dsEl.setAttribute('opacity', '0');
        }
      }
    }
    updateRead(eIdx, false);

    function onPointer(clientX) {
      var rect = svg.getBoundingClientRect();
      var relX = (clientX - rect.left) / rect.width * W;
      var frac = Math.max(0, Math.min(1, (relX - PL) / PW));
      var gIdx = Math.round(sIdx + frac * (span - 1));
      updateRead(gIdx, true);
    }
    svg.addEventListener('mousemove', function (e) { onPointer(e.clientX); });
    svg.addEventListener('touchmove', function (e) { if (e.touches && e.touches[0]) onPointer(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener('mouseleave', function () { updateRead(eIdx, false); });

    // 13. Recent Signal History Mini Strip (latest 6 flips)
    if (histEl) {
      var recent = flips.slice(-6).reverse();
      var cards = recent.map(function (fl) {
        var idx = fl[0], act = flipAction(sid, fl[1], fl[2]);
        var gS = gaps[idx] >= 0 ? '+' : '';
        return '<div class="ibsd-ev-card">' +
          '<div class="ibsd-ev-top">' +
            '<span class="ibsd-ev-date">' + esc(dates[idx]) + '</span>' +
            '<span class="ibsd-ev-badge ' + act.kind + '">' + esc(act.badge) + '</span>' +
          '</div>' +
          '<div class="ibsd-ev-move">' + esc(act.move) + '</div>' +
          '<div class="ibsd-ev-meta">QQQ $' + closes[idx].toFixed(1) + ' · 200일선 ' + gS + gaps[idx].toFixed(1) + '% · 변동성 ' + vols[idx].toFixed(1) + '%</div>' +
        '</div>';
      }).join('');
      histEl.innerHTML =
        '<div class="ibsd-hist-hd">최근 전환 시그널 이력 (최신 6건)<span>' + (sid === 'core_fast' ? '3거래일 확인(복귀는 바로)' : '3거래일 확인') + ' · 다음 날 종가에 매매</span></div>' +
        '<div class="ibsd-hist-grid">' + cards + '</div>';
    }
  }

  function renderChart(box, dates, stArr, bmArr, name) {
    if (!box || !Array.isArray(stArr) || stArr.length < 2) return;
    var W = Math.max(300, box.clientWidth || 720), H = 250;
    var PL = 10, PR = 54, PT = 14, PB = 26;
    var PW = W - PL - PR, PH = H - PT - PB;
    var all = stArr.concat(bmArr || []);
    var logs = all.map(function (v) { return Math.log(Math.max(0.1, Number(v) || 0.1)); });
    var lo = Math.min.apply(null, logs), hi = Math.max.apply(null, logs);
    var pad = (hi - lo) * 0.08 || 0.2;
    lo -= pad; hi += pad;
    var n = stArr.length;
    function x(i) { return PL + (i / (n - 1)) * PW; }
    function y(v) { return PT + (1 - (Math.log(Math.max(0.1, Number(v) || 0.1)) - lo) / (hi - lo)) * PH; }
    function pathOf(arr) {
      return arr.map(function (v, i) { return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ');
    }

    var grid = '';
    var ticks = [1, 2, 3, 5, 8, 10, 15, 20, 30].filter(function (t) {
      var lt = Math.log(t);
      return lt >= lo && lt <= hi;
    });
    if (ticks.length < 3) {
      ticks = [Math.exp(lo + (hi - lo) * 0.2), Math.exp(lo + (hi - lo) * 0.5), Math.exp(lo + (hi - lo) * 0.85)];
    }
    ticks.forEach(function (t) {
      var yy = y(t).toFixed(1);
      grid += '<path d="M' + PL + ' ' + yy + 'H' + (W - PR) + '" stroke="var(--ln)" stroke-width="1"/>' +
        '<text x="' + (W - PR + 6) + '" y="' + (Number(yy) + 4) + '" fill="var(--mu)" font-size="11">' + (t >= 10 ? t.toFixed(0) : t.toFixed(1)) + '배</text>';
    });

    var lastYr = '', lastX = -99;
    for (var i = 0; i < n; i++) {
      var yr = (dates[i] || '').slice(0, 4);
      if (yr && yr !== lastYr) {
        if (x(i) - lastX > 48 && x(i) < W - PR - 18) {
          grid += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 6) + '" fill="var(--mu)" font-size="11">' + yr + '</text>';
          lastX = x(i);
        }
        lastYr = yr;
      }
    }

    var pBm = Array.isArray(bmArr) && bmArr.length === n
      ? '<path d="' + pathOf(bmArr) + '" fill="none" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.75"/>' : '';
    var pSt = '<path d="' + pathOf(stArr) + '" fill="none" stroke="var(--gd,#f59e0b)" stroke-width="2.4" stroke-linejoin="round"/>';
    var endDot = '<circle cx="' + x(n - 1).toFixed(1) + '" cy="' + y(stArr[n - 1]).toFixed(1) + '" r="4.5" fill="var(--gd,#f59e0b)"/>';

    box.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(name) + ' 최근 10년 수익곡선">' +
        grid + pBm + pSt + endDot +
        '<line class="ibsd-cx" x1="0" y1="' + PT + '" x2="0" y2="' + (H - PB) + '" stroke="var(--bl,#38bdf8)" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>' +
      '</svg>';

    var svg = box.querySelector('svg');
    var cx = box.querySelector('.ibsd-cx');
    var read = document.getElementById('ibsdChartRead');
    function showIdx(idx) {
      idx = Math.max(0, Math.min(n - 1, idx));
      var dStr = dates[idx] || '';
      var sv = Number(stArr[idx]), bv = bmArr ? Number(bmArr[idx]) : null;
      if (cx) {
        cx.setAttribute('x1', x(idx).toFixed(1));
        cx.setAttribute('x2', x(idx).toFixed(1));
        cx.setAttribute('opacity', '0.85');
      }
      if (read) {
        read.innerHTML = '<b>' + esc(dStr) + '</b> · ' + esc(name) + ' <b>' + sv.toFixed(2) + '배</b>' +
          (bv ? ' · QQQ 단순보유 <b>' + bv.toFixed(2) + '배</b>' : '');
      }
    }
    showIdx(n - 1);
    function onMove(clientX) {
      var rect = svg.getBoundingClientRect();
      var rel = (clientX - rect.left) / rect.width * W;
      var idx = Math.round((rel - PL) / PW * (n - 1));
      showIdx(idx);
    }
    svg.addEventListener('mousemove', function (e) { onMove(e.clientX); });
    svg.addEventListener('touchmove', function (e) { if (e.touches && e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener('mouseleave', function () { showIdx(n - 1); if (cx) cx.setAttribute('opacity', '0'); });
  }

  function updateSim(s, bm, bmQld) {
    var out = document.getElementById('ibsdSimOut');
    if (!out) return;
    var amt = Number(state.investMan);
    if (!isFinite(amt) || amt <= 0) {
      out.innerHTML = '<p class="ibsd-guide">1만 원 이상의 투자 금액을 입력해 주세요.</p>';
      return;
    }
    var st = (s.stats && s.stats[state.period]) ? s.stats[state.period] : {};
    var multS = Number(st.multiple);
    var multQ = bm ? Number(bm.multiple) : NaN;
    var multL = bmQld ? Number(bmQld.multiple) : NaN;
    var endS = isFinite(multS) ? amt * multS : NaN;
    var endQ = isFinite(multQ) ? amt * multQ : NaN;
    var endL = isFinite(multL) ? amt * multL : NaN;
    var diffQ = (isFinite(endS) && isFinite(endQ)) ? (endS - endQ) : NaN;
    out.innerHTML =
      '<div class="ibsd-sim-grid">' +
        '<div class="ibsd-k"><span>' + esc(s.name) + ' 예상 평가액</span><b class="up">' + esc(fmtMan(endS)) + '</b><em>원금 대비 ' + (isFinite(multS) ? multS.toFixed(1) + '배' : '미확인') + ' · MDD ' + esc(st.mdd) + '%</em></div>' +
        '<div class="ibsd-k"><span>QQQ 단순보유 대비</span><b class="' + (diffQ >= 0 ? 'up' : 'dn') + '">' + (isFinite(diffQ) ? ((diffQ >= 0 ? '+' : '-') + fmtMan(Math.abs(diffQ))) : '미확인') + '</b><em>QQQ 최종 ' + esc(fmtMan(endQ)) + ' (MDD ' + esc(bm && bm.mdd) + '%)</em></div>' +
        '<div class="ibsd-k"><span>QLD 단순보유 참고</span><b class="gd">' + esc(fmtMan(endL)) + '</b><em>MDD ' + esc(bmQld && bmQld.mdd) + '% (극심한 변동성 주의)</em></div>' +
      '</div>';
  }

  function redrawChartsOnly() {
    var d = state.data;
    if (!d || !Array.isArray(d.strategies)) return;
    var s = d.strategies.filter(function (it) { return it.id === TARGET_ID; })[0] || d.strategies[0];
    renderSignalChart(
      document.getElementById('ibsdSigBox'),
      document.getElementById('ibsdSigRead'),
      document.getElementById('ibsdSigHist'),
      document.getElementById('ibsdSigMeta'),
      state.signals,
      s.id,
      s
    );
    renderChart(document.getElementById('ibsdChartBox'), d.curve_10y_dates || [], s.curve_10y || [], d.curve_10y_qqq || [], s.name);
  }

  function render() {
    var d = state.data;
    if (!d || !Array.isArray(d.strategies)) return;
    var s = d.strategies.filter(function (it) { return it.id === TARGET_ID; })[0] || d.strategies[0];
    var p = state.period;
    var sr = state.sigRange;
    var ps = d.period_start || { '30y': 1997, '20y': 2007, '10y': 2017, '5y': 2022 }, isCore = s.group === 'core';
    var pLabel = parseInt(p, 10) + '년 (' + ps[p] + '~' + String(d.updated_at).slice(0, 4) + ')';
    var st = (s.stats && s.stats[p]) ? s.stats[p] : {};
    var bm = (d.benchmark_qqq && d.benchmark_qqq[p]) ? d.benchmark_qqq[p] : { cagr: 0, mdd: 0, final_10m_man: 0, multiple: 0 };
    var bmQld = (d.benchmark_qld && d.benchmark_qld[p]) ? d.benchmark_qld[p] : null;
    var mn = d.market_now || {};
    var now = s.now || {};
    var qldPct = Number(now.qld_pct) || 0;
    var qqqPct = Number(now.qqq_pct) || 0;
    var safePct = Number(now.safe_pct) || 0;
    var diffCagr = (numOk(st.cagr) && numOk(bm.cagr)) ? (st.cagr - bm.cagr).toFixed(1) : '-';
    var distNum = Number(mn.ndx_vs_200ma_pct);
    var volNum = Number(mn.vol20_pct);
    var distSign = isFinite(distNum) && distNum >= 0 ? '+' : '';
    var prox = isFinite(distNum) ? Math.max(8, Math.min(96, Math.round(100 - Math.min(10, Math.abs(distNum)) * 9))) : 50;

    var hasMid = (s.rule_table || []).length > 2, lgUp = s.rule_table[0].alloc, lgMid = hasMid ? s.rule_table[1].alloc : '';
    var legHtml =
      '<span><i class="dot" style="background:var(--sg-up)"></i>' + '공격 (' + esc(lgUp) + ')' + '</span>' +
      (hasMid ? '<span><i class="dot" style="background:var(--sg-mid)"></i>' + '완충 (' + esc(lgMid) + ')' + '</span>' : '') +
      '<span><i class="dot" style="background:var(--sg-dn)"></i>대피 (SGOV 100%)</span>' +
      '<span><i class="dash"></i>200일선</span>' +
      '<span><b class="tri-u">▲</b> BUY 진입</span>' +
      (hasMid ? '<span><b class="tri-m">▼</b> 감속 (QQQ)</span>' : '') +
      '<span><b class="tri-d">▼</b> SELL 대피</span>';

    var ONE_LINER = {
      step3_max: '200일선과 변동성으로 폭락장만 피하는 나스닥 2배 스윙',
      step3_balance: '변동성 25% 기준으로 2배·1배·현금 3단 변속 스윙',
      step3_simple: '200일선 하나만 보고 QLD·SGOV를 바꾸는 초간단 스윙',
      step3_safe: '절반은 항상 현금(SGOV)에 두어 덜 잃는 전략',
      core_fast: '폭락 때 피했다가 조건이 맞으면 확인을 기다리지 않고 QQQ로 먼저 돌아오는 전략',
      core_onoff: '조건이 맞으면 QLD, 아니면 SGOV. 둘 중 하나만 드는 전략',
      core_x15: '풀파워와 같은 신호에 비중만 낮춰 덜 흔들리는 전략'
    };
    var oneLine = ONE_LINER[s.id] || s.subtitle || '';
    var kp = isCore ? '20y' : '10y', kpT = parseInt(kp, 10) + '년 ', st10 = (s.stats && s.stats[kp]) || st;
    var bm10 = (d.benchmarks && d.benchmarks.qqq && d.benchmarks.qqq['10y']) || bm;
    var qld10 = (d.benchmarks && d.benchmarks.qld && d.benchmarks.qld['10y']) || bmQld;

    var curTone = now.tone || (qldPct > 0 ? 'up' : (qqqPct > 0 ? 'gd' : 'dn'));
    var shortReason =
      '200일선 ' + (isFinite(distNum) ? distSign + distNum.toFixed(2) + '%' : '미확인') +
      ' · 20일 변동성 ' + (isFinite(volNum) ? volNum.toFixed(1) + '%' : '미확인') +
      ' · 확인 ' + esc(now.confirm_streak != null ? now.confirm_streak : 0) + '/3일';

    // Regime Switch Board (2~3 color cards with active highlight)
    var switchCards = (s.rule_table || []).map(function (r) {
      var t = r.tone || 'gd';
      var isAct = (t === curTone) || (now.alloc && r.alloc && now.alloc.indexOf(r.alloc.split(' ')[0]) === 0 && t === curTone);
      var dotColor = t === 'up' ? 'var(--sg-up)' : (t === 'gd' ? 'var(--sg-mid)' : 'var(--sg-dn)');
      var cleanCond = String(r.cond || '').replace(/\s*\(3거래일.*?\)/g, '');
      return '<div class="ibux-sw-card tone-' + esc(t) + (isAct ? ' is-now' : '') + '">' +
        '<div class="ibux-sw-top">' +
          '<span class="ibux-sw-stage"><i style="background:' + dotColor + '"></i>' + esc(r.stage) + '</span>' +
          (isAct ? '<span class="ibux-now-badge">현재 국면</span>' : '') +
        '</div>' +
        '<div class="ibux-sw-alloc">' + esc(r.alloc) + '</div>' +
        '<div class="ibux-sw-cond">' + esc(cleanCond) + '</div>' +
      '</div>';
    }).join('');

    // Visual Comparison Bar (10M final value & MDD defense)
    var myFinal = Number(st.final_10m_man || 0);
    var qqqFinal = Number(bm.final_10m_man || 0);
    var maxFinal = Math.max(myFinal, qqqFinal, 1);
    var myPctW = Math.max(12, Math.round(myFinal / maxFinal * 100));
    var qqqPctW = Math.max(12, Math.round(qqqFinal / maxFinal * 100));

    var myMddAbs = Math.abs(Number(st.mdd || 0));
    var qldMddAbs = Math.abs(Number((bmQld && bmQld.mdd) || (bm && bm.mdd) || 64));
    var maxMdd = Math.max(myMddAbs, qldMddAbs, 1);
    var myMddW = Math.max(10, Math.round(myMddAbs / maxMdd * 100));
    var qldMddW = Math.max(10, Math.round(qldMddAbs / maxMdd * 100));
    var mddSaved = Math.max(0, qldMddAbs - myMddAbs).toFixed(1);

    var ruleRows = (s.rule_table || []).map(function (r) {
      return '<tr><td><span class="ibs-sig-pill ' + esc(r.tone || 'gd') + '">' + esc(r.stage) + '</span></td><td>' + esc(r.cond) + '</td><td><b>' + esc(r.alloc) + '</b></td></tr>';
    }).join('');

    var crisisYears = ['2000', '2001', '2002', '2008', '2020', '2022', '2023', '2024', '2025', '2026'];
    var crisisHead = crisisYears.map(function (y) { return '<th>' + y + '</th>'; }).join('');
    var crisisRow = crisisYears.map(function (y) {
      var v = s.crisis && s.crisis[y];
      if (v == null) return '<td>-</td>';
      return '<td class="' + (Number(v) >= 0 ? 'pl' : 'mi') + '">' + fmtPct(v) + '</td>';
    }).join('');

    var otherSwing = d.strategies.filter(function (it) { return it.id !== s.id; }).map(function (it) {
      return '<a class="ibsd-nav-a" href="/strategy/' + esc(SLUG_MAP[it.id] || 'swing-balance') + '/">' +
        '<strong>' + esc(it.name) + ' (' + esc(it.role) + ') ↗</strong>' +
        '<span>' + esc(it.badge) + ' · 오늘 ' + esc(it.now && it.now.alloc) + '</span>' +
      '</a>';
    }).join('');

    var coreLinks = [
      ['미국주식 양도세 계산기', '/capital-gains-tax/', '스윙 매매 시 250만 원 공제·22% 세후 계산'],
      ['TQQQ vs QLD 비교', '/etf-compare/tqqq-vs-qld/', '2배·3배 레버리지 변동성 끌림 비교'],
      ['증시변속기 (1배)', '/strategy/gear/', 'QLD 없이 QQQ와 현금만 쓰는 전략']
    ].map(function (it) {
      return '<a class="ibsd-nav-a" href="' + it[1] + '"><strong>' + it[0] + ' ↗</strong><span>' + it[2] + '</span></a>';
    }).join('');

    root.innerHTML =
      '<div class="ibsd">' +
        '<div class="ibsd-bc"><a href="/">← 투자전략 메인</a> <span>/</span> <span>' + (isCore ? '핵심전략 · ' : '스윙전략 · ') + esc(s.name) + '</span></div>' +

        // 1. [3초 컷 첫 화면] 한 줄 정체성 + 핵심 KPI 3칩 + 오늘의 행동 바
        '<section class="ibsd-hero ibux-hero">' +
          '<div class="ibsd-hero-top">' +
            '<span class="ibs-role-tag">' + esc(s.role) + ' · ' + esc((s.etfs || []).join(' · ')) + '</span>' +
            '<span class="ibs-sig-pill ' + esc(curTone) + '">오늘 ' + esc(now.signal || '미확인') + ' (' + esc(now.date || d.updated_at) + ')</span>' +
          '</div>' +
          '<h1 class="ibsd-h1">' + esc(s.name) + '</h1>' +
          '<p class="ibux-oneliner">' + esc(oneLine) + '</p>' +
          '<p class="ibsd-guide" style="margin:2px 0 6px"><b>QLD는 나스닥100의 하루 움직임을 2배로 따르는 상품</b>이라 떨어질 때도 두 배 가까이 빠집니다.</p>' +
          (d.basis_note ? '<p class="ibsd-guide" style="font-size:11.5px;margin:2px 0 10px">' + esc(d.basis_note) + '<br>' + (s.id.indexOf('step3_') === 0 ? esc(d.fix_note || '') : '2007년부터가 실제 상품 가격이고, 그 전은 계산한 값입니다.') + '</p>' : '') +
          '<div class="ibux-kpi3">' +
            '<div class="ibux-chip"><span>' + kpT + '연 수익률</span><b class="up">연 ' + esc(st10.cagr) + '%</b></div>' +
            '<div class="ibux-chip"><span>' + kpT + '최대낙폭(MDD)</span><b class="gd">' + esc(String(st10.mdd).replace('-', '−')) + '%</b></div>' +
            '<div class="ibux-chip"><span>연 평균 전환</span><b>연 ' + esc(st10.trades_yr) + '회</b></div>' +
          '</div>' +
          '<div class="ibux-action tone-' + esc(curTone) + '">' +
            '<div class="ibux-act-l">' +
              '<small>오늘 권장 계좌 배분</small>' +
              '<div class="ibux-act-val">' + esc(now.alloc || '미확인') + '</div>' +
              '<p class="ibux-act-why">' + shortReason + '</p>' +
            '</div>' +
            '<div class="ibux-act-r">' +
              '<div class="ibsd-bar-track" aria-hidden="true">' +
                (qldPct > 0 ? '<div class="ibsd-bar-qld" style="width:' + qldPct + '%"></div>' : '') +
                (qqqPct > 0 ? '<div class="ibsd-bar-qqq" style="width:' + qqqPct + '%"></div>' : '') +
                (safePct > 0 ? '<div class="ibsd-bar-safe" style="width:' + safePct + '%"></div>' : '') +
              '</div>' +
              '<span class="ibux-act-next"><b>다음 전환:</b> ' + esc(s.trigger_hint || '') + '</span>' +
            '</div>' +
          '</div>' +
        '</section>' +

        // 2. [어떻게 운용하나요?] 국면별 스위치 보드 + 실전 3스텝 플로우
        '<section class="ibsd-sec ibux-how">' +
          '<div class="ibsd-sec-hd"><h2>이렇게 운용하세요</h2><span class="ibsd-sec-meta">' + (s.id === 'core_fast' ? '종가 기준 · 3일 확인, 빠른 복귀만 바로' : '종가 기준 · 3일 확인 후 전환') + '</span></div>' +
          '<div class="ibux-sw-grid cols-' + Math.min(3, (s.rule_table || []).length || 2) + '">' + switchCards + '</div>' +
          '<div class="ibux-steps">' +
            '<div class="ibux-step"><i>1</i><div><b>장 마감 후 확인</b><span>오늘 권장 ETF 비중만 10초 체크</span></div></div>' +
            '<div class="ibux-step"><i>2</i><div><b>3일 확인 후 전환</b><span>3거래일 연속 충족 시 다음날 종가 매매</span></div></div>' +
            '<div class="ibux-step"><i>3</i><div><b>유지 중엔 보유</b><span>신호가 그대로면 매매 없이 그대로 보유</span></div></div>' +
          '</div>' +
        '</section>' +

        // 3. [궁금함·임팩트] 그냥 들고 있었으면 vs 이 전략대로 했다면 비교 바
        '<section class="ibsd-sec ibux-vs">' +
          '<div class="ibsd-sec-hd"><h2>그냥 들고 있었으면 vs 이 전략대로 했다면</h2><span class="ibsd-sec-meta">' + esc(pLabel) + (p === '30y' ? ' · 2006년 전 QLD는 계산값' : ' 실데이터') + '</span></div>' +
          '<div class="ibux-vs-grid">' +
            '<div class="ibux-vs-box">' +
              '<div class="ibux-vs-title">1,000만 원 투자 결과 <b>(' + esc(st.multiple) + '배)</b></div>' +
              '<div class="ibux-bar-row"><span>' + esc(s.name) + '</span><div class="ibux-track"><i class="fill-win" style="width:' + myPctW + '%"></i></div><b>' + esc(fmtMan(myFinal)) + '</b></div>' +
              '<div class="ibux-bar-row"><span>QQQ 보유</span><div class="ibux-track"><i class="fill-bm" style="width:' + qqqPctW + '%"></i></div><b>' + esc(fmtMan(qqqFinal)) + '</b></div>' +
            '</div>' +
            '<div class="ibux-vs-box">' +
              '<div class="ibux-vs-title">폭락장 최대낙폭(MDD) <b>(' + esc(mddSaved) + '%p 방어)</b></div>' +
              '<div class="ibux-bar-row"><span>' + esc(s.name) + '</span><div class="ibux-track"><i class="fill-safe" style="width:' + myMddW + '%"></i></div><b>' + esc(st.mdd) + '%</b></div>' +
              '<div class="ibux-bar-row"><span>QLD 보유</span><div class="ibux-track"><i class="fill-risk" style="width:' + qldMddW + '%"></i></div><b>-' + esc(qldMddAbs.toFixed(1)) + '%</b></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        // 4. [주인공] 고가독성 BUY·SELL 전환 시그널 차트 + 최근 6건 이력 (100% 보존)
        '<section class="ibsd-sec ibsd-sig-sec" id="ibsdSignalSec">' +
          '<div class="ibsd-sec-hd">' +
            '<div class="ibsd-sec-hd-l">' +
              '<h2>BUY · SELL 전환 시그널 차트</h2>' +
              '<span class="ibsd-sec-meta" id="ibsdSigMeta">QQQ 일봉 실데이터</span>' +
            '</div>' +
            '<div class="ibsd-seg" role="group" aria-label="시그널 차트 기간 선택">' +
              '<button type="button" data-sr="1y" aria-pressed="' + (sr === '1y') + '">1년</button>' +
              '<button type="button" data-sr="3y" aria-pressed="' + (sr === '3y') + '">3년</button>' +
              '<button type="button" data-sr="5y" aria-pressed="' + (sr === '5y') + '">5년</button>' +
              '<button type="button" data-sr="10y" aria-pressed="' + (sr === '10y') + '">10년</button>' +
              '<button type="button" data-sr="all" aria-pressed="' + (sr === 'all') + '">전체</button>' +
            '</div>' +
          '</div>' +
          '<div class="ibsd-sig-read" id="ibsdSigRead"></div>' +
          '<div class="ibsd-sig-wrap" id="ibsdSigBox"></div>' +
          '<div class="ibsd-sig-lg">' + legHtml + '</div>' +
          '<div id="ibsdSigHist"></div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd">' +
            '<h2>백테스트 성과 요약 (' + esc(pLabel) + ')</h2>' +
            '<div class="ibsd-seg" role="group" aria-label="백테스트 기간 선택">' +
              '<button type="button" data-p="30y" aria-pressed="' + (p === '30y') + '">30년</button>' +
              '<button type="button" data-p="20y" aria-pressed="' + (p === '20y') + '">20년</button>' +
              '<button type="button" data-p="10y" aria-pressed="' + (p === '10y') + '">10년</button>' +
              '<button type="button" data-p="5y" aria-pressed="' + (p === '5y') + '">5년</button>' +
            '</div>' +
          '</div>' +
          '<div class="ibsd-kpi4">' +
            '<div class="ibsd-k"><span>연복리 (CAGR)</span><b class="up">' + esc(st.cagr) + '%</b><em>QQQ 대비 ' + (Number(diffCagr) >= 0 ? '+' : '') + esc(diffCagr) + '%p</em></div>' +
            '<div class="ibsd-k"><span>최대낙폭 (MDD)</span><b class="gd">' + esc(st.mdd) + '%</b><em>QQQ 단순보유 ' + esc(bm.mdd) + '%</em></div>' +
            '<div class="ibsd-k"><span>1,000만 원 최종</span><b>' + esc(fmtMan(st.final_10m_man)) + '</b><em>' + esc(st.multiple) + '배 · 칼마 ' + esc(st.calmar) + '</em></div>' +
            '<div class="ibsd-k"><span>연간 승률 · 매매</span><b>' + esc(st.win_rate) + '%</b><em>' + esc(st.win_yrs) + '/' + esc(st.tot_yrs) + '년 플러스 · 연 ' + esc(st.trades_yr) + '회</em></div>' +
          '</div>' +
        '</section>' +

        '<section class="ibsd-sec" id="ibsdSim">' +
          '<div class="ibsd-sec-hd"><h2>내 금액으로 시뮬레이션 (' + esc(pLabel) + ' 세전 기준)</h2></div>' +
          '<div class="ibsd-sim-bar">' +
            '<label for="ibsdAmt">투자 원금(만 원)</label>' +
            '<input id="ibsdAmt" type="number" inputmode="numeric" min="1" step="100" value="' + esc(state.investMan) + '" class="ibsd-inp"/>' +
            '<div class="ibsd-presets">' +
              '<button type="button" class="ibsd-pre" data-amt="1000">1,000만</button>' +
              '<button type="button" class="ibsd-pre" data-amt="3000">3,000만</button>' +
              '<button type="button" class="ibsd-pre" data-amt="5000">5,000만</button>' +
              '<button type="button" class="ibsd-pre" data-amt="10000">1억</button>' +
            '</div>' +
          '</div>' +
          '<div id="ibsdSimOut"></div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>최근 10년 누적 수익곡선 (로그 스케일)</h2></div>' +
          '<div class="ibsd-lg"><span><i style="border-color:var(--gd,#f59e0b)"></i>' + esc(s.name) + '</span><span><i style="border-color:var(--mu);border-top-style:dashed"></i>QQQ 단순보유</span></div>' +
          '<div class="ibsd-chart-read" id="ibsdChartRead"></div>' +
          '<div class="ibsd-chart-wrap" id="ibsdChartBox"></div>' +
        '</section>' +

        // 5. [가독성 극대화] 상세 규칙·연도별 성과·약점·백테스트 기준 접이식 아코디언
        '<details class="ibux-acc">' +
          '<summary>상세 규칙표 · 연도별 위기 성과 · 유의사항 보기</summary>' +
          '<div class="ibux-acc-body">' +
            '<div class="ibsd-tbl-sc">' +
              '<table class="ibsd-tbl ibsd-rule-tbl"><thead><tr><th>국면</th><th>전환 조건</th><th>권장 비중</th></tr></thead><tbody>' + ruleRows + '</tbody></table>' +
            '</div>' +
            '<div class="ibsd-weak"><strong>반드시 알 약점 · 한계:</strong> ' + esc(s.weakness || '') + ' (과최적화 방지를 위해 3거래일 연속 확인 · 단일 규칙만 적용, 해외주식 일반 계좌 매도 시 양도세 22% 별도 고려 필요)</div>' +
            '<div class="ibsd-tbl-sc" style="margin-top:12px">' +
              '<table class="ibsd-tbl"><thead><tr>' + crisisHead + '</tr></thead><tbody><tr>' + crisisRow + '</tr></tbody></table>' +
            '</div>' +
            '<p class="ibsd-guide" style="margin-top:10px">출처: ' + esc(d.source) + ' · ' + esc(d.disclaimer) + '</p>' +
          '</div>' +
        '</details>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>다른 전략과 이어서 쓰기 좋은 도구</h2></div>' +
          '<div class="ibsd-nav-grid">' + otherSwing + coreLinks + '</div>' +
        '</section>' +
      '</div>';

    redrawChartsOnly();
    updateSim(s, bm, bmQld);

    root.querySelectorAll('[data-sr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-sr');
        if (next && next !== state.sigRange) {
          state.sigRange = next;
          root.querySelectorAll('[data-sr]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.getAttribute('data-sr') === next));
          });
          track('swing_signal_range', { strategy_id: s.id, range: next });
          renderSignalChart(
            document.getElementById('ibsdSigBox'),
            document.getElementById('ibsdSigRead'),
            document.getElementById('ibsdSigHist'),
            document.getElementById('ibsdSigMeta'),
            state.signals,
            s.id,
            s
          );
        }
      });
    });

    root.querySelectorAll('[data-p]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-p');
        if (next && next !== state.period) {
          state.period = next;
          track('swing_detail_period', { strategy_id: s.id, period: next });
          render();
        }
      });
    });

    var inp = document.getElementById('ibsdAmt');
    if (inp) {
      inp.addEventListener('input', function () {
        state.investMan = Number(inp.value);
        updateSim(s, bm, bmQld);
      });
    }
    root.querySelectorAll('[data-amt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.investMan = Number(btn.getAttribute('data-amt'));
        if (inp) inp.value = state.investMan;
        track('swing_sim_preset', { strategy_id: s.id, period: state.period });
        updateSim(s, bm, bmQld);
      });
    });
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (!state.data) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(redrawChartsOnly, 120);
  });

  // Re-draw SVG colors cleanly when Light/Dark theme toggles
  try {
    var mo = new MutationObserver(function () { if (state.data) redrawChartsOnly(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  } catch (e) {}

  Promise.all([
    fetch(DATA_URL, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
    fetch(SIG_URL, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
  ])
    .then(function (res) {
      state.data = res[0];
      state.signals = res[1];
      render();
    })
    .catch(function () {
      root.innerHTML = '<div class="ibsd"><section class="ibsd-sec"><p class="ibsd-guide">전략 데이터를 불러오지 못했습니다 (미확인). 잠시 후 새로고침해 주세요.</p></section></div>';
    });
})();
