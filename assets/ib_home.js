/* 홈의 대시보드 아래쪽: 시장 지표 3개와 내 금액 계산 (2026-12-26). 첫 화면 대시보드는 ib_dash.js
 * 데이터: /data/market_data.json(공탐·낙폭·갱신 시각), /assets/ib_scorecard.json(고정 과거 통계)
 * 예전 홈 스크립트(monetize_config.js의 IB_HOME_* 블록)는 index.html 머리의 스위치로 꺼 두었습니다. 화면을 바꿀 때는 이 파일만 고치세요.
 */
(function () {
  'use strict';
  var root = document.getElementById('ibHome');
  if (!root) return;
  document.body.classList.add('ib-home-v3');
  var S = { idx: 'ndx', amt: 300, M: null, C: null };
  try { var sv = JSON.parse(localStorage.getItem('ib_home_v3') || '{}'); if (sv.idx === 'spx') S.idx = 'spx'; if (sv.amt > 0) S.amt = sv.amt; } catch (e) {}
  function save() { try { localStorage.setItem('ib_home_v3', JSON.stringify({ idx: S.idx, amt: S.amt })); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function ok(v) { return v !== null && v !== undefined && isFinite(Number(v)); }
  function f1(v, p) { if (!ok(v)) return '-'; v = Number(v); return (p && v > 0 ? '+' : '') + v.toFixed(1).replace('-', '−'); }
  function f0(v) { return ok(v) ? Math.round(Number(v)).toLocaleString('ko-KR') : '-'; }
  function md(d) { return d ? Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10)) : '-'; }
  function ev(n, p) { try { (window.ibTrack || function () {})(n, p || {}); } catch (e) {} }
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
  var V5 = [[0, .19, '#3b82f6'], [.19, .32, '#94a3b8'], [.32, .6, '#f59e0b'], [.6, 1, '#ef4444']];
  var D4 = [[0, .43, '#3b82f6'], [.43, .71, '#60a5fa'], [.71, 1, '#94a3b8']];

  function render() {
    if (!S.M) { money(); return; }
    var ser = S.idx === 'spx' && S.M.spx_series || S.M.series || [], L = ser[ser.length - 1], Y = ser[ser.length - 2] || L; if (!L) return;
    var vx = S.M.latest && S.M.latest.vix;
    var ms = S.M && S.M.series || [], fg = ms.length ? ms[ms.length - 1].fg : null, fg0 = ms.length > 1 ? ms[ms.length - 2].fg : null;
    if (S.M && S.M.latest && ok(S.M.latest.fg)) fg = S.M.latest.fg;
    var nw = '<b>어제와 비교</b> 지수 ' + f1((L.c / Y.c - 1) * 100, 1) + '%';
    if (ok(fg) && ok(fg0)) nw += ', 공포탐욕 ' + f0(fg0) + '→' + f0(fg);
    var nx = S.M && S.M.meta && S.M.meta.next_update_kst;
    if (nx) nw += ' · 다음 갱신 ' + md(nx) + ' ' + nx.slice(11, 16);
    $('ibhNew').innerHTML = nw;
    // 갱신 지연
    var age = (Date.now() - Date.parse(L.d + 'T21:00:00Z')) / 864e5, st = $('ibhStale');
    var late = age > 4.6;
    st.classList.toggle('on', !!late);
    if (late) st.textContent = '시장 지표 갱신이 늦어지고 있어요. 아래 값은 ' + md(L.d) + ' 종가 기준이라 오늘 시장과 다를 수 있어요.';
    // 2) 게이지
    var dd = S.M ? dd2y() : { v: null };
    $('ibhG').innerHTML =
      '<a class="ibh-gi" href="/fear-greed/"><div class="t">공포탐욕지수</div>' + gauge((fg || 0) / 100, G5) + '<div class="v num">' + (ok(fg) ? f0(fg) : '-') + '</div><div class="l">' + (ok(fg) ? fgLabel(fg) : '값 없음') + '</div></a>' +
      '<a class="ibh-gi" href="/nasdaq-backtest/"><div class="t">2년 최고가 대비</div>' + gauge(ok(dd.v) ? 1 + dd.v / 35 : 1, D4) + '<div class="v num">' + f1(dd.v) + '%</div><div class="l">최고 ' + f0(dd.h) + ' (' + (dd.d ? dd.d.slice(2).replace(/-/g, '.') : '-') + ')</div></a>' +
      '<a class="ibh-gi" href="/?tab=tab-macro"><div class="t">변동성(VIX)</div>' + gauge((Math.min(45, vx || 0) - 8) / 37, V5) + '<div class="v num">' + f1(vx) + '</div><div class="l">' + (!ok(vx) ? '값 없음' : vx < 15 ? '잔잔함' : vx < 20 ? '보통' : vx < 30 ? '불안' : '매우 불안') + '</div></a>';
    money();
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

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-am')) { S.amt = Number(b.getAttribute('data-am')); $('ibhAmt').value = S.amt.toLocaleString('ko-KR'); save(); money(); ev('home_amount', { how: 'chip' }); }
  });
  window.addEventListener('ib-index', function (e) { S.idx = e.detail; save(); render(); ev('home_index', { idx: S.idx }); });
  var inp = $('ibhAmt'), sent = 0;
  if (inp) {
    inp.value = S.amt.toLocaleString('ko-KR');
    inp.addEventListener('input', function () { var v = Number(inp.value.replace(/[^\d]/g, '')); if (v > 0 && v < 1e7) { S.amt = v; save(); money(); if (!sent) { sent = 1; ev('home_amount', { how: 'type' }); } } });
    inp.addEventListener('blur', function () { inp.value = S.amt.toLocaleString('ko-KR'); });
  }
  function get(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  get('/assets/ib_scorecard.json?v=1').then(function (j) { S.C = j; render(); });
  get('/data/market_data.json').then(function (j) { S.M = j; render(); if (j) ev('home_temp_view', {}); });
})();
