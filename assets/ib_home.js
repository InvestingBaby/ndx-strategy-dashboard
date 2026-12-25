/* 홈 시장온도 화면 v3 (2026-12-26)
 * 데이터: /data/temp_v11.json(온도·200일선), /data/market_data.json(공탐·낙폭·갱신 시각), /assets/ib_scorecard.json(고정 과거 통계), /data/scorecard.json(신호 기록, 매일 갱신. 없으면 /assets/ib_signals.json)
 * 예전 홈 스크립트(monetize_config.js의 IB_HOME_* 블록)는 index.html 머리의 스위치로 꺼 두었습니다. 화면을 바꿀 때는 이 파일만 고치세요.
 */
(function () {
  'use strict';
  var root = document.getElementById('ibHome');
  if (!root) return;
  document.body.classList.add('ib-home-v3');
  var S = { idx: 'ndx', range: 756, amt: 300, T: null, M: null, C: null };
  try { var sv = JSON.parse(localStorage.getItem('ib_home_v3') || '{}'); if (sv.idx === 'spx') S.idx = 'spx'; if (sv.amt > 0) S.amt = sv.amt; } catch (e) {}
  function save() { try { localStorage.setItem('ib_home_v3', JSON.stringify({ idx: S.idx, amt: S.amt })); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function ok(v) { return v !== null && v !== undefined && isFinite(Number(v)); }
  function f1(v, p) { if (!ok(v)) return '-'; v = Number(v); return (p && v > 0 ? '+' : '') + v.toFixed(1).replace('-', '−'); }
  function f0(v) { return ok(v) ? Math.round(Number(v)).toLocaleString('ko-KR') : '-'; }
  function md(d) { return d ? Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10)) : '-'; }
  function ev(n, p) { try { (window.ibTrack || function () {})(n, p || {}); } catch (e) {} }
  var NAME = { ndx: '나스닥100', spx: 'S&P 500' };
  var ZONES = [['z0_25', 25, '차가움'], ['z25_40', 40, '서늘함'], ['z40_60', 60, '보통'], ['z60_75', 75, '따뜻함'], ['z75_100', 101, '뜨거움']];
  function zone(t) { for (var i = 0; i < 5; i++) if (t < ZONES[i][1]) return ZONES[i]; return ZONES[4]; }
  var SAY = {
    z0_25: '많이 식었지만, 바닥이라는 뜻은 아니에요',
    z25_40: '평소보다 식은 시장이에요',
    z40_60: '싸다고도, 비싸다고도 하기 어려운 자리예요',
    z60_75: '조금 달아오른 시장이에요',
    z75_100: '뜨겁지만, 뜨겁다고 바로 꺾이지는 않았어요'
  };
  function fgLabel(v) { return v < 25 ? '극단적 공포' : v < 45 ? '공포' : v <= 55 ? '중립' : v <= 75 ? '탐욕' : '극단적 탐욕'; }

  function dd2y() {
    if (S.idx === 'ndx' && S.M.peak_info && ok(S.M.peak_info.drawdown_104w_pct)) return { v: S.M.peak_info.drawdown_104w_pct, h: S.M.peak_info.high_104w, d: S.M.peak_info.high_104w_date };
    var a = (S.M.spx_series || []).slice(-504), h = 0, d = '';
    for (var i = 0; i < a.length; i++) { var x = a[i].h || a[i].c; if (x > h) { h = x; d = a[i].d; } }
    return a.length ? { v: (a[a.length - 1].c / h - 1) * 100, h: h, d: d } : { v: null };
  }

  function gauge(r, stops) { // r: 0~1
    r = Math.max(0, Math.min(1, r));
    var cx = 60, cy = 58, R = 46, out = '';
    function pt(a, rad) { var t = Math.PI * (1 - a); return (cx + rad * Math.cos(t)).toFixed(1) + ' ' + (cy - rad * Math.sin(t)).toFixed(1); }
    stops.forEach(function (s) {
      out += '<path d="M' + pt(s[0] + .008, R) + ' A' + R + ' ' + R + ' 0 0 1 ' + pt(s[1] - .008, R) + '" fill="none" stroke="' + s[2] + '" stroke-width="7"/>';
    });
    return '<svg viewBox="0 0 120 66" aria-hidden="true">' + out + '<g class="nd" style="transform-origin:60px 58px;transform:rotate(' + (r * 180 - 90).toFixed(1) + 'deg)"><path d="M58.4 58 L60 20 L61.6 58Z" fill="currentColor"/></g><circle cx="60" cy="58" r="4" fill="currentColor"/></svg>';
  }
  var G5 = [[0, .25, '#3b82f6'], [.25, .45, '#60a5fa'], [.45, .55, '#94a3b8'], [.55, .75, '#f59e0b'], [.75, 1, '#ef4444']];
  var T5 = [[0, .25, '#3b82f6'], [.25, .4, '#60a5fa'], [.4, .6, '#94a3b8'], [.6, .75, '#f59e0b'], [.75, 1, '#ef4444']];
  var D4 = [[0, .43, '#3b82f6'], [.43, .71, '#60a5fa'], [.71, 1, '#94a3b8']];

  function render() {
    var P = S.T && S.T[S.idx]; if (!P) { money(); strat(); return; }
    var ser = P.series, n = ser.length, c = P.current, L = ser[n - 1], Y = ser[n - 2] || L, z = zone(L.t11);
    var d2 = L.m200 ? (L.c / L.m200 - 1) * 100 : null;
    var ms = S.M && S.M.series || [], fg = ms.length ? ms[ms.length - 1].fg : null, fg0 = ms.length > 1 ? ms[ms.length - 2].fg : null;
    if (S.M && S.M.latest && ok(S.M.latest.fg)) fg = S.M.latest.fg;
    // 1) 결론
    $('ibhDate').textContent = md(L.d) + ' 종가 기준';
    $('ibhSay').textContent = SAY[z[0]];
    var tr = d2 > 3 ? '긴 추세는 위쪽이에요.' : d2 < -3 ? '긴 추세가 아래로 꺾여 있어요.' : '긴 추세가 갈리는 자리예요.';
    var tw = z[0] === 'z40_60' ? '지난 3년의 한가운데쯤이에요.' : L.t11 < 40 ? '지난 3년 중 식은 편이에요.' : '지난 3년 중 더운 편이에요.';
    $('ibhWhy').innerHTML = '<li><b>200일선보다 ' + f1(Math.abs(d2)) + '% ' + (d2 >= 0 ? '위' : '아래') + '.</b> ' + tr + '</li><li><b>온도 ' + f1(L.t11) + '도, ' + z[2] + '.</b> ' + tw + '</li>';
    var C = S.C, Z = C && C.zones[S.idx][z[0]], A = C && C.any[S.idx], lz = (P.zones_5 || []).filter(function (q) { return q.id === z[0]; })[0];
    if (lz && lz.ev_12m) { Z = { n: lz.ev_12m.n, med12: lz.ev_12m.median, p10_12: lz.ev_12m.p10 }; A = { med12: lz.any_12m.median }; }
    $('ibhPast').innerHTML = Z && A ? '1990년 이후 온도가 이 구간에 들어선 적은 <b>' + Z.n + '번</b>. 1년 뒤 중간값은 <b>' + f1(Z.med12, 1) + '%</b>, 열 번 중 한 번은 <b>' + f1(Z.p10_12, 1) + '%</b>보다 나빴어요. 아무 날 샀을 때(' + f1(A.med12, 1) + '%)와 ' + (Math.abs(Z.med12 - A.med12) < 3 ? '큰 차이는 없었어요.' : Z.med12 > A.med12 ? '비교하면 조금 나았어요.' : '비교하면 오히려 낮았어요.') : '';
    var nw = '<b>어제와 비교</b> 지수 ' + f1((L.c / Y.c - 1) * 100, 1) + '%, 온도 ' + f1(Y.t11) + '→' + f1(L.t11) + '도';
    if (ok(fg) && ok(fg0)) nw += ', 공포탐욕 ' + f0(fg0) + '→' + f0(fg);
    var nx = S.M && S.M.meta && S.M.meta.next_update_kst;
    if (nx) nw += ' · 다음 갱신 ' + md(nx) + ' ' + nx.slice(11, 16);
    $('ibhNew').innerHTML = nw;
    // 갱신 지연
    var age = (Date.now() - Date.parse(L.d + 'T21:00:00Z')) / 864e5, st = $('ibhStale'), mdt = S.M && S.M.market_close_date;
    var late = age > 4.6 || (mdt && mdt > L.d);
    st.classList.toggle('on', !!late);
    if (late) st.textContent = '온도 갱신이 늦어지고 있어요. 아래 내용은 ' + md(L.d) + ' 종가 기준이라 오늘 시장과 다를 수 있어요.';
    // 2) 게이지
    var dd = S.M ? dd2y() : { v: null };
    $('ibhG').innerHTML =
      '<a class="ibh-gi" href="/fear-greed/"><div class="t">공포탐욕지수</div>' + gauge((fg || 0) / 100, G5) + '<div class="v num">' + (ok(fg) ? f0(fg) : '-') + '</div><div class="l">' + (ok(fg) ? fgLabel(fg) : '값 없음') + '</div></a>' +
      '<a class="ibh-gi" href="/nasdaq-backtest/"><div class="t">2년 최고가 대비</div>' + gauge(ok(dd.v) ? 1 + dd.v / 35 : 1, D4) + '<div class="v num">' + f1(dd.v) + '%</div><div class="l">최고 ' + f0(dd.h) + ' (' + (dd.d ? dd.d.slice(2).replace(/-/g, '.') : '-') + ')</div></a>' +
      '<a class="ibh-gi" href="/signal-record/"><div class="t">미장온도계</div>' + gauge(L.t11 / 100, T5) + '<div class="v num">' + f1(L.t11) + '도</div><div class="l">' + z[2] + '</div></a>';
    Array.prototype.forEach.call(root.querySelectorAll('[data-ix]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ix') === S.idx)); });
    chart(ser); money(); strat();
  }

  // 3) 차트 (SVG)
  function chart(all) {
    var box = $('ibhChart'), W = Math.max(280, box.clientWidth), mob = W < 560, H1 = mob ? 210 : 270, H2 = mob ? 74 : 90, gap = 26, H = H1 + gap + H2 + 20, PR = 46;
    var r = all.slice(-S.range), n = r.length, X = W - PR, lo = 1e12, hi = 0, i;
    for (i = 0; i < n; i++) { lo = Math.min(lo, r[i].c, r[i].m200 || 1e12); hi = Math.max(hi, r[i].c, r[i].m200 || 0); }
    var pad = (hi - lo) * .06; lo -= pad; hi += pad;
    function x(k) { return k / (n - 1) * X; } function y(v) { return 8 + (1 - (v - lo) / (hi - lo)) * (H1 - 8); }
    var t0 = H1 + gap; function yt(v) { return t0 + (1 - v / 100) * H2; }
    function path(k, fn) { var s = '', up = 1; for (var j = 0; j < n; j++) { var v = r[j][k]; if (!ok(v)) { up = 1; continue; } s += (up ? 'M' : 'L') + x(j).toFixed(1) + ' ' + fn(v).toFixed(1); up = 0; } return s; }
    var g = '', stp = [1000, 2000, 2500, 5000, 10000, 500, 250].sort(function (a, b) { return a - b; }).filter(function (s) { return (hi - lo) / s <= 5; })[0] || 10000;
    for (var v = Math.ceil(lo / stp) * stp; v < hi; v += stp) g += '<path d="M0 ' + y(v).toFixed(1) + 'H' + X + '" stroke="var(--ln)" stroke-width="1"/><text x="' + (X + 6) + '" y="' + (y(v) + 4).toFixed(1) + '">' + v.toLocaleString('ko-KR') + '</text>';
    [25, 75].forEach(function (q) { g += '<path d="M0 ' + yt(q) + 'H' + X + '" stroke="var(--ln)"/><text x="' + (X + 6) + '" y="' + (yt(q) + 4) + '">' + q + '도</text>'; });
    var seen = '', last = -99;
    for (i = 0; i < n; i++) { var m = r[i].d.slice(0, S.range > 260 ? 4 : 7); if (m !== seen) { if (seen && x(i) - last > (S.range > 260 ? 40 : 52) && x(i) < X - 20) { g += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 4) + '">' + (S.range > 260 ? m + '년' : Number(m.slice(5)) + '월') + '</text>'; last = x(i); } seen = m; } }
    var ds = {}, evs = S.R && S.R[S.idx] ? S.R[S.idx].signals.temp_le_25.events : [], dots = '';
    for (i = 0; i < n; i++) ds[r[i].d] = i;
    var lastLb = -999;
    evs.forEach(function (e) {
      var k = ds[e.date]; if (k === undefined) return;
      var cx = x(k), cy = y(r[k].c), lb = ok(e.r6m) ? '6개월 뒤 ' + f1(e.r6m, 1) + '%' : '결과 대기';
      dots += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5" fill="' + (ok(e.r6m) ? (e.r6m >= 0 ? 'var(--up)' : 'var(--dn)') : 'var(--p)') + '" stroke="' + (ok(e.r6m) ? 'var(--p)' : 'var(--tx)') + '" stroke-width="2"/>';
      if (cx - lastLb > (mob ? 84 : 96)) { var an = cx > X - 60 ? 'end' : cx < 50 ? 'start' : 'middle'; dots += '<text x="' + cx.toFixed(1) + '" y="' + Math.min(H1 + 12, cy + 20).toFixed(1) + '" text-anchor="' + an + '" style="fill:var(--tx);font-weight:700;paint-order:stroke;stroke:var(--p);stroke-width:4px">' + lb + '</text>'; lastLb = cx; }
    });
    var l = r[n - 1];
    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + NAME[S.idx] + ' 지수와 200일선, 미장온도계 차트">' + g +
      '<path d="' + path('m200', y) + '" fill="none" stroke="var(--ma)" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<path d="' + path('c', y) + '" fill="none" stroke="var(--price)" stroke-width="2" stroke-linejoin="round"/>' +
      '<text x="0" y="' + (t0 - 6) + '" style="fill:var(--mu);font-weight:700">미장온도계</text>' +
      '<path d="' + path('t11', yt) + '" fill="none" stroke="var(--temp)" stroke-width="1.6" stroke-linejoin="round"/>' + dots +
      '<circle cx="' + X + '" cy="' + y(l.c).toFixed(1) + '" r="4" fill="var(--price)"/><circle cx="' + X + '" cy="' + yt(l.t11).toFixed(1) + '" r="3.5" fill="var(--temp)"/>' +
      '<path id="ibhX" d="" stroke="var(--mu)" stroke-width="1"/></svg>';
    var rd = $('ibhRead');
    function show(k) {
      var q = r[k], d = q.m200 ? (q.c / q.m200 - 1) * 100 : null, e = evs.filter(function (a) { return a.date === q.d; })[0];
      rd.innerHTML = '<b class="num">' + q.d.replace(/-/g, '.') + '</b> 지수 <b class="num">' + f0(q.c) + '</b> · 200일선 <b class="num">' + f1(d, 1) + '%</b> · 온도 <b class="num">' + f1(q.t11) + '도</b>' + (e ? ' · 신호 첫날' + (ok(e.r12m) ? ', 1년 뒤 <b>' + f1(e.r12m, 1) + '%</b>' : '') : '');
    }
    show(n - 1);
    box.onpointermove = box.onpointerdown = function (a) { var b = box.getBoundingClientRect(), k = Math.max(0, Math.min(n - 1, Math.round((a.clientX - b.left) / b.width * W / X * (n - 1)))); show(k); $('ibhX').setAttribute('d', 'M' + x(k).toFixed(1) + ' 8V' + (t0 + H2)); };
    box.onpointerleave = function () { show(n - 1); $('ibhX').setAttribute('d', ''); };
    Array.prototype.forEach.call(root.querySelectorAll('[data-rg]'), function (b) { b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-rg')) === S.range)); });
  }

  // 4) 내 금액
  function won(m) { m = Math.round(m); return m >= 10000 ? (Math.floor(m / 10000).toLocaleString('ko-KR') + '억' + (m % 10000 ? ' ' + (m % 10000).toLocaleString('ko-KR') + '만' : '') + ' 원') : m.toLocaleString('ko-KR') + '만 원'; }
  function money() {
    var O = S.C && S.C.options && S.C.options[S.idx]; if (!O) return;
    function card(t, o, p) { return '<div><h3>' + t + '</h3><div class="ibh-r"><span>1년 뒤 중간값</span><b class="num">' + won(S.amt * (1 + o.med / 100)) + '</b></div><div class="ibh-r"><span>열 번 중 한 번은</span><b class="num bad">' + won(S.amt * (1 + o.p10 / 100)) + ' 이하</b></div><p>' + p + '</p></div>'; }
    $('ibhOpt').innerHTML =
      card('한 번에 사기', O.lump, '중간 결과는 가장 좋았어요. 대신 나쁜 해에는 도중에 ' + won(-S.amt * O.lump.dip_p10 / 100) + ' 넘게 빠진 화면을 봐야 했어요.') +
      card('두 달에 걸쳐 세 번', O.split3, '결과는 거의 같고 흔들림이 조금 작았어요. 산 직후 떨어지는 게 걱정될 때의 선택이에요.') +
      card('10% 떨어지면 사기', O.wait10, '10번 중 ' + Math.round(O.never10_pct / 10) + '번은 1년 안에 그 가격이 오지 않았어요. 가장 큰 손해는 기다린 시간이었어요.');
  }

  // 5) 전략 비교
  function strat() {
    var T = S.C && S.C.strat && S.C.strat[S.idx]; if (!T) return;
    $('ibhStrat').innerHTML = '<table class="ibh-tb num"><thead><tr><th>' + NAME[S.idx] + '</th><th>연 수익</th><th>최대 낙폭</th><th>1천만 원은</th></tr></thead><tbody>' + T.rows.map(function (q) {
      return '<tr' + (q.me ? ' class="me"' : '') + '><td>' + q.name + '</td><td>' + f1(q.cagr) + '%</td><td class="neg">' + f1(q.mdd) + '%</td><td>' + won(q.end) + '</td></tr>'; }).join('') + '</tbody></table>';
    $('ibhStratSay').innerHTML = T.say; $('ibhStratNote').textContent = T.note;
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-ix')) { S.idx = b.getAttribute('data-ix'); save(); render(); ev('home_index', { idx: S.idx }); }
    else if (b.hasAttribute('data-rg')) { S.range = Number(b.getAttribute('data-rg')); chart(S.T[S.idx].series); }
    else if (b.hasAttribute('data-am')) { S.amt = Number(b.getAttribute('data-am')); $('ibhAmt').value = S.amt.toLocaleString('ko-KR'); save(); money(); ev('home_amount', { how: 'chip' }); }
  });
  var inp = $('ibhAmt'), sent = 0;
  if (inp) {
    inp.value = S.amt.toLocaleString('ko-KR');
    inp.addEventListener('input', function () { var v = Number(inp.value.replace(/[^\d]/g, '')); if (v > 0 && v < 1e7) { S.amt = v; save(); money(); if (!sent) { sent = 1; ev('home_amount', { how: 'type' }); } } });
    inp.addEventListener('blur', function () { inp.value = S.amt.toLocaleString('ko-KR'); });
  }
  var rz, w0 = 0;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { var w = $('ibhChart').clientWidth; if (w && w !== w0 && S.T) { w0 = w; chart(S.T[S.idx].series); } }, 150); });
  function get(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  get('/assets/ib_scorecard.json?v=1').then(function (j) { S.C = j; render(); });
  get('/data/scorecard.json').then(function (j) { return j || get('/assets/ib_signals.json?v=1'); }).then(function (j) { S.R = j; render(); });
  get('/data/temp_v11.json').then(function (j) {
    S.T = j; render();
    root.classList.toggle('ibh-off', !j);
    if (!j) { $('ibhSay').textContent = '지금은 시장 값을 불러오지 못했어요'; $('ibhWhy').innerHTML = '<li>잠시 뒤 새로고침해 주세요. 계산기는 그대로 쓸 수 있어요.</li>'; }
    else ev('home_temp_view', {});
  });
  get('/data/market_data.json').then(function (j) { S.M = j; render(); });
})();
