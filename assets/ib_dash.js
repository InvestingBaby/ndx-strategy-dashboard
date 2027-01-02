/* 투자전략 대시보드와 전략별 쪽 (2026-12-28)
 * 첫 화면: 투자정보 스타일 상단 히어로 배너 + 전략 여덟 칸(HOME).
 * 각 전략별 픽토그램·테마 테두리·한 줄 설명·주식/채권 표기·CAGR/5년수익/MDD(회색).
 * 전략별 쪽: <div id="ibDash" data-page="전략 id">. 1D/1W/1M 주기, 멀티 지표 비교(오버레이+동기화 서브패널), 원클릭 3종 프리셋 시뮬레이터.
 * 데이터: /data/strategies_{ndx,spx}.json, 계산기·5년수익은 /data/strategies_sim_{ndx,spx}.json (예전 전략 4종과 핵심전략 4장은 /data/ib_core4.json)
 */
(function () {
  'use strict';
  var box = document.getElementById('ibDash'); if (!box) return;
  var idx = 'ndx', J = {}, D = null, S = {}, M = {}, C4 = null, page = box.getAttribute('data-page'), zoom = '', tf = '', seen = false;
  var cmp = { ov: {}, sub: [] };
  try { if (JSON.parse(localStorage.getItem('ib_home_v3') || '{}').idx === 'spx') idx = 'spx'; } catch (e) {}
  var ETF = { ndx: 'QQQ', spx: 'SPY' }, IX = { ndx: '나스닥100', spx: 'S&P 500' };
  var URL_ = { temp: 'thermometer', gear3: 'gear', simple2: 'simple', trend180: 'trend', temp_b: 'traffic-light', fg25: 'fear-greed', ma200: 'ma200', dd: 'drawdown', pe: 'per-band', aaii_md: 'margin-debt', supertrend: 'supertrend', rsi: 'rsi', vol: 'vix' };
  var HOME = ['temp', 'gear3', 'simple2', 'trend180', 'fg25', 'ma200', 'dd', 'rsi'], TOP4 = ['temp', 'gear3', 'simple2', 'trend180'], BASIC4 = ['fg25', 'ma200', 'dd', 'rsi'], MORE = ['temp_b', 'pe', 'supertrend', 'vol', 'aaii_md'];
  function isTop4(id) { return id === 'temp' || id === 'gear3' || id === 'simple2' || id === 'trend180'; }
  function isSig(id) { return isTop4(id) || id === 'temp_b'; }
  var HUE = { temp: ['#edb83d', '#b07a00'], gear3: ['#4fcf9f', '#0b8a60'], simple2: ['#ea8c46', '#c05a12'], trend180: ['#9d86ea', '#6a4fc4'], temp_b: ['#4fcf9f', '#0b8a60'], fg25: ['#ea8c46', '#c05a12'], ma200: ['#9d86ea', '#6a4fc4'], dd: ['#45b3c9', '#0f7f96'], pe: ['#dc8fcf', '#a8469a'], supertrend: ['#a7c64f', '#5f8200'], rsi: ['#93c5fd', '#2563eb'], vol: ['#c79be6', '#8650ae'], aaii_md: ['#cfa27a', '#8f5f35'] };
  var ICO_PATH = {
    temp: '<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/><line x1="11.5" y1="10" x2="11.5" y2="16.5"/>',
    gear3: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    simple2: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
    trend180: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
    temp_b: '<rect x="7" y="2" width="10" height="20" rx="5"/><circle cx="12" cy="7" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="17" r="1.4" fill="currentColor"/>',
    fg25: '<path d="M3.5 18a9.5 9.5 0 1 1 17 0"/><path d="M12 14l4-4.5"/><circle cx="12" cy="14.5" r="1.5" fill="currentColor"/>',
    ma200: '<polyline points="3 16 8 11 12 14 21 5"/><path d="M3 20c5-1 11-4 18-8" stroke-dasharray="3 3"/>',
    dd: '<polyline points="3 7 9 7 14 17 21 11"/><polyline points="17 11 21 11 21 15"/>',
    pe: '<path d="M3 17c4-3.5 10-3.5 18-8"/><path d="M3 12c4-3.5 10-3.5 18-8" opacity=".65"/><path d="M3 21c4-3.5 10-3.5 18-8" opacity=".45"/>',
    supertrend: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
    rsi: '<polyline points="2 12 6 12 9 5 13 19 16 12 22 12"/>',
    vol: '<path d="M2 14c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/>',
    aaii_md: '<line x1="5" y1="20" x2="5" y2="13"/><line x1="10" y1="20" x2="10" y2="9"/><line x1="15" y1="20" x2="15" y2="5"/><line x1="20" y1="20" x2="20" y2="11"/>'
  };
  function ico(id) { return '<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICO_PATH[id] || ICO_PATH.temp) + '</svg></span>'; }
  function hue(id) { return 'style="--cd1:' + HUE[id][0] + ';--cl1:' + HUE[id][1] + '" data-c'; }
  function RULE1(id) {
    return {
      temp: '200일선 + RSI(10) 과열감속 · 이탈 시 현금',
      gear3: '180/50일선 3단 변속 + RSI(3) 반등',
      simple2: '180일선 + RSI(3)<10 초간단 2단 (' + (idx === 'spx' ? 'S&P 500' : '나스닥') + '·현금)',
      trend180: '180일선 추세 + 하락장 WR85 과매도 단기반등',
      temp_b: '50일선·1년수익·회사채·RSI 4신호 점수별 비중 조절',
      fg25: '공포 25↓ 주식 100% · 탐욕 75↑·이탈 시 축소',
      ma200: '200일선 위 100% · 아래 70% · 하락 시 40→0%',
      dd: '고점 −10% 매수 · 과열(+20/+40%)·하락추세 방어',
      pe: 'S&amp;P 500 PER 약 ' + (D.pe_cut || 26) + '배↑ 70% · 이탈 시 축소',
      supertrend: '일·주봉 슈퍼트렌드·200일선 하락 신호 수별 대응',
      rsi: 'RSI 30↓ 주식 100% · 70↑·추세 이탈 시 축소'
    }[id] || '';
  }
  var BAND = { fg25: ['매우 탐욕', '탐욕', '보통', '공포', '매우 공포'], pe: ['매우 비쌈', '비쌈', '보통', '쌈', '매우 쌈'], aaii_md: ['매우 빠름', '빠름', '보통', '감소', '급감'], rsi: ['매우 과열', '과열', '보통', '식음', '매우 식음'], vol: ['매우 불안', '불안', '보통', '잔잔', '매우 잔잔'] };
  var NOTE = {
    supertrend: '하락 신호 셋은 일봉 슈퍼트렌드, 주봉 슈퍼트렌드, 200일선 아래입니다.',
    pe: 'PER은 S&P 500의 이미 발표된 1년 이익 기준이고, 상위 20%는 지난 10년과 비교한 값입니다.',
    aaii_md: '연준 분기 자료를 75일 늦춰 반영합니다.',
    dd: '옛 고점은 10% 넘게 떨어지기 직전의 최고 종가입니다.',
    vol: 'VIX로 비율을 조절하는 방식을 단순하게 만든 것으로, 공식 지수가 아닙니다.',
    fg25: '공포탐욕지수가 2011년부터 있어 다른 전략과 기간이 다릅니다. 2020년 6월 8일~7월 8일은 받은 자료가 비어 있어 점선으로 이었습니다.',
    temp: '추세: 지수가 200일선 아래. 방향: 200일선이 20거래일 전보다 낮음. 신용: 미국 회사채(BAA) 금리차가 20거래일 새 0.25%p 이상 뛰었거나 3년 중 높은 쪽 25%. 꺾인 추세는 지수가 200일선을 다시 넘으면 풀리고, 주식으로는 옮긴 지 5거래일이 지나야 돌아옵니다.',
    temp_b: '중기 추세: 50일선이 200일선 위. 1년 수익: 지난달 말 기준 12개월 수익률이 같은 기간 3개월 국채보다 높음. 신용: 미국 회사채(BAA) 금리차가 최근 3년의 높은 쪽 25%가 아님. 과매도: 최근 60거래일 안에 RSI(14일)가 30 이하. 줄일 때만 5거래일을 확인하고 늘릴 때는 바로 늘립니다.'
  };
  var GUARD = ' 하락 추세는 지수가 200일선 아래이고 200일선도 20거래일 전보다 낮은 날이 5거래일 이어진 때입니다. 둘 중 하나라도 풀리면 그날 바로 원래 비율로 돌아갑니다.', G5 = { dd: 1, pe: 1, aaii_md: 1, rsi: 1, vol: 1 };
  var GO = { fg25: ['/fear-greed/', '공포탐욕지수 자세히'], ma200: ['/nasdaq-200ma/', '200일선 자세히'], dd: ['/nasdaq-backtest/', '하락 폭 자세히'], pe: ['/valuation-band/', '지금 비싼지 자세히'], aaii_md: ['/?tab=tab-macro', '마진대출 자세히'], vol: ['/?tab=tab-macro', '시장 심리 자세히'], rsi: ['/?tab=tab-chart', '기술적 차트 보기'], supertrend: ['/?tab=tab-chart', '기술적 차트 보기'] };
  var CALC = { temp: ['/rebalancing-backtest/', '비율 조정 계산기'], gear3: ['/rebalancing-backtest/', '비율 조정 계산기'], simple2: ['/momentum-ma-backtest/', '이동평균 계산기'], trend180: ['/momentum-ma-backtest/', '이동평균 계산기'], temp_b: ['/rebalancing-backtest/', '비율 조정 계산기'], fg25: ['/dip-buying-backtest/', '하락 때 매수 계산기'], dd: ['/dip-buying-backtest/', '하락 때 매수 계산기'], ma200: ['/momentum-ma-backtest/', '이동평균 계산기'], supertrend: ['/momentum-ma-backtest/', '이동평균 계산기'], pe: ['/dcf-fair-value/', '적정 주가 계산기'], aaii_md: ['/lump-vs-dca/', '한 번에 vs 나눠서'], rsi: ['/lump-vs-dca/', '한 번에 vs 나눠서'], vol: ['/monte-carlo-stock/', '내 주식 확률 계산기'] };
  var SUB_LIST = [['fg25', '공포탐욕'], ['rsi', 'RSI'], ['dd', '고점대비하락'], ['vol', 'VIX'], ['pe', 'PER'], ['aaii_md', '마진대출']];
  var IND = { fg25: '공포탐욕지수', rsi: 'RSI(14일)', vol: 'VIX', dd: '최고가 대비 하락(%)', pe: 'S&P 500 PER(배) · 나스닥100 참고', aaii_md: '마진대출 전년 대비(%)' };
  var SUB_VAR = { dd: 'var(--sub-dd)', rsi: 'var(--sub-rsi)', fg25: 'var(--sub-fg25)', vol: 'var(--sub-vol)', pe: 'var(--sub-pe)', aaii_md: 'var(--sub-aaii_md)' };
  var svgUid = 0;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function pc(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d === undefined ? 1 : d) + '%'; }
  function sg(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
  function iso(d) { return (d < '50' ? '20' : '19') + d.slice(0, 2) + '-' + d.slice(2, 4) + '-' + d.slice(4); }
  function dot(d) { return d.slice(2).replace(/-/g, '.'); }
  function md(d) { return Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10)); }
  function wl(w) { var a = Math.round(w * 100); return '주식 ' + a + ' · 채권 ' + (100 - a); }
  function col(w) { return w > .9 ? 'var(--s4)' : w > .55 ? 'var(--s3)' : w > .1 ? 'var(--s2)' : 'var(--s0)'; }
  function bar(w) { return '<span class="b4" aria-hidden="true">' + (w > .01 ? '<i style="flex:' + Math.round(w * 100) + '"></i>' : '') + (w < .99 ? '<i class="bd" style="flex:' + Math.round(100 - w * 100) + '"></i>' : '') + '</span>'; }
  function track(n, p) { try { if (window.ibTrack) window.ibTrack(n, p || {}); else if (window.gtag) window.gtag('event', n, p || {}); } catch (e) {} }
  function wAt(id, ds) { var f = S[id].flips, k = 0; return ds.map(function (d) { while (k < f.length - 1 && f[k + 1][0] <= d) k++; return f[k][1]; }); }
  function rank(id, k) {
    var key = k === 'long' ? 'cagr' : 'late_cagr', v = S[id][key], g = HOME.filter(function (x) { return k !== 'long' || S[x].from === '1991'; });
    return (g.filter(function (x) { return S[x][key] === v; }).length > 1 ? '공동 ' : '') + (1 + g.filter(function (x) { return S[x][key] > v; }).length) + '위';
  }
  // 2007년부터(20년)의 연평균 수익률과 최대 낙폭. 월별 자산에서 다시 계산한다.
  function y20(id) {
    if (S[id] && isTop4(id)) return { c: S[id].late_cagr, m: S[id].late_mdd, from: S[id].from };
    var a = M[idx] && M[idx][id]; if (!a || !a.e) return null;
    var i0 = Math.max(0, a.m.indexOf((Number(C4 ? C4.since : 2007) - 1) + '-12')), n = a.e.length - 1;
    var t0 = Date.parse(a.m[i0] + '-28'), yrs = (Date.parse(D.meta.latest_date) - t0) / 31557600000;
    return { c: (Math.pow(a.e[n] / a.e[i0], 1 / yrs) - 1) * 100, m: run(a, i0, 1, 0).mdd, from: Number(a.m[i0].slice(0, 4)) + 1 };
  }
  function r5Val(id) {
    var X = M[idx], a = X && X[id];
    if (!a || !a.e || a.e.length <= 60) return null;
    var cur = a.e[a.e.length - 1], prev = a.e[a.e.length - 61];
    if (!prev || !isFinite(cur / prev)) return null;
    return (cur / prev - 1) * 100;
  }
  function r5Txt(id) { var v = r5Val(id); return v === null ? '—' : sg(v, 1) + '%'; }
  function updateR5() {
    Array.prototype.forEach.call(box.querySelectorAll('[data-r5]'), function (el) {
      el.textContent = r5Txt(el.getAttribute('data-r5'));
    });
  }

  // ---------- 핵심전략 4장 (2027-01-02, /data/ib_core4.json) ----------
  var CORE_URL = '/data/ib_core4.json?v=20270102v136', CORE_HUE = { core_fast: 'temp', core_onoff: 'gear3', core_x15: 'simple2', step3_safe: 'trend180' };
  function coreLinks() { return C4 ? C4.cards.map(function (c) { return '<a href="/strategy/' + c.slug + '/">' + c.name + '</a>'; }).join(' · ') : '<a href="/">첫 화면</a>'; }
  function coreCards() {
    return C4.cards.map(function (c) {
      var y = c['20y'], tr = '연 ' + y.trades_yr.toFixed(1).replace('.0', '') + '번', td = c.today.replace('SGOV', '현금(SGOV)');
      return '<a class="k o nw" ' + hue(CORE_HUE[c.id]) + ' data-s="' + c.id + '" href="/strategy/' + c.slug + '/" aria-label="' + c.name + ', ' + c.who + '. 20년 연수익 ' + pc(y.cagr) + ', 최대 낙폭 ' + pc(y.mdd) + ', 오늘 ' + td + '">' +
        '<h2>' + c.name + '</h2><span class="ar" aria-hidden="true">↗</span><span class="wh">' + c.who + '</span>' +
        '<span class="n3"><span>연수익<b class="u">' + pc(y.cagr) + '</b></span><span>최대 낙폭<b class="d">' + pc(y.mdd) + '</b></span></span>' +
        '<span class="td"><span>오늘<i>' + tr + ' 매매</i></span><b>' + td + (c.changed === C4.as_of ? '<em>바뀜</em>' : '') + '</b></span></a>';
    }).join('');
  }
  function coreToday() {
    var ch = C4.cards.filter(function (c) { return c.changed === C4.as_of; }), st = C4.cards.filter(function (c) { return c.w[0] + c.w[1] > 0; }).length;
    return '<div class="ibd-cons"><span class="cs-dot"></span><b>핵심전략 오늘</b> ' + (st ? '주식을 든 전략 <strong>' + st + '장</strong> · 모두 현금인 전략 <strong>' + (4 - st) + '장</strong>' : '<strong>4장 모두 현금(SGOV)</strong>') + ' · <em class="' + (ch.length ? 'chg' : '') + '">' + (ch.length ? '오늘 바뀜: ' + ch.map(function (c) { return c.name + '(' + c.prev.split(' ')[0] + '에서)'; }).join(', ') : '오늘 바뀐 것 없음') + '</em></div>';
  }

  // ---------- 그림 ----------
  function plot(el, o) {
    var W = el.clientWidth, H = el.clientHeight; if (!W || !H || !o.y || !o.y.length) return null;
    var q = o.axis ? (W > 700 ? 1.25 : 1.05) : 1, n = o.y.length, pl = 2, pr = o.badgeIn ? (o.pr || 6) : o.badge ? o.pr : o.pr ? o.pr * q : o.band ? 66 * q : o.axis ? 46 * q : 6, pt = o.band && o.ev ? 36 * q : o.axis || o.tag ? 20 * q : 4, pb = o.nox ? 4 : o.axis ? 24 * q : o.yr ? 22 : 4, f = o.log ? Math.log : function (x) { return x; };
    var a = o.y.slice(); (o.lines || []).forEach(function (l) { a = a.concat(l[0]); }); (o.lv || []).forEach(function (l) { a.push(l[0]); }); a = a.filter(function (v) { return v !== null && v !== undefined && isFinite(v); });
    if (!a.length) return null;
    var lo = o.range ? o.range[0] : Math.min.apply(0, a), hi = o.range ? o.range[1] : Math.max.apply(0, a), fl = f(lo), fh = f(hi); if (fh === fl) fh = fl + 1;
    function X(i) { return n <= 1 ? pl : pl + (W - pl - pr) * i / (n - 1); }
    function Y(v) { return pt + (H - pt - pb) * (1 - (f(v) - fl) / (fh - fl)); }
    function path(y, s, e) { var p = '', on = 0; for (var i = s || 0; i <= (e === undefined ? n - 1 : e); i++) { if (o.pick && y === o.y && y[i] !== null && (n - 1 - i) % o.pick) continue; if (y[i] === null || y[i] === undefined || !isFinite(y[i])) { on = 0; continue; } p += (on ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y[i]).toFixed(1); on = 1; } return p; }
    function areaPath(y, baseY) {
      var p = '', seg = [];
      function flush() {
        if (seg.length < 2) { seg = []; return; }
        p += 'M' + X(seg[0]).toFixed(1) + ' ' + baseY.toFixed(1);
        for (var k = 0; k < seg.length; k++) p += 'L' + X(seg[k]).toFixed(1) + ' ' + Y(y[seg[k]]).toFixed(1);
        p += 'L' + X(seg[seg.length - 1]).toFixed(1) + ' ' + baseY.toFixed(1) + 'Z';
        seg = [];
      }
      for (var i = 0; i < n; i++) {
        if (o.pick && y === o.y && y[i] !== null && (n - 1 - i) % o.pick) continue;
        if (y[i] === null || y[i] === undefined || !isFinite(y[i])) { flush(); continue; }
        seg.push(i);
      }
      flush();
      return p;
    }
    var uid = 'ibp' + (++svgUid), defs = '', g = '', post = '', i, st;
    function near(ym) { var k = 0; while (k < n - 1 && o.d[k].slice(0, ym.length) < ym) k++; return k; }
    (o.rec || []).forEach(function (r) { if (r[1] < o.d[0].slice(0, 7) || r[0] > o.d[n - 1].slice(0, 7)) return; var x0 = X(near(r[0])), x1 = X(near(r[1]) + (o.d.length > 500 ? 4 : 1)); g += '<rect x="' + x0.toFixed(1) + '" y="' + pt + '" width="' + Math.max(3, x1 - x0).toFixed(1) + '" height="' + (H - pt - pb) + '" fill="var(--rc)"/>'; });
    if (o.band) {
      var m = o.band, cl = ['var(--b4)', 'var(--b3)', 'var(--b2)', 'var(--b1)', 'var(--b0)'], e = [2, 1, -1, -2].map(function (z) { return m.avg + z * m.sd; }), pos = [hi].concat(e.map(function (v) { return Math.max(lo, Math.min(hi, v)); }), [lo]);
      for (i = 0; i < 5; i++) if (Y(pos[i + 1]) - Y(pos[i]) > 15 * q) g += '<text x="' + (W - pr + 6) + '" y="' + ((Y(pos[i]) + Y(pos[i + 1])) / 2 + (i === 2 ? -3 : 4)).toFixed(1) + '" fill="' + cl[i] + '" font-size="' + 13 * q + '" font-weight="800">' + m.name[i] + '</text>';
      [[e[0], cl[0], '+2σ'], [e[1], cl[1], '+1σ'], [m.avg, cl[2], '평균'], [e[2], cl[3], '−1σ'], [e[3], cl[4], '−2σ']].forEach(function (l, k) { if (l[0] <= lo || l[0] >= hi) return; var y = Y(l[0]).toFixed(1); g += '<path d="M' + pl + ' ' + y + 'H' + (W - pr) + '" stroke="' + l[1] + '" stroke-width="1.5" stroke-dasharray="' + (k === 2 ? '2 4' : '6 4') + '"/>'; if (k !== 2) post += '<text x="' + (pl + 3) + '" y="' + (y - 4) + '" fill="' + l[1] + '" font-size="' + 11.5 * q + '" font-weight="700" paint-order="stroke" stroke="var(--cd)" stroke-width="3">' + l[2] + ' ' + (Math.round(l[0] * 10) / 10).toFixed(Math.abs(l[0]) < 100 && m.dp ? 1 : 0).replace('-', '−') + m.unit + '</text>'; });
    }
    if (o.yr) { var ly = o.d[0].slice(0, 4), lxp = -99; o.d.forEach(function (d, k) { var y = d.slice(0, 4); if (y !== ly && X(k) - lxp > 58 && X(k) > 14 && X(k) < W - 18 && (n < 700 || o.yr < 2 || y % 5 === 0)) { g += '<text x="' + X(k).toFixed(1) + '" y="' + (H - 3) + '" text-anchor="middle" fill="var(--mu)" font-size="11.5">' + y + '</text>'; lxp = X(k); } ly = y; }); }
    if (o.cap) post += '<text x="' + (pl + 1) + '" y="' + 13 * q + '" fill="' + (o.capCol || 'var(--tx)') + '" font-size="' + 13 * q + '" font-weight="800">' + o.cap + '</text>';
    if (o.axis) {
      var tk = o.band ? [] : o.ticks || ticks(lo, hi, o.log);
      tk.forEach(function (v) { g += '<path d="M' + pl + ' ' + Y(v).toFixed(1) + 'H' + (W - pr) + '" stroke="var(--grid,var(--ln))"/><text x="' + (W - pr + 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" fill="var(--tick,var(--mu))" font-size="' + 11.8 * q + '" font-weight="600">' + (o.fmt ? o.fmt(v) : v >= 1000 ? Math.round(v).toLocaleString('ko-KR') : String(v).replace('-', '−')) + '</text>'; });
      if (!o.nox) { var yrs = [], last = '', monMode = n < 300 && o.d[0].slice(0, 4) === o.d[n - 1].slice(0, 4) || (o.d[n - 1].slice(0, 4) - o.d[0].slice(0, 4) <= 1);
        if (monMode) {
          o.d.forEach(function (d, k) { var ym = d.slice(0, 7); if (last && ym !== last) yrs.push([k, Number(ym.slice(5)) + '월']); last = ym; });
        } else {
          o.d.forEach(function (d, k) { var y = d.slice(0, 4); if (last && y !== last) yrs.push([k, y]); last = y; });
        }
        var gap = Math.ceil(yrs.length / (W < 480 ? 5 : 9)) || 1; yrs.forEach(function (yr, k) { if (k % gap === 0 && X(yr[0]) < W - pr - 14 && X(yr[0]) > 14) g += '<text x="' + X(yr[0]).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" fill="var(--tick,var(--mu))" font-size="' + 11.8 * q + '" font-weight="600">' + yr[1] + '</text>'; }); }
    }
    if (o.shadeBands && o.w) {
      function bBg(w) { return w > .9 ? '' : w > .55 ? 'var(--s3-bg)' : w > .1 ? 'var(--s2-bg)' : 'var(--s0-bg)'; }
      for (i = 0; i < n; i++) {
        var fc = bBg(o.w[i]);
        if (!fc) continue;
        st = i;
        while (i < n - 1 && bBg(o.w[i + 1]) === fc) i++;
        g += '<rect x="' + X(st).toFixed(1) + '" y="' + pt + '" width="' + Math.max(2, X(Math.min(i + 1, n - 1)) - X(st)).toFixed(1) + '" height="' + (H - pt - pb) + '" fill="' + fc + '"/>';
      }
    } else if (o.shade) for (i = 0; i < n; i++) if (o.w[i] < o.shade) { st = i; while (i < n - 1 && o.w[i + 1] < o.shade) i++; g += '<rect x="' + X(st).toFixed(1) + '" y="' + pt + '" width="' + Math.max(1.5, X(Math.min(i + 1, n - 1)) - X(st)).toFixed(1) + '" height="' + (H - pt - pb) + '" fill="var(--sh)"/>'; }
    if (o.areaFill) {
      defs += '<linearGradient id="' + uid + '_ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + o.areaFill + '" stop-opacity=".14"/><stop offset="100%" stop-color="' + o.areaFill + '" stop-opacity="0"/></linearGradient>';
      var ap = areaPath(o.y, H - pb);
      if (ap) g += '<path d="' + ap + '" fill="url(#' + uid + '_ag)"/>';
    }
    if (o.fillZones && o.fillZones.length) {
      o.fillZones.forEach(function (fz, zi) {
        var zy = Math.max(pt, Math.min(H - pb, Y(fz.val)));
        var cy0 = fz.dir === 'above' ? pt : zy;
        var ch = Math.max(0, fz.dir === 'above' ? (zy - pt) : (H - pb - zy));
        if (ch < 1) return;
        defs += '<clipPath id="' + uid + '_z' + zi + '"><rect x="' + pl + '" y="' + cy0.toFixed(1) + '" width="' + (W - pl - pr).toFixed(1) + '" height="' + ch.toFixed(1) + '"/></clipPath>';
        var zp = areaPath(o.y, zy);
        if (zp) g += '<path d="' + zp + '" fill="' + fz.color + '" fill-opacity="' + (fz.opacity || .24) + '" clip-path="url(#' + uid + '_z' + zi + ')"/>';
      });
    }
    (o.lv || []).forEach(function (l) { var y = Y(l[0]).toFixed(1), lc = l[2] || 'var(--mu)'; g += '<path d="M' + pl + ' ' + y + 'H' + (W - pr) + '" stroke="' + lc + '" stroke-width="' + (l[2] ? 1.25 : 1) + '" stroke-dasharray="5 4" opacity="' + (l[2] ? '.88' : '.7') + '"/>'; if ((o.axis || o.yr || o.lvLbl) && l[1]) post += '<text x="' + (pl + 3) + '" y="' + (y - 5) + '" fill="' + lc + '" font-size="' + 11.8 * q + '" font-weight="800" paint-order="stroke" stroke="var(--cd)" stroke-width="4">' + l[1] + '</text>'; });
    (o.lines || []).forEach(function (l) { g += '<path d="' + path(l[0]) + '" fill="none" stroke="' + l[1] + '" stroke-width="' + (l[3] || 1.05) + '" stroke-linejoin="round"' + (l[2] ? ' stroke-dasharray="' + l[2] + '"' : '') + '/>'; if (l[4] && o.axis && l[0][n - 1] !== null && l[0][n - 1] !== undefined) g += '<text x="' + (W - pr + 6) + '" y="' + (Y(l[0][n - 1]) + 4).toFixed(1) + '" fill="' + l[1] + '" font-size="' + 12 * q + '" font-weight="700">' + l[4] + '</text>'; });
    var lineStroke = o.stroke || 'var(--s4)';
    if (o.w) { st = 0; for (i = 1; i <= n; i++) if (i === n || o.w[i] !== o.w[st]) { g += '<path d="' + path(o.y, st, Math.min(i, n - 1)) + '" fill="none" stroke="' + col(o.w[st]) + '" stroke-width="' + o.sw + '" stroke-linejoin="round" stroke-linecap="round"/>'; st = i; } }
    else { for (i = 1; i < n; i++) if ((o.y[i] === null || o.y[i] === undefined) && o.y[i - 1] !== null) { st = i - 1; while (i < n && (o.y[i] === null || o.y[i] === undefined)) i++; if (i < n && st >= 0 && o.axis) g += '<path d="M' + X(st).toFixed(1) + ' ' + Y(o.y[st]).toFixed(1) + 'L' + X(i).toFixed(1) + ' ' + Y(o.y[i]).toFixed(1) + '" stroke="var(--mu)" stroke-dasharray="2 3" fill="none"/>'; }
      g += '<path d="' + path(o.y) + '" fill="none" stroke="' + lineStroke + '" stroke-width="' + o.sw + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
    var put = o.cap ? [[0, 0, o.cap.length * 13 * q, 16 * q]] : [];
    function busy(r, line) {
      if (r[0] < pl || r[2] > W - pr + 10 || r[1] < 0 || r[3] > H - pb) return true;
      if (put.some(function (p) { return r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]; })) return true;
      if (line) for (var k = 0, a, b; k < n - 1; k++) if (o.y[k] !== null && o.y[k + 1] !== null && X(k + 1) >= r[0] && X(k) <= r[2]) { a = Y(o.y[k]); b = Y(o.y[k + 1]); if (Math.min(a, b) < r[3] && Math.max(a, b) > r[1]) return true; }
      return false;
    }
    if (o.marks) {
      var e = 5.6 * q, at = o.marks.map(function (m) { var x = X(m[0]), y = Y(o.y[m[0]]); put.push(m[1] < .1 ? [x - e, y - 3.4 * e, x + e, y - e] : [x - e, y + e, x + e, y + 3.4 * e]); return [x, y, m[1] < .1]; });
      var lastUpX = -999, lastDnX = -999, minGap = 46 * q;
      at.forEach(function (m) {
        var x = m[0], y = m[1], dn = m[2], c = dn ? 'var(--sl-mk,var(--sl))' : 'var(--by-mk,var(--by))';
        post += '<path d="M' + (x - e) + ' ' + (dn ? y - 3.4 * e : y + 3.4 * e) + 'h' + 2 * e + 'l' + -e + ' ' + (dn ? 1.7 : -1.7) * e + 'z" fill="' + c + '" fill-opacity=".95" stroke="var(--cd)" stroke-width="1.4"/>';
        if (!o.tag) return;
        if (dn ? (x - lastDnX < minGap) : (x - lastUpX < minGap)) return;
        var w = (dn ? 17 : 14) * q, h = 12 * q;
        for (var k = 0; k < 24; k++) {
          var tx = x + [0, w + e + 3, -w - e - 3][k % 3], ty = dn ? y - 4.2 * e - Math.floor(k / 3) * 8 * q : y + 4.2 * e + h + Math.floor(k / 3) * 8 * q; if (k % 3) ty += dn ? 2.4 * e : -2.4 * e;
          var r = [tx - w - 3, ty - h - 2, tx + w + 3, ty + 3]; if (busy(r, 1)) continue;
          put.push(r); post += tag(tx, ty, dn ? 'SELL' : 'BUY', c, q);
          if (dn) lastDnX = x; else lastUpX = x;
          break;
        }
      });
    }
    if (o.ev) o.ev.forEach(function (v) {
      if (v[1] < o.d[0] || v[1] > o.d[n - 1]) return;
      var k = near(v[1]), x = X(k), py = Y(o.y[k]), t = v[0] + (o.evdrop ? ' ' + String(v[2]).replace('-', '−') + '%' : ''), w = t.length * 5.3 * q + 3, h = 12 * q, r, best = null, c;
      if (o.evdrop) {
        for (c = 0; c < 90 && !best; c++) {
          var ty = py + (o.marks ? 44 : 30) * q + Math.floor(c / 3) * 8 * q, tx = x + [0, w - 8, 8 - w][c % 3]; r = [tx - w, ty - h, tx + w, ty + 4];
          if (!busy(r, 1) && !put.some(function (p) { return x > p[0] - 2 && x < p[2] + 2 && p[1] > py + 8 && p[1] < ty - h && p[4]; })) best = [tx, ty, r];
        }
        for (c = 0; c < 60 && !best; c++) { ty = H - pb - 8 - Math.floor(c / 3) * 8 * q; tx = Math.max(pl + w, Math.min(W - pr - w + 8, x + [0, w - 8, 8 - w][c % 3])); r = [tx - w, ty - h, tx + w, ty + 4]; if (!busy(r)) best = [tx, ty, r]; }
        if (!best) return;
        var up = best[1] - h > py + 6; r[4] = 1; put.push(best[2]);
        if (up) { put.push([x - 5, py + 4, x + 5, best[1] - h]); g += '<path d="M' + x.toFixed(1) + ' ' + (best[1] - h).toFixed(1) + 'V' + (py + 5).toFixed(1) + 'm-3 5l3 -5l3 5" fill="none" stroke="var(--mu)" stroke-width="1.3"/>'; }
      } else {
        tx = Math.max(pl + w, Math.min(W - pr - w + 8, x)); ty = pt - 7;
        for (c = 0; c < 2 && !best; c++, ty -= 14 * q) { r = [tx - w, ty - h, tx + w, ty + 2]; if (!busy(r)) best = [tx, ty, r]; }
        if (!best) return; put.push(best[2]);
      }
      post += '<text x="' + best[0].toFixed(1) + '" y="' + best[1].toFixed(1) + '" text-anchor="middle" fill="var(--tx)" font-size="' + 12 * q + '" font-weight="700" paint-order="stroke" stroke="var(--cd)" stroke-width="3.5">' + t + '</text>';
    });
    var z = n - 1; while (z && (o.y[z] === null || o.y[z] === undefined)) z--;
    g += '<circle cx="' + X(z).toFixed(1) + '" cy="' + Y(o.y[z]).toFixed(1) + '" r="' + (o.axis ? 4.5 : 3.4) + '" fill="' + (o.w ? col(o.w[z]) : lineStroke) + '" stroke="var(--cd)" stroke-width="1.5"/>';
    g += post;
    if (o.badge) { var bCol = o.badgeCol || 'var(--bdg,var(--s4))', bTx = o.badgeTx || 'var(--pill-tx,var(--cd))', blen = 0; for (var bi = 0; bi < o.badge.length; bi++) blen += o.badge.charCodeAt(bi) > 127 ? 11 : 6.8; var bw = Math.max(36, blen + 14), bh = 21, by = o.badgeBR ? (H - pb - bh / 2 - 3) : Math.max(pt + bh / 2 + 1, Math.min(H - pb - bh / 2 - 1, Y(o.y[z]))); if (o.badgeBR) { var bx = Math.max(pl + 4, W - pr - bw - 2); g += '<rect x="' + bx.toFixed(1) + '" y="' + (by - bh / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="5" fill="' + bCol + '" fill-opacity=".95" stroke="var(--cd)" stroke-width="1.2"/><text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by + 4.2).toFixed(1) + '" text-anchor="middle" fill="' + bTx + '" font-size="11" font-weight="800">' + o.badge + '</text>'; } else if (o.badgeIn) { var bx = Math.max(pl + 4, Math.min(W - pr - bw - 8, X(z) - bw - 8)); g += '<rect x="' + bx.toFixed(1) + '" y="' + (by - bh / 2).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="4" fill="' + bCol + '" fill-opacity=".94" stroke="var(--cd)" stroke-width="1.2"/><text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by + 4.2).toFixed(1) + '" text-anchor="middle" fill="' + bTx + '" font-size="11.5" font-weight="800">' + o.badge + '</text>'; } else { var rx = W - pr + 4, rw = Math.max(44, pr - 5); g += '<rect x="' + rx.toFixed(1) + '" y="' + (by - bh / 2).toFixed(1) + '" width="' + rw.toFixed(1) + '" height="' + bh + '" rx="6" fill="' + bCol + '"/><text x="' + (rx + rw / 2).toFixed(1) + '" y="' + (by + 4.1).toFixed(1) + '" text-anchor="middle" fill="' + bTx + '" font-size="' + (W < 480 ? 10.5 : 11.5) + '" font-weight="800">' + o.badge + '</text>'; } }
    if (o.axis) g += '<path class="cx" d="" stroke="var(--tick,var(--mu))" stroke-dasharray="3 3" opacity=".8"/>';
    el.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + (defs ? '<defs>' + defs + '</defs>' : '') + g + '</svg>';
    return { at: function (px) { return Math.max(0, Math.min(n - 1, Math.round((px - pl) / (W - pl - pr) * (n - 1)))); }, line: function (i) { var cx = el.querySelector('.cx'); if (cx) cx.setAttribute('d', i === null ? '' : 'M' + X(i).toFixed(1) + ' ' + pt + 'V' + (H - pb)); } };
  }
  function tag(x, y, t, c, q) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + c + '" font-size="' + 11 * q + '" font-weight="800" paint-order="stroke" stroke="var(--cd)" stroke-width="3">' + t + '</text>'; }
  function ticks(lo, hi, log) {
    if (log && hi / lo > 5) return [500, 1000, 2000, 5000, 10000, 20000, 50000].filter(function (v) { return v > lo && v < hi; });
    var s = [.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000].filter(function (x) { return (hi - lo) / x <= 5; })[0] || 1, o = [];
    for (var v = Math.ceil(lo / s) * s; v <= hi; v += s) o.push(Math.round(v * 100) / 100); return o;
  }
  function signal(id, from, to, least) {
    var d = D.wd.map(iso), a = 0, b = d.length, k, o; while (a < b && d[a] < from) a++; while (b > a && d[b - 1] >= to) b--;
    o = { d: d.slice(a, b), y: D.wc.slice(a, b), log: 1, shade: (id === 'temp' || id === 'simple2' || id === 'trend180') ? .1 : .5, marks: [] }; var cutw = o.shade; o.w = wAt(id, o.d);
    for (k = 1; k < o.w.length; k++) if (o.w[k] < cutw && o.w[k - 1] >= cutw) {
      var e = k; while (e < o.w.length && o.w[e] < cutw) e++;
      if (e - k >= least) { o.marks.push([k, 0]); if (e < o.w.length) o.marks.push([e, 1]); }
    }
    return o;
  }
  function spec(id, N) {
    var d = D.d.slice(-N).map(iso), c = D.c.slice(-N), o = { d: d, w: wAt(id, d), lv: [], lines: [] };
    if (id === 'ma200') { o.y = c; o.lines = [[D.ma.slice(-N), 'var(--ma)', '', 1.1]]; o.key = [['var(--ma)', '200일선']]; }
    else if (id === 'supertrend') { var t = D.sd.slice(-N), l = D.st.slice(-N); o.y = c; o.lines = [[l.map(function (v, i) { return t[i] ? v : null; }), 'var(--gd)', '', 1.15], [l.map(function (v, i) { return t[i] ? null : v; }), 'var(--al)', '', 1.15]]; o.key = [['var(--gd)', '상승 선'], ['var(--al)', '하락 선']]; }
    else if (id === 'fg25') { o.y = D.fg.slice(-N); o.range = [0, 100]; o.lv = [[75, '탐욕 75'], [25, '공포 25']]; o.ticks = [0, 25, 50, 75, 100]; }
    else if (id === 'rsi') { o.y = D.rsi.slice(-N); o.range = [15, 90]; o.lv = [[70, '과열 70'], [30, '과매도 30']]; o.ticks = [30, 50, 70]; }
    else if (id === 'vol') { o.y = D.vix.slice(-N); o.lv = [[20, 'VIX 20'], [30, 'VIX 30']]; }
    else if (id === 'dd') { o.y = D.dd.slice(-N); o.lv = [[-10, '−10%']]; }
    else if (id === 'aaii_md') { var m = N < 756 ? D.margin.slice(-20) : D.margin; o.d = m.map(function (x) { return x[0] + '-28'; }); o.y = m.map(function (x) { return x[1]; }); o.w = wAt(id, o.d); }
    else if (id === 'pe') { var p = D.pe.filter(function (x) { return x[0] >= '2011'; }), st = p.filter(function (x, i) { return N >= 756 || i % 2 === 0 || i === p.length - 1; }); o.d = st.map(function (x) { return x[0] + '-28'; }); o.y = st.map(function (x) { return x[1]; }); o.w = wAt(id, o.d); o.log = 1; o.lines = (N < 756 ? [15, 30] : [15, 20, 25, 30]).map(function (k) { return [st.map(function (x) { return x[2] * k; }), k === 15 ? 'var(--gd)' : k === 30 ? 'var(--al)' : 'var(--mu)', N < 756 ? '' : '5 4', 1.3, k + '배']; }); }
    return o;
  }

  // ---------- 상세 화면: 1D / 1W / 1M 주기 + 멀티 비교 엔진 ----------
  function fill(ds, pts, step) {
    var k = -1;
    return ds.map(function (d) {
      while (k < pts.length - 1 && pts[k + 1][0] <= d) k++;
      if (k < 0) return null; if (step || k === pts.length - 1) return pts[k][1];
      var a = Date.parse(pts[k][0]), b = Date.parse(pts[k + 1][0]); return Math.round((pts[k][1] + (pts[k + 1][1] - pts[k][1]) * (Date.parse(d) - a) / (b - a)) * 10) / 10;
    });
  }
  function use(q) { var d = new Date(Date.UTC(+q.slice(0, 4), +q.slice(5, 7) + 2, 1)); d.setUTCDate(d.getUTCDate() + 75); return d.toISOString().slice(0, 10); }
  function rangeBounds(id, z) {
    var curY = Number(D.meta.latest_date.slice(0, 4));
    var f0 = S[id].flips[0][0];
    if (z === '20y') return [(curY - 19) + '-01-01', '2100-01-01'];
    if (z === '00') return ['2000-01-01', '2004-01-01'];
    if (z === '08') return ['2007-01-01', '2010-01-01'];
    if (z === 'new') return [(curY - 7) + '-01-01', '2100-01-01'];
    if (z === '3y') return [iso(D.d[0]), '2100-01-01'];
    if (z === '1y') return [iso(D.d[Math.max(0, D.d.length - 252)]), '2100-01-01'];
    return [f0, '2100-01-01'];
  }
  function buildBase(id, z, curTf) {
    var b = rangeBounds(id, z), ds, ys, mas, sts = null, sds = null, mapIdx = [], i;
    if (curTf === '1D') {
      var dd = D.d.map(iso);
      for (i = 0; i < dd.length; i++) if (dd[i] >= b[0] && dd[i] < b[1]) mapIdx.push(i);
      if (mapIdx.length < 10) { for (i = 0; i < dd.length; i++) mapIdx.push(i); }
      ds = mapIdx.map(function (k) { return dd[k]; });
      ys = mapIdx.map(function (k) { return D.c[k]; });
      mas = mapIdx.map(function (k) { return D.ma[k]; });
      sts = mapIdx.map(function (k) { return D.st[k]; });
      sds = mapIdx.map(function (k) { return D.sd[k]; });
      return { tf: '1D', d: ds, y: ys, ma: mas, st: sts, sd: sds, mapIdx: mapIdx, all: false };
    }
    var wd = D.wd.map(iso);
    if (curTf === '1M') {
      var seenM = {}, mIdx = [];
      for (i = 0; i < wd.length; i++) {
        if (wd[i] < b[0] || wd[i] >= b[1]) continue;
        seenM[wd[i].slice(0, 7)] = i;
      }
      Object.keys(seenM).sort().forEach(function (ym) { mIdx.push(seenM[ym]); });
      mapIdx = mIdx;
    } else {
      for (i = 0; i < wd.length; i++) if (wd[i] >= b[0] && wd[i] < b[1]) mapIdx.push(i);
    }
    ds = mapIdx.map(function (k) { return wd[k]; });
    ys = mapIdx.map(function (k) { return D.wc[k]; });
    mas = mapIdx.map(function (k) { return D.wm[k]; });
    return { tf: curTf, d: ds, y: ys, ma: mas, st: null, sd: null, mapIdx: mapIdx, all: z === 'all' || z === '20y' };
  }
  function buildMainChart(id, base, most) {
    var o = { d: base.d, y: base.y, lines: [], key: [], marks: [], shade: (id === 'temp' || id === 'simple2' || id === 'trend180') ? .1 : .5, shadeBands: 1, areaFill: 'var(--s4)', axis: 1, tag: 1, log: base.all || zoom === 'new' ? 1 : 0 };
    o.w = wAt(id, o.d);
    var n = o.d.length, f = S[id].flips, runs = [], a = null, i;
    function at(d) { for (var j = 0; j < n - 1 && o.d[j] < d;) j++; return j; }
    var cutw = o.shade;
    f.concat([['9999', 1]]).forEach(function (x) { if (x[1] < cutw && !a) a = x[0]; else if (x[1] >= cutw && a) { if (x[0] > o.d[0]) runs.push([a, x[0]]); a = null; } });
    o.runs = runs.length;
    runs.sort(function (p, q) { return Date.parse(q[1] > '9' ? '2100-01-01' : q[1]) - Date.parse(q[0]) - Date.parse(p[1] > '9' ? '2100-01-01' : p[1]) + Date.parse(p[0]); }).slice(0, most).sort().forEach(function (r) {
      if (r[0] >= o.d[0]) o.marks.push([at(r[0]), 0]); if (r[1] < '9') { i = at(r[1]); if (r[0] >= o.d[0] && i === at(r[0])) i = Math.min(n - 1, i + 1); o.marks.push([i, 1]); }
    });
    o.shown = Math.min(most, runs.length);
    if (cmp.ov.ma && base.ma) {
      o.lines.push([base.ma, 'var(--ma)', '6 4', 1.65]);
      var lastP = base.y[base.y.length - 1], lastM = base.ma[base.ma.length - 1];
      var maLbl = (lastP && lastM) ? '200일선 ' + Math.round(lastM).toLocaleString('ko-KR') + ' (' + sg((lastP / lastM - 1) * 100, 1) + '%)' : '200일선';
      o.key.push(['var(--ma)', maLbl, 'ds']);
    }
    if (cmp.ov.st && base.st && base.sd) {
      o.lines.push([base.st.map(function (v, k) { return base.sd[k] ? v : null; }), 'var(--gd)', '', 1.25]);
      o.lines.push([base.st.map(function (v, k) { return base.sd[k] ? null : v; }), 'var(--al)', '', 1.25]);
      o.key.push(['var(--gd)', '슈퍼트렌드(상승)'], ['var(--al)', '슈퍼트렌드(하락)']);
    }
    if (zoom === '20y' || zoom === 'all' || zoom === '00' || zoom === '08' || zoom === 'new') {
      o.rec = D.recession; o.ev = D.crash; o.evdrop = 1;
    }
    return o;
  }
  function buildSub(subId, base, isLast) {
    var sc = SUB_VAR[subId] || (HUE[subId] ? HUE[subId][0] : 'var(--s4)');
    var o = { d: base.d, axis: 1, lv: [], lines: [], fillZones: [], cap: IND[subId], capCol: sc, stroke: sc, nox: !isLast }, v, src, z;
    if (subId === 'pe') {
      src = D.pe.map(function (x) { var t = x[0] + '-28'; return [t > D.meta.latest_date ? D.meta.latest_date : t, Math.round(x[1] / x[2] * 10) / 10]; });
      v = src.map(function (x) { return x[1]; }); o.y = fill(o.d, src);
    } else if (subId === 'aaii_md') {
      src = D.yoy.map(function (x) { return [use(x[0]), x[1]]; });
      v = src.map(function (x) { return x[1]; }); o.y = fill(o.d, src, 1);
    } else {
      z = { fg25: ['fg', 'wf'], rsi: ['rsi', 'wr'], vol: ['vix', 'wv'], dd: ['dd', 'wx'] }[subId];
      var arr = base.tf === '1D' ? D[z[0]] : D[z[1]];
      o.y = base.mapIdx.map(function (k) { return arr[k]; });
      v = D[z[1]];
    }
    o.real = o.y;
    if (subId === 'dd') { o.lv = [[-10, '−10%', 'var(--zone-lo)']]; o.fillZones = [{ dir: 'below', val: -10, color: 'var(--zone-lo)', opacity: .26 }]; return o; }
    var cut = subId === 'pe' ? 50 : null, u = v.filter(function (x) { return x !== null && x !== undefined && (!cut || x <= cut); });
    if (u.length) {
      var avg = u.reduce(function (a, b) { return a + b; }, 0) / u.length, sd = Math.sqrt(u.reduce(function (a, b) { return a + (b - avg) * (b - avg); }, 0) / u.length), lo = Math.min.apply(0, u), hi = Math.max.apply(0, u);
      o.st = { avg: avg, sd: sd };
      if (base.all || subId === 'pe') {
        o.band = { avg: avg, sd: sd, name: BAND[subId], unit: subId === 'pe' ? '배' : subId === 'aaii_md' ? '%' : '', dp: subId === 'pe' ? 1 : 0 };
        o.range = subId === 'fg25' ? [0, 100] : [Math.max(lo - sd * .3, subId === 'vol' ? 5 : -1e9), Math.max(cut ? Math.min(cut, hi) : hi, avg + 2.6 * sd)];
        if (cut) o.y = o.y.map(function (x) { return x === null ? null : Math.min(x, o.range[1]); });
        if (base.all && base.tf === '1W' && (subId === 'rsi' || subId === 'fg25')) o.pick = subId === 'rsi' ? 4 : 2;
      } else if (subId === 'fg25') { o.range = [0, 100]; o.lv = [[75, '탐욕 75', 'var(--zone-hi)'], [25, '공포 25', 'var(--zone-ok)']]; o.fillZones = [{ dir: 'above', val: 75, color: 'var(--zone-hi)', opacity: .22 }, { dir: 'below', val: 25, color: 'var(--zone-ok)', opacity: .22 }]; o.ticks = [0, 25, 50, 75, 100]; }
      else if (subId === 'rsi') { o.range = [15, 90]; o.lv = [[70, '과열 70', 'var(--zone-hi)'], [30, '과매도 30', 'var(--zone-ok)']]; o.fillZones = [{ dir: 'above', val: 70, color: 'var(--zone-hi)', opacity: .22 }, { dir: 'below', val: 30, color: 'var(--zone-ok)', opacity: .22 }]; o.ticks = [30, 50, 70]; }
      else if (subId === 'vol') { o.lv = [[20, 'VIX 20', 'var(--zone-warn)'], [30, 'VIX 30', 'var(--zone-hi)'], [40, 'VIX 40', 'var(--zone-hi)']]; o.fillZones = [{ dir: 'above', val: 20, color: 'var(--zone-warn)', opacity: .18 }, { dir: 'above', val: 30, color: 'var(--zone-hi)', opacity: .24 }]; }
      else { o.lv = [[0, '0% 아래면 줄임', 'var(--zone-lo)']]; o.fillZones = [{ dir: 'below', val: 0, color: 'var(--zone-lo)', opacity: .22 }]; }
    }
    return o;
  }

  // ---------- 첫 화면 ----------
  function ratio(w) { return '<span class="rt"><b>' + wl(w) + '</b>' + bar(w) + '</span>'; }
  function cagr20(s) { var y = y20(s.id); return y ? y.c : s.late_cagr; }
  function mdd20(s) { var y = y20(s.id); return y ? y.m : s.late_mdd; }
  function yr20(s) { var y = y20(s.id); return y && Number(y.from) > 2007 ? y.from + '년부터' : '20년'; }
  function big(s) {
    return '<span class="bg"><span>CAGR <u>' + yr20(s) + ' 연평균</u><b>' + pc(cagr20(s)) + '</b></span><span>5년수익 <u>최근 5년</u><b class="r5" data-r5="' + s.id + '">' + r5Txt(s.id) + '</b></span><span>MDD <u>' + yr20(s) + ' 최대낙폭</u><b class="n">' + pc(mdd20(s), 0) + '</b></span></span>';
  }
  function aria(s) { return 'aria-label="' + s.name + ' 자세히 보기. ' + yr20(s) + ' CAGR ' + pc(cagr20(s)) + ', 5년수익 ' + r5Txt(s.id) + ', MDD ' + pc(mdd20(s), 0) + ', 오늘 ' + wl(s.w) + '"'; }
  function seg() { return '<div class="ibh-seg" role="group" aria-label="지수 고르기">' + ['ndx', 'spx'].map(function (k) { return '<button type="button" data-ix="' + k + '" aria-pressed="' + (k === idx) + '">' + esc(IX[k]) + '</button>'; }).join('') + '</div>'; }
  function grid() {
    var late = (Date.now() - Date.parse(D.meta.latest_date + 'T21:00:00Z')) / 864e5 > 5;
    box.className = 'ibd';
    var own = { temp: 1, temp_b: 1 };
    box.innerHTML =
      '<header class="ibd-hero">' +
        '<div class="ibd-ht">' +
          '<h1>미국증시 투자전략</h1>' +
          '<p>' + md(D.meta.latest_date) + ' 마감 · 핵심전략과 기본전략이 오늘 무엇을 들고 있는지 봅니다' + (late ? ' (갱신 지연 중)' : '') + '</p>' +
          (C4 ? coreToday() : '') +
        '</div>' +
        '<div class="ibd-hr">' +
          '<span class="ky"><b>오늘의 비율</b><i></i>주식(' + ETF[idx] + ')<i class="bd"></i>현금(SGOV)</span>' +
          seg() +
        '</div>' +
      '</header>' +
      '<div class="ibd-sec-lbl"><span class="dot-gold"></span><b>핵심전략</b><em>' + (C4 ? md(C4.as_of) + ' 종가 신호 · ' + C4.since + '년부터 20년 · QLD는 나스닥100의 하루 움직임을 2배로 따르는 상품' : '') + '</em></div>' +
      (C4 ? '<div class="ibd-h core">' + coreCards() + '</div>' : '<p class="ibh-c">핵심전략 값을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</p>') +
      '<div class="ibd-sec-lbl"><span class="dot-blue"></span><b>기본전략</b><em>공포탐욕 · 200일선 · 고점 대비 하락 · RSI</em></div>' +
      '<div class="ibd-h">' + BASIC4.map(function (id) {
        var s = S[id]; if (!s) return '';
        return '<a class="k basic" data-s="' + id + '" href="/strategy/' + URL_[id] + '/" ' + aria(s) + '><h2>' + ico(id) + '<span>' + s.name + '</span></h2><span class="ar" aria-hidden="true">↗</span><p>' + RULE1(id) + '</p>' + ratio(s.w) + '<span class="v" data-v="' + id + '"></span>' + big(s) + '</a>';
      }).join('') + '</div>' +
      '<div class="ibd-bh-bar" id="ibBhBar"></div>' +
      '<section class="ibd-bh-box" id="ibBhBox" aria-label="바이앤홀드 비교 차트"></section>' +
      '<div class="ibd-k"><span>핵심전략은 QLD·QQQ·SGOV만 씁니다(신호 다음 날 종가, 비용 0.1%, 배당 포함, 세전). 기본전략 값은 배당 제외. 과거 결과이며 앞으로의 수익을 보장하지 않습니다.</span><span>다른 전략 ' + MORE.concat(TOP4).filter(function (id) { return !!S[id]; }).map(function (id) { return '<a href="/strategy/' + URL_[id] + '/">' + S[id].name + '</a>'; }).join(' · ') + '</span></div>';
    paint();
    simLoad();
    renderBhSection();
  }
  function paint() {
    var small = innerWidth < 760;
    Array.prototype.forEach.call(box.querySelectorAll('[data-v]'), function (el) {
      var id = el.getAttribute('data-v'), o, v; if (!el.clientWidth) return;
      if (isSig(id)) { o = signal(id, '2007', '2100', isTop4(id) ? 5 : 10); o.sw = small ? 1.05 : 1.25; o.tag = 0; o.yr = 0; o.nox = 1; }
      else { o = spec(id, small ? 250 : 756); o.sw = small ? 1.0 : 1.15; o.yr = 0; o.nox = 1; o.lvLbl = 1; }
      if (isSig(id)) {
        // V1.18: 홈 전략 카드 스파크라인 내 플로팅 배지 제거(선·화살표 겹침 방지)
        o.badge = '';
      } else {
        v = id === 'pe' ? D.pe_now || Math.round(D.pe[D.pe.length - 1][1] / D.pe[D.pe.length - 1][2] * 10) / 10 : o.y[o.y.length - 1];
        o.badge = v >= 1000 ? n0(v) : String(v).replace('-', '−') + (id === 'pe' ? '배' : id === 'dd' ? '%' : '');
        o.badgeIn = 1;
      }
      o.pr = 6;
      plot(el, o);
    });
  }
  function n0(v) { return Math.round(v).toLocaleString('ko-KR'); }

  // ---------- 크게 보기 ----------
  function rows(r) { return r.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join(''); }
  function limits(s) {
    var own = isSig(s.id), r = [];
    if (own && !isTop4(s.id)) r.push(['약점', s.id === 'temp' ? '2020년처럼 빠른 폭락은 못 피함' : idx === 'ndx' ? '2020년 −28%, 2025년 −23%는 겪음' : '2020년 −34%는 겪음']);
    if (s.from === '1991') r.push(['2011년 이후', pc(s.late_cagr) + (own ? ' (여덟 전략 중 ' + rank(s.id, 'late') + ')' : '') + ', 그냥 보유 ' + pc(D.hold.late_cagr)]);
    if (G5[s.id]) r.push(['안전장치의 대가', '2011년 이후 수익은 안전장치 때문에 연 ' + (idx === 'ndx' ? '1~2' : '2~4') + '%p 낮아짐']);
    r.push([s.from + '년부터 그냥 보유', pc(s.hold_cagr) + ', MDD ' + pc(s.hold_mdd, 0)]);
    return rows(r);
  }
  function more(s) {
    var f = s.flips.slice(1).slice(-2).reverse().map(function (x) { return dot(x[0]) + ' ' + wl(x[1]); }).join(', '), r = [['줄이는 속도', s.speed.indexOf('5거래일') === 7 ? '5거래일 이어질 때' : s.speed], ['최근 변경', f || '없음'], ['평균 주식 비중', s.stock_avg + '%']];
    if (s.moves_done) r.push(['채권으로 옮긴 횟수', s.moves_done + '번 중 ' + s.moves_won + '번 더 싸게 되삼']);
    return rows(r);
  }
  function lampPanel(s) {
    if (s.id === 'temp_b') {
      var v = D.votes;
      var q = [['중기 추세', '50일선이 200일선보다 ' + Math.abs(v.gap50).toFixed(1) + '% ' + (v.gap50 < 0 ? '아래' : '위')], ['1년 수익', '지수 ' + pc(v.r12) + ', 국채 ' + pc(v.t12)], ['신용', '회사채 금리차 3년 중 ' + v.credit + '점(75부터 나쁨)'], ['과매도', '60일 안 RSI 최저 ' + v.low60 + '(30 이하면 좋음)']];
      return '<div class="ibd-l3 l4">' + q.map(function (x, i) { return '<div><b><i' + (v.on[i] ? '' : ' class="r"') + '></i>' + x[0] + ' ' + (v.on[i] ? '좋음' : '나쁨') + '</b>' + x[1] + '</div>'; }).join('') + '</div>';
    }
    return '';
  }
  function why(s) {
    var l = D.lamps, n;
    // temp now uses active level rule description below
    if (s.id === 'temp_b') { n = D.votes.on.filter(Boolean).length; return '네 신호 중 좋은 신호 ' + n + '개' + (Math.abs([0, .4, .7, 1, 1][n] - s.w) < .01 ? '예요.' : '. 5거래일 이어지면 비율을 줄여요.'); }
    var v = s.levels.filter(function (x) { return Math.abs(x.w - s.w) < .01; })[0]; return v ? v.when : '';
  }
  function initCmp(id) {
    if (cmp._page === id) return;
    cmp._page = id;
    cmp.ov = { ma: id !== 'supertrend', st: id === 'supertrend' };
    cmp.sub = IND[id] ? [id] : [];
  }
  function zooms(id) {
    var base = isSig(id)
      ? [['1y', '1년'], ['3y', '3년'], ['new', '7년'], ['08', '2007~09'], ['20y', '20년'], ['all', '전체']]
      : [['1y', '1년'], ['3y', '3년'], ['new', '7년'], ['20y', '20년'], ['all', '전체']];
    return base.concat(id === 'pe' ? [['one', 'PER 밴드']] : id === 'aaii_md' ? [['one', '대출 잔고']] : []);
  }
  function cmpBarHtml() {
    var ovChips = [['ma', '200일선'], ['st', '슈퍼트렌드(1D)']].map(function (x) {
      var on = !!cmp.ov[x[0]];
      return '<button type="button" class="ibd-chip" data-ov="' + x[0] + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '+ ') + x[1] + '</button>';
    }).join('');
    var subChips = SUB_LIST.map(function (x) {
      var on = cmp.sub.indexOf(x[0]) >= 0;
      return '<button type="button" class="ibd-chip" data-sub="' + x[0] + '" aria-pressed="' + on + '" style="--cc:' + HUE[x[0]][0] + '">' + (on ? '✓ ' : '+ ') + x[1] + '</button>';
    }).join('');
    return '<div class="ibd-cmp" role="group" aria-label="지표 함께 비교"><b>지표 비교</b>' + ovChips + '<span class="sep" aria-hidden="true"></span>' + subChips + '</div>';
  }

  // ---------- 개별 전략 실행형 UX 3단 스트립 (행동배지·신호등/문턱·계좌배분) ----------
  function calcTech() {
    var c = D.c || [], n = c.length;
    if (!n) return { close: 0, ma50: 0, ma180: 0, ma200: 0, rsi3: 50, rsi10: 50, rsi14: 50, wr5: -50, dd: 0, fg: 50 };
    function sma(p) {
      if (n < p) return c[n - 1];
      var s = 0; for (var i = n - p; i < n; i++) s += c[i];
      return s / p;
    }
    function calcRsi(p) {
      if (n <= p) return 50;
      var ag = 0, al = 0;
      for (var i = 1; i <= p; i++) { var df = c[i] - c[i - 1]; if (df > 0) ag += df; else al -= df; }
      ag /= p; al /= p;
      for (var j = p + 1; j < n; j++) {
        var d2 = c[j] - c[j - 1];
        ag = (ag * (p - 1) + (d2 > 0 ? d2 : 0)) / p;
        al = (al * (p - 1) + (d2 < 0 ? -d2 : 0)) / p;
      }
      return al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    var close = c[n - 1];
    var ma50 = sma(50), ma180 = sma(180);
    var ma200 = (D.ma && D.ma.length && D.ma[D.ma.length - 1]) ? D.ma[D.ma.length - 1] : sma(200);
    var rsi3 = calcRsi(3), rsi10 = calcRsi(10);
    var rsi14 = (D.rsi && D.rsi.length) ? D.rsi[D.rsi.length - 1] : calcRsi(14);
    var hi5 = close, lo5 = close;
    for (var k = Math.max(0, n - 5); k < n; k++) { if (c[k] > hi5) hi5 = c[k]; if (c[k] < lo5) lo5 = c[k]; }
    var wr5 = hi5 === lo5 ? -50 : ((hi5 - close) / (hi5 - lo5)) * -100;
    var dd = (D.dd && D.dd.length) ? D.dd[D.dd.length - 1] : 0;
    var fg = (D.fg && D.fg.length) ? D.fg[D.fg.length - 1] : 50;
    return { close: close, ma50: ma50, ma180: ma180, ma200: ma200, rsi3: rsi3, rsi10: rsi10, rsi14: rsi14, wr5: wr5, dd: dd, fg: fg };
  }
  function daysBetween(d1, d2) {
    if (!d1 || !d2) return 0;
    var t1 = Date.parse(d1), t2 = Date.parse(d2);
    if (!isFinite(t1) || !isFinite(t2)) return 0;
    return Math.max(0, Math.round((t2 - t1) / 86400000));
  }
  function triggerReason(id, curP, prevP) {
    var up = prevP === null ? curP >= 50 : curP > prevP;
    if (id === 'temp') return curP === 100 ? '200일선 상향 돌파·추세 유지' : curP >= 50 ? 'RSI(10) 과열 감속 비중 조절' : '200일선 이탈 · 현금으로 전환';
    if (id === 'gear3') return curP === 100 ? '180일선 돌파 또는 RSI(3)<10 반등' : curP === 50 ? (up ? '50일선 회복 · 중립 기어 전환' : '180일선 이탈 · 50일선 방어 유지') : '50일선 이탈 · 현금 대피';
    if (id === 'simple2') return curP === 100 ? '180일선 돌파 또는 RSI(3)<10 반등' : '180일선 이탈 · 현금 전액 대피';
    if (id === 'trend180') return curP === 100 ? '180일선 돌파 또는 WR(5)<-85 반등' : '180일선 이탈 · 현금으로 전환';
    if (id === 'fg25') return up ? '공포 구간 진입 · 매수 확대' : '탐욕 과열 또는 추세 약화 축소';
    if (id === 'ma200') return curP === 100 ? '200일선 상회 · 전액 보유' : '200일선 하회 · 비중 축소';
    if (id === 'dd') return up ? '고점 대비 낙폭 확대 · 분할 매수' : '반등 회복 또는 하락추세 방어';
    if (id === 'rsi') return up ? 'RSI 과매도 반등 · 매수 전환' : 'RSI 과열 또는 추세 이탈 축소';
    return up ? '매수 조건 충족' : '방어 조건 충족';
  }
  function signalsAndThreshold(s, T) {
    var cl = T.close, chips = [], nextTxt = '';
    function pct(v, ref) { return ref ? ((v / ref - 1) * 100) : 0; }
    function pStr(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + '%'; }
    function cChip(label, val, state) {
      return '<span class="sg-chip ' + state + '"><i></i><b>' + label + '</b> ' + val + '</span>';
    }
    var g200 = pct(cl, T.ma200), g180 = pct(cl, T.ma180), g50 = pct(cl, T.ma50);

    if (s.id === 'temp') {
      chips.push(cChip('200일선', n0(T.ma200) + ' (' + pStr(g200) + ')', g200 >= 0 ? 'on' : 'off'));
      chips.push(cChip('RSI(10)', T.rsi10.toFixed(1), T.rsi10 >= 78 ? 'warn' : 'on'));
      chips.push(cChip('쉴 때', '현금(SGOV)', 'neu'));
      if (g200 < 0) nextTxt = '다음 전환 문턱: <b>' + n0(T.ma200) + ' 돌파</b> 시 주식 100% 복귀 (<b>' + pStr(-g200) + '</b> 남음)';
      else nextTxt = '다음 전환 문턱: <b>' + n0(T.ma200) + ' 이탈</b> 시 현금으로 전환 (<b>' + pStr(g200) + '</b> 여유) · RSI(10) 78↑ 과열 감속';
    } else if (s.id === 'gear3') {
      chips.push(cChip('180일선', n0(T.ma180) + ' (' + pStr(g180) + ')', g180 >= 0 ? 'on' : 'off'));
      chips.push(cChip('50일선', n0(T.ma50) + ' (' + pStr(g50) + ')', g50 >= 0 ? 'on' : 'off'));
      chips.push(cChip('RSI(3)', T.rsi3.toFixed(1), T.rsi3 < 10 ? 'warn' : 'neu'));
      if (g180 < 0 && g50 >= 0) {
        nextTxt = '다음 전환 문턱: <b>' + n0(T.ma180) + ' 돌파</b> 시 주식 100% 복귀 (<b>' + pStr(-g180) + '</b> 남음) · <b>' + n0(T.ma50) + ' 이탈</b> 시 채권 100% (<b>' + pStr(g50) + '</b> 여유)';
      } else if (g180 >= 0) {
        nextTxt = '다음 전환 문턱: <b>' + n0(T.ma180) + ' 이탈</b> 시 50:50 중립 감속 (<b>' + pStr(g180) + '</b> 여유)';
      } else {
        nextTxt = '다음 전환 문턱: <b>' + n0(T.ma50) + ' 돌파</b> 시 50:50 진입 (<b>' + pStr(-g50) + '</b> 남음) · 또는 RSI(3)&lt;10 단기 반등';
      }
    } else if (s.id === 'simple2') {
      chips.push(cChip('180일선', n0(T.ma180) + ' (' + pStr(g180) + ')', g180 >= 0 ? 'on' : 'off'));
      chips.push(cChip('RSI(3)', T.rsi3.toFixed(1), T.rsi3 < 10 ? 'warn' : 'neu'));
      if (g180 < 0) nextTxt = '다음 전환 문턱: <b>' + n0(T.ma180) + ' 돌파</b> 시 주식 100% 복귀 (<b>' + pStr(-g180) + '</b> 남음) · 또는 RSI(3)&lt;10 15일 반등';
      else nextTxt = '다음 전환 문턱: <b>' + n0(T.ma180) + ' 이탈</b> 시 현금 100% 대피 (<b>' + pStr(g180) + '</b> 여유)';
    } else if (s.id === 'trend180') {
      chips.push(cChip('180일선', n0(T.ma180) + ' (' + pStr(g180) + ')', g180 >= 0 ? 'on' : 'off'));
      chips.push(cChip('WR(5)', T.wr5.toFixed(1), T.wr5 < -85 ? 'warn' : 'neu'));
      if (g180 < 0) nextTxt = '다음 전환 문턱: <b>' + n0(T.ma180) + ' 돌파</b> 시 주식 100% 복귀 (<b>' + pStr(-g180) + '</b> 남음) · 또는 WR(5)&lt;−85 단기 반등';
      else nextTxt = '다음 전환 문턱: <b>' + n0(T.ma180) + ' 이탈</b> 시 현금으로 전환 (<b>' + pStr(g180) + '</b> 여유)';
    } else if (s.id === 'fg25') {
      chips.push(cChip('공포탐욕', String(Math.round(T.fg)) + '점', T.fg <= 25 ? 'on' : T.fg >= 75 ? 'off' : 'neu'));
      chips.push(cChip('200일선', n0(T.ma200) + ' (' + pStr(g200) + ')', g200 >= 0 ? 'on' : 'off'));
      nextTxt = '다음 전환 문턱: 공포탐욕 <b>25 이하</b> 주식 100% · <b>75 이상</b> 비중 축소 (현재 ' + Math.round(T.fg) + '점)';
    } else if (s.id === 'ma200') {
      chips.push(cChip('200일선', n0(T.ma200) + ' (' + pStr(g200) + ')', g200 >= 0 ? 'on' : 'off'));
      nextTxt = g200 < 0 ? ('다음 전환 문턱: <b>' + n0(T.ma200) + ' 돌파</b> 시 주식 100% 복귀 (<b>' + pStr(-g200) + '</b> 남음)') : ('다음 전환 문턱: <b>' + n0(T.ma200) + ' 이탈</b> 시 비중 축소 (<b>' + pStr(g200) + '</b> 여유)');
    } else if (s.id === 'dd') {
      chips.push(cChip('고점 대비', pStr(T.dd), T.dd <= -10 ? 'on' : 'neu'));
      chips.push(cChip('200일선', n0(T.ma200) + ' (' + pStr(g200) + ')', g200 >= 0 ? 'on' : 'off'));
      nextTxt = '다음 전환 문턱: 고점 대비 <b>−10% 이하</b> 매수 구간 (현재 ' + pStr(T.dd) + ')';
    } else {
      chips.push(cChip('RSI(14)', T.rsi14.toFixed(1), T.rsi14 <= 30 ? 'on' : T.rsi14 >= 70 ? 'off' : 'neu'));
      chips.push(cChip('200일선', n0(T.ma200) + ' (' + pStr(g200) + ')', g200 >= 0 ? 'on' : 'off'));
      nextTxt = '다음 전환 문턱: RSI(14) <b>30 이하</b> 매수 · <b>70 이상</b> 비중 축소 (현재 ' + T.rsi14.toFixed(1) + ')';
    }
    return { chips: chips.join(''), nextTxt: nextTxt };
  }
  function allocAndFlipsHtml(s) {
    var eqPct = Math.round((s.w || 0) * 100);
    var bdPct = Math.max(0, 100 - eqPct);
    var useIef = false;
    var eqTicker = idx === 'spx' ? 'SPY' : 'QQQ';
    var iefPct = useIef ? bdPct : 0;
    var sgovPct = useIef ? 0 : bdPct;
    var eqMan = Math.round(1000 * eqPct / 100);
    var bdMan = 1000 - eqMan;
    var T = calcTech();
    var sigInfo = signalsAndThreshold(s, T);

    var fl = Array.isArray(s.flips) ? s.flips : [];
    var ld = D.meta.latest_date;
    var lastFlip = fl.length ? fl[fl.length - 1] : null;

    // Recent flips (last 3 transitions, newest first, compact)
    var rows = [];
    for (var i = fl.length - 1; i >= 0 && rows.length < 3; i--) {
      var cur = fl[i];
      var prev = i > 0 ? fl[i - 1] : null;
      var curP = Math.round((cur[1] || 0) * 100);
      var prevP = prev ? Math.round((prev[1] || 0) * 100) : null;
      var dirCls = 'hold', dirTxt = '비중 유지';
      if (prevP !== null) {
        if (curP > prevP) { dirCls = 'up'; dirTxt = curP === 100 ? '▲ 전액 매수' : '▲ 주식 확대'; }
        else if (curP < prevP) { dirCls = 'dn'; dirTxt = curP === 0 ? '▼ 전액 방어' : '▼ 비중 축소'; }
      } else {
        dirCls = curP >= 50 ? 'up' : 'dn';
        dirTxt = curP >= 50 ? '▲ 매수 구간' : '▼ 방어 구간';
      }
      var dt = String(cur[0] || '').slice(2).replace(/-/g, '.');
      var transition = prevP !== null ? ('주식 ' + prevP + '%→<b>' + curP + '%</b>') : ('주식 <b>' + curP + '%</b>');
      var reason = triggerReason(s.id, curP, prevP);
      rows.push('<li><span class="dt">' + dt + '</span><span class="tg ' + dirCls + '">' + dirTxt + '</span><span class="tr">' + transition + '</span><span class="rs">' + reason + '</span></li>');
    }
    var lastDt = lastFlip ? String(lastFlip[0]).slice(2).replace(/-/g, '.') : md(ld);
    var flipsBody = rows.length
      ? '<ul class="fl-list">' + rows.join('') + '</ul>'
      : '<p class="fl-empty">최근 비중 변동 이력이 없습니다. 현재 배분을 유지합니다.</p>';

    // ③ 1,000만원 배분 & 체감 비교 1줄
    var etfLine = useIef ? '오늘 배분 예시: <b>' + eqTicker + ' ' + eqPct + '%</b> + <b>IEF(중기채) ' + iefPct + '%</b> · 종가 확인 후 다음 거래일 리밸런싱' : '오늘 배분 예시: <b>' + eqTicker + ' ' + eqPct + '%</b> + <b>SGOV(단기채) ' + sgovPct + '%</b> · 종가 확인 후 다음 거래일 리밸런싱';
    var h20 = isTop4(s.id) ? { c: s.hold_cagr, m: s.hold_mdd } : (y20('hold') || { c: D.hold.late_cagr, m: D.hold.late_mdd });
    var bhMdd = Math.round(h20.m), bhCagr = Number(h20.c).toFixed(1);
    var sMdd = Math.round(mdd20(s));
    var sCagr = cagr20(s).toFixed(1);
    var feelLine = '1,000만 원 20년 투자 시 이 전략(연 <b>' + sCagr + '%</b> · MDD <b>' + String(sMdd).replace('-', '−') + '%</b>) vs ' + (isTop4(s.id) ? ETF[idx] : IX[idx]) + ' 그냥 보유(연 ' + bhCagr + '% · MDD ' + String(bhMdd).replace('-', '−') + '%)';

    return '<div class="ibd-exec" aria-label="오늘의 실행 가이드">' +
      '<div class="ibd-sig-strip">' +
        '<div class="sg-chips">' + sigInfo.chips + '</div>' +
        '<p class="sg-next">' + sigInfo.nextTxt + '</p>' +
      '</div>' +
      '<div class="ibd-alloc">' +
        '<div class="al-card">' +
          '<div class="al-hd"><b>내 계좌 배분 실행 가이드</b><span>' + md(ld) + ' 종가 기준</span></div>' +
          '<div class="al-split">' +
            '<div class="al-box eq"><span>주식 (' + eqTicker + ')</span><b>' + eqPct + '%</b><em>1,000만원 → ' + eqMan.toLocaleString('ko-KR') + '만원</em></div>' +
            '<div class="al-box bd"><span>' + (useIef ? '중기채·방패 (IEF·SGOV)' : '단기채 (SGOV·SHY)') + '</span><b>' + bdPct + '%</b><em>1,000만원 → ' + bdMan.toLocaleString('ko-KR') + '만원</em></div>' +
          '</div>' +
          '<div class="al-bar" aria-hidden="true"><i class="eq" style="width:' + eqPct + '%"></i><i class="bd" style="width:' + bdPct + '%"></i></div>' +
          '<p class="al-msg">' + etfLine + '</p>' +
          '<p class="al-feel">' + feelLine + '</p>' +
        '</div>' +
        '<div class="al-card">' +
          '<div class="al-hd"><b>최근 비중 변동 이력</b><span>마지막 전환 ' + lastDt + '</span></div>' +
          flipsBody +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function detail() {
    var id = page;
    initCmp(id);
    var s = S[id], own = isSig(id), rule = s.rule;
    var note = (isTop4(id) ? '신호 다음 거래일 종가에 거래, 비용 0.1%, 배당 포함, 세금은 빼고 계산. 2027-01-02에 바로잡은 값(전에는 신호 당일 종가 기준)이고, 쉴 때는 현금(SGOV). ' : '신호 다음 거래일 종가에 거래, 비용 0.1%, 세금과 배당은 빼고 계산. ') + '1999년 전 QQQ와 2020년 전 SGOV는 지수와 3개월 국채 금리로 대신 계산. ' + (NOTE[id] || '') + (G5[id] ? GUARD : '') + ' 과거 자료를 보고 고른 규칙이라 앞으로도 같은 결과가 나온다는 뜻은 아닙니다.';
    if (!zooms(id).some(function (z) { return z[0] === zoom; })) zoom = zooms(id)[0][0];
    if (!tf) tf = (zoom === '3y' || zoom === '1y') ? '1D' : '1W';
    box.className = 'ibd big' + (cmp.sub.length ? ' two' : '');
    if (isTop4(id)) {
      var ONE_LINE_T4 = {
        temp: '200일선과 RSI 과열 감속으로 지키는 ' + (idx === 'spx' ? 'S&P 500' : '나스닥') + ' 1배 핵심',
        gear3: '180·50일선으로 100%·50%·0% 3단 조절하는 균형 전략',
        simple2: '180일선과 단기 과매도만 보는 초간단 2단 스위치',
        trend180: '180일선 추세와 급락 반등만 보는 전략'
      };
      var flT = Array.isArray(s.flips) ? s.flips : [], ldT = D.meta.latest_date, lfT = flT.length ? flT[flT.length - 1] : null;
      var isChgT = !!(lfT && lfT[0] === ldT), dpT = lfT ? daysBetween(lfT[0], ldT) : 0;
      var actPillT = isChgT
        ? '<span class="act-pill chg">⚡ 오늘 비중 변경</span>'
        : '<span class="act-pill hold">✓ 유지 중 · D+' + dpT + '일 (오늘 매매 없음)</span>';
      var toneT = s.w >= 0.9 ? 'up' : (s.w > 0.1 ? 'gd' : 'dn');
      var cagr10Val = (s.cagr10 != null ? Number(s.cagr10).toFixed(1) : Number(s.cagr || 0).toFixed(1));
      var mdd10Val = (s.mdd10 != null ? Number(s.mdd10).toFixed(1) : Number(s.mdd || 0).toFixed(1));
      var perYrVal = (s.per_year != null ? Number(s.per_year).toFixed(1) : '0.0');

      var swCardsT = s.levels.map(function (l) {
        var isAct = Math.abs(l.w - s.w) < 0.01;
        var lTone = l.w >= 0.9 ? 'up' : (l.w > 0.1 ? 'gd' : 'dn');
        var stageNm = l.w >= 0.9 ? '공격 국면' : (l.w > 0.1 ? '완충 국면' : '대피 국면');
        var dotCol = lTone === 'up' ? '#22c55e' : (lTone === 'gd' ? '#f59e0b' : '#ef4444');
        return '<div class="ibd-sw-card tone-' + lTone + (isAct ? ' is-now' : '') + '">' +
          '<div class="ibd-sw-top"><span class="ibd-sw-st"><i style="background:' + dotCol + '"></i>' + stageNm + '</span>' +
          (isAct ? '<span class="ibd-now-b">현재 국면</span>' : '') + '</div>' +
          '<div class="ibd-sw-al">' + wl(l.w) + '</div>' +
          '<div class="ibd-sw-cd">' + l.when + '</div>' +
        '</div>';
      }).join('');

      var myCagr = Number(s.cagr || 0), bmCagr = Number(s.hold_cagr);
      var maxCagr = Math.max(myCagr, bmCagr, 1);
      var myCagrW = Math.max(14, Math.round(myCagr / maxCagr * 100));
      var bmCagrW = Math.max(14, Math.round(bmCagr / maxCagr * 100));
      var cagrDiff = (myCagr - bmCagr).toFixed(1);

      var myMddA = Math.abs(Number(s.mdd || 0)), bmMddA = Math.abs(Number(s.hold_mdd));
      var maxMddA = Math.max(myMddA, bmMddA, 1);
      var myMddW = Math.max(10, Math.round(myMddA / maxMddA * 100));
      var bmMddW = Math.max(10, Math.round(bmMddA / maxMddA * 100));
      var mddSaveT = Math.max(0, bmMddA - myMddA).toFixed(1);

      box.innerHTML = '<div class="ibd-top"><a class="bk" href="/" data-back>← 전략 모두 보기</a>' + seg() + '</div>' +
        '<section class="ibd-e ibd-t4-hero' + (own ? ' my' : '') + '" ' + hue(id) + ' aria-label="' + s.name + '">' +
          '<div class="ibd-t4-htop"><h1>' + ico(id) + '<span>' + s.name + '</span></h1>' + actPillT + '</div>' +
          '<p class="ibd-t4-one">' + (ONE_LINE_T4[id] || '') + '</p>' +
          '<p class="ibd-old">예전 핵심전략입니다. 지금 핵심전략은 ' + coreLinks() + '</p>' +
          '<div class="ibd-t4-kpi3">' +
            '<div class="ibd-t4-chip"><span>10년 연 수익률</span><b class="up">연 ' + cagr10Val + '%</b></div>' +
            '<div class="ibd-t4-chip"><span>10년 최대낙폭(MDD)</span><b class="gd">' + mdd10Val + '%</b></div>' +
            '<div class="ibd-t4-chip"><span>연 평균 전환</span><b>연 ' + perYrVal + '회</b></div>' +
          '</div>' +
          '<div class="ibd-t4-act tone-' + toneT + '">' +
            '<div class="ibd-t4-act-l"><small>오늘 권장 비중 (' + D.meta.latest_date + ' 기준)</small><div class="ibd-t4-act-v">' + wl(s.w) + '</div><p class="ibd-t4-act-w">' + why(s) + '</p></div>' +
            '<div class="ibd-t4-act-r">' + bar(s.w) + '<span class="ibd-t4-act-n">신호 다음 거래일(T+1) 종가 리밸런싱 기준</span></div>' +
          '</div>' +
        '</section>' +

        '<section class="ibd-e ibd-t4-how" ' + hue(id) + ' aria-label="운용 방법">' +
          '<div class="ibd-t4-shd"><h2>이렇게 운용하세요</h2><span>종가 기준 · 조건 충족 시에만 전환</span></div>' +
          '<div class="ibd-sw-grid cols-' + Math.min(3, s.levels.length) + '">' + swCardsT + '</div>' +
          '<div class="ibd-t4-steps">' +
            '<div class="ibd-t4-step"><i>1</i><div><b>장 마감 후 확인</b><span>오늘 주식·채권 목표 비중 10초 체크</span></div></div>' +
            '<div class="ibd-t4-step"><i>2</i><div><b>전환 시에만 매매</b><span>비중이 바뀔 때만 다음날 종가로 조절</span></div></div>' +
            '<div class="ibd-t4-step"><i>3</i><div><b>유지 중엔 보유</b><span>유지 표시 기간엔 매매 없이 그대로 보유</span></div></div>' +
          '</div>' +
        '</section>' +

        '<section class="ibd-e ibd-t4-vs" ' + hue(id) + ' aria-label="단순보유 비교">' +
          '<div class="ibd-t4-shd"><h2>그냥 들고 있었으면 vs 이 전략대로 했다면</h2><span>' + (s.from || '2007') + '년~ 실데이터</span></div>' +
          '<div class="ibd-vs-grid">' +
            '<div class="ibd-vs-box"><div class="ibd-vs-t">장기 연복리 수익률 <b>(' + (Number(cagrDiff) >= 0 ? '+' : '') + cagrDiff + '%p)</b></div>' +
              '<div class="ibd-bar-r"><span>' + s.name + '</span><div class="ibd-trk"><i class="f-win" style="width:' + myCagrW + '%"></i></div><b>연 ' + myCagr.toFixed(1) + '%</b></div>' +
              '<div class="ibd-bar-r"><span>단순보유</span><div class="ibd-trk"><i class="f-bm" style="width:' + bmCagrW + '%"></i></div><b>연 ' + bmCagr.toFixed(1) + '%</b></div>' +
            '</div>' +
            '<div class="ibd-vs-box"><div class="ibd-vs-t">폭락장 최대낙폭(MDD) <b>(' + mddSaveT + '%p 방어)</b></div>' +
              '<div class="ibd-bar-r"><span>' + s.name + '</span><div class="ibd-trk"><i class="f-sf" style="width:' + myMddW + '%"></i></div><b>' + Number(s.mdd || 0).toFixed(1) + '%</b></div>' +
              '<div class="ibd-bar-r"><span>단순보유</span><div class="ibd-trk"><i class="f-rk" style="width:' + bmMddW + '%"></i></div><b>-' + bmMddA.toFixed(1) + '%</b></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="ibd-e' + (own ? ' my' : '') + '" ' + hue(id) + ' aria-label="' + s.name + ' 시그널 차트">' +
          '<div class="ibd-t4-shd"><h2>BUY · SELL 전환 시그널 차트</h2><span>' + esc(IX[idx]) + ' 실데이터</span></div>' +
          '<div class="cp"><span class="rd"></span><div class="ctrl"><span class="tf" role="group" aria-label="봉 주기">' +
          ['1D', '1W', '1M'].map(function (t) { return '<button type="button" data-tf="' + t + '" aria-pressed="' + (t === tf) + '">' + t + '</button>'; }).join('') +
          '</span><span class="zm" role="group" aria-label="기간 고르기">' +
          zooms(id).map(function (z) { return '<button type="button" data-z="' + z[0] + '" aria-pressed="' + (z[0] === zoom) + '">' + z[1] + '</button>'; }).join('') +
          '</span></div></div>' +
          cmpBarHtml() +
          '<div class="ibd-ch"></div><div class="ibd-subs"></div><div class="lg"></div><p class="bn"></p>' +
        '</section>' +

        '<details class="ibd-t4-acc">' +
          '<summary>상세 규칙 · 최근 전환 이력 · 백테스트 기준 보기</summary>' +
          '<div class="ibd-t4-acc-b">' +
            allocAndFlipsHtml(s) +
            '<div class="ds">' + lampPanel(s) + '<div class="inf"><dl class="fx">' + limits(s) + '</dl></div><div class="ft"><p>' + rule + '</p><dl class="fx">' + more(s) + '</dl><p>' + note + '</p>' + (GO[id] ? '<a class="go" href="' + GO[id][0] + '">' + GO[id][1] + '</a>' : '') + '</div></div>' +
          '</div>' +
        '</details>' +
        simHtml(id) +
        '<nav class="ibd-o" aria-label="다른 전략"><b>다른 전략</b>' + D.strategies.filter(function (x) { return x.id !== id; }).map(function (x) { return '<a href="/strategy/' + URL_[x.id] + '/">' + x.name + '<span>' + wl(x.w) + '</span></a>'; }).join('') + '</nav>';
    } else {
          box.innerHTML = '<div class="ibd-top"><a class="bk" href="/" data-back>← 전략 모두 보기</a>' + seg() + '</div>' +
      '<section class="ibd-e' + (own ? ' my' : '') + '" ' + hue(id) + ' aria-label="' + s.name + '">' +
      '<div class="hd"><div class="nm"><h1>' + ico(id) + '<span>' + s.name + '</span></h1><p class="now"><b>오늘 ' + wl(s.w) + '</b>' + bar(s.w) + '<span>' + why(s) + '</span></p></div><div class="hd-r">' + (function () {
        var fl = Array.isArray(s.flips) ? s.flips : [], ld = D.meta.latest_date, lf = fl.length ? fl[fl.length - 1] : null;
        var isChg = !!(lf && lf[0] === ld), dp = lf ? daysBetween(lf[0], ld) : 0;
        return isChg
          ? '<span class="act-pill chg">⚡ 오늘 비중 변경</span>'
          : '<span class="act-pill hold">✓ 유지 중 · D+' + dp + '일 (오늘 매매 없음)</span>';
      })() + big(s) + '</div></div>' +
      '<div class="cp"><span class="rd"></span><div class="ctrl"><span class="tf" role="group" aria-label="봉 주기">' +
      ['1D', '1W', '1M'].map(function (t) { return '<button type="button" data-tf="' + t + '" aria-pressed="' + (t === tf) + '">' + t + '</button>'; }).join('') +
      '</span><span class="zm" role="group" aria-label="기간 고르기">' +
      zooms(id).map(function (z) { return '<button type="button" data-z="' + z[0] + '" aria-pressed="' + (z[0] === zoom) + '">' + z[1] + '</button>'; }).join('') +
      '</span></div></div>' +
      cmpBarHtml() +
      '<div class="ibd-ch"></div><div class="ibd-subs"></div><div class="lg"></div><p class="bn"></p>' +
      allocAndFlipsHtml(s) +
      '<div class="ds">' + lampPanel(s) + '<div class="inf"><dl>' + s.levels.map(function (l) { return '<div class="lv' + (Math.abs(l.w - s.w) < .01 ? ' on' : '') + '"><dt><b>' + wl(l.w) + '</b>' + bar(l.w) + '</dt><dd>' + l.when + '</dd></div>'; }).join('') + '</dl><dl class="fx">' + limits(s) + '</dl></div><div class="ft"><details><summary>규칙과 계산 기준</summary><p>' + rule + '</p><dl class="fx">' + more(s) + '</dl><p>' + note + '</p></details>' + (GO[id] ? '<a class="go" href="' + GO[id][0] + '">' + GO[id][1] + '</a>' : '') + '</div></div></section>' +
      simHtml(id) +
      '<nav class="ibd-o" aria-label="다른 전략"><b>다른 전략</b>' + D.strategies.filter(function (x) { return x.id !== id; }).map(function (x) { return '<a href="/strategy/' + URL_[x.id] + '/">' + x.name + '<span>' + wl(x.w) + '</span></a>'; }).join('') + '</nav>';
    }
    bigChart(id); simLoad();
  }
  function bigChart(id) {
    var s = S[id], o, el = box.querySelector('.ibd-ch'), subsEl = box.querySelector('.ibd-subs'), rd = box.querySelector('.rd');
    if (!el || !subsEl) return;
    var activeSubs = zoom === 'one' ? [] : cmp.sub.slice();
    box.classList.toggle('two', activeSubs.length > 0);
    var base = null, BList = [], PList = [], mob = el.clientWidth < 520, padR = mob ? 58 : 68;
    function lastValid(arr) { for (var k = arr.length - 1; k >= 0; k--) if (arr[k] !== null && arr[k] !== undefined && isFinite(arr[k])) return k; return -1; }
    function fmtBadge(v, unit) { if (v === null || v === undefined || !isFinite(v)) return ''; var s = Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('ko-KR') : (Math.round(v * 10) / 10).toFixed(Math.abs(v) < 100 && unit !== '' ? 1 : (Math.abs(v) < 20 ? 1 : 0)); return s.replace('-', '−') + (unit || ''); }
    if (zoom === 'one') {
      o = spec(id, 756); o.axis = 1; o.pr = padR; o.sw = mob ? 1.85 : 2.05; o.shadeBands = 1;
      subsEl.innerHTML = '';
    } else {
      base = buildBase(id, zoom, tf);
      o = buildMainChart(id, base, el.clientWidth < 700 ? 5 : 8);
      o.pr = padR;
      o.nox = activeSubs.length ? 1 : 0;
      o.cap = IX[idx] + ' (' + tf + ')';
      o.sw = mob ? 1.85 : (base.all ? 1.85 : 2.15);
    }
    var ziMain = lastValid(o.y);
    if (ziMain >= 0) {
      o.badge = fmtBadge(o.y[ziMain], '');
      o.badgeCol = o.w ? col(o.w[ziMain]) : 'var(--s4)';
    }
    var P = plot(el, o); if (!P) return;
    subsEl.innerHTML = activeSubs.map(function (subId) { return '<div class="ibd-ch c2" data-sub-box="' + subId + '"></div>'; }).join('');
    activeSubs.forEach(function (subId, i) {
      var subEl = subsEl.children[i];
      var B = buildSub(subId, base, i === activeSubs.length - 1);
      B.pr = padR; B.rec = o.rec; B.sw = mob ? 1.7 : (base.all ? 1.65 : 1.9);
      var ziSub = lastValid(B.real);
      if (ziSub >= 0) {
        var uSub = (subId === 'dd' || subId === 'aaii_md') ? '%' : (subId === 'pe' ? '배' : '');
        B.badge = fmtBadge(B.real[ziSub], uSub);
        B.badgeCol = B.stroke;
      }
      var Ps = plot(subEl, B);
      if (Ps) { BList.push({ id: subId, B: B, el: subEl, P: Ps }); PList.push(Ps); }
    });
    var few = o.runs > o.shown ? ', 길게 이어진 ' + o.shown + '번만(모두 ' + o.runs + '번)' : '';
    box.querySelector('.lg').innerHTML = s.levels.map(function (l) { return '<span><i style="background:' + col(l.w) + '"></i>' + wl(l.w) + '</span>'; }).join('') +
      (o.key || []).map(function (x) { return '<span><i class="' + (x[2] || 'ln') + '" style="background:' + x[0] + '"></i>' + x[1] + '</span>'; }).join('') +
      BList.map(function (x) { return '<span><i class="ln" style="background:' + (SUB_VAR[x.id] || HUE[x.id][0]) + '"></i>' + esc(IND[x.id].replace(/\(.*/, '')) + '</span>'; }).join('') +
      (o.marks ? '<span><b style="color:var(--sl)">▼</b> SELL ' + (isTop4(id) ? '현금으로' : '채권이 절반 넘음') + '</span><span><b style="color:var(--by)">▲</b> BUY ' + (isTop4(id) ? '주식으로' : '주식이 절반 넘음') + few + '</span>' : '') +
      (o.rec ? '<span><i class="rc" style="background:var(--rc2)"></i>미국 침체</span>' : '');
    var bn = box.querySelector('.bn'), n = o.y.length - 1;
    var firstB = BList.filter(function (x) { return x.id === id && x.B.st; })[0] || BList.filter(function (x) { return x.B.st; })[0];
    if (firstB) {
      var B0 = firstB.B, z = (B0.real[n] - B0.st.avg) / B0.st.sd, nm = BAND[firstB.id][z > 2 ? 0 : z > 1 ? 1 : z >= -1 ? 2 : z >= -2 ? 3 : 4];
      bn.innerHTML = '<b>지금 ' + nm + '</b> 평균보다 ' + sg(z, 1) + 'σ (' + (firstB.id === 'fg25' ? '2011' : '1991') + '년부터' + (firstB.id === 'pe' ? ', 50배 넘은 때 제외)' : ')');
    } else bn.textContent = '';
    function vt(v) { return v === null || v === undefined ? '자료 없음' : Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('ko-KR') : String(v).replace('-', '−'); }
    function show(i) {
      var subTxt = BList.map(function (x) {
        var val = x.B.real[i];
        var unit = (val === null || val === undefined) ? '' : (x.id === 'dd' || x.id === 'aaii_md' ? '%' : x.id === 'pe' ? '배' : '');
        return ' · ' + esc(IND[x.id].replace(/\(.*/, '')) + ' <b style="color:' + (SUB_VAR[x.id] || HUE[x.id][0]) + '">' + vt(val) + unit + '</b>';
      }).join('');
      rd.innerHTML = '<b>' + (zoom === 'one' ? o.d[i].slice(0, 7) : o.d[i]).replace(/-/g, '.') + '</b> ' + (zoom === 'one' ? (id === 'pe' ? 'S&P 500' : '마진대출(10억 달러)') : esc(IX[idx])) + ' ' + vt(o.y[i]) + subTxt + ' · <b>' + wl(o.w[i]) + '</b>';
    }
    show(n);
    var allEls = [el].concat(BList.map(function (x) { return x.el; }));
    allEls.forEach(function (t) {
      t.onpointermove = t.onpointerdown = function (e) {
        var i = P.at(e.clientX - t.getBoundingClientRect().left);
        show(i); P.line(i); PList.forEach(function (ps) { ps.line(i); });
      };
      t.onpointerleave = function () {
        show(n); P.line(null); PList.forEach(function (ps) { ps.line(null); });
      };
    });
  }

  // ---------- 이 전략대로 넣었다면 (원클릭 프리셋 3종 + 기존 시뮬레이터 연결) ----------
  function won(m) { m = Math.round(m); if (m < 10000) return m.toLocaleString('ko-KR') + '만원'; var e = Math.floor(m / 10000), r = m % 10000; return e.toLocaleString('ko-KR') + '억' + (r && e < 100 ? ' ' + r.toLocaleString('ko-KR') + '만' : '') + '원'; }
  function simHtml(id) {
    var y1 = Number(D.meta.latest_date.slice(0, 4)), y0 = S[id].from === '2011' ? 2011 : 1991, o = '', def = Math.max(y0, y1 - 10);
    for (var y = y1; y >= y0; y--) o += '<option value="' + y + '"' + (y === def ? ' selected' : '') + '>' + y + '년 초</option>';
    var presets = [
      ['dca', '직장인 적립형', '500만 + 월 100만', 500, 100, def],
      ['lump', '목돈 거치형', '5,000만 일시불', 5000, 0, def],
      ['mix', '균형 혼합형', '3,000만 + 월 100만', 3000, 100, def]
    ];
    var pre = [[y1 - 19, '20Y'], [y1 - 9, '10Y'], [y1 - 4, '5Y'], [y1 - 1, '2Y'], [y1, '1Y']].filter(function (p) { return p[0] >= y0; });
    return '<section class="ibd-e ibd-sim" aria-label="계산기"><h2>' + S[id].name + '에 맞춰 투자했다면?</h2>' +
      '<div class="pre-set" role="group" aria-label="기본 세팅 3종">' +
      presets.map(function (p, i) { return '<button type="button" data-pre="' + p[0] + '" data-p0="' + p[3] + '" data-p1="' + p[4] + '" data-p2="' + p[5] + '" aria-pressed="' + (i === 0) + '"><b>' + p[1] + '</b><span>' + p[2] + '</span></button>'; }).join('') +
      '</div>' +
      '<div class="in">' +
      '<label>처음 투자액<em class="sim-hint" id="ibS0H"></em><span><input id="ibS0" type="number" inputmode="numeric" min="0" max="1000000" step="100" value="500">만원</span><div class="in-step"><button type="button" data-step="ibS0" data-add="100">+100만</button><button type="button" data-step="ibS0" data-add="500">+500만</button><button type="button" data-step="ibS0" data-set="0">0</button></div></label>' +
      '<label>매달 투자액<em class="sim-hint" id="ibS1H"></em><span><input id="ibS1" type="number" inputmode="numeric" min="0" max="100000" step="10" value="100">만원</span><div class="in-step"><button type="button" data-step="ibS1" data-add="10">+10만</button><button type="button" data-step="ibS1" data-add="50">+50만</button><button type="button" data-step="ibS1" data-set="0">0</button></div></label>' +
      '<label>언제부터<span><select id="ibS2">' + o + '</select></span></label></div>' +
      '<div class="pre">' + pre.map(function (p) { return '<button type="button" data-y="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div>' +
      '<div class="out" aria-live="polite"></div><div class="ibd-ch sc"></div><div class="lg"><span><i style="background:var(--s4)"></i>전략 평가액</span><span><i class="bh"></i>그냥 보유</span><span><i class="pr"></i>투자 원금</span></div>' +
      '<p class="bn">과거 계산이며 앞으로의 수익이 아니에요. 비용 0.1% 포함, 세금·환율' + (isTop4(id) ? '' : '·배당') + ' 제외. 출처: Yahoo Finance, FRED, ' + md(D.meta.latest_date) + '</p>' +
      '<div class="rl"><a href="' + (CALC[id] || ['/rebalancing-backtest/', '비율 조정 계산기'])[0] + '">' + (CALC[id] || ['/rebalancing-backtest/', '비율 조정 계산기'])[1] + '</a><a href="/capital-gains-tax/">양도세 계산기</a><a href="/sim-us-tax-isa/">미국주식·ISA 절세 시뮬레이터</a><a href="/sim-fire-retirement/">은퇴·FIRE 시뮬레이터</a></div></section>';
  }
  function run(a, i0, first, add) {
    var v = first, y = [v], top = a.e[i0], low = 0;
    for (var i = i0 + 1; i < a.e.length; i++) {
      v = v * a.e[i] / a.e[i - 1] + (i < a.e.length - 1 ? add : 0); y.push(v);
      low = Math.min(low, a.e[i] * a.l[i] / 1000 / top - 1, a.x[i] / 1000); top = Math.max(top, a.e[i] * a.h[i] / 1000);
    }
    return { y: y, mdd: low * 100 };
  }
  function sim() {
    var X = M[idx], out = box.querySelector('.ibd-sim .out'); if (!out) return;
    if (!X || !X[page]) { out.textContent = X === null ? '지금은 계산 자료를 불러오지 못했어요.' : ''; return; }
    function n(id, max) { var v = Number(document.getElementById(id).value); return v > 0 ? Math.min(v, max) : 0; }
    var a = X[page], first = n('ibS0', 1e6), add = n('ibS1', 1e5), yr = Number(document.getElementById('ibS2').value), i0 = Math.max(0, a.m.indexOf(yr - 1 + '-12'));
    var r = run(a, i0, first, add), H0 = isTop4(page) && C4 ? C4.old[idx].sim.hold : X.hold, h = run(H0, H0.m.indexOf(a.m[i0]), first, add), paid = r.y.map(function (_, i) { return first + add * Math.min(i, r.y.length - 2); }), last = r.y[r.y.length - 1], sum = paid[paid.length - 1];
    if (!sum) { out.innerHTML = '<p>넣을 돈을 적어 주세요.</p>'; box.querySelector('.sc').innerHTML = ''; return; }
    var h0 = document.getElementById('ibS0H'), h1 = document.getElementById('ibS1H');
    if (h0) h0.textContent = first ? '(' + won(first) + ')' : '';
    if (h1) h1.textContent = add ? '(' + won(add) + ')' : '';
    var bhLast = h.y[h.y.length - 1], bhRoi = ((bhLast / sum) - 1) * 100;
    var profit = last - sum, roi = ((last / sum) - 1) * 100;
    var roiDiff = roi - bhRoi, mddSave = r.mdd - h.mdd;
    var svCls = 'lag', svTag = '비교 요약', svMsg = '';
    if (roiDiff >= 0 && mddSave >= 0) {
      svCls = 'win'; svTag = '수익·방어 우위';
      svMsg = '그냥 보유보다 수익이 <b>+' + roiDiff.toFixed(1) + '%p 높고</b>, 최대 낙폭(MDD)도 <b>' + Math.abs(mddSave).toFixed(0) + '%p 덜 빠졌어요.</b>';
    } else if (roiDiff < 0 && mddSave > 0) {
      svCls = 'shield'; svTag = '방어형 우위';
      svMsg = '그냥 보유 대비 수익은 <b>' + roiDiff.toFixed(1) + '%p 낮지만</b>, 최대 낙폭(MDD)을 <b>' + Math.abs(mddSave).toFixed(0) + '%p 줄여</b> 흔들림이 적었어요.';
    } else if (roiDiff >= 0 && mddSave < 0) {
      svCls = 'agg'; svTag = '수익형 우위';
      svMsg = '그냥 보유보다 수익은 <b>+' + roiDiff.toFixed(1) + '%p 높았지만</b>, 최대 낙폭(MDD)은 <b>' + Math.abs(mddSave).toFixed(0) + '%p 더 컸어요.</b>';
    } else {
      svCls = 'lag'; svTag = '그냥 보유 우위';
      svMsg = '이 구간에서는 <b>그냥 보유</b>(' + won(bhLast) + ' · MDD ' + pc(h.mdd, 0) + ')가 수익·방어 모두 유리했어요.';
    }
    var pSign = profit >= 0 ? '+' : '−', rSign = roi >= 0 ? '+' : '−';
    out.innerHTML = '<div class="m"><u>평가액</u><b>' + won(last) + '</b></div><div><u>투자액</u><b>' + won(sum) + '</b></div><div><u>수익률</u><b class="' + (roi >= 0 ? 'up' : 'dn') + '">' + rSign + Math.abs(roi).toFixed(1) + '%</b></div><div><u>수익금</u><b class="' + (profit >= 0 ? 'up' : 'dn') + '">' + pSign + won(Math.abs(profit)) + '</b></div><div><u>MDD</u><b class="n">' + pc(r.mdd, 0) + '</b></div><div class="sim-verdict ' + svCls + '"><span class="sv-tag">' + svTag + '</span>' + svMsg + '</div><p>그냥 보유했다면 평가액 ' + won(bhLast) + ' · MDD ' + pc(h.mdd, 0) + '</p>';
    var hi = Math.max.apply(0, r.y.concat(h.y, paid)), raw = hi / 4, p10 = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), st = [1, 2, 5, 10].filter(function (k) { return k * p10 >= raw; })[0] * p10, tk = [];
    for (var t = 0; t <= hi; t += st) tk.push(t);
    plot(box.querySelector('.sc'), { d: a.m.slice(i0).map(function (m) { return m + '-28'; }), y: r.y, lines: [[h.y, 'var(--sl)', '6 4', 1.4], [paid, 'var(--mu)', '2 3', 1.15]], range: [0, hi * 1.04], ticks: tk, fmt: function (v) { return v >= 10000 ? String(Math.round(v / 1000) / 10) + '억' : v ? v.toLocaleString('ko-KR') + '만' : '0'; }, axis: 1, sw: 2.0 });
  }
  function simLoad() { updateR5(); if (page) sim(); else drawBhSvg(); }
  box.addEventListener('input', function (e) {
    if (e.target.closest('.ibd-sim')) {
      Array.prototype.forEach.call(box.querySelectorAll('[data-pre]'), function (x) { x.setAttribute('aria-pressed', 'false'); });
      sim();
    }
  });
  box.addEventListener('change', function (e) { if (e.target.closest('.ibd-sim')) track('dash_sim', { id: page }); });

  box.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) return;
    if (b.hasAttribute('data-ix')) {
      idx = b.getAttribute('data-ix');
      try { var h = JSON.parse(localStorage.getItem('ib_home_v3') || '{}'); h.idx = idx; localStorage.setItem('ib_home_v3', JSON.stringify(h)); } catch (x) {}
      load(); window.dispatchEvent(new CustomEvent('ib-index', { detail: idx }));
    }
    else if (b.hasAttribute('data-s')) { track('dash_open', { id: b.getAttribute('data-s') }); try { sessionStorage.setItem('ib_dash_y', String(scrollY)); } catch (x) {} }
    else if (b.hasAttribute('data-back')) { if (document.referrer === location.origin + '/' && history.length > 1) { e.preventDefault(); history.back(); } }
    else if (b.hasAttribute('data-step')) {
      var el = document.getElementById(b.getAttribute('data-step'));
      if (el) {
        var mx = Number(el.max) || 1000000;
        if (b.hasAttribute('data-set')) el.value = b.getAttribute('data-set');
        else el.value = Math.max(0, Math.min(mx, (Number(el.value) || 0) + Number(b.getAttribute('data-add') || 0)));
        Array.prototype.forEach.call(box.querySelectorAll('[data-pre]'), function (x) { x.setAttribute('aria-pressed', 'false'); });
        sim(); track('dash_sim_step', { id: page, field: el.id });
      }
    }
    else if (b.hasAttribute('data-pre')) {
      document.getElementById('ibS0').value = b.getAttribute('data-p0');
      document.getElementById('ibS1').value = b.getAttribute('data-p1');
      document.getElementById('ibS2').value = b.getAttribute('data-p2');
      Array.prototype.forEach.call(box.querySelectorAll('[data-pre]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      sim(); track('dash_sim_preset', { id: page, pre: b.getAttribute('data-pre') });
    }
    else if (b.hasAttribute('data-y')) {
      document.getElementById('ibS2').value = b.getAttribute('data-y');
      Array.prototype.forEach.call(box.querySelectorAll('[data-pre]'), function (x) { x.setAttribute('aria-pressed', 'false'); });
      sim(); track('dash_sim', { id: page });
    }
    else if (b.hasAttribute('data-tf')) {
      tf = b.getAttribute('data-tf');
      if (tf === '1D' && zoom !== '3y' && zoom !== '1y') {
        zoom = '3y';
        Array.prototype.forEach.call(box.querySelectorAll('[data-z]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-z') === zoom)); });
      }
      Array.prototype.forEach.call(box.querySelectorAll('[data-tf]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      bigChart(page);
    }
    else if (b.hasAttribute('data-z')) {
      zoom = b.getAttribute('data-z');
      if ((zoom === '20y' || zoom === 'all' || zoom === '00' || zoom === '08' || zoom === 'new') && tf === '1D') {
        tf = '1W';
        Array.prototype.forEach.call(box.querySelectorAll('[data-tf]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-tf') === tf)); });
      }
      Array.prototype.forEach.call(box.querySelectorAll('[data-z]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      bigChart(page);
    }
    else if (b.hasAttribute('data-ov')) {
      var k = b.getAttribute('data-ov');
      cmp.ov[k] = !cmp.ov[k];
      if (k === 'st' && cmp.ov.st && tf !== '1D') {
        tf = '1D'; zoom = zoom === '1y' ? '1y' : '3y';
        Array.prototype.forEach.call(box.querySelectorAll('[data-tf]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-tf') === tf)); });
        Array.prototype.forEach.call(box.querySelectorAll('[data-z]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-z') === zoom)); });
      }
      b.setAttribute('aria-pressed', String(cmp.ov[k]));
      b.textContent = (cmp.ov[k] ? '✓ ' : '+ ') + (k === 'ma' ? '200일선' : '슈퍼트렌드(1D)');
      bigChart(page);
    }
    else if (b.hasAttribute('data-sub')) {
      var sk = b.getAttribute('data-sub'), pos = cmp.sub.indexOf(sk);
      if (pos >= 0) cmp.sub.splice(pos, 1);
      else {
        if (cmp.sub.length >= 3) {
          var dropped = cmp.sub.shift();
          var db = box.querySelector('[data-sub="' + dropped + '"]');
          if (db) { db.setAttribute('aria-pressed', 'false'); db.textContent = '+ ' + SUB_LIST.filter(function (z) { return z[0] === dropped; })[0][1]; }
        }
        cmp.sub.push(sk);
      }
      var on = cmp.sub.indexOf(sk) >= 0;
      b.setAttribute('aria-pressed', String(on));
      b.textContent = (on ? '✓ ' : '+ ') + SUB_LIST.filter(function (z) { return z[0] === sk; })[0][1];
      if (zoom === 'one' && cmp.sub.length) {
        zoom = '3y';
        Array.prototype.forEach.call(box.querySelectorAll('[data-z]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-z') === zoom)); });
      }
      bigChart(page);
    }
  });

  function restore() {
    try { var y = sessionStorage.getItem('ib_dash_y'); sessionStorage.removeItem('ib_dash_y'); if (y !== null && (((performance.getEntriesByType('navigation')[0] || {}).type === 'back_forward') || /\/strategy\//.test(document.referrer))) scrollTo(0, Number(y)); } catch (e) {}
  }
  var rz; function redraw() { if (!D || !box.clientWidth) return; if (page) { bigChart(page); sim(); } else paint(); }
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(redraw, 150); });
  if (window.ResizeObserver) { var w0 = 0; new ResizeObserver(function () { var w = box.clientWidth; if (w && w !== w0) { w0 = w; redraw(); } }).observe(box); }

  
  // ---------- 바이앤홀드 약식표기 + 9개선 비교 차트 (30/20/10/5/1년/6M, 초기 상위4+BH만 ON) ----------
  var bhPeriod = '20y', bhLog = true;
  var CORE_IDS = ['core_fast', 'core_onoff', 'core_x15', 'step3_safe'], bhOn = { hold: 1, core_fast: 1, core_onoff: 1, core_x15: 1, step3_safe: 1 };
  function bhName(id) { var c = C4 && C4.cards.filter(function (x) { return x.id === id; })[0]; return id === 'hold' ? '바이앤홀드' : c ? c.name : S[id] ? S[id].name : id; }
  var BH_PERIODS = [['20y', '20년'], ['10y', '10년'], ['5y', '5년'], ['1y', '1년'], ['6m', '6M']];
  var BH_IDS = ['hold'].concat(CORE_IDS, BASIC4);
  var BH_COL = { hold: '#94a3b8', core_fast: '#edb83d', core_onoff: '#4fcf9f', core_x15: '#ea8c46', step3_safe: '#9d86ea', fg25: '#f59e0b', ma200: '#818cf8', dd: '#45b3c9', rsi: '#60a5fa' };

  function renderBhSection() {
    var barEl = document.getElementById('ibBhBar');
    var boxEl = document.getElementById('ibBhBox');
    if (!barEl || !boxEl) return;
    var bm = C4 && C4.old[idx] && C4.old[idx].bm; if (!bm) { barEl.hidden = boxEl.hidden = true; return; }
    barEl.innerHTML =
      '<div class="bh-l"><span class="bh-tag">기준선</span><b>' + ETF[idx] + ' 그냥 보유</b><span>배당 포함 · 매매 0회</span></div>' +
      '<div class="bh-r">' +
        BH_PERIODS.map(function (p) {
          var v = bm[p[0]];
          if (!v) return '';
          var isShort = p[0] === '1y' || p[0] === '6m';
          var retTxt = isShort ? ((v.cagr >= 0 ? '+' : '−') + Math.abs(v.cagr).toFixed(1) + '%') : ('연 ' + v.cagr.toFixed(1) + '%');
          return '<button type="button" class="bh-stat' + (bhPeriod === p[0] ? ' on' : '') + '" data-bhp="' + p[0] + '"><em>' + p[1] + '</em><b>' + retTxt + '</b><i>MDD ' + v.mdd.toFixed(0) + '%</i></button>';
        }).join('') +
      '</div>';

    var pills = BH_IDS.map(function (id) {
      var label = bhName(id);
      var on = !!bhOn[id];
      var grp = id === 'hold' ? '기준' : (CORE_IDS.indexOf(id) >= 0 ? '핵심' : '기본');
      return '<button type="button" class="bh-pill' + (on ? ' on' : '') + '" data-bhl="' + id + '"><i style="background:' + BH_COL[id] + '"></i><span>' + label + '</span><em>' + grp + '</em></button>';
    }).join('');

    boxEl.innerHTML =
      '<div class="bh-hd">' +
        '<div><h3>' + ETF[idx] + ' 그냥 보유와 비교</h3><p>1,000만원을 넣었을 때 · 선을 눌러 켜고 끄기' + (idx === 'spx' ? ' · 핵심전략은 나스닥100 상품' : '') + ' · 기본전략은 배당 제외</p></div>' +
        '<div class="bh-ctrl">' +
          '<div class="bh-seg">' +
            BH_PERIODS.map(function (p) {
              return '<button type="button" class="bh-tb' + (bhPeriod === p[0] ? ' on' : '') + '" data-bhp="' + p[0] + '">' + p[1] + '</button>';
            }).join('') +
          '</div>' +
          '<div class="bh-seg">' +
            '<button type="button" class="bh-tb' + (bhLog ? ' on' : '') + '" data-bhlog="1">로그</button>' +
            '<button type="button" class="bh-tb' + (!bhLog ? ' on' : '') + '" data-bhlog="0">선형</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="bh-pills">' + pills +
        '<button type="button" class="bh-quick" data-bhq="top4">핵심만</button>' +
        '<button type="button" class="bh-quick" data-bhq="all9">모두</button>' +
      '</div>' +
      '<div class="bh-svg-wrap" id="ibBhSvg"></div>';

    Array.prototype.forEach.call(box.querySelectorAll('[data-bhp]'), function (b) {
      b.onclick = function () { bhPeriod = b.getAttribute('data-bhp'); renderBhSection(); };
    });
    Array.prototype.forEach.call(boxEl.querySelectorAll('[data-bhlog]'), function (b) {
      b.onclick = function () { bhLog = b.getAttribute('data-bhlog') === '1'; renderBhSection(); };
    });
    Array.prototype.forEach.call(boxEl.querySelectorAll('[data-bhl]'), function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-bhl');
        var cnt = Object.keys(bhOn).filter(function (k) { return bhOn[k]; }).length;
        if (bhOn[id] && cnt <= 1) return;
        bhOn[id] = bhOn[id] ? 0 : 1;
        renderBhSection();
      };
    });
    Array.prototype.forEach.call(boxEl.querySelectorAll('[data-bhq]'), function (b) {
      b.onclick = function () {
        var q = b.getAttribute('data-bhq');
        bhOn = {};
        if (q === 'all9') BH_IDS.forEach(function (id) { bhOn[id] = 1; });
        else ['hold'].concat(CORE_IDS).forEach(function (id) { bhOn[id] = 1; });
        renderBhSection();
      };
    });
    drawBhSvg();
  }

  function drawBhSvg() {
    var el = document.getElementById('ibBhSvg');
    if (!el) return;
    var simData = {}, k0; for (k0 in (M[idx] || {})) simData[k0] = M[idx][k0];
    if (C4) { for (k0 in C4.sim) simData[k0] = C4.sim[k0]; simData.hold = C4.old[idx].sim.hold; }
    if (!simData.hold) {
      el.innerHTML = '<div style="padding:36px;text-align:center;color:var(--mu);font-size:12px">비교 데이터 불러오는 중...</div>';
      return;
    }
    var baseM = simData.hold.m;
    var winMon = { '20y': baseM.length - 1 - baseM.indexOf((Number(C4.since) - 1) + '-12'), '10y': 120, '5y': 60, '1y': 12, '6m': 6 }[bhPeriod] || 240;
    var dates = baseM.slice(Math.max(0, baseM.length - winMon - 1));
    if (!dates.length) return;

    var series = [], hold = {}; baseM.forEach(function (m, i) { hold[m] = simData.hold.e[i]; });
    BH_IDS.forEach(function (id) {
      if (!bhOn[id] || !simData[id]) return;
      var sObj = simData[id];
      var map = {};
      for (var i = 0; i < sObj.m.length; i++) map[sObj.m[i]] = sObj.e[i];
      var firstVal = null;
      var vals = dates.map(function (d) {
        var v = map[d];
        if (v != null && firstVal === null) firstVal = v / (hold[d] / hold[dates[0]]);  // 늦게 시작한 선은 그때의 보유 금액에서 출발
        return (v != null && firstVal) ? (v / firstVal) * 1000 : null;
      });
      var lastVal = null;
      for (var j = vals.length - 1; j >= 0; j--) if (vals[j] != null) { lastVal = vals[j]; break; }
      if (lastVal !== null) series.push({ id: id, label: bhName(id), vals: vals, last: lastVal, col: BH_COL[id] });
    });

    var W = Math.max(el.clientWidth || 960, 320), H = 290, pl = 58, pr = 114, pt = 16, pb = 28;
    var cw = W - pl - pr, ch = H - pt - pb;
    var lo = Infinity, hi = -Infinity;
    series.forEach(function (sr) { sr.vals.forEach(function (v) { if (v != null) { if (v < lo) lo = v; if (v > hi) hi = v; } }); });
    if (!isFinite(lo) || !isFinite(hi) || hi <= lo) { lo = 500; hi = 2000; }
    var yMin = bhLog ? Math.log10(Math.max(lo * 0.9, 100)) : Math.max(0, lo * 0.92);
    var yMax = bhLog ? Math.log10(hi * 1.12) : hi * 1.06;
    function sx(i) { return pl + (i / Math.max(1, dates.length - 1)) * cw; }
    function sy(v) {
      var lv = bhLog ? Math.log10(Math.max(v, 100)) : v;
      return pt + ch - ((lv - yMin) / Math.max(1e-6, yMax - yMin)) * ch;
    }
    function fMan(v) { return v >= 10000 ? (v / 10000).toFixed(1) + '억' : Math.round(v).toLocaleString('ko-KR') + '만'; }

    var gridSvg = '';
    var yTicks = 5;
    for (var t = 0; t <= yTicks; t++) {
      var frac = t / yTicks;
      var rawV = bhLog ? Math.pow(10, yMin + frac * (yMax - yMin)) : (yMin + frac * (yMax - yMin));
      var yy = pt + ch - frac * ch;
      gridSvg += '<line x1="' + pl + '" y1="' + yy.toFixed(1) + '" x2="' + (W - pr) + '" y2="' + yy.toFixed(1) + '" stroke="var(--ln)" stroke-dasharray="3 3" opacity=".55"/>';
      gridSvg += '<text x="' + (pl - 8) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" fill="var(--mu)" font-size="10">' + fMan(rawV) + '</text>';
    }
    var shortX = dates.length <= 15;
    var xStep = shortX ? Math.max(1, Math.ceil(dates.length / 6)) : Math.max(1, Math.floor(dates.length / 6));
    for (var xi = 0; xi < dates.length; xi += xStep) {
      var xx = sx(xi);
      var xLbl = shortX ? (dates[xi].slice(2, 4) + '.' + dates[xi].slice(5, 7)) : dates[xi].slice(0, 4);
      gridSvg += '<text x="' + xx.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" fill="var(--mu)" font-size="10">' + xLbl + '</text>';
    }

    var pathsSvg = '', endBadges = [];
    series.forEach(function (sr) {
      var dStr = '', started = false;
      for (var i = 0; i < sr.vals.length; i++) {
        if (sr.vals[i] == null) { started = false; continue; }
        dStr += (started ? 'L' : 'M') + sx(i).toFixed(1) + ',' + sy(sr.vals[i]).toFixed(1);
        started = true;
      }
      var isHold = sr.id === 'hold';
      pathsSvg += '<path d="' + dStr + '" fill="none" stroke="' + sr.col + '" stroke-width="' + (isHold ? '2.2' : '2.0') + '"' + (isHold ? ' stroke-dasharray="5 4"' : '') + ' opacity="' + (isHold ? '.92' : '.95') + '"/>';
      endBadges.push({ y: sy(sr.last), text: sr.label + ' ' + fMan(sr.last), col: sr.col });
    });

    // De-overlap right-side end labels
    endBadges.sort(function (a, b) { return a.y - b.y; });
    for (var bi = 1; bi < endBadges.length; bi++) {
      if (endBadges[bi].y - endBadges[bi - 1].y < 14) endBadges[bi].y = endBadges[bi - 1].y + 14;
    }
    var badgesSvg = endBadges.map(function (b) {
      var yy = Math.min(H - pb, Math.max(pt + 8, b.y));
      return '<text x="' + (W - pr + 6) + '" y="' + (yy + 3.5).toFixed(1) + '" fill="' + b.col + '" font-size="10" font-weight="700">' + b.text + '</text>';
    }).join('');

    var dotsSvg = series.map(function (sr) {
      return '<circle class="bh-dot" data-bhd="' + sr.id + '" r="3.6" fill="' + sr.col + '" stroke="var(--cd)" stroke-width="1.5" style="display:none"/>';
    }).join('');
    var hoverSvg = '<line class="bh-cx" x1="0" y1="' + pt + '" x2="0" y2="' + (H - pb) + '" stroke="var(--mu)" stroke-width="1" stroke-dasharray="3 3" style="display:none"/>' + dotsSvg;
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="' + H + '" role="img" aria-label="바이앤홀드 비교 차트">' + gridSvg + pathsSvg + badgesSvg + hoverSvg + '</svg><div class="bh-tip" hidden></div>';

    var svgEl = el.querySelector('svg');
    var cxEl = el.querySelector('.bh-cx');
    var tipEl = el.querySelector('.bh-tip');
    var dotEls = {};
    Array.prototype.forEach.call(el.querySelectorAll('.bh-dot'), function (d) { dotEls[d.getAttribute('data-bhd')] = d; });

    function hideTip() {
      cxEl.style.display = 'none';
      tipEl.hidden = true;
      Object.keys(dotEls).forEach(function (k) { dotEls[k].style.display = 'none'; });
    }
    function onMove(ev) {
      var rect = svgEl.getBoundingClientRect();
      if (!rect.width) return;
      var clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      var px = (clientX - rect.left) * (W / rect.width);
      var i = Math.round(((px - pl) / Math.max(1, cw)) * (dates.length - 1));
      i = Math.max(0, Math.min(dates.length - 1, i));
      var x = sx(i);
      cxEl.setAttribute('x1', x.toFixed(1));
      cxEl.setAttribute('x2', x.toFixed(1));
      cxEl.style.display = '';

      var rows = [];
      series.forEach(function (sr) {
        var v = sr.vals[i];
        var dot = dotEls[sr.id];
        if (v == null || !isFinite(v)) { if (dot) dot.style.display = 'none'; return; }
        var y = sy(v);
        if (dot) {
          dot.setAttribute('cx', x.toFixed(1));
          dot.setAttribute('cy', y.toFixed(1));
          dot.style.display = '';
        }
        var pct = (v / 1000 - 1) * 100;
        rows.push({ label: sr.label, col: sr.col, pct: pct, val: v });
      });
      if (!rows.length) { hideTip(); return; }
      rows.sort(function (a, b) { return b.pct - a.pct; });

      var ym = dates[i].replace('-', '.');
      tipEl.innerHTML = '<div class="bh-tip-d">' + ym + '</div>' + rows.map(function (r) {
        var sign = r.pct >= 0 ? '+' : '−';
        var cls = r.pct >= 0 ? 'up' : 'dn';
        var pctTxt = sign + Math.abs(r.pct).toLocaleString('ko-KR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
        return '<div class="bh-tip-r"><span class="nm"><i style="background:' + r.col + '"></i>' + r.label + '</span><span class="vl"><b class="' + cls + '">' + pctTxt + '</b><em>' + fMan(r.val) + '</em></span></div>';
      }).join('');
      tipEl.hidden = false;

      var relX = (x / W) * rect.width;
      var flip = relX > rect.width * 0.6;
      var leftPx = flip ? Math.max(4, relX - (tipEl.offsetWidth || 195) - 12) : Math.min(rect.width - (tipEl.offsetWidth || 195) - 4, relX + 12);
      tipEl.style.left = Math.max(4, leftPx) + 'px';
      tipEl.style.top = '10px';
    }
    el.onpointermove = onMove;
    el.onpointerdown = onMove;
    el.onpointerleave = hideTip;
    el.ontouchmove = onMove;
    el.ontouchend = hideTip;
  }

  function get(u) { return fetch(u, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function good(j) { return j && j.strategies && j.strategies.length >= 8 ? j : null; }
  // 예전 1배 전략 4종(온도계·변속기·간단·추세)은 ib_core4.json의 다음 날 종가 값으로 바꿔 끼운다.
  function merge(j, m, c, k) {
    var o = c && c.old && c.old[k];
    j.strategies = (o ? o.strategies : []).concat(j.strategies.filter(function (s) { return !isTop4(s.id); }));
    if (m && o) TOP4.forEach(function (id) { m[id] = o.sim[id]; });
  }
  function load() {
    var k = idx, p = J[k] ? Promise.resolve([J[k], M[k], C4]) : Promise.all([get('/data/strategies_' + k + '.json'), get('/data/strategies_sim_' + k + '.json'), C4 || get(CORE_URL)]);
    p.then(function (r) {
      if (k !== idx) return;
      var j = r[0];
      if (!good(j) || (page && isTop4(page) && !(r[2] && r[2].old))) { box.innerHTML = '<div class="ibd-top"><h1>미국증시 투자전략</h1></div><div class="ibh-c">지금은 전략 값을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</div>'; return; }
      if (!J[k]) { C4 = r[2] && r[2].cards && r[2].cards.length === 4 ? r[2] : null; M[k] = r[1] && r[1].hold ? r[1] : null; merge(j, M[k], C4, k); J[k] = j; }
      D = j; S = {}; j.strategies.forEach(function (s) { S[s.id] = s; });
      if (page) detail(); else grid();
      if (!seen) { seen = true; if (!page) restore(); track('dash_view', {}); }
    });
  }
  load();
})();
