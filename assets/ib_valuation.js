/* '지금 비싼가' 화면 (2026-12-31 V1.31b 방어 가드 보강). 규칙: 지금 값과 평균은 반드시 같은 출처끼리만 비교합니다.
 * S&P 500 PER: FactSet 보고서의 이익(가격÷PER)에 오늘 종가를 대입 / 나스닥100 PER: MacroMicro 지금 값과 24개월 평균
 * 평균과의 차이: -20% 아래 싼 편, -20~-5 조금 싼 편, -5~+5 보통, +5~+20 조금 비싼 편, +20~+50 비싼 편, 그 위 아주 비싼 편
 * PER 기준일이 10일 넘게 지나면 기준일을 눈에 띄게 표시하고 판정을 숨깁니다. 월 단위 값은 그 달 말일부터 셉니다.
 * 다만 FactSet이 휴간을 알린 때(ib_val.json의 next)는 다음 보고서 3일 뒤까지 기준일만 표시하고 판정은 둡니다. 35일이 지나면 S&P 500 PER 줄도 숨깁니다. */
(function () {
  'use strict';
  var S = { idx: 'spx', amt: 300 }, M, C, F;
  try { var sv = JSON.parse(localStorage.getItem('ib_home_v3') || '{}'); if (sv.amt > 0) S.amt = sv.amt; } catch (e) {}
  function $(i) { return document.getElementById(i); }
  function setText(i, t) { var el = $(i); if (el) el.textContent = t; return el; }
  function setHtml(i, h) { var el = $(i); if (el) el.innerHTML = h; return el; }
  function ok(v) { return v !== null && v !== undefined && v !== '' && isFinite(Number(v)); }
  function f1(v, p) { return ((p && v > 0 ? '+' : '') + Number(v).toFixed(1)).replace('-', '−'); }
  function f0(v) { return Math.round(v).toLocaleString('ko-KR'); }
  function md(d) { return (d && d.length >= 10) ? (Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10))) : String(d || ''); }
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
    var v = (M && M.valuation) || {};
    var spArr = (M && Array.isArray(M.spx_series)) ? M.spx_series : [];
    var sp = spArr.length ? spArr[spArr.length - 1] : null;
    var a = [], q = F && F.spx;
    if (S.idx === 'spx') {
      if (q && sp && ok(sp.c) && ok(q.price) && ok(q.fpe) && ok(q.fpe_avg10) && age(F.asof) < 35) {
        a.push({ k: 'fwd', n: '앞으로 1년 이익', s: '예상 PER', v: Number(sp.c) / (Number(q.price) / Number(q.fpe)), avg: Number(q.fpe_avg10), u: '배', al: '10년 평균', d: F.asof, nx: F.next });
        if (ok(q.tpe) && ok(q.tpe_avg10)) {
          a.push({ k: 'ttm', n: '지난 1년 이익', s: 'PER', v: Number(sp.c) / (Number(q.price) / Number(q.tpe)), avg: Number(q.tpe_avg10), u: '배', al: '10년 평균', d: F.asof, nx: F.next });
        }
      } else if (ok(v.spx_fpe_forward) && ok(v.spx_fpe_10y_avg)) {
        a.push({ k: 'fwd', n: '앞으로 1년 이익', s: '예상 PER', v: Number(v.spx_fpe_forward), avg: Number(v.spx_fpe_10y_avg), u: '배', al: '10년 평균', d: v.spx_fpe_as_of || '' });
      }
    } else if (ok(v.fpe_forward) && ok(v.fpe_ma24m)) {
      a.push({ k: 'fwd', n: '앞으로 1년 이익', s: '예상 PER', v: Number(v.fpe_forward), avg: Number(v.fpe_ma24m), u: '배', al: '2년 평균', d: v.fpe_as_of || '' });
    }
    var capeAvg = (F && F.cape_avg && ok(F.cape_avg.value)) ? Number(F.cape_avg.value) : 20.4;
    var bufAvg = (F && F.buffett_avg && ok(F.buffett_avg.value)) ? Number(F.buffett_avg.value) : 111;
    if (ok(v.shiller_cape)) a.push({ k: 'cape', n: '지난 10년 이익', s: 'CAPE', v: Number(v.shiller_cape), avg: capeAvg, u: '배', al: '1950년부터 평균', us: 1 });
    if (ok(v.buffett_indicator_pct)) a.push({ k: 'buf', n: '나라 경제 크기', s: '버핏지수', v: Number(v.buffett_indicator_pct), avg: bufAvg, u: '%', al: '1989년부터 평균', us: 1 });
    a.forEach(function (r) { r.g = (r.v / r.avg - 1) * 100; r.late = r.d !== undefined && age(r.d) > OLD; r.old = r.late && !(r.nx && age(r.nx) <= 3); r.w = r.old ? [lab(r.d), 'old'] : word(r.g); });
    return a;
  }
  function val(r) { return r.u === '%' ? f0(r.v) + '%' : f1(r.v) + '배'; }
  function avg(r) { return r.u === '%' ? f0(r.avg) + '%' : f1(r.avg) + '배'; }

  function draw() {
    var a = rows();
    var ser = (M && Array.isArray(M.series)) ? M.series : [];
    var spSer = (M && Array.isArray(M.spx_series)) ? M.spx_series : [];
    var last = (ser.length && ser[ser.length - 1].d) || (M && M.market_close_date) || '';
    var by = {}; a.forEach(function (r) { by[r.k] = r; });

    Array.prototype.forEach.call(document.querySelectorAll('[data-ix]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-ix') === S.idx)); });
    var late = last ? (Date.now() - Date.parse(last + 'T21:00:00Z')) / 864e5 : 0;
    var st = $('ibhStale');
    if (st && late > 4.6) { st.classList.add('on'); st.textContent = '갱신이 늦어지고 있어요. 아래 값은 ' + md(last) + ' 종가 기준이에요.'; }

    var vDateEl = setText('vDate', last ? (md(last) + ' 종가 기준') : '기준일 확인 중');
    function say(r, t) { return r && r.old ? '<span>' + t + '</span><div class="old">판정 쉼<small>' + r.w[0] + ' 숫자예요. 새 숫자가 나오면 다시 알려 드려요.</small></div>' : r ? '<span>' + t + '</span><div class="' + r.w[1] + '">' + r.w[0] + '</div>' : ''; }
    setHtml('vSay', say(by.fwd, '앞으로 1년 이익으로 보면') + say(by.cape, '지난 10년 이익으로 보면'));
    var lt = a.filter(function (r) { return r.late; })[0];
    if (vDateEl && lt && !lt.old) vDateEl.innerHTML += ' · <b class="vq-late">PER 이익은 ' + lab(lt.d) + '</b>';

    // 큰 막대: 평균보다 -50% ~ +100%
    function pos(g) { return Math.max(2, Math.min(98, (g + 50) / 150 * 100)); }
    function pin(r, c, t) { if (!r || r.old) return ''; var p = pos(r.g); return '<div class="vq-pin ' + c + (p > 78 ? ' r' : p < 16 ? ' l' : '') + '" style="left:' + p + '%">' + (c === 't' ? t + '<b>' + (Math.abs(r.g) < .5 ? '평균과 같음' : '평균보다 ' + f0(Math.abs(r.g)) + '% ' + (r.g > 0 ? '비쌈' : '쌈')) + '</b>' : '<b>평균보다 ' + f0(Math.abs(r.g)) + '% ' + (r.g > 0 ? '비쌈' : '쌈') + '</b>' + t) + '</div>'; }
    setHtml('vBig', pin(by.fwd, 't', '앞으로 1년 이익') + '<div class="vq-track"><i class="c" style="width:30%">싸다</i><i class="m" style="width:6.67%"></i><i class="h" style="flex:1">비싸다</i></div>' + pin(by.cape, 'b', '지난 10년 이익'));

    // 작은 막대: 모두 같은 평균선. 폭 100% = 평균의 2.2배
    var A = 100 / 2.2;
    setHtml('vRows', '<div class="vq-row" style="min-height:0;border:0;padding:0"><div></div><div style="position:relative"><span class="vq-avg" style="left:' + A + '%">평균</span></div><div></div></div>' + a.map(function (r) {
      var w = Math.min(100, r.v / r.avg * A), base = Math.min(w, A);
      return '<div class="vq-row"><div class="n">' + r.n + '<small>' + r.s + (r.us ? ' · 미국 전체' : '') + '</small></div><div class="bw"><div class="vq-bar num" role="img" aria-label="' + r.n + ' ' + val(r) + ', ' + r.al + ' ' + avg(r) + '"><i class="f ' + (r.w[1] === 'cold' ? 'cold' : '') + '" style="width:' + base + '%;font-style:normal">' + val(r) + '</i>' + (r.w[1] === 'hot' ? '<i class="x" style="left:' + A + '%;width:' + (w - A) + '%"></i>' : '') + '<i class="a" style="left:' + A + '%"></i></div></div><div class="w ' + r.w[1] + '">' + r.w[0] + '<small class="num">평균 ' + avg(r) + '</small></div></div>';
    }).join(''));

    // 접어 둔 표 헬퍼
    function tb(h, r) { return '<div class="ibp-sc"><table class="ibh-tb num"><thead><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + r.map(function (q) { return '<tr' + (q.hit ? ' class="hit"' : '') + '>' + q.c.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }

    // 10년 뒤 내 돈
    var cape = Number(M && M.valuation && M.valuation.shiller_cape);
    var bs = (C && C.cape && Array.isArray(C.cape.b)) ? C.cape.b : [];
    var b = bs.filter(function (q) { return cape >= q.lo && cape < q.hi; })[0] || (bs.length ? bs[bs.length - 1] : null);
    var n = bs[1] || bs[0] || null;
    if (b && n && isFinite(cape)) {
      function g(p) { return S.amt * Math.pow(1 + p / 100, 10); }
      var R = [['나빴을 때', b.min10], ['중간', b.med10], ['좋았을 때', b.max10]], N = g(n.med10), mx = Math.max(N, g(b.max10), S.amt) * 1.5;
      function mr(t, p, c, sm) { var v = g(p); return '<div class="vq-mrow"><div class="n">' + t + (sm ? '<small>' + sm + '</small>' : '') + '</div><div class="vq-mt num"><i style="width:' + v / mx * 100 + '%;background:' + c + '"></i><u style="left:' + S.amt / mx * 100 + '%"></u><b style="left:' + (v < S.amt ? Math.max(v, S.amt) : v) / mx * 100 + '%">' + won(v) + '</b></div></div>'; }
      setHtml('vMoney', '<p class="ibh-sub" style="margin:0 0 8px">지금만큼 비쌀 때 샀다면</p>' + R.map(function (q) { return mr(q[0], q[1], q[1] < 0 ? 'var(--cold)' : 'var(--hot)'); }).join('') + '<p class="ibh-sub" style="margin:14px 0 4px">보통 가격일 때 샀다면</p>' + mr('중간', n.med10, 'var(--mid)'));
      setText('vMoneyN', '점선은 넣은 돈 ' + won(S.amt) + '. CAPE ' + b.lo + '배 넘음과 ' + n.lo + '~' + n.hi + '배의 S&P 500 10년 결과(배당 포함, 환율·세금 전).' + (b.lo === 30 ? ' 30배를 넘은 기록은 1997~2002년 한 시기뿐이라 참고만 하세요.' : ''));
      setHtml('vHist', tb(['CAPE', '나빴을 때', '중간', '좋았을 때'], bs.map(function (q) { return { hit: q === b, c: [q.hi > 90 ? q.lo + '배 넘음' : q.lo ? q.lo + '~' + q.hi + '배' : q.hi + '배 아래', f1(q.min10, 1) + '%', '<b>' + f1(q.med10, 1) + '%</b>', f1(q.max10, 1) + '%'] }; })));
    } else {
      setHtml('vMoney', '<p class="ibh-sub">CAPE 구간 데이터를 불러오는 중이에요.</p>');
    }

    var fw = by.fwd;
    var close = S.idx === 'spx' ? (spSer.length ? Number(spSer[spSer.length - 1].c) : NaN) : (ser.length ? Number(ser[ser.length - 1].c) : NaN);
    var peBox = $('vPeBox');
    if (peBox) peBox.hidden = !(fw && isFinite(close));
    if (fw && isFinite(close)) {
      var eps = close / fw.v, ms = S.idx === 'spx' ? [15, 17, 19, 21, 23] : [18, 21, 24, 27, 30], best = Math.min.apply(0, ms.map(function (z) { return Math.abs(z - fw.v); }));
      setHtml('vPe', tb(['PER이 이만큼이면', (S.idx === 'spx' ? 'S&amp;P 500' : '나스닥100') + '은', '지금과의 차이'], ms.map(function (q) { var d = (eps * q / close - 1) * 100; return { hit: Math.abs(q - fw.v) === best, c: [q + '배', f0(eps * q), '<span class="' + (d >= 0 ? 'hot' : 'cold') + '">' + f1(d, 1) + '%</span>'] }; })));
    }
    setText('vSrc', S.idx === 'spx' ? (F && F.asof ? 'S&P 500 PER은 지금 값과 평균 모두 FactSet(' + md(F.asof) + ' 보고서) 기준이고, 오늘 종가로 다시 계산했어요.' : 'S&P 500 예상 PER은 SSGA·FactSet 10년 평균 기준이에요.') : '나스닥100 예상 PER은 지금 값과 2년 평균 모두 MacroMicro 기준이에요. 같은 출처의 10년 평균은 없어요.');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || !M) return;
    if (b.hasAttribute('data-ix')) { S.idx = b.getAttribute('data-ix'); draw(); ev('home_index', { index: S.idx, view: 'val' }); }
    else if (b.hasAttribute('data-am')) { S.amt = Number(b.getAttribute('data-am')); var amEl = $('vAmt'); if (amEl) amEl.value = S.amt.toLocaleString('ko-KR'); draw(); ev('tool_complete', { tool: 'valuation' }); }
  });
  var am = $('vAmt');
  if (am) {
    am.value = S.amt.toLocaleString('ko-KR');
    am.addEventListener('input', function () { var v = Number(am.value.replace(/[^\d]/g, '')); if (v > 0 && v < 1e7) { S.amt = v; if (M) draw(); } });
  }
  function get(u) { return fetch(u, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all([get('/data/market_data.json'), get('/assets/ib_scorecard.json?v=1'), get('/assets/ib_val.json')]).then(function (x) {
    if (!x[0] || !x[1] || !x[1].cape) {
      var st = $('ibhStale');
      if (st) { st.classList.add('on'); st.textContent = '지금 값을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.'; }
      return;
    }
    M = x[0]; C = x[1]; F = x[2];
    try { draw(); } catch (err) {
      var st2 = $('ibhStale');
      if (st2) { st2.classList.add('on'); st2.textContent = '화면을 그리는 중 오류가 생겼어요. 새로고침해 주세요.'; }
      if (window.console && console.error) console.error('[ib_valuation] draw error:', err);
    }
    ev('indicator_view', { view: 'val' });
  });
})();
