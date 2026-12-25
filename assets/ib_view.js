/* 지표 페이지 공통 스크립트 (2026-12-26). body data-view 값에 따라 한 화면만 그립니다. */
(function () {
  'use strict';
  var V = document.body.getAttribute('data-view'), S = { idx: V === 'val' ? 'spx' : 'ndx', range: 756, amt: 300 }, D = {};
  try { var sv = JSON.parse(localStorage.getItem('ib_home_v3') || '{}'); if (V !== 'val' && sv.idx === 'spx') S.idx = 'spx'; if (sv.amt > 0) S.amt = sv.amt; } catch (e) {}
  function $(i) { return document.getElementById(i); }
  function ok(v) { return v !== null && v !== undefined && isFinite(Number(v)); }
  function f1(v, p) { if (!ok(v)) return '-'; v = Number(v); return (p && v > 0 ? '+' : '') + v.toFixed(1).replace('-', '−'); }
  function f0(v) { return ok(v) ? Math.round(Number(v)).toLocaleString('ko-KR') : '-'; }
  function pc(v) { return '<span class="' + (v >= 0 ? 'pl' : 'mi') + '">' + f1(v, 1) + '%</span>'; }
  function md(d) { return d ? Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10)) : '-'; }
  function won(m) { m = Math.round(m); return m >= 10000 ? (Math.floor(m / 10000).toLocaleString('ko-KR') + '억' + (m % 10000 ? ' ' + (m % 10000).toLocaleString('ko-KR') + '만' : '') + ' 원') : m.toLocaleString('ko-KR') + '만 원'; }
  function ev(n, p) { try { if (window.gtag) window.gtag('event', n, p || {}); } catch (e) {} }
  function set(i, h) { var e = $(i); if (e) e.innerHTML = h; }
  var NAME = { ndx: '나스닥100', spx: 'S&amp;P 500' };
  function seg(sel, k) { Array.prototype.forEach.call(document.querySelectorAll('[data-' + sel + ']'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-' + sel) === String(k))); }); }
  function tbl(h, rows) { return '<div class="ibp-sc"><table class="ibh-tb num"><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr' + (r.hit ? ' class="hit"' : '') + '>' + r.c.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function stale(d) { var a = (Date.now() - Date.parse(d + 'T21:00:00Z')) / 864e5, e = $('ibhStale'); if (e && a > 4.6) { e.classList.add('on'); e.textContent = '갱신이 늦어지고 있어요. 아래 값은 ' + md(d) + ' 종가 기준이에요.'; } }

  // 선 차트: panes=[{h,rows:[{k,c,w,dash}],min,max,ticks,fmt,label}]
  function chart(id, r, panes, read, dots) {
    var box = $(id); if (!box || !r.length) return;
    var W = Math.max(280, box.clientWidth), PR = 48, X = W - PR, n = r.length, top = 6, g = '', H = 0, i;
    function x(k) { return k / (n - 1) * X; }
    panes.forEach(function (p) {
      var lo = p.min, hi = p.max;
      if (!ok(lo)) { lo = 1e12; hi = -1e12; r.forEach(function (q) { p.rows.forEach(function (s) { if (ok(q[s.k])) { lo = Math.min(lo, q[s.k]); hi = Math.max(hi, q[s.k]); } }); }); var pd = (hi - lo) * .06; lo -= pd; hi += pd; }
      var t = top + (p.label ? 16 : 0); p.y = function (v) { return t + (1 - (v - lo) / (hi - lo)) * p.h; };
      var tk = p.ticks; if (!tk) { var st = [.5, 1, 2, 5, 10, 20, 50, 100, 250, 500, 1000, 2500, 5000, 10000].filter(function (s) { return (hi - lo) / s <= 5; })[0] || 20000; tk = []; for (var v = Math.ceil(lo / st) * st; v <= hi; v += st) tk.push(v); }
      if (p.label) g += '<text x="0" y="' + (top + 8) + '" style="fill:var(--mu);font-weight:700">' + p.label + '</text>';
      tk.forEach(function (v) { g += '<path d="M0 ' + p.y(v).toFixed(1) + 'H' + X + '" stroke="var(--ln)"/><text x="' + (X + 6) + '" y="' + (p.y(v) + 4).toFixed(1) + '">' + (p.fmt || f0)(v) + '</text>'; });
      p.rows.forEach(function (s) { var d = '', up = 1; for (var j = 0; j < n; j++) { var v = r[j][s.k]; if (!ok(v)) { up = 1; continue; } d += (up ? 'M' : 'L') + x(j).toFixed(1) + ' ' + p.y(v).toFixed(1); up = 0; } g += '<path d="' + d + '" fill="none" stroke="' + s.c + '" stroke-width="' + (s.w || 2) + '" stroke-linejoin="round"' + (s.dash ? ' stroke-dasharray="5 4"' : '') + '/>'; });
      top = t + p.h + 18;
    });
    H = top + 2; var seen = '', last = -99, yr = n > 270;
    for (i = 0; i < n; i++) { var m = r[i].d.slice(0, yr ? 4 : 7); if (m !== seen) { if (seen && x(i) - last > 46 && x(i) < X - 24) { g += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 4) + '">' + (yr ? m : Number(m.slice(5)) + '월') + '</text>'; last = x(i); } seen = m; } }
    var ix = {}; r.forEach(function (q, k) { ix[q.d] = k; });
    (dots || []).forEach(function (e) { var k = ix[e.date]; if (k === undefined) return; g += '<circle cx="' + x(k).toFixed(1) + '" cy="' + panes[0].y(r[k][panes[0].rows[0].k]).toFixed(1) + '" r="5" fill="' + (ok(e.r6m) ? (e.r6m >= 0 ? 'var(--up)' : 'var(--dn)') : 'var(--p)') + '" stroke="' + (ok(e.r6m) ? 'var(--p)' : 'var(--tx)') + '" stroke-width="2"/>'; });
    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (box.getAttribute('data-alt') || '차트') + '">' + g + '<path class="cx" d="" stroke="var(--mu)"/></svg>';
    var cx = box.querySelector('.cx');
    function show(k) { set(id + 'R', read(r[k])); }
    show(n - 1);
    box.onpointermove = box.onpointerdown = function (a) { var b = box.getBoundingClientRect(), k = Math.max(0, Math.min(n - 1, Math.round((a.clientX - b.left) / b.width * W / X * (n - 1)))); show(k); cx.setAttribute('d', 'M' + x(k).toFixed(1) + ' 6V' + (H - 18)); };
    box.onpointerleave = function () { show(n - 1); cx.setAttribute('d', ''); };
  }
  function rowsOf() {
    var a = S.idx === 'spx' ? D.M.spx_series : D.M.series; return (a || []).slice(-S.range).map(function (q) { return { d: q.d, c: q.c, h: q.h, m200: q.m200, d200: ok(q.m200) ? (q.c / q.m200 - 1) * 100 : null, fg: q.fg }; });
  }
  var mob = window.innerWidth < 640;

  var R = {};
  // ---------- 200일선
  R.ma = function () {
    var r = rowsOf(), L = r[r.length - 1], Y = r[r.length - 2], d = L.d200, C = D.C[S.idx].ma200, up = d >= 0;
    stale(L.d); set('vDate', md(L.d) + ' 종가 기준');
    set('vSay', NAME[S.idx] + '은 200일선보다 ' + f1(Math.abs(d)) + '% ' + (up ? '위' : '아래') + '예요');
    set('vWhy', '<li>지수 <b class="num">' + f0(L.c) + '</b>, 200일선 <b class="num">' + f0(L.m200) + '</b>. 어제는 ' + f1(Y.d200, 1) + '%였어요.</li><li>' + (Math.abs(d) < 3 ? '선 근처라 위아래로 자주 넘나드는 자리예요. 하루 종가만으로는 알 수 없어요.' : up ? '긴 추세는 위쪽이에요. 멀어질수록 흔들림도 커질 수 있어요.' : '긴 추세가 아래로 꺾여 있어요. 더 빠질 수도, 되돌릴 수도 있어요.') + '</li>');
    if (C) {
      set('vPast', C.say);
      set('vTbl', tbl(['신호', '횟수', '1년 뒤<br>중간값', '나빴던<br>10%', '오른<br>비율'], C.rows.map(function (q) { return { c: [q.name, q.n ? q.n + '번' : '-', pc(q.med12), pc(q.p10_12), q.win12 + '%'], hit: false }; })));
    }
    var T = D.C.strat[S.idx]; if (T) { set('vStrat', tbl(['방법', '연 수익', '최대 낙폭', '1천만 원은'], T.rows.map(function (q) { return { c: [q.name, f1(q.cagr) + '%', '<span class="mi">' + f1(q.mdd) + '%</span>', won(q.end)] }; }))); set('vStratN', T.note); }
    chart('vC', r, [{ h: mob ? 200 : 260, rows: [{ k: 'm200', c: 'var(--ma)', w: 1.5, dash: 1 }, { k: 'c', c: 'var(--price)' }] }, { h: 74, label: '200일선과의 거리(%)', rows: [{ k: 'd200', c: 'var(--temp)', w: 1.6 }], fmt: function (v) { return f0(v) + '%'; } }],
      function (q) { return '<b>' + q.d.replace(/-/g, '.') + '</b> 지수 <b>' + f0(q.c) + '</b> · 200일선 <b>' + f0(q.m200) + '</b> · 거리 <b>' + f1(q.d200, 1) + '%</b>'; });
  };
  // ---------- 공포탐욕
  function fl(v) { return v < 25 ? '극단적 공포' : v < 45 ? '공포' : v <= 55 ? '중립' : v <= 75 ? '탐욕' : '극단적 탐욕'; }
  R.fg = function () {
    var r = D.M.series.slice(-S.range).map(function (q) { return { d: q.d, c: q.c, fg: q.fg }; }), L = D.M.latest, fg = L.fg, C = D.C.fg;
    stale(r[r.length - 1].d); set('vDate', md(r[r.length - 1].d) + ' 종가 기준');
    set('vSay', '오늘 공포탐욕지수는 ' + f0(fg) + ', ' + fl(fg) + (/포$/.test(fl(fg)) ? '예요' : '이에요'));
    set('vWhy', '<li>하루 전 <b>' + f0(L.fg_prev) + '</b>, 일주일 전 <b>' + f0(L.fg_1w) + '</b>, 한 달 전 <b>' + f0(L.fg_1m) + '</b>.</li><li>' + (fg < 25 ? '겁이 큰 때예요. 더 내려간 적도 많아 나눠 보는 편이 덜 흔들려요.' : fg > 75 ? '욕심이 큰 때예요. 그래도 바로 꺾이는 일은 드물었어요.' : '한쪽으로 쏠리지 않아, 이 숫자만으로 정할 일은 없어요.') + '</li>');
    if (C) { set('vPast', C.sum + ' 겁이 크다고 더 싸게 산 것은 아니었어요.'); set('vTbl', tbl(['신호', '횟수', '3개월<br>뒤', '1년<br>뒤', '1년 뒤<br>오른 비율'], C.rows.map(function (q) { return { c: [q.name, q.n ? q.n + '번' : '-', pc(q.med3), pc(q.med12), q.win12 + '%'], hit: false }; }))); }
    var it = D.M.fg_components && D.M.fg_components.items || {};
    var K = { market_momentum_sp500: '지수가 125일 평균보다 높은가', stock_price_strength: '최고가 종목이 많은가', stock_price_breadth: '오르는 쪽에 돈이 몰리나', put_call_options: '하락에 거는 옵션이 적은가', market_volatility_vix: '시장이 잔잔한가(VIX)', junk_bond_demand: '위험한 회사채도 사는가', safe_haven_demand: '채권보다 주식을 고르나' };
    set('vParts', tbl(['무엇을 보나', '점수', '뜻'], Object.keys(K).filter(function (k) { return it[k]; }).map(function (k) { return { c: [K[k], f0(it[k].score), fl(it[k].score)] }; })));
    chart('vC', r, [{ h: mob ? 170 : 220, label: '나스닥100', rows: [{ k: 'c', c: 'var(--price)' }] }, { h: 90, label: '공포탐욕지수', min: 0, max: 100, ticks: [25, 75], rows: [{ k: 'fg', c: 'var(--temp)', w: 1.6 }] }],
      function (q) { return '<b>' + q.d.replace(/-/g, '.') + '</b> 지수 <b>' + f0(q.c) + '</b> · 공포탐욕 <b>' + f0(q.fg) + '</b> ' + (ok(q.fg) ? fl(q.fg) : ''); }, C && C.events);
  };
  // ---------- 낙폭
  R.dd = function () {
    var H = D.C.dd[S.idx], a = (S.idx === 'spx' ? D.M.spx_series : D.M.series), c = a.map(function (q) { return q.c; }), n = c.length, r = [], i, j;
    for (i = 503; i < n; i++) { var h = 0; for (j = i - 503; j <= i; j++) if ((a[j].h || c[j]) > h) h = a[j].h || c[j]; r.push({ d: a[i].d, c: c[i], dd: (c[i] / h - 1) * 100, h: h }); }
    var L = r[r.length - 1], v = L.dd, k = H.b.filter(function (b) { return v > b.lo && v <= b.hi; })[0] || H.b[0], NM = ['0~5%', '5~10%', '10~20%', '20~30%', '30% 넘게'];
    stale(L.d); set('vDate', md(L.d) + ' 종가 기준');
    set('vSay', NAME[S.idx] + '은 2년 최고가에서 ' + f1(Math.abs(v)) + '% 내려와 있어요');
    set('vWhy', '<li>2년 최고가 <b class="num">' + f0(L.h) + '</b>, 지금 <b class="num">' + f0(L.c) + '</b>.</li><li>여기서 최고가로 돌아가려면 <b class="num">' + f1((L.h / L.c - 1) * 100, 1) + '%</b> 올라야 해요.</li>');
    set('vPast', H.from.slice(0, 4) + '년 이후 이 구간에 새로 들어선 적은 <b>' + k.n + '번</b>. 1년 뒤 오른 것은 <b>' + k.win + '번</b>, 중간값은 <b>' + f1(k.med12, 1) + '%</b>, 가장 나빴던 때는 <b>' + f1(k.worst, 1) + '%</b>였어요.');
    set('vTbl', tbl(['하락 폭', '횟수', '1년 뒤<br>중간값', '가장<br>나빴던 때', '오른<br>횟수'], H.b.map(function (b, q) { return { c: [NM[q], b.n + '번', pc(b.med12), pc(b.worst), b.win + '번'], hit: b === k }; })) + '<p class="ibh-note">아무 날 샀을 때: 중간값 ' + f1(H.any.med12, 1) + '%, 오른 비율 ' + H.any.win + '%. 60거래일 넘게 떠났다가 다시 들어온 날만 새로 셉니다. 과거 표는 종가 기준.</p>');
    rec();
    chart('vC', r.slice(-S.range), [{ h: mob ? 170 : 220, label: '지수', rows: [{ k: 'c', c: 'var(--price)' }] }, { h: 84, label: '2년 최고가와의 거리(%)', rows: [{ k: 'dd', c: 'var(--dn)', w: 1.6 }], fmt: function (v) { return f0(v) + '%'; } }],
      function (q) { return '<b>' + q.d.replace(/-/g, '.') + '</b> 지수 <b>' + f0(q.c) + '</b> · 최고가에서 <b>' + f1(q.dd) + '%</b>'; });
  };
  function rec() {
    var H = D.C.dd[S.idx], th = Number(($('vLoss') || {}).value) || 20, t = H.rec.filter(function (x) { return x.th <= th; }).pop() || H.rec[0];
    seg('loss', th);
    set('vRec', '<p class="t">' + NAME[S.idx] + '이 최고가에서 <b>' + t.th + '% 넘게</b> 빠진 적은 <b>' + t.n + '번</b>이고, 1년 안에 최고가를 되찾은 것은 <b>' + t.within12 + '번</b>이에요. 회복까지 중간값은 <b>' + (t.med_m >= 24 ? f1(t.med_m / 12) + '년' : Math.round(t.med_m) + '개월') + '</b>, 가장 길었던 때는 <b>' + f1(t.max_m / 12) + '년</b>이었어요.</p>' +
      tbl(['최고가였던 날', '되찾은 날', '걸린 기간', '가장 깊었던 하락'], t.ev.slice(-6).reverse().map(function (e) { return { c: [e[0].slice(0, 7).replace('-', '.'), e[2].slice(0, 7).replace('-', '.'), e[3] >= 24 ? f1(e[3] / 12) + '년' : Math.max(1, e[3]) + '개월', '<span class="mi">' + f1(e[4]) + '%</span>'] }; })));
  }
  // ---------- 밸류에이션
  R.val = function () {
    var v = D.M.valuation, m = D.B && D.B.macro || {}, px = S.idx, C = D.C.cape, cape = Number(v.shiller_cape), pe = Number(px === 'spx' ? v.spx_fpe_forward : v.fpe_forward), a5 = Number(px === 'spx' ? v.spx_fpe_5y_avg : v.ndx_fpe_5y_avg), a10 = Number(px === 'spx' ? v.spx_fpe_10y_avg : v.ndx_fpe_10y_avg);
    var close = px === 'spx' ? D.M.latest.spx_close : D.M.metrics.ndx.value, t10 = Number(D.M.latest.t10 || D.M.metrics.t10.value), ey = 100 / pe, gap = (pe / a10 - 1) * 100;
    var asof = px === 'spx' ? v.spx_fpe_as_of : v.fpe_as_of, peSay = gap > 10 ? '비싼 편' : gap < -10 ? '싼 편' : '평균 근처';
    stale(D.M.series[D.M.series.length - 1].d);
    var b = C.b.filter(function (q) { return cape >= q.lo && cape < q.hi; })[0];
    set('vDate', (asof.length > 7 ? md(asof) : Number(asof.slice(5)) + '월') + ' 기준');
    set('vSay', '앞으로 1년 이익으로는 ' + peSay + ', 지난 10년 이익으로는 ' + (cape >= 30 ? '아주 비싼 편' : cape >= 25 ? '비싼 편' : '보통') + '이에요');
    set('vWhy', '<li>' + NAME[px] + ' 예상이익 PER <b>' + f1(pe) + '배</b>. 10년 평균은 ' + f1(a10) + '배예요.</li><li>미국 주식 전체의 10년 이익 PER(CAPE) <b>' + f1(cape) + '배</b>. 1950~2024년에 이보다 비쌌던 달은 100달 중 ' + Math.max(1, Math.round(100 - C.pct(cape))) + '달꼴이에요.</li>');
    set('vPast', '비싸다고 1년 안에 떨어지지는 않았어요. 대신 <b>CAPE 30배를 넘었을 때 산 돈은 그 뒤 10년 동안 해마다 ' + f1(b.med10) + '%</b>씩(중간값) 느는 데 그쳤어요. 그래서 이 숫자는 살 날을 고를 때가 아니라 <b>기대 수익을 정할 때</b> 써요.');
    var W = 22; set('vBars', C.b.map(function (q) { var now = q === b; return '<div class="bar' + (now ? ' now' : '') + '"><div>' + (q.hi > 90 ? q.lo + '배 넘음' : q.lo ? q.lo + '~' + q.hi + '배' : q.hi + '배 아래') + (now ? '<small>지금</small>' : '') + '</div><div class="tr num"><i class="rg" style="left:' + Math.max(0, (q.min10 + 4) / W * 70) + '%;width:' + (q.max10 - q.min10) / W * 70 + '%"></i><i class="md" style="left:' + (q.med10 + 4) / W * 70 + '%"></i><span class="tx" style="left:calc(' + (q.max10 + 4) / W * 70 + '% + 8px)">' + f1(q.med10, 1) + '%</span></div></div>'; }).join(''));
    function g(p) { return won(S.amt * Math.pow(1 + p / 100, 10)); }
    set('vMoney', '<div class="ibh-opt"><div><h3>나빴을 때</h3><div class="ibh-r"><span>연 ' + f1(b.min10, 1) + '%</span><b>' + g(b.min10) + '</b></div></div><div><h3>중간</h3><div class="ibh-r"><span>연 ' + f1(b.med10, 1) + '%</span><b>' + g(b.med10) + '</b></div></div><div><h3>좋았을 때</h3><div class="ibh-r"><span>연 ' + f1(b.max10, 1) + '%</span><b>' + g(b.max10) + '</b></div></div></div>');
    set('vTbl', tbl(['지표', '지금', '비교 기준', '위치'], [
      { c: ['예상이익 PER', f1(pe) + '배', '10년 평균 ' + f1(a10) + '배', peSay] },
      { c: ['국채와 비교', f1(ey - t10, 1) + '%p', '국채 ' + f1(t10) + '%', ey - t10 < 0 ? '국채가 유리' : ey - t10 < 1 ? '비슷' : '주식이 유리'] },
      { c: ['CAPE', f1(cape) + '배', '20년 평균 ' + f1(C.med20) + '배', cape >= 30 ? '아주 비싼 편' : '비싼 편'] },
      { c: ['버핏지수', f0(v.buffett_indicator_pct) + '%', ok(m.buffett_trend_pct) ? '장기 추세 ' + f0(m.buffett_trend_pct) + '%' : '-', '비싼 편'] }]));
    var eps = close / pe, ms = px === 'spx' ? [15, 17, 19, 21, 23] : [18, 21, 24, 27, 30];
    set('vPe', tbl(['PER이 이만큼이면', '지수는', '지금과의 차이'], ms.map(function (q) { return { c: [q + '배', f0(eps * q), pc((eps * q / close - 1) * 100)], hit: Math.abs(q - pe) === Math.min.apply(0, ms.map(function (z) { return Math.abs(z - pe); })) }; })));
  };
  // ---------- 성적표
  R.rec = function () {
    var C = D.C[S.idx], e = C.events, k = $('vKind') ? $('vKind').getAttribute('data-k') : 'temp';
    if (k === 'fg') e = D.C.fg.events; seg('kind', k);
    var sm = k === 'fg' ? D.C.fg.sum : C.sum, done = e.filter(function (q) { return ok(q.r12m); }), bad = done.filter(function (q) { return q.r12m < 0; }).length;
    set('vDate', D.C.asof.replace(/-/g, '.') + '까지');
    set('vSay', done.length + '번 중 ' + bad + '번은 1년 뒤에도 손해였어요');
    set('vPast', sm);
    set('vTbl', tbl(['신호 첫날', '온도', '1개월', '3개월', '6개월', '1년', '1년 중 가장 깊은 하락'].map(function (h, i) { return k === 'fg' && i === 1 ? '지수' : h; }), e.slice().reverse().map(function (q) { function c(v) { return ok(v) ? pc(v) : '<span style="color:var(--fa)">대기</span>'; } return { c: [q.date.replace(/-/g, '.'), f1(q.temp), c(q.r1m), c(q.r3m), c(q.r6m), c(q.r12m), ok(q.mdd12m) ? '<span class="mi">' + f1(q.mdd12m) + '%</span>' : '대기'] }; })));
  };

  function merge(R) {
    function row(n, s) { var m = s.summary.r12m || {}; return { name: n, n: s.events_n, med3: (s.summary.r3m || {}).median, med12: m.median, p10_12: m.p10, win12: Math.round(m.win - .05) }; }
    function any(s) { var m = s.any_day.r12m; return { name: '아무 날', n: null, med3: s.any_day.r3m.median, med12: m.median, p10_12: m.p10, win12: Math.round(m.win - .05) }; }
    D.C.asof = R.meta.latest_date;
    ['ndx', 'spx'].forEach(function (k) {
      var g = R[k].signals, b = g.ma200_break, c = g.ma200_recover, t = g.temp_le_25, m = t.summary.r12m, a = t.any_day.r12m;
      D.C[k] = { events: t.events, sum: '온도 25도 아래로 처음 내려온 날은 1990년 이후 <b>' + t.events_n + '번</b>. 1년 뒤 오른 비율은 <b>' + Math.round(m.win - .05) + '%</b>로, 아무 날 샀을 때의 ' + Math.round(a.win - .05) + '%보다 낮았어요. 그래서 이 신호를 사라는 뜻으로 쓰지 않아요.',
        ma200: { say: '200일선 아래로 내려간 적은 1986년 이후 <b>' + b.events_n + '번</b>. 1년 뒤 오른 비율은 <b>' + Math.round(b.summary.r12m.win) + '%</b>였어요. 내려갔다고 바로 큰 하락이 온 건 아니지만, 큰 하락은 모두 이 선 아래에서 깊어졌어요.', rows: [row('이탈한 날', b), row('회복한 날', c), any(b)] } };
      var f = g.fg_le_25; if (k === 'ndx') D.C.fgx = {};
      D.C.fgx[k] = { events: f.events, sum: '공포탐욕지수가 25 아래로 처음 내려온 날은 2011년 이후 <b>' + f.events_n + '번</b>. 1년 뒤 중간값은 <b>' + f1(f.summary.r12m.median, 1) + '%</b>로 아무 날(' + f1(f.any_day.r12m.median, 1) + '%)과 거의 같았어요.', rows: [row('25 아래 첫날', f), any(f)] };
    });
  }
  function draw() { D.C.fg = D.C.fgx && D.C.fgx[S.idx]; seg('ix', S.idx); seg('rg', S.range); try { R[V](); } catch (e) { console.error(e); set('vSay', '지금은 값을 불러오지 못했어요'); set('vWhy', '<li>잠시 뒤 새로고침해 주세요.</li>'); } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-ix')) { S.idx = b.getAttribute('data-ix'); draw(); }
    else if (b.hasAttribute('data-rg')) { S.range = Number(b.getAttribute('data-rg')); draw(); }
    else if (b.hasAttribute('data-kind')) { $('vKind').setAttribute('data-k', b.getAttribute('data-kind')); draw(); }
    else if (b.hasAttribute('data-loss')) { $('vLoss').value = b.getAttribute('data-loss'); rec(); ev('tool_complete', { tool: 'recovery' }); }
    else if (b.hasAttribute('data-am')) { S.amt = Number(b.getAttribute('data-am')); $('vAmt').value = S.amt.toLocaleString('ko-KR'); draw(); }
  });
  var am = $('vAmt'); if (am) { am.value = S.amt.toLocaleString('ko-KR'); am.addEventListener('input', function () { var v = Number(am.value.replace(/[^\d]/g, '')); if (v > 0 && v < 1e7) { S.amt = v; draw(); } }); }
  function get(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all([get('/data/market_data.json'), get('/assets/ib_scorecard.json?v=1'), V === 'val' ? get('/data/valuation_bands.json') : null, get('/data/scorecard.json').then(function (j) { return j || get('/assets/ib_signals.json?v=1'); })]).then(function (x) {
    D.M = x[0]; D.C = x[1]; D.B = x[2]; if (D.C && x[3]) merge(x[3]);
    if (D.C && D.C.cape) { var p = D.C.cape.dist; D.C.cape.pct = function (v) { var n = 0; p.forEach(function (q) { if (q <= v) n++; }); return n / p.length * 100; }; }
    draw(); ev('indicator_view', { view: V });
    var w = window.innerWidth, t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (window.innerWidth !== w) { w = window.innerWidth; mob = w < 640; draw(); } }, 200); });
  });
})();
