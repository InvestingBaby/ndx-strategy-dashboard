/* 내 금액 계산(투자시뮬레이터 탭 아래) (2026-12-26). 첫 화면은 ib_dash.js(전략)와 ib_market.js(현황판·기술 차트)
 * 데이터: /assets/ib_scorecard.json(고정 과거 통계)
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
  function f0(v) { return ok(v) ? Math.round(Number(v)).toLocaleString('ko-KR') : '-'; }
  function ev(n, p) { try { (window.ibTrack || function () {})(n, p || {}); } catch (e) {} }

  function render() { money(); }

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

  document.addEventListener('click', function (e) {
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
  ev('home_temp_view', {});
})();
