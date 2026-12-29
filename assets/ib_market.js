/* 첫 화면 아래쪽: 현재 시장 현황 + 기술적분석 차트 (2026-12-26). 모양은 ib_board.css
 * 데이터: /data/market_data.json (매일 07:30 자동 갱신). 값의 날짜가 마감일과 다르거나 갱신이 멈춘 지표는 날짜를 주황색으로 붙입니다.
 * 화면 가까이 왔을 때만 그립니다.
 */
(function () {
  'use strict';
  var B = document.getElementById('ibBoard'), T = document.getElementById('ibTech'); if (!B || !T) return;
  var M = null, S = { idx: 'ndx', tf: 'D', n: 252, osc: 'rsi', o: { ma: 1, candle: 1, vp: 1 } };
  try { if (JSON.parse(localStorage.getItem('ib_home_v3') || '{}').idx === 'spx') S.idx = 'spx'; } catch (e) {}
  function ok(v) { return v !== null && v !== undefined && v !== '' && isFinite(Number(v)); }
  function n(v, d) { return ok(v) ? Number(v).toLocaleString('ko-KR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }).replace('-', '−') : '-'; }
  function sg(v, d, u) { return ok(v) ? (v > 0 ? '+' : '') + n(v, d) + (u || '') : ''; }
  function md(d) { return d ? Number(d.slice(5, 7)) + '/' + (d.length > 7 ? Number(d.slice(8, 10)) : '') : ''; }
  function el(t, a, x) { return '<' + t + Object.keys(a).map(function (k) { return ' ' + k + '="' + a[k] + '"'; }).join('') + '>' + (x === undefined ? '' : x) + '</' + t + '>'; }

  function spark(v, mark) {
    v = v.filter(ok).map(Number); if (v.length < 20) return '';
    var W = 200, H = 56, a = Math.min.apply(0, v), b = Math.max.apply(0, v); if (ok(mark)) { a = Math.min(a, mark); b = Math.max(b, mark); }
    var y = function (x) { return (5 + (H - 10) * (1 - (x - a) / ((b - a) || 1))).toFixed(1); }, st = Math.max(1, Math.floor(v.length / 130)), p = [];
    for (var i = (v.length - 1) % st; i < v.length; i += st) p.push((i / (v.length - 1) * (W - 8)).toFixed(1) + ' ' + y(v[i]));
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + (ok(mark) ? '<path class="mk" d="M0 ' + y(mark) + 'H' + W + '"/>' : '') + '<path class="ln" d="M' + p.join('L') + '"/></svg><i style="top:' + (y(v[v.length - 1]) / H * 100).toFixed(1) + '%"></i>';
  }
  var IND = { active: null, days: 252, list: [] };
  function fmtIndVal(v, d, u, signed) {
    if (!ok(v)) return '-';
    return (signed ? sg(v, d, u) : n(v, d) + (u || ''));
  }
  function buildIndSeries(it) {
    var src = it.src === 'spx' ? (M.spx_series || []) : (it.src === 'fx' ? (M.fx_series || []) : (M.series || []));
    var out = [];
    for (var i = 0; i < src.length; i++) {
      var r = src[i], v = r[it.key];
      if (ok(v)) out.push({ d: r.d, v: Number(v) });
    }
    return out;
  }
  function renderIndChart() {
    var box = document.getElementById('ibIndChart');
    if (!box) return;
    Array.prototype.forEach.call(B.querySelectorAll('button.ibm-c[data-ind]'), function (btn) {
      var on = btn.getAttribute('data-ind') === IND.active;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-expanded', String(on));
    });
    if (!IND.active) { box.hidden = true; box.innerHTML = ''; return; }
    var it = null;
    for (var k = 0; k < IND.list.length; k++) { if (IND.list[k].id === IND.active) { it = IND.list[k]; break; } }
    if (!it) { box.hidden = true; return; }
    var full = buildIndSeries(it);
    var sub = full.slice(-IND.days);
    if (sub.length < 5) sub = full;
    var vals = sub.map(function (r) { return r.v; });
    var mn = Math.min.apply(0, vals), mx = Math.max.apply(0, vals);
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / (vals.length || 1);
    var L = M.latest;
    var pBtns = [[63, '3M'], [126, '6M'], [252, '1Y'], [756, '3Y'], [1260, '5Y']].filter(function (p) {
      return full.length >= p[0] * 0.6 || p[0] <= 252;
    }).map(function (p) {
      return '<button type="button" data-ind-n="' + p[0] + '" aria-pressed="' + String(IND.days === p[0]) + '">' + p[1] + '</button>';
    }).join('');
    var jumpBtn = '';
    if (it.techIdx) {
      jumpBtn = '<button type="button" class="ibm-dc-go" data-ind-tech="' + it.techIdx + '">기술적분석 차트 ↓</button>';
    } else if (it.href) {
      jumpBtn = '<a class="ibm-dc-go" href="' + it.href + '">전략·상세 보기 →</a>';
    }
    var statsHtml = it.id === 'yc'
      ? '<span>10년물<b>' + n(L.t10, 2) + '%</b></span><span>2년물<b>' + n(L.t2, 2) + '%</b></span><span>10년−2년<b>' + sg(L.spread_10_2, 2, '%p') + '</b></span><span>차트 기준<b>미국 10년 금리 추이</b></span>'
      : '<span>현재<b>' + it.val + '</b></span><span>기간 최고<b>' + fmtIndVal(mx, it.dec, it.unit, it.signed) + '</b></span><span>기간 최저<b>' + fmtIndVal(mn, it.dec, it.unit, it.signed) + '</b></span><span>기간 평균<b>' + fmtIndVal(avg, it.dec, it.unit, it.signed) + '</b></span>';
    box.hidden = false;
    box.innerHTML =
      '<div class="ibm-dc-hd">' +
        '<div class="ibm-dc-tt"><h3>' + it.name + '</h3><b>' + it.val + '</b><span>' + it.note + '</span></div>' +
        '<div class="ibm-dc-act"><div class="ibm-s" role="group" aria-label="기간">' + pBtns + '</div>' + jumpBtn + '<button type="button" class="ibm-dc-x" data-ind-close>닫기 ✕</button></div>' +
      '</div>' +
      '<div class="ibm-dc-st">' + statsHtml + '</div>' +
      '<div class="ibm-dc-cv" id="ibIndCv"></div>' +
      '<div class="ibm-dc-rd" id="ibIndRd">차트 위에 마우스나 손가락을 올리면 날짜별 값을 볼 수 있어요.</div>';
    var cv = document.getElementById('ibIndCv'), rd = document.getElementById('ibIndRd');
    if (!cv || !sub.length) return;
    var W = Math.max(300, cv.clientWidth || 720), H = cv.clientHeight || 220, PR = 54, PT = 10, PB = 22, X = W - PR, CH = H - PT - PB;
    var lo = mn, hi = mx;
    if (ok(it.mark)) { lo = Math.min(lo, it.mark); hi = Math.max(hi, it.mark); }
    var pad = (hi - lo) * 0.08 || 1; lo -= pad; hi += pad;
    var gx = function (i) { return sub.length > 1 ? (i / (sub.length - 1)) * X : X / 2; };
    var gy = function (v) { return PT + (1 - (v - lo) / (hi - lo)) * CH; };
    var g = '';
    for (var t = 0; t <= 4; t++) {
      var tv = lo + (hi - lo) * (t / 4), yy = gy(tv).toFixed(1);
      g += '<path class="gr" d="M0 ' + yy + 'H' + X + '"/><text x="' + (X + 6) + '" y="' + (Number(yy) + 4) + '">' + fmtIndVal(tv, it.dec, it.unit, it.signed) + '</text>';
    }
    if (ok(it.mark)) {
      var my = gy(it.mark).toFixed(1);
      g += '<path class="mk" d="M0 ' + my + 'H' + X + '"/><text x="4" y="' + (Number(my) - 4) + '">기준 ' + fmtIndVal(it.mark, it.dec, it.unit, it.signed) + '</text>';
    }
    var pts = [], step = Math.max(1, Math.floor(sub.length / 260));
    for (var i = 0; i < sub.length; i += step) pts.push(gx(i).toFixed(1) + ' ' + gy(sub[i].v).toFixed(1));
    if ((sub.length - 1) % step !== 0) pts.push(gx(sub.length - 1).toFixed(1) + ' ' + gy(sub[sub.length - 1].v).toFixed(1));
    var dLine = 'M' + pts.join('L');
    var dArea = dLine + 'L' + gx(sub.length - 1).toFixed(1) + ' ' + (PT + CH).toFixed(1) + 'L0 ' + (PT + CH).toFixed(1) + 'Z';
    g += '<path class="ar" d="' + dArea + '"/><path class="ln" d="' + dLine + '"/>';
    // X-axis labels
    var lastX = -99, yr = sub.length > 270;
    for (var j = 0; j < sub.length; j++) {
      var lbl = yr ? sub[j].d.slice(0, 4) : sub[j].d.slice(2, 7);
      var prev = j > 0 ? (yr ? sub[j - 1].d.slice(0, 4) : sub[j - 1].d.slice(2, 7)) : '';
      if (j === 0 || lbl !== prev) {
        var xx = gx(j);
        if (xx - lastX > 64 && xx < X - 26) {
          g += '<text x="' + xx.toFixed(1) + '" y="' + (H - 4) + '">' + lbl + '</text>';
          lastX = xx;
        }
      }
    }
    g += '<path class="cx" d=""/><circle class="dot" cx="-99" cy="-99" r="4" fill="var(--bl)" stroke="var(--cd)" stroke-width="2"/>';
    cv.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + it.name + ' 추이 차트">' + g + '</svg>';
    var cxEl = cv.querySelector('.cx'), dotEl = cv.querySelector('.dot');
    var onMove = function (e) {
      var rect = cv.getBoundingClientRect();
      var px = Math.max(0, Math.min(X, (e.clientX - rect.left) * (W / (rect.width || W))));
      var idx = Math.max(0, Math.min(sub.length - 1, Math.round((px / X) * (sub.length - 1))));
      var pt = sub[idx], xPos = gx(idx).toFixed(1), yPos = gy(pt.v).toFixed(1);
      cxEl.setAttribute('d', 'M' + xPos + ' ' + PT + 'V' + (PT + CH));
      dotEl.setAttribute('cx', xPos); dotEl.setAttribute('cy', yPos);
      rd.innerHTML = pt.d + ' · ' + it.name + ' <b>' + fmtIndVal(pt.v, it.dec, it.unit, it.signed) + '</b>';
    };
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerdown', onMove);
    cv.addEventListener('pointerleave', function () {
      cxEl.setAttribute('d', ''); dotEl.setAttribute('cx', '-99'); dotEl.setAttribute('cy', '-99');
      rd.textContent = '차트 위에 마우스나 손가락을 올리면 날짜별 값을 볼 수 있어요.';
    });
  }

  function board() {
    var L = M.latest, q = M.metrics || {}, s = M.series.slice(-252), p = (M.spx_series || []).slice(-252), fx = (M.fx_series || []).slice(-252), P = M.peak_info || {}, day = M.market_close_date || L.date;
    var col = function (a, k) { return a.map(function (r) { return r[k]; }); };
    var C = [
      { id: 'spx', name: 'S&amp;P 500', val: n(L.spx_close), sub: sg(L.spx_chg, 2, '%'), chg: L.spx_chg, note: '하루 변화', sp: col(p, 'c'), mark: null, asof: (M.as_of || {}).spx, stale: 0, src: 'spx', key: 'c', dec: 0, unit: '', signed: 0, techIdx: 'spx' },
      { id: 'ndx', name: '나스닥100', val: n(L.close), sub: sg(L.change_pct, 2, '%'), chg: L.change_pct, note: '하루 변화', sp: col(s, 'c'), mark: null, asof: (q.ndx || {}).as_of, stale: (q.ndx || {}).stale, src: 'ndx', key: 'c', dec: 0, unit: '', signed: 0, techIdx: 'ndx' },
      { id: 'hy', name: '하이일드 스프레드', val: n(L.hy, 2) + '%', sub: L.hy >= 5 ? '!불안' : L.hy >= 4 || L.hy_chg20_bp >= 40 ? '!주의' : '안정', chg: 0, note: '회사채 불안, 4%부터 주의', sp: col(s, 'hy'), mark: 4, asof: (q.hy || {}).as_of, stale: (q.hy || {}).stale, src: 'ndx', key: 'hy', dec: 2, unit: '%', signed: 0, href: '/strategy/thermometer/' },
      { id: 'vix', name: 'VIX', val: n(L.vix, 1), sub: L.vix < 15 ? '잔잔함' : L.vix < 20 ? '보통' : L.vix < 30 ? '!불안' : '!매우 불안', chg: 0, note: '변동성. 20부터 불안', sp: col(s, 'vix'), mark: 20, asof: (q.vix || {}).as_of, stale: (q.vix || {}).stale, src: 'ndx', key: 'vix', dec: 1, unit: '', signed: 0, href: '/strategy/vix/' },
      { id: 'fg', name: '공포탐욕지수', val: n(L.fg), sub: L.fg_label || '', chg: 0, note: '25 이하 극단적 공포', sp: col(s, 'fg'), mark: 25, asof: (q.fg || {}).as_of, stale: (q.fg || {}).stale, src: 'ndx', key: 'fg', dec: 0, unit: '', signed: 0, href: '/fear-greed/' },
      { id: 'dd', name: '2년 최고가 대비', val: n(P.drawdown_104w_pct, 1) + '%', sub: '', chg: 0, note: '나스닥100. 최고 ' + n(P.high_104w), sp: col(s, 'dd'), mark: null, asof: (q.ndx || {}).as_of, stale: 0, src: 'ndx', key: 'dd', dec: 1, unit: '%', signed: 0, href: '/nasdaq-backtest/' },
      { id: 'd200', name: '200일선 거리', val: sg(L.disp200, 1, '%'), sub: L.disp200 < 0 ? '!아래' : '위', chg: 0, note: '나스닥100. 0%가 200일선', sp: col(s, 'd200'), mark: 0, asof: (q.ndx || {}).as_of, stale: 0, src: 'ndx', key: 'd200', dec: 1, unit: '%', signed: 1, href: '/nasdaq-200ma/' },
      { id: 't10', name: '미국 10년 금리', val: n(L.t10, 2) + '%', sub: L.t10 >= 5 ? '!높음' : '', chg: 0, note: '5%부터 부담', sp: col(s, 't10'), mark: 5, asof: (q.t10 || {}).as_of, stale: (q.t10 || {}).stale, src: 'ndx', key: 't10', dec: 2, unit: '%', signed: 0 },
      { id: 'pcr', name: '풋/콜 비율', val: n(L.pcr, 2), sub: L.pcr >= 1 ? '!방어 쏠림' : '보통', chg: 0, note: '1부터 하락 대비가 많음', sp: col(s, 'pcr'), mark: 1, asof: (q.pcr || {}).as_of, stale: (q.pcr || {}).stale, src: 'ndx', key: 'pcr', dec: 2, unit: '', signed: 0 },
      { id: 'rsi', name: 'RSI', val: n(L.rsi), sub: L.rsi >= 70 ? '!과열' : L.rsi <= 30 ? '!과매도' : '보통', chg: 0, note: '70 과열, 30 과매도', sp: col(s, 'rsi'), mark: 70, asof: (q.ndx || {}).as_of, stale: 0, src: 'ndx', key: 'rsi', dec: 1, unit: '', signed: 0, href: '/strategy/rsi/' }
    ];
    IND.list = C;
    var late = (Date.now() - Date.parse(day + 'T21:00:00Z')) / 864e5 > 4.6;
    B.innerHTML = '<div class="ibm-h"><h2>현재 시장 현황</h2><span' + (late ? ' class="ol"' : '') + '>' + md(day) + ' 마감' + (late ? ' · 갱신이 늦어지고 있어요' : ' · 카드를 누르면 상세 차트') + '</span></div><div class="ibm-g">' + C.map(function (c) {
      var pill = c.sub && !/%/.test(c.sub), warn = c.sub.charAt(0) === '!', old = c.stale || (c.asof && c.asof !== day);
      return '<button type="button" class="ibm-c" data-ind="' + c.id + '" aria-expanded="false"><u><span>' + c.name + '</span>' + (old ? '<em>' + md(c.asof) + ' 값</em>' : '<span class="ch-hint">차트</span>') + '</u><div><b>' + c.val + '</b>' + (c.sub ? '<s class="' + (pill ? 'pl' + (warn ? ' w' : '') : c.chg >= 0 ? 'up' : 'dn') + '">' + c.sub.replace('!', '') + '</s>' : '') + '</div>' + (c.sp ? '<span class="sp">' + spark(c.sp, c.mark) + '</span>' : '<span class="sp yc"><i><q style="width:' + Math.min(78, L.t10 * 13) + '%"></q>10년</i><i><q style="width:' + Math.min(78, L.t2 * 13) + '%"></q>2년</i></span>') + '<small>' + c.note + '</small></button>';
    }).join('') + '</div><div class="ibm-dc" id="ibIndChart" hidden></div><p class="ibm-n">선은 최근 1년, 점선은 기준값. 출처: Yahoo Finance, FRED, CNN</p>';
    if (!B.ibIndBound) {
      B.ibIndBound = 1;
      B.addEventListener('click', function (e) {
        var btn = e.target.closest('button.ibm-c[data-ind]');
        if (btn) {
          var id = btn.getAttribute('data-ind');
          IND.active = (IND.active === id) ? null : id;
          renderIndChart();
          if (IND.active) {
            var bx = document.getElementById('ibIndChart');
            if (bx && bx.scrollIntoView) bx.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          return;
        }
        var nb = e.target.closest('button[data-ind-n]');
        if (nb) { IND.days = Number(nb.getAttribute('data-ind-n')) || 252; renderIndChart(); return; }
        var tb = e.target.closest('button[data-ind-tech]');
        if (tb) {
          S.idx = tb.getAttribute('data-ind-tech') === 'spx' ? 'spx' : 'ndx';
          done.t = 1; tech();
          if (T && T.scrollIntoView) T.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (e.target.closest('button[data-ind-close]')) { IND.active = null; renderIndChart(); }
      });
    }
  }

  // ── 기술적분석 ──
  function sma(v, w) { var o = [], t = 0; for (var i = 0; i < v.length; i++) { t += v[i]; if (i >= w) t -= v[i - w]; o.push(i >= w - 1 ? t / w : null); } return o; }
  function ema(v, w) { var k = 2 / (w + 1), o = [v[0]]; for (var i = 1; i < v.length; i++) o.push(v[i] * k + o[i - 1] * (1 - k)); return o; }
  function rsi(v) { var o = [null], g = 0, l = 0; for (var i = 1; i < v.length; i++) { var d = v[i] - v[i - 1], u = d > 0 ? d : 0, w = d < 0 ? -d : 0; if (i <= 14) { g += u / 14; l += w / 14; } else { g = (g * 13 + u) / 14; l = (l * 13 + w) / 14; } o.push(i < 14 ? null : l ? 100 - 100 / (1 + g / l) : 100); } return o; }
  function bars(a, tf) {
    if (tf === 'D') return a.map(function (r) { return { d: r.d, o: r.o, h: r.h, l: r.l, c: r.c, m200: r.m200, m120: r.m120 }; });
    var o = [], k0 = '';
    a.forEach(function (r) {
      var k; if (tf === 'M') k = r.d.slice(0, 7); else { var t = new Date(r.d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 6) % 7); k = t.toISOString().slice(0, 10); }
      if (k !== k0) { o.push({ d: r.d, o: r.o, h: r.h, l: r.l, c: r.c }); k0 = k; } else { var x = o[o.length - 1]; x.h = Math.max(x.h, r.h); x.l = Math.min(x.l, r.l); x.c = r.c; x.d = r.d; }
    });
    return o;
  }
  var OPT = [['ma', 'MA 이동평균선'], ['candle', '캔들'], ['vp', '매물대'], ['st', '슈퍼트렌드'], ['sr', '지지·저항선'], ['ew', '엘리엇 파동'], ['bb', '볼린저밴드'], ['cloud', '일목구름'], ['fib', '피보나치']];
  var OSC = { rsi: 'RSI(14)', macd: 'MACD(12·26·9)', sto: '스토캐스틱(14·3·3)' }, MA = [[20, 'm2x'], [50, 'm5'], [120, 'm1'], [200, 'm2']];
  function superT(a) { // 10봉 ATR의 3배. 전략 계산(build_strategies.py)과 같은 식
    var at = 0, up = [], dn = [], s = 1, o = [];
    a.forEach(function (r, i) {
      var pc = i ? a[i - 1].c : r.c, tr = Math.max(r.h - r.l, Math.abs(r.h - pc), Math.abs(r.l - pc)); at = i < 10 ? (at * i + tr) / (i + 1) : (at * 9 + tr) / 10;
      var m = (r.h + r.l) / 2, u = m + 3 * at, d = m - 3 * at;
      if (i) { if (!(u < up[i - 1] || pc > up[i - 1])) u = up[i - 1]; if (!(d > dn[i - 1] || pc < dn[i - 1])) d = dn[i - 1]; if (s && r.c < d) s = 0; else if (!s && r.c > u) s = 1; }
      up.push(u); dn.push(d); o.push([s, s ? d : u]);
    });
    return o;
  }
  function levels(v, now) { // 보이는 구간에서 두 번 넘게 방향이 바뀐 가격대. 지금 값 위아래로 두 개씩
    var k = Math.max(2, Math.round(v.length / 50)), pv = [], g = [], i, j;
    for (i = k; i < v.length - k; i++) { var h = 1, l = 1; for (j = i - k; j <= i + k; j++) { if (v[j].h > v[i].h) h = 0; if (v[j].l < v[i].l) l = 0; } if (h) pv.push(v[i].h); if (l) pv.push(v[i].l); }
    pv.sort(function (a, b) { return a - b; }).forEach(function (p) { var q = g[g.length - 1]; if (q && p / q[0] < 1.025) q.push(p); else g.push([p]); });
    g = g.filter(function (q) { return q.length > 1; }).map(function (q) { return q.reduce(function (a, b) { return a + b; }, 0) / q.length; });
    return g.filter(function (p) { return p >= now; }).slice(0, 2).map(function (p) { return [p, 1]; }).concat(g.filter(function (p) { return p < now; }).slice(-2).map(function (p) { return [p, 0]; }));
  }
  function stoch(a) { var k = a.map(function (r, i) { if (i < 13) return null; var h = -1e9, l = 1e9; for (var j = i - 13; j <= i; j++) { h = Math.max(h, a[j].h); l = Math.min(l, a[j].l); } return h > l ? (r.c - l) / (h - l) * 100 : 50; }); function m3(v) { return v.map(function (x, i) { return i > 1 && ok(v[i - 2]) ? (v[i] + v[i - 1] + v[i - 2]) / 3 : null; }); } var K = m3(k); return [K, m3(K)]; }
  function seg(k, l) { return '<div class="ibm-s" data-k="' + k + '">' + l.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (String(S[k]) === String(x[0])) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
  function tech() {
    var src = S.idx === 'spx' ? M.spx_series : M.series; if (!src || src.length < 260) { T.innerHTML = ''; return; }
    var all = bars(src, S.tf), cl = all.map(function (r) { return r.c; }), N = all.length, per = S.tf === 'D' ? 1 : S.tf === 'W' ? 5 : 21, w = Math.min(N, Math.max(12, Math.round(S.n / per))), i0 = N - w;
    var day = function (k, m) { return S.tf === 'D' ? all.map(function (r, i) { return ok(r[k]) ? r[k] : m[i]; }) : m; };
    var m20 = sma(cl, 20), m50 = sma(cl, 50), m120 = day('m120', sma(cl, 120)), m200 = day('m200', sma(cl, 200)), R = rsi(cl), e12 = ema(cl, 12), e26 = ema(cl, 26), mac = cl.map(function (_, i) { return e12[i] - e26[i]; }), sig = ema(mac, 9), SK = stoch(all);
    var last = N - 1, dR = R[last], dM = mac[last] - sig[last], d2 = m200[last] ? (cl[last] / m200[last] - 1) * 100 : null, d5 = m50[last] ? (cl[last] / m50[last] - 1) * 100 : null, uw = S.tf === 'D' ? '일' : S.tf === 'W' ? '주' : '개월';
    if (!T.querySelector('.ibm-cv')) {
      T.innerHTML = '<div class="ibm-h"><h2>기술적분석 차트</h2><span></span></div><div class="ibm-t"><div class="ibm-ct"></div><div class="ibm-st"></div><div class="ibm-cv"></div><div class="ibm-lg"></div><div class="ibm-op"></div></div>';
      T.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var k = b.parentNode.getAttribute('data-k'), v = b.getAttribute('data-v');
        if (k === 'o') { if (S.o[v]) delete S.o[v]; else S.o[v] = 1; } else S[k] = k === 'n' ? Number(v) : v; hov = null; tech();
      });
    }
    T.querySelector('.ibm-h span').textContent = md(all[last].d) + ' 마감';
    T.querySelector('.ibm-ct').innerHTML = seg('idx', [['ndx', '나스닥100'], ['spx', 'S&amp;P 500']]) + seg('n', [[63, '3달'], [126, '6달'], [252, '1년'], [756, '3년'], [1260, '5년']]) + seg('tf', [['D', '일'], ['W', '주'], ['M', '월']]);
    T.querySelector('.ibm-st').innerHTML = [
      ['지금', n(cl[last]), ''],
      ['200' + uw + '선', ok(d2) ? (d2 >= 0 ? '위' : '아래') : '-', ok(d2) ? sg(d2, 1, '%') : '기간 부족', d2 < 0],
      ['50' + uw + '선', ok(d5) ? (d5 >= 0 ? '위' : '아래') : '-', ok(d5) ? sg(d5, 1, '%') : '기간 부족', d5 < 0],
      ['RSI', n(dR), dR >= 70 ? '과열' : dR <= 30 ? '과매도' : '보통', dR >= 70 || dR <= 30],
      ['MACD', dM >= 0 ? '신호선 위' : '신호선 아래', '', dM < 0]].map(function (x) { return '<div><u>' + x[0] + '</u><b' + (x[3] ? ' class="w"' : '') + '>' + x[1] + '</b><small>' + x[2] + '</small></div>'; }).join('');
    T.querySelector('.ibm-op').innerHTML = '<div class="ibm-r"><b>차트 위</b><div class="ibm-s x" data-k="o">' + OPT.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + !!S.o[x[0]] + '">' + x[1] + '</button>'; }).join('') + '</div></div><div class="ibm-r"><b>차트 아래</b>' + seg('osc', [['rsi', 'RSI'], ['macd', 'MACD'], ['sto', '스토캐스틱']]) + '</div>';
    // 그림
    var cv = T.querySelector('.ibm-cv'), W = cv.clientWidth || 800, ph = W < 600, HP = ph ? 280 : 420, HO = ph ? 90 : 120, gap = 46, ml = S.o.ma ? (ph ? 26 : 42) : 0, rt = (ph ? 48 : 64) + ml, H = HP + gap + HO + 6, fs = ph ? 12 : 13.5, pw = W - rt, v = all.slice(i0);
    var lo = Math.min.apply(0, v.map(function (r) { return r.l; })), hi = Math.max.apply(0, v.map(function (r) { return r.h; }));
    var inc = function (a) { a.slice(i0).forEach(function (x) { if (ok(x)) { lo = Math.min(lo, x); hi = Math.max(hi, x); } }); };
    var ms = { 20: m20, 50: m50, 120: m120, 200: m200 }, st = S.o.st && superT(all); if (S.o.ma) MA.forEach(function (x) { inc(ms[x[0]]); }); if (st) inc(st.map(function (x) { return x[1]; }));
    var bu, bl; if (S.o.bb) { var mid = sma(cl, 20); bu = []; bl = []; cl.forEach(function (_, i) { if (i < 19) { bu.push(null); bl.push(null); return; } var s = 0; for (var k = i - 19; k <= i; k++) s += Math.pow(cl[k] - mid[i], 2); s = Math.sqrt(s / 20); bu.push(mid[i] + 2 * s); bl.push(mid[i] - 2 * s); }); inc(bu); inc(bl); }
    var pad = (hi - lo) * .04; lo -= pad; hi += pad;
    var X = function (i) { return ph ? (i - i0 + .5) / w * pw : (i - i0 + .5) / w * pw; }, Y = function (p) { return (hi - p) / (hi - lo) * HP; };
    var line = function (a, c) { var d = '', pen = 0; for (var i = i0; i < N; i++) { if (!ok(a[i])) { pen = 0; continue; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(a[i]).toFixed(1); pen = 1; } return '<path class="' + c + '" d="' + d + '"/>'; };
    var o = '', stp = Math.pow(10, Math.floor(Math.log((hi - lo) / 4) / Math.LN10)); [5, 2.5, 2].forEach(function (m) { if ((hi - lo) / (stp * m) >= 3.2 && stp === Math.pow(10, Math.round(Math.log(stp) / Math.LN10))) stp *= m; });
    for (var g = Math.ceil(lo / stp) * stp; g < hi; g += stp) o += '<path class="gr" d="M0 ' + Y(g).toFixed(1) + 'H' + pw + '"/><text class="ax" x="' + (pw + 8 + ml) + '" y="' + (Y(g) + 4).toFixed(1) + '">' + n(g) + '</text>';
    var lx = -99; for (var i = i0; i < N; i++) { var a = all[i].d, b = i ? all[i - 1].d : a, yr = S.n > 252 || S.tf === 'M', ch = yr ? a.slice(0, 4) !== b.slice(0, 4) : a.slice(0, 7) !== b.slice(0, 7); if (ch && X(i) - lx > (ph ? 46 : 62) && X(i) < pw - 14) { lx = X(i); o += '<text class="ax c" x="' + lx.toFixed(1) + '" y="' + (HP + 18) + '">' + (yr ? a.slice(0, 4) : a.slice(5, 7) === '01' ? a.slice(2, 4) + '년' : Number(a.slice(5, 7)) + '월') + '</text>'; } }
    if (S.o.vp) { var bn = 24, ct = [], mn = Math.min.apply(0, v.map(function (r) { return r.l; })), mx = Math.max.apply(0, v.map(function (r) { return r.h; })), stq = (mx - mn) / bn; for (i = 0; i < bn; i++) ct.push(0); v.forEach(function (r) { ct[Math.max(0, Math.min(bn - 1, Math.floor(((r.h + r.l + r.c) / 3 - mn) / stq)))] += Math.max(1, r.h - r.l); }); var cm = Math.max.apply(0, ct); ct.forEach(function (c, j) { var y = Y(mn + stq * (j + 1)), hh = Math.max(2, Y(mn + stq * j) - y - 2), ww = c / cm * pw * .17; o += '<rect class="vp' + (c === cm ? ' m' : '') + '" x="' + (pw - ww).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + ww.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="2"/>'; }); }
    if (S.o.cloud) { var rl = function (k, i) { var a = -1e9, b = 1e9; for (var j = Math.max(0, i - k + 1); j <= i; j++) { a = Math.max(a, all[j].h); b = Math.min(b, all[j].l); } return (a + b) / 2; }, A = [], Bb = []; for (i = 0; i < N; i++) { var z = i - 26; A.push(z >= 26 ? (rl(9, z) + rl(26, z)) / 2 : null); Bb.push(z >= 52 ? rl(52, z) : null); } for (i = i0 + 1; i < N; i++) if (ok(A[i - 1]) && ok(Bb[i - 1])) o += '<path class="' + (A[i] >= Bb[i] ? 'ku' : 'kd') + '" d="M' + X(i - 1).toFixed(1) + ' ' + Y(A[i - 1]).toFixed(1) + 'L' + X(i).toFixed(1) + ' ' + Y(A[i]).toFixed(1) + 'V' + Y(Bb[i]).toFixed(1) + 'L' + X(i - 1).toFixed(1) + ' ' + Y(Bb[i - 1]).toFixed(1) + 'Z"/>'; }
    if (S.o.fib) { var fh = Math.max.apply(0, v.map(function (r) { return r.h; })), fl = Math.min.apply(0, v.map(function (r) { return r.l; })); [0, .236, .382, .5, .618, 1].forEach(function (f) { var y = Y(fh - (fh - fl) * f).toFixed(1); o += '<path class="fb" d="M0 ' + y + 'H' + pw + '"/><text class="fx" x="4" y="' + (y - 4) + '">' + n(f * 100, f && f < 1 ? 1 : 0) + '%</text>'; }); }
    if (S.o.bb) o += line(bu, 'bb') + line(bl, 'bb');
    if (st) [0, 1].forEach(function (k) { o += line(st.map(function (x) { return x[0] === k ? x[1] : null; }), k ? 'su' : 'sd'); });
    var ends = []; if (S.o.ma) MA.slice().reverse().forEach(function (x) { o += line(ms[x[0]], x[1]); if (ok(ms[x[0]][last])) ends.push([Y(ms[x[0]][last]), x]); });
    ends.sort(function (a, b) { return a[0] - b[0]; }); ends.forEach(function (e, j) { if (j) e[0] = Math.max(e[0], ends[j - 1][0] + fs + 1); }); // 끝에 이름표
    var over = ends.length ? Math.max(0, ends[ends.length - 1][0] - HP) : 0; ends.forEach(function (e) { o += '<text class="en t' + e[1][1] + '" x="' + (pw + 5) + '" y="' + (e[0] - over + 4.5).toFixed(1) + '">' + e[1][0] + (ph ? '' : uw) + '</text>'; });
    if (S.o.candle) { var bw = Math.max(1, Math.min(11, pw / w * .66)); for (i = i0; i < N; i++) { var r = all[i], up = r.c >= r.o, x = X(i); o += '<path class="' + (up ? 'cu' : 'cd') + '" d="M' + x.toFixed(1) + ' ' + Y(r.h).toFixed(1) + 'V' + Y(r.l).toFixed(1) + '"/><rect class="' + (up ? 'cu' : 'cd') + '" x="' + (x - bw / 2).toFixed(1) + '" y="' + Y(Math.max(r.o, r.c)).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, Math.abs(Y(r.o) - Y(r.c))).toFixed(1) + '"/>'; } } else o += line(cl, 'pr') + '<circle class="dt" cx="' + X(last).toFixed(1) + '" cy="' + Y(cl[last]).toFixed(1) + '" r="5"/>';
    if (S.o.sr) levels(v, cl[last]).forEach(function (q) { var y = Y(q[0]).toFixed(1); o += '<path class="' + (q[1] ? 'r1' : 'r0') + '" d="M0 ' + y + 'H' + pw + '"/><text class="hl ' + (q[1] ? 'x1' : 'x0') + '" x="4" y="' + (y - 5) + '">' + (q[1] ? '저항 ' : '지지 ') + n(q[0]) + '</text>'; });
    var ew = null; if (S.o.ew) {
      if (!window.elliott) { if (!document.getElementById('ibEw')) { var sc = document.createElement('script'); sc.id = 'ibEw'; sc.src = '/assets/ib_elliott.js?v=20261226g'; sc.onload = tech; document.head.appendChild(sc); } }
      else { ew = window.elliott(v) || { pts: [], text: '지금은 뚜렷한 파동 없음' }; var ed = ew.pts.map(function (q, j) { return (j ? 'L' : 'M') + X(i0 + q.i).toFixed(1) + ' ' + Y(q.p).toFixed(1); }).join(''); if (ed) o += '<path class="ew" d="' + ed + '"/>' + ew.pts.map(function (q, j) { var top = j ? q.p > ew.pts[j - 1].p : q.p > ew.pts[1].p, ex = Math.max(9, X(i0 + q.i)), ey = Y(q.p) + (top ? -16 : 16); return '<circle class="eo" cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="10"/><text class="et" x="' + ex.toFixed(1) + '" y="' + (ey + 4.5).toFixed(1) + '">' + q.label + '</text>'; }).join(''); }
    }
    // 아래 보조지표
    var y0 = HP + gap, oY, os = '';
    if (S.osc !== 'macd') { var hl = S.osc === 'rsi' ? [70, 30] : [80, 20]; oY = function (p) { return y0 + (100 - p) / 100 * HO; }; os = '<rect class="bd" x="0" y="' + oY(hl[0]) + '" width="' + pw + '" height="' + (oY(hl[1]) - oY(hl[0])) + '"/>' + hl.map(function (q) { return '<path class="mk" d="M0 ' + oY(q) + 'H' + pw + '"/><text class="ax" x="' + (pw + 8 + ml) + '" y="' + (oY(q) + 4) + '">' + q + '</text>'; }).join(''); var ol = function (a, c) { var d = '', pn = 0; for (var i = i0; i < N; i++) if (ok(a[i])) { d += (pn ? 'L' : 'M') + X(i).toFixed(1) + ' ' + oY(a[i]).toFixed(1); pn = 1; } os += '<path class="' + c + '" d="' + d + '"/>'; }; if (S.osc === 'rsi') ol(R, 'rs'); else { ol(SK[1], 'sg'); ol(SK[0], 'rs'); } }
    else { var mv = 1e-9; for (i = i0; i < N; i++) mv = Math.max(mv, Math.abs(mac[i]), Math.abs(sig[i]), Math.abs(mac[i] - sig[i])); oY = function (p) { return y0 + HO / 2 - p / mv * HO / 2; }; var hb = Math.max(1, pw / w * .6), dm = '', ds = ''; for (i = i0; i < N; i++) { var q = mac[i] - sig[i]; os += '<rect class="' + (q >= 0 ? 'hu' : 'hd') + '" x="' + (X(i) - hb / 2).toFixed(1) + '" y="' + Math.min(oY(0), oY(q)).toFixed(1) + '" width="' + hb.toFixed(1) + '" height="' + Math.max(.5, Math.abs(oY(q) - oY(0))).toFixed(1) + '"/>'; dm += (dm ? 'L' : 'M') + X(i).toFixed(1) + ' ' + oY(mac[i]).toFixed(1); ds += (ds ? 'L' : 'M') + X(i).toFixed(1) + ' ' + oY(sig[i]).toFixed(1); } os += '<path class="mk" d="M0 ' + oY(0) + 'H' + pw + '"/><path class="sg" d="' + ds + '"/><path class="rs" d="' + dm + '"/>'; }
    o += os + '<text class="nm" x="4" y="' + (y0 - 6) + '">' + OSC[S.osc] + '</text><g class="hv"></g>';
    cv.style.height = H + 'px';
    cv.innerHTML = '<svg width="' + W + '" height="' + H + '" style="font-size:' + fs + 'px" role="img" aria-label="' + (S.idx === 'spx' ? 'S&P 500' : '나스닥100') + ' 기술적분석 차트">' + o + '</svg>';
    var lg = T.querySelector('.ibm-lg'), base = (S.o.candle ? '<span><b class="up">빨강</b> 오른 날 · <b class="dn">파랑</b> 내린 날</span>' : '<span><i class="pr"></i>' + (S.idx === 'spx' ? 'S&amp;P 500' : '나스닥100') + '</span>') + (S.o.ma ? '<span>숫자가 붙은 선은 이동평균선</span>' : '') + (S.o.vp ? '<span><i class="vq"></i>오래 머문 가격(매물대)</span>' : '') + (st ? '<span><i class="su"></i>슈퍼트렌드 상승</span><span><i class="sd"></i>하락</span>' : '') + (ew ? '<span class="ewt"><b>엘리엇: ' + ew.text + '</b> 자동 계산, 모양 참고용이고 예측이 아니에요</span>' : '');
    lg.innerHTML = base;
    hov = function (px) {
      var h = cv.querySelector('.hv'); if (px === null) { h.innerHTML = ''; lg.innerHTML = base; return; }
      var i = Math.max(i0, Math.min(last, i0 + Math.floor(px / pw * w))), r = all[i];
      h.innerHTML = '<path class="cr" d="M' + X(i).toFixed(1) + ' 0V' + (y0 + HO) + '"/><circle class="dt" cx="' + X(i).toFixed(1) + '" cy="' + Y(r.c).toFixed(1) + '" r="4.5"/>';
      lg.innerHTML = '<span><b>' + r.d.replace(/-/g, '.') + '</b></span><span>종가 <b>' + n(r.c) + '</b></span>' + (ok(m200[i]) ? '<span>200' + uw + '선 <b>' + n(m200[i]) + '</b></span>' : '') + '<span>' + (S.osc === 'sto' ? '스토캐스틱 <b>' + n(SK[0][i]) : S.osc === 'rsi' ? 'RSI <b>' + n(R[i]) : 'MACD <b>' + n(mac[i] - sig[i], 1)) + '</b></span>';
    };
    if (!cv.ibOn) { cv.ibOn = 1; var mvf = function (e) { if (hov) hov(e.clientX - cv.getBoundingClientRect().left); }; cv.addEventListener('pointermove', mvf); cv.addEventListener('pointerdown', mvf); cv.addEventListener('pointerleave', function () { if (hov) hov(null); }); }
  }
  var hov = null, done = {};
  function run(k) { if (done[k]) return; done[k] = 1; (k === 'b' ? board : tech)(); }
  function start() {
    if (!M) return;
    if (!('IntersectionObserver' in window)) { run('b'); run('t'); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target === B ? 'b' : 't'); } }); }, { rootMargin: '500px 0px' });
    io.observe(B); io.observe(T);
    // 투자정보 탭의 '기술적분석 차트' 쪽도 이 차트 하나를 옮겨 와서 보여 준다
    var pane = document.getElementById('tab-chart'); if (!pane || !T.parentNode) return;
    var home = document.createElement('i'), slot = document.createElement('div'); home.className = 'ibm-at'; T.parentNode.insertBefore(home, T); pane.insertBefore(slot, pane.firstChild); pane.classList.add('ibm-pane');
    var put = function () { var on = pane.offsetParent !== null || pane.offsetHeight > 0, to = on ? slot : home; if (on ? T.parentNode !== slot : T.parentNode === slot) { if (on) slot.appendChild(T); else home.parentNode.insertBefore(T, home.nextSibling); if (on || done.t) { done.t = 1; tech(); } } };
    new MutationObserver(put).observe(pane, { attributes: true, attributeFilter: ['class', 'style'] }); put();
  }
  window.addEventListener('ib-index', function (e) { S.idx = e.detail === 'spx' ? 'spx' : 'ndx'; if (done.t) tech(); });
  var rz, rw = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (done.t && T.clientWidth && T.clientWidth !== rw) { rw = T.clientWidth; tech(); } }, 160); });
  fetch('/data/market_data.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { M = j; start(); }).catch(function () { B.innerHTML = '<div class="ibm-h"><h2>현재 시장 현황</h2><span class="ol">자료를 불러오지 못했어요. 새로고침해 주세요.</span></div>'; });

  // ── 메인 맨밑: 미니 블로그·쇼츠 최신글 피드 (절제된 텍스트 리스트) ──
  (function loadLatestFeed() {
    var F = document.getElementById('ibLatestFeed');
    if (!F) return;
    function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
    function shortDate(d) {
      if (!d) return '';
      if (/^\d{2}\.\d{2}$/.test(d)) return d;
      var t = Date.parse(d);
      if (isFinite(t)) { var dt = new Date(t); return String(dt.getMonth() + 1).padStart(2, '0') + '.' + String(dt.getDate()).padStart(2, '0'); }
      return '';
    }
    fetch('/data/content_feed.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      var blogs = (d.blogs || []).slice(0, 3), shorts = (d.shorts || []).slice(0, 3);
      if (!blogs.length && !shorts.length) return;
      var bHtml = blogs.map(function (b) {
        var u = b.url || 'https://blog.naver.com/investingbaby';
        return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener"><span class="tg">' + esc(shortDate(b.date) || '글') + '</span><span class="tt">' + esc(b.title) + '</span><span class="ar">↗</span></a></li>';
      }).join('');
      var sHtml = shorts.map(function (s) {
        var u = s.url || 'https://www.youtube.com/@Invest_ing_Baby/shorts';
        return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener"><span class="tg">▶ ' + esc(shortDate(s.date)) + '</span><span class="tt">' + esc(s.title) + '</span><span class="ar">↗</span></a></li>';
      }).join('');
      F.innerHTML =
        '<div class="ibm-fg">' +
          '<div><div class="ibm-fc-h"><span>블로그 최신 글</span><a href="https://blog.naver.com/investingbaby" target="_blank" rel="noopener">블로그 전체 ↗</a></div><ul class="ibm-fl">' + bHtml + '</ul></div>' +
          '<div><div class="ibm-fc-h"><span>유튜브 쇼츠</span><a href="https://www.youtube.com/@Invest_ing_Baby/shorts" target="_blank" rel="noopener">@Invest_ing_Baby ↗</a></div><ul class="ibm-fl">' + sHtml + '</ul></div>' +
        '</div>';
    }).catch(function () {});
  })();
})();


