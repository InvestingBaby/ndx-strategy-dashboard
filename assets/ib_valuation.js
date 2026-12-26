/* '지금 비싼가' 화면 (2026-12-26). 규칙: 지금 값과 평균은 반드시 같은 출처끼리만 비교합니다.
 * S&P 500 PER: FactSet 보고서의 이익(가격÷PER)에 오늘 종가를 대입 / 나스닥100 PER: MacroMicro 지금 값과 24개월 평균
 * 평균과의 차이: -20% 아래 싼 편, -20~-5 조금 싼 편, -5~+5 보통, +5~+20 조금 비싼 편, +20~+50 비싼 편, 그 위 아주 비싼 편
 * PER 기준일이 10일 넘게 지나면 기준일을 눈에 띄게 표시하고 판정을 숨깁니다. 월 단위 값은 그 달 말일부터 셉니다.
 * 다만 FactSet이 휴간을 알린 때(ib_val.json의 next)는 다음 보고서 3일 뒤까지 기준일만 표시하고 판정은 둡니다. 35일이 지나면 S&P 500 PER 줄도 숨깁니다. */
(function () {
  'use strict';
  var S = { idx: 'spx', amt: 300 }, M, C, F;
  try { var sv = JSON.parse(localStorage.getItem('ib_home_v3') || '{}'); if (sv.amt > 0) S.amt = sv.amt; } catch (e) {}
  function $(i) { return document.getElementById(i); }
  function ok(v) { return v !== null && v !== undefined && v !== '' && isFinite(Number(v)); }
  function f1(v, p) { return ((p && v > 0 ? '+' : '') + Number(v).toFixed(1)).replace('-', '−'); }
  function f0(v) { return Math.round(v).toLocaleString('ko-KR'); }
  function md(d) { return Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10)); }
  function won(m) { m = Math.round(m); return m >= 10000 ? Math.floor(m / 10000).toLocaleString('ko-KR') + '억' + (m % 10000 ? ' ' + (m % 10000).toLocaleString('ko-KR') + '만' : '') + ' 원' : m.toLocaleString('ko-KR') + '만 원'; }
  function ev(n, p) { try { if (window.gtag) window.gtag('event', n, p || {}); } catch (e) {} }
  function word(g) { return g < -20 ? ['싼 편', 'cold'] : g < -5 ? ['조금 싼 편', 'cold'] : g <= 5 ? ['보통', ''] : g <= 20 ? ['조금 비싼 편', 'hot'] : g <= 50 ? ['비싼 편', 'hot'] : ['아주 비싼 편', 'hot']; }
  function age(d) {
    if (/^\d{4}-\d{2}$/.test(d || '')) d = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7), 0)).toISOString().slice(0, 10);
    var t = Date.parse(d || ''); return isFinite(t) ? (Date.now() - t) / 864e5 : 999;
  }
  function lab(d) { return !d ? '기준일 모름' : (d.length > 7 ? md(d) : Number(d.slice(5, 7)) + '월') + ' 기준'; }
  var OLD = 10;

  function rows() {
    var v = M.valuation, sp = M.spx_series[M.spx_series.length - 1], a = [], q = F && F.spx;
    if (S.idx === 'spx') {
      if (q && age(F.asof) < 35) {
        a.push({ k: 'fwd', n: '앞으로 1년 이익', s: '예상 PER', v: sp.c / (q.price / q.fpe), avg: q.fpe_avg10, u: '배', al: '10년 평균', d: F.asof, nx: F.next });
        a.push({ k: 'ttm', n: '지난 1년 이익', s: 'PER', v: sp.c / (q.price / q.tpe), avg: q.tpe_avg10, u: '배', al: '10년 평균', d: F.asof, nx: F.next });
      }
    } else if (ok(v.fpe_forward) && ok(v.fpe_ma24m)) a.push({ k: 'fwd', n: '앞으로 1년 이익', s: '예상 PER', v: Number(v.fpe_forward), avg: Number(v.fpe_ma24m), u: '배', al: '2년 평균', d: v.fpe_as_of || '' });
    if (ok(v.shiller_cape)) a.push({ k: 'cape', n: '지난 10년 이익', s: 'CAPE', v: Number(v.shiller_cape), avg: F ? F.cape_avg.value : 20.4, u: '배', al: '1950년부터 평균', us: 1 });
    if (ok(v.buffett_indicator_pct)) a.push({ k: 'buf', n: '나라 경제 크기', s: '버핏지수', v: Number(v.buffett_indicator_pct), avg: F ? F.buffett_avg.value : 111, u: '%', al: '1989년부터 평균', us: 1 });
    a.forEach(function (r) { r.g = (r.v / r.avg - 1) * 100; r.late = r.d !== undefined && age(r.d) > OLD; r.old = r.late && !(r.nx && age(r.nx) <= 3); r.w = r.old ? [lab(r.d), 'old'] : word(r.g); });
    return a;
  }
  function val(r) { return r.u === '%' ? f0(r.v) + '%' : f1(r.v) + '배'; }
  function avg(r) { return r.u === '%' ? f0(r.avg) + '%' : f1(r.avg) + '배'; }

  function draw() {
    var a = rows(), last = M.series[M.series.length - 1].d, by = {}; a.forEach(function (r) { by[r.k] = r; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ix]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ix') === S.idx)); });
    var late = (Date.now() - Date.parse(last + 'T21:00:00Z')) / 864e5, st = $('ibhStale');
    if (late > 4.6) { st.classList.add('on'); st.textContent = '갱신이 늦어지고 있어요. 아래 값은 ' + md(last) + ' 종가 기준이에요.'; }
    $('vDate').textContent = md(last) + ' 종가 기준';
    function say(r, t) { return r && r.old ? '<span>' + t + '</span><div class="old">판정 쉼<small>' + r.w[0] + ' 숫자예요. 새 숫자가 나오면 다시 알려 드려요.</small></div>' : r ? '<span>' + t + '</span><div class="' + r.w[1] + '">' + r.w[0] + '</div>' : ''; }
    $('vSay').innerHTML = say(by.fwd, '앞으로 1년 이익으로 보면') + say(by.cape, '지난 10년 이익으로 보면');
    var lt = a.filter(function (r) { return r.late; })[0];
    if (lt && !lt.old) $('vDate').innerHTML += ' · <b class="vq-late">PER 이익은 ' + lab(lt.d) + '</b>';
    // 큰 막대: 평균보다 -50% ~ +100%
    function pos(g) { return Math.max(2, Math.min(98, (g + 50) / 150 * 100)); }
    function pin(r, c, t) { if (!r || r.old) return ''; var p = pos(r.g); return '<div class="vq-pin ' + c + (p > 78 ? ' r' : p < 16 ? ' l' : '') + '" style="left:' + p + '%">' + (c === 't' ? t + '<b>' + (Math.abs(r.g) < .5 ? '평균과 같음' : '평균보다 ' + f0(Math.abs(r.g)) + '% ' + (r.g > 0 ? '비쌈' : '쌈')) + '</b>' : '<b>평균보다 ' + f0(Math.abs(r.g)) + '% ' + (r.g > 0 ? '비쌈' : '쌈') + '</b>' + t) + '</div>'; }
    $('vBig').innerHTML = pin(by.fwd, 't', '앞으로 1년 이익') + '<div class="vq-track"><i class="c" style="width:30%">싸다</i><i class="m" style="width:6.67%"></i><i class="h" style="flex:1">비싸다</i></div>' + pin(by.cape, 'b', '지난 10년 이익');
    // 작은 막대: 모두 같은 평균선. 폭 100% = 평균의 2.2배
    var A = 100 / 2.2;
    $('vRows').innerHTML = '<div class="vq-row" style="min-height:0;border:0;padding:0"><div></div><div style="position:relative"><span class="vq-avg" style="left:' + A + '%">평균</span></div><div></div></div>' + a.map(function (r) {
      var w = Math.min(100, r.v / r.avg * A), base = Math.min(w, A);
      return '<div class="vq-row"><div class="n">' + r.n + '<small>' + r.s + (r.us ? ' · 미국 전체' : '') + '</small></div><div class="bw"><div class="vq-bar num" role="img" aria-label="' + r.n + ' ' + val(r) + ', ' + r.al + ' ' + avg(r) + '"><i class="f ' + (r.w[1] === 'cold' ? 'cold' : '') + '" style="width:' + base + '%;font-style:normal">' + val(r) + '</i>' + (r.w[1] === 'hot' ? '<i class="x" style="left:' + A + '%;width:' + (w - A) + '%"></i>' : '') + '<i class="a" style="left:' + A + '%"></i></div></div><div class="w ' + r.w[1] + '">' + r.w[0] + '<small class="num">평균 ' + avg(r) + '</small></div></div>';
    }).join('');
    // 10년 뒤 내 돈
    var cape = Number(M.valuation.shiller_cape), bs = C.cape.b, b = bs.filter(function (q) { return cape >= q.lo && cape < q.hi; })[0], n = bs[1];
    function g(p) { return S.amt * Math.pow(1 + p / 100, 10); }
    var R = [['나빴을 때', b.min10], ['중간', b.med10], ['좋았을 때', b.max10]], N = g(n.med10), mx = Math.max(N, g(b.max10)) * 1.5;
    function mr(t, p, c, sm) { var v = g(p); return '<div class="vq-mrow"><div class="n">' + t + (sm ? '<small>' + sm + '</small>' : '') + '</div><div class="vq-mt num"><i style="width:' + v / mx * 100 + '%;background:' + c + '"></i><u style="left:' + S.amt / mx * 100 + '%"></u><b style="left:' + (v < S.amt ? Math.max(v, S.amt) : v) / mx * 100 + '%">' + won(v) + '</b></div></div>'; }
    $('vMoney').innerHTML = '<p class="ibh-sub" style="margin:0 0 8px">지금만큼 비쌀 때 샀다면</p>' + R.map(function (q) { return mr(q[0], q[1], q[1] < 0 ? 'var(--cold)' : 'var(--hot)'); }).join('') + '<p class="ibh-sub" style="margin:14px 0 4px">보통 가격일 때 샀다면</p>' + mr('중간', n.med10, 'var(--mid)');
    $('vMoneyN').textContent = '점선은 넣은 돈 ' + won(S.amt) + '. CAPE ' + b.lo + '배 넘음과 ' + n.lo + '~' + n.hi + '배의 S&P 500 10년 결과(배당 포함, 환율·세금 전).' + (b.lo === 30 ? ' 30배를 넘은 기록은 1997~2002년 한 시기뿐이라 참고만 하세요.' : '');
    // 접어 둔 표
    function tb(h, r) { return '<div class="ibp-sc"><table class="ibh-tb num"><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + r.map(function (q) { return '<tr' + (q.hit ? ' class="hit"' : '') + '>' + q.c.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
    $('vHist').innerHTML = tb(['CAPE', '나빴을 때', '중간', '좋았을 때'], bs.map(function (q) { return { hit: q === b, c: [q.hi > 90 ? q.lo + '배 넘음' : q.lo ? q.lo + '~' + q.hi + '배' : q.hi + '배 아래', f1(q.min10, 1) + '%', '<b>' + f1(q.med10, 1) + '%</b>', f1(q.max10, 1) + '%'] }; }));
    var fw = by.fwd, close = S.idx === 'spx' ? M.spx_series[M.spx_series.length - 1].c : M.series[M.series.length - 1].c;
    $('vPeBox').hidden = !fw;
    if (fw) { var eps = close / fw.v, ms = S.idx === 'spx' ? [15, 17, 19, 21, 23] : [18, 21, 24, 27, 30], best = Math.min.apply(0, ms.map(function (z) { return Math.abs(z - fw.v); })); $('vPe').innerHTML = tb(['PER이 이만큼이면', (S.idx === 'spx' ? 'S&amp;P 500' : '나스닥100') + '은', '지금과의 차이'], ms.map(function (q) { var d = (eps * q / close - 1) * 100; return { hit: Math.abs(q - fw.v) === best, c: [q + '배', f0(eps * q), '<span class="' + (d >= 0 ? 'hot' : 'cold') + '">' + f1(d, 1) + '%</span>'] }; })); }
    $('vSrc').textContent = S.idx === 'spx' ? (F ? 'S&P 500 PER은 지금 값과 평균 모두 FactSet(' + md(F.asof) + ' 보고서) 기준이고, 오늘 종가로 다시 계산했어요.' : '') : '나스닥100 예상 PER은 지금 값과 2년 평균 모두 MacroMicro 기준이에요. 같은 출처의 10년 평균은 없어요.';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || !M) return;
    if (b.hasAttribute('data-ix')) { S.idx = b.getAttribute('data-ix'); draw(); ev('home_index', { index: S.idx, view: 'val' }); }
    else if (b.hasAttribute('data-am')) { S.amt = Number(b.getAttribute('data-am')); $('vAmt').value = S.amt.toLocaleString('ko-KR'); draw(); ev('tool_complete', { tool: 'valuation' }); }
  });
  var am = $('vAmt'); am.value = S.amt.toLocaleString('ko-KR');
  am.addEventListener('input', function () { var v = Number(am.value.replace(/[^\d]/g, '')); if (v > 0 && v < 1e7) { S.amt = v; if (M) draw(); } });
  function get(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all([get('/data/market_data.json'), get('/assets/ib_scorecard.json?v=1'), get('/assets/ib_val.json')]).then(function (x) {
    if (!x[0] || !x[1] || !x[1].cape) { $('ibhStale').classList.add('on'); $('ibhStale').textContent = '지금 값을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.'; return; }
    M = x[0]; C = x[1]; F = x[2]; draw(); ev('indicator_view', { view: 'val' });
  });
})();