/* V1.25: 공포탐욕지수 ECharts 우측 y축(75/25)과 markLine '극단적 탐욕/공포' 라벨 겹침·잘림 방지 */
(function () {
  function fixFgChart() {
    if (!window.echarts) return false;
    var el = document.getElementById('fgChart');
    if (!el) return false;
    var inst = window.echarts.getInstanceByDom(el);
    if (!inst) return false;
    var opt = inst.getOption();
    if (!opt || !opt.series || !opt.series[0] || !opt.series[0].markLine) return false;
    var ml = opt.series[0].markLine;
    if (ml.label && ml.label.position === 'insideEndTop') return true;
    var isLight = document.documentElement.classList.contains('light');
    inst.setOption({
      grid: { left: 38, right: 20, top: 20, bottom: 28 },
      series: [{
        markLine: {
          label: {
            position: 'insideEndTop',
            distance: [4, 2],
            fontSize: 11,
            fontWeight: 700,
            color: isLight ? '#475569' : '#94a3b8',
            formatter: function (p) { return p.value === 25 ? '25 극단적 공포' : '75 극단적 탐욕'; }
          }
        }
      }]
    }, true);
    return true;
  }
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (fixFgChart() || tries > 30) clearInterval(timer);
  }, 400);
  document.addEventListener('click', function () { setTimeout(fixFgChart, 220); });
})();
