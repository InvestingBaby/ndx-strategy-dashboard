/* 투자전략 대시보드와 전략별 쪽 (2026-12-26)
 * 첫 화면: 전략 여덟 칸(HOME). 증시온도계와 증시신호등은 금색 테두리. 칸을 누르면 /strategy/이름/ 쪽으로 간다.
 * 전략별 쪽: <div id="ibDash" data-page="전략 id">. 큰 차트, 규칙, 그 전략대로 넣었을 때의 계산기.
 * 데이터: /data/strategies_{ndx,spx}.json, 계산기는 /data/strategies_sim_{ndx,spx}.json (scripts/build_strategies.py가 매일 계산). 없으면 /assets/ib_strategies_*.json
 */
(function () {
  'use strict';
  var box = document.getElementById('ibDash'); if (!box) return;
  var idx = 'ndx', J = {}, D = null, S = {}, M = {}, page = box.getAttribute('data-page'), zoom = '', seen = false;
  try { if (JSON.parse(localStorage.getItem('ib_home_v3') || '{}').idx === 'spx') idx = 'spx'; } catch (e) {}
  var ETF = { ndx: 'QQQ', spx: 'SPY' }, IX = { ndx: '나스닥100', spx: 'S&P 500' };
  var URL_ = { temp: 'thermometer', temp_b: 'traffic-light', fg25: 'fear-greed', ma200: 'ma200', dd: 'drawdown', pe: 'per-band', aaii_md: 'margin-debt', supertrend: 'supertrend', rsi: 'rsi', vol: 'vix' };
  // 첫 화면 여덟 칸의 순서. 뺀 두 전략(MORE)은 아래 작은 링크로만 보인다. 되돌리려면 HOME에 넣으면 된다
  var HOME = ['temp', 'temp_b', 'fg25', 'ma200', 'dd', 'pe', 'supertrend', 'rsi'], MORE = ['vol', 'aaii_md'];
  var HUE = { temp: ['#edb83d', '#b07a00'], temp_b: ['#4fcf9f', '#0b8a60'], fg25: ['#ea8c46', '#c05a12'], ma200: ['#9d86ea', '#6a4fc4'], dd: ['#45b3c9', '#0f7f96'], pe: ['#dc8fcf', '#a8469a'], supertrend: ['#a7c64f', '#5f8200'], rsi: ['#a9b7cd', '#56657c'], vol: ['#c79be6', '#8650ae'], aaii_md: ['#cfa27a', '#8f5f35'] };
  function hue(id) { return 'style="--cd1:' + HUE[id][0] + ';--cl1:' + HUE[id][1] + '" data-c'; }
  function RULE(id) { // [비율 규칙, 안전장치]. 숫자는 build_strategies.py의 규칙 그대로다
    var g = '하락 추세 0%';
    return { temp: ['200일선 아래 · 200일선 하락 · 회사채 불안', '셋 다일 때만 채권 100%, 아니면 주식 100%'], temp_b: ['50일선 · 1년 수익 · 회사채 · RSI 30, 네 신호 중', '3개 좋으면 주식 100% · 2개 70% · 1개 40%'], fg25: ['25 이하 주식 100% · 75 이상 70%', '75 찍고 200일선 아래로 가면 40%'], ma200: ['200일선 위 주식 100% · 아래 70%', '200일선도 내려가면 40% · 5% 더 빠지면 0%'], dd: ['고점에서 10% 빠지면 주식 100%', '전고점 +20%에 70%, +40%에 40% · ' + g], pe: ['S&amp;P 500 PER 약 ' + (D.pe_cut || 26) + '배 이상이면 주식 70%', '200일선 아래면 40% · ' + g], supertrend: ['일봉·주봉 슈퍼트렌드, 200일선 중 하락 신호', '0개 주식 100% · 1개 70% · 2개 40% · 3개 0%'], rsi: ['RSI 30 이하 주식 100% · 70 이상 70%', '70 찍고 200일선 아래면 40% · ' + g] }[id];
  }
  // 전체 기간 차트에 평균과 표준편차 띠를 그리는 지표: 매우 높음, 높음, 보통, 낮음, 매우 낮음의 이름
  var BAND = { fg25: ['매우 탐욕', '탐욕', '보통', '공포', '매우 공포'], pe: ['매우 비쌈', '비쌈', '보통', '쌈', '매우 쌈'], aaii_md: ['매우 빠름', '빠름', '보통', '감소', '급감'], rsi: ['매우 과열', '과열', '보통', '식음', '매우 식음'], vol: ['매우 불안', '불안', '보통', '잔잔', '매우 잔잔'] };
  var NOTE = { supertrend: '하락 신호 셋은 일봉 슈퍼트렌드, 주봉 슈퍼트렌드, 200일선 아래입니다.', pe: 'PER은 S&P 500의 이미 발표된 1년 이익 기준이고, 상위 20%는 지난 10년과 비교한 값입니다.', aaii_md: '연준 분기 자료를 75일 늦춰 반영합니다.', dd: '옛 고점은 10% 넘게 떨어지기 직전의 최고 종가입니다.', vol: 'VIX로 비율을 조절하는 방식을 단순하게 만든 것으로, 공식 지수가 아닙니다.', fg25: '공포탐욕지수가 2011년부터 있어 다른 전략과 기간이 다릅니다. 2020년 6월 8일~7월 8일은 받은 자료가 비어 있어 점선으로 이었습니다.',
    temp: '추세: 지수가 200일선 아래. 방향: 200일선이 20거래일 전보다 낮음. 신용: 미국 회사채(BAA) 금리차가 20거래일 새 0.25%p 이상 뛰었거나 3년 중 높은 쪽 25%. 꺾인 추세는 지수가 200일선을 다시 넘으면 풀리고, 주식으로는 옮긴 지 5거래일이 지나야 돌아옵니다.',
    temp_b: '중기 추세: 50일선이 200일선 위. 1년 수익: 지난달 말 기준 12개월 수익률이 같은 기간 3개월 국채보다 높음. 신용: 미국 회사채(BAA) 금리차가 최근 3년의 높은 쪽 25%가 아님. 과매도: 최근 60거래일 안에 RSI(14일)가 30 이하. 줄일 때만 5거래일을 확인하고 늘릴 때는 바로 늘립니다.' };
  // 다섯 전략에 함께 걸린 안전장치
  var GUARD = ' 하락 추세는 지수가 200일선 아래이고 200일선도 20거래일 전보다 낮은 날이 5거래일 이어진 때입니다. 둘 중 하나라도 풀리면 그날 바로 원래 비율로 돌아갑니다.', G5 = { dd: 1, pe: 1, aaii_md: 1, rsi: 1, vol: 1 };
  var GO = { fg25: ['/fear-greed/', '공포탐욕지수 자세히'], ma200: ['/nasdaq-200ma/', '200일선 자세히'], dd: ['/nasdaq-backtest/', '하락 폭 자세히'], pe: ['/valuation-band/', '지금 비싼지 자세히'], aaii_md: ['/?tab=tab-macro', '마진대출 자세히'], vol: ['/?tab=tab-macro', '시장 심리 자세히'], rsi: ['/?tab=tab-chart', '기술적 차트 보기'], supertrend: ['/?tab=tab-chart', '기술적 차트 보기'] };

  // 계산기 아래에 붙는 관련 계산기
  var CALC = { temp: ['/rebalancing-backtest/', '비율 조정 계산기'], temp_b: ['/rebalancing-backtest/', '비율 조정 계산기'], fg25: ['/dip-buying-backtest/', '하락 때 매수 계산기'], dd: ['/dip-buying-backtest/', '하락 때 매수 계산기'], ma200: ['/momentum-ma-backtest/', '이동평균 계산기'], supertrend: ['/momentum-ma-backtest/', '이동평균 계산기'], pe: ['/dcf-fair-value/', '적정 주가 계산기'], aaii_md: ['/lump-vs-dca/', '한 번에 vs 나눠서'], rsi: ['/lump-vs-dca/', '한 번에 vs 나눠서'], vol: ['/monte-carlo-stock/', '내 주식 확률 계산기'] };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function pc(v, d) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(d === undefined ? 1 : d) + '%'; }
  function sg(v, d) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d); }
  function iso(d) { return (d < '50' ? '20' : '19') + d.slice(0, 2) + '-' + d.slice(2, 4) + '-' + d.slice(4); }
  function dot(d) { return d.slice(2).replace(/-/g, '.'); }
  function md(d) { return Number(d.slice(5, 7)) + '/' + Number(d.slice(8, 10)); }
  function wl(w) { var a = Math.round(w * 100); return a > 99 ? '주식 100%' : a < 1 ? '채권 100%' : '주식 ' + a + ' · 채권 ' + (100 - a); }
  function col(w) { return w > .9 ? 'var(--s4)' : w > .55 ? 'var(--s3)' : w > .1 ? 'var(--s2)' : 'var(--s0)'; }
  function bar(w) { return '<span class="b4" aria-hidden="true">' + (w > .01 ? '<i style="flex:' + Math.round(w * 100) + '"></i>' : '') + (w < .99 ? '<i class="bd" style="flex:' + Math.round(100 - w * 100) + '"></i>' : '') + '</span>'; }
  function track(n, p) { try { if (window.ibTrack) window.ibTrack(n, p || {}); else if (window.gtag) window.gtag('event', n, p || {}); } catch (e) {} }
  function wAt(id, ds) { var f = S[id].flips, k = 0; return ds.map(function (d) { while (k < f.length - 1 && f[k + 1][0] <= d) k++; return f[k][1]; }); }
  function num(n) { return { 7: '일곱', 8: '여덟', 9: '아홉', 10: '열' }[n] || n + '개'; }
  function rank(id, k) { // 첫 화면 여덟 전략 안의 수익 순위. 1991년부터는 공포탐욕지수(2011년 시작)를 뺀다
    var key = k === 'long' ? 'cagr' : 'late_cagr', v = S[id][key], g = HOME.filter(function (x) { return k !== 'long' || S[x].from === '1991'; });
    return (g.filter(function (x) { return S[x][key] === v; }).length > 1 ? '공동 ' : '') + (1 + g.filter(function (x) { return S[x][key] > v; }).length) + '위';
  }

  // ---------- 그림 ----------
  function plot(el, o) { // o: y, w, d, lines[[값,색,점선]], lv[[값,이름]], log, range, sw, axis
    var W = el.clientWidth, H = el.clientHeight; if (!W || !H) return null;
    var q = o.axis ? (W > 700 ? 1.25 : 1.05) : 1, n = o.y.length, pl = 2, pr = o.badge ? o.pr : o.pr ? o.pr * q : o.band ? 66 * q : o.axis ? 46 * q : 6, pt = o.band && o.ev ? 36 * q : o.axis || o.tag ? 20 * q : 4, pb = o.nox ? 6 : o.axis ? 24 * q : o.yr ? 22 : 4, f = o.log ? Math.log : function (x) { return x; };
    var a = o.y.slice(); (o.lines || []).forEach(function (l) { a = a.concat(l[0]); }); (o.lv || []).forEach(function (l) { a.push(l[0]); }); a = a.filter(function (v) { return v !== null && v !== undefined; });
    var lo = o.range ? o.range[0] : Math.min.apply(0, a), hi = o.range ? o.range[1] : Math.max.apply(0, a), fl = f(lo), fh = f(hi); if (fh === fl) fh = fl + 1;
    function X(i) { return pl + (W - pl - pr) * i / (n - 1); }
    function Y(v) { return pt + (H - pt - pb) * (1 - (f(v) - fl) / (fh - fl)); }
    function path(y, s, e) { var p = '', on = 0; for (var i = s || 0; i <= (e === undefined ? n - 1 : e); i++) { if (o.pick && y === o.y && y[i] !== null && (n - 1 - i) % o.pick) continue; if (y[i] === null || y[i] === undefined) { on = 0; continue; } p += (on ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y[i]).toFixed(1); on = 1; } return p; }
    var g = '', post = '', i, st;
    function near(ym) { var k = 0; while (k < n - 1 && o.d[k].slice(0, ym.length) < ym) k++; return k; }
    (o.rec || []).forEach(function (r) { if (r[1] < o.d[0].slice(0, 7) || r[0] > o.d[n - 1].slice(0, 7)) return; var x0 = X(near(r[0])), x1 = X(near(r[1]) + (o.d.length > 500 ? 4 : 1)); g += '<rect x="' + x0.toFixed(1) + '" y="' + pt + '" width="' + Math.max(3, x1 - x0).toFixed(1) + '" height="' + (H - pt - pb) + '" fill="var(--rc)"/>'; });
    if (o.band) {
      var m = o.band, cl = ['var(--b4)', 'var(--b3)', 'var(--b2)', 'var(--b1)', 'var(--b0)'], e = [2, 1, -1, -2].map(function (z) { return m.avg + z * m.sd; }), pos = [hi].concat(e.map(function (v) { return Math.max(lo, Math.min(hi, v)); }), [lo]);
      for (i = 0; i < 5; i++) if (Y(pos[i + 1]) - Y(pos[i]) > 15 * q) g += '<text x="' + (W - pr + 6) + '" y="' + ((Y(pos[i]) + Y(pos[i + 1])) / 2 + (i === 2 ? -3 : 4)).toFixed(1) + '" fill="' + cl[i] + '" font-size="' + 13 * q + '" font-weight="800">' + m.name[i] + '</text>';
      [[e[0], cl[0], '+2σ'], [e[1], cl[1], '+1σ'], [m.avg, cl[2], '평균'], [e[2], cl[3], '−1σ'], [e[3], cl[4], '−2σ']].forEach(function (l, k) { if (l[0] <= lo || l[0] >= hi) return; var y = Y(l[0]).toFixed(1); g += '<path d="M' + pl + ' ' + y + 'H' + (W - pr) + '" stroke="' + l[1] + '" stroke-width="1.5" stroke-dasharray="' + (k === 2 ? '2 4' : '6 4') + '"/>'; if (k !== 2) post += '<text x="' + (pl + 3) + '" y="' + (y - 4) + '" fill="' + l[1] + '" font-size="' + 11.5 * q + '" font-weight="700" paint-order="stroke" stroke="var(--cd)" stroke-width="3">' + l[2] + ' ' + (Math.round(l[0] * 10) / 10).toFixed(Math.abs(l[0]) < 100 && m.dp ? 1 : 0).replace('-', '−') + m.unit + '</text>'; });
    }
    if (o.yr) { var ly = o.d[0].slice(0, 4), lxp = -99; o.d.forEach(function (d, k) { var y = d.slice(0, 4); if (y !== ly && X(k) - lxp > 58 && X(k) > 14 && X(k) < W - 18 && (n < 700 || o.yr < 2 || y % 5 === 0)) { g += '<text x="' + X(k).toFixed(1) + '" y="' + (H - 3) + '" text-anchor="middle" fill="var(--mu)" font-size="12">' + y + '</text>'; lxp = X(k); } ly = y; }); }
    if (o.cap) post += '<text x="' + (pl + 1) + '" y="' + 13 * q + '" fill="var(--tx)" font-size="' + 13 * q + '" font-weight="800">' + o.cap + '</text>';
    if (o.axis) {
      var tk = o.band ? [] : o.ticks || ticks(lo, hi, o.log);
      tk.forEach(function (v) { g += '<path d="M' + pl + ' ' + Y(v).toFixed(1) + 'H' + (W - pr) + '" stroke="var(--ln)"/><text x="' + (W - pr + 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" fill="var(--mu)" font-size="' + 12 * q + '">' + (o.fmt ? o.fmt(v) : v >= 1000 ? Math.round(v).toLocaleString('ko-KR') : String(v).replace('-', '−')) + '</text>'; });
      if (!o.nox) { var yrs = [], last = ''; o.d.forEach(function (d, k) { var y = d.slice(0, 4); if (last && y !== last) yrs.push([k, y]); last = y; });
      var gap = Math.ceil(yrs.length / (W < 480 ? 5 : 9)) || 1; yrs.forEach(function (yr, k) { if (k % gap === 0 && X(yr[0]) < W - pr - 14 && X(yr[0]) > 14) g += '<text x="' + X(yr[0]).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" fill="var(--mu)" font-size="' + 12 * q + '">' + yr[1] + '</text>'; }); }
    }
    if (o.shade) for (i = 0; i < n; i++) if (o.w[i] < o.shade) { st = i; while (i < n - 1 && o.w[i + 1] < o.shade) i++; g += '<rect x="' + X(st).toFixed(1) + '" y="' + pt + '" width="' + Math.max(1.5, X(Math.min(i + 1, n - 1)) - X(st)).toFixed(1) + '" height="' + (H - pt - pb) + '" fill="var(--sh)"/>'; }
    (o.lv || []).forEach(function (l) { var y = Y(l[0]).toFixed(1); g += '<path d="M' + pl + ' ' + y + 'H' + (W - pr) + '" stroke="var(--mu)" stroke-dasharray="4 4" opacity=".7"/>'; if ((o.axis || o.yr) && l[1]) post += '<text x="' + (pl + 2) + '" y="' + (y - 5) + '" fill="var(--mu)" font-size="' + 12.5 * q + '" font-weight="700" paint-order="stroke" stroke="var(--cd)" stroke-width="4">' + l[1] + '</text>'; });
    (o.lines || []).forEach(function (l) { g += '<path d="' + path(l[0]) + '" fill="none" stroke="' + l[1] + '" stroke-width="' + (l[3] || 1.4) + '" stroke-linejoin="round"' + (l[2] ? ' stroke-dasharray="' + l[2] + '"' : '') + '/>'; if (l[4] && o.axis) g += '<text x="' + (W - pr + 6) + '" y="' + (Y(l[0][n - 1]) + 4).toFixed(1) + '" fill="' + l[1] + '" font-size="' + 12 * q + '" font-weight="700">' + l[4] + '</text>'; });
    if (o.w) { st = 0; for (i = 1; i <= n; i++) if (i === n || o.w[i] !== o.w[st]) { g += '<path d="' + path(o.y, st, Math.min(i, n - 1)) + '" fill="none" stroke="' + col(o.w[st]) + '" stroke-width="' + o.sw + '" stroke-linejoin="round" stroke-linecap="round"/>'; st = i; } }
    else { for (i = 1; i < n; i++) if ((o.y[i] === null || o.y[i] === undefined) && o.y[i - 1] !== null) { st = i - 1; while (i < n && (o.y[i] === null || o.y[i] === undefined)) i++; if (i < n && st >= 0 && o.axis) g += '<path d="M' + X(st).toFixed(1) + ' ' + Y(o.y[st]).toFixed(1) + 'L' + X(i).toFixed(1) + ' ' + Y(o.y[i]).toFixed(1) + '" stroke="var(--mu)" stroke-dasharray="2 3" fill="none"/>'; }
      g += '<path d="' + path(o.y) + '" fill="none" stroke="var(--s4)" stroke-width="' + o.sw + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
    // 글자끼리, 글자와 지수 선이 겹치지 않게 자리를 찾는다. put: 이미 쓴 자리 [왼쪽, 위, 오른쪽, 아래]
    var put = o.cap ? [[0, 0, o.cap.length * 13 * q, 16 * q]] : [];
    function busy(r, line) {
      if (r[0] < pl || r[2] > W - pr + 10 || r[1] < 0 || r[3] > H - pb) return true;
      if (put.some(function (p) { return r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1]; })) return true;
      if (line) for (var k = 0, a, b; k < n - 1; k++) if (o.y[k] !== null && o.y[k + 1] !== null && X(k + 1) >= r[0] && X(k) <= r[2]) { a = Y(o.y[k]); b = Y(o.y[k + 1]); if (Math.min(a, b) < r[3] && Math.max(a, b) > r[1]) return true; }
      return false;
    }
    if (o.marks) {
      var e = 5 * q, at = o.marks.map(function (m) { var x = X(m[0]), y = Y(o.y[m[0]]); put.push(m[1] < .1 ? [x - e, y - 3.4 * e, x + e, y - e] : [x - e, y + e, x + e, y + 3.4 * e]); return [x, y, m[1] < .1]; });
      at.forEach(function (m) {
        var x = m[0], y = m[1], dn = m[2], c = dn ? 'var(--sl)' : 'var(--by)';
        post += '<path d="M' + (x - e) + ' ' + (dn ? y - 3.4 * e : y + 3.4 * e) + 'h' + 2 * e + 'l' + -e + ' ' + (dn ? 1.7 : -1.7) * e + 'z" fill="' + c + '" stroke="var(--cd)" stroke-width="1"/>';
        if (!o.tag) return;
        var w = (dn ? 16 : 13) * q, h = 11 * q;
        for (var k = 0; k < 24; k++) {
          var tx = x + [0, w + e + 2, -w - e - 2][k % 3], ty = dn ? y - 4 * e - Math.floor(k / 3) * 7 * q : y + 4 * e + h + Math.floor(k / 3) * 7 * q; if (k % 3) ty += dn ? 2.4 * e : -2.4 * e;
          var r = [tx - w, ty - h, tx + w, ty + 2]; if (busy(r, 1)) continue;
          put.push(r); post += tag(tx, ty, dn ? 'SELL' : 'BUY', c, q); break;
        }
      });
    }
    if (o.ev) o.ev.forEach(function (v) { // 큰 하락의 이름
      if (v[1] < o.d[0] || v[1] > o.d[n - 1]) return;
      var k = near(v[1]), x = X(k), py = Y(o.y[k]), t = v[0] + (o.evdrop ? ' ' + String(v[2]).replace('-', '−') + '%' : ''), w = t.length * 5.3 * q + 3, h = 12 * q, r, best = null, c;
      if (o.evdrop) {
        for (c = 0; c < 90 && !best; c++) { // 아래로 내려가며 가운데, 오른쪽, 왼쪽 순서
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
    g += '<circle cx="' + X(z).toFixed(1) + '" cy="' + Y(o.y[z]).toFixed(1) + '" r="' + (o.axis ? 4.5 : 3.4) + '" fill="' + (o.w ? col(o.w[z]) : 'var(--s4)') + '" stroke="var(--cd)" stroke-width="1.5"/>';
    g += post;
    if (o.badge) { var by = Math.max(10, Math.min(H - pb - 10, Y(o.y[z]))); g += '<rect x="' + (W - pr + 5) + '" y="' + (by - 10).toFixed(1) + '" width="' + (pr - 5) + '" height="20" rx="4" fill="var(--s4)"/><text x="' + (W - pr / 2 + 2.5) + '" y="' + (by + 4.5).toFixed(1) + '" text-anchor="middle" fill="var(--cd)" font-size="12.5" font-weight="800">' + o.badge + '</text>'; }
    if (o.axis) g += '<path class="cx" d="" stroke="var(--mu)"/>';
    el.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + g + '</svg>';
    return { at: function (px) { return Math.max(0, Math.min(n - 1, Math.round((px - pl) / (W - pl - pr) * (n - 1)))); }, line: function (i) { el.querySelector('.cx').setAttribute('d', i === null ? '' : 'M' + X(i).toFixed(1) + ' ' + pt + 'V' + (H - pb)); } };
  }
  function tag(x, y, t, c, q) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + c + '" font-size="' + 11.5 * q + '" font-weight="800" paint-order="stroke" stroke="var(--cd)" stroke-width="3">' + t + '</text>'; }
  function ticks(lo, hi, log) {
    if (log && hi / lo > 5) return [500, 1000, 2000, 5000, 10000, 20000, 50000].filter(function (v) { return v > lo && v < hi; });
    var s = [.5, 1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000].filter(function (x) { return (hi - lo) / x <= 5; })[0], o = [];
    for (var v = Math.ceil(lo / s) * s; v <= hi; v += s) o.push(Math.round(v * 100) / 100); return o;
  }
  // 증시온도계와 증시신호등: 지수 한 줄에 SELL과 BUY. 온도계는 채권 100일 때, 신호등은 채권이 절반을 넘을 때가 SELL이고 그 기간에 분홍 바탕을 깐다
  function signal(id, from, to, least) {
    var d = D.wd.map(iso), a = 0, b = d.length, k, o; while (d[a] < from) a++; while (d[b - 1] >= to) b--;
    o = { d: d.slice(a, b), y: D.wc.slice(a, b), log: 1, shade: id === 'temp' ? .1 : .5, marks: [] }; var cutw = o.shade; o.w = wAt(id, o.d);
    for (k = 1; k < o.w.length; k++) if (o.w[k] < cutw && o.w[k - 1] >= cutw) {
      var e = k; while (e < o.w.length && o.w[e] < cutw) e++;
      if (e - k >= least) { o.marks.push([k, 0]); if (e < o.w.length) o.marks.push([e, 1]); }
    }
    return o;
  }
  function spec(id, N) { // 작은 칸과 큰 화면이 함께 쓰는 차트 재료
    var d = D.d.slice(-N).map(iso), c = D.c.slice(-N), o = { d: d, w: wAt(id, d), lv: [], lines: [] };
    if (id === 'ma200') { o.y = c; o.lines = [[D.ma.slice(-N), 'var(--ma)', '', 1.5]]; o.key = [['var(--ma)', '200일선']]; }
    else if (id === 'supertrend') { var t = D.sd.slice(-N), l = D.st.slice(-N); o.y = c; o.lines = [[l.map(function (v, i) { return t[i] ? v : null; }), 'var(--gd)', '', 1.6], [l.map(function (v, i) { return t[i] ? null : v; }), 'var(--al)', '', 1.6]]; o.key = [['var(--gd)', '상승 선'], ['var(--al)', '하락 선']]; }
    else if (id === 'fg25') { o.y = D.fg.slice(-N); o.range = [0, 100]; o.lv = [[75, '탐욕 75'], [25, '공포 25']]; o.ticks = [0, 25, 50, 75, 100]; }
    else if (id === 'rsi') { o.y = D.rsi.slice(-N); o.range = [15, 90]; o.lv = [[70, '과열 70'], [30, '과매도 30']]; o.ticks = [30, 50, 70]; }
    else if (id === 'vol') { o.y = D.vix.slice(-N); o.lv = [[20, 'VIX 20'], [30, 'VIX 30']]; }
    else if (id === 'dd') { o.y = D.dd.slice(-N); o.lv = [[-10, '−10%']]; }
    else if (id === 'aaii_md') { var m = N < 756 ? D.margin.slice(-20) : D.margin; o.d = m.map(function (x) { return x[0] + '-28'; }); o.y = m.map(function (x) { return x[1]; }); o.w = wAt(id, o.d); }
    else if (id === 'pe') { var p = D.pe.filter(function (x) { return x[0] >= '2011'; }), st = p.filter(function (x, i) { return N >= 756 || i % 2 === 0 || i === p.length - 1; }); o.d = st.map(function (x) { return x[0] + '-28'; }); o.y = st.map(function (x) { return x[1]; }); o.w = wAt(id, o.d); o.log = 1; o.lines = (N < 756 ? [15, 30] : [15, 20, 25, 30]).map(function (k) { return [st.map(function (x) { return x[2] * k; }), k === 15 ? 'var(--gd)' : k === 30 ? 'var(--al)' : 'var(--mu)', N < 756 ? '' : '5 4', 1.3, k + '배']; }); }
    return o;
  }

  // ---------- 상세 화면의 두 칸 차트: 위는 지수와 BUY·SELL, 아래는 전략이 보는 지표. 날짜 축이 같다 ----------
  var IND = { fg25: '공포탐욕지수', rsi: 'RSI(14일)', vol: 'VIX', dd: '최고가 대비 하락(%)', pe: 'S&P 500 PER(배)', aaii_md: '마진대출 전년 대비(%)' };
  function fill(ds, pts, step) { // 월·분기 값을 날짜 축에 맞춘다. step이면 새 값이 나올 때까지 그대로, 아니면 잇는다
    var k = -1;
    return ds.map(function (d) {
      while (k < pts.length - 1 && pts[k + 1][0] <= d) k++;
      if (k < 0) return null; if (step || k === pts.length - 1) return pts[k][1];
      var a = Date.parse(pts[k][0]), b = Date.parse(pts[k + 1][0]); return Math.round((pts[k][1] + (pts[k + 1][1] - pts[k][1]) * (Date.parse(d) - a) / (b - a)) * 10) / 10;
    });
  }
  function use(q) { var d = new Date(Date.UTC(+q.slice(0, 4), +q.slice(5, 7) + 2, 1)); d.setUTCDate(d.getUTCDate() + 75); return d.toISOString().slice(0, 10); } // 분기 값을 쓰기 시작한 날
  function price(id, all, most) { // 지수 한 줄. SELL은 채권이 절반을 넘은 날, BUY는 주식이 다시 절반을 넘은 날
    var ds = (all ? D.wd : D.d).map(iso), k0 = 0, f = S[id].flips, runs = [], a = null, i, n; if (all) while (ds[k0] < f[0][0]) k0++;
    var o = { k0: k0, d: ds.slice(k0), y: (all ? D.wc : D.c).slice(k0), lines: [], marks: [], shade: .5, axis: 1, tag: 1, log: all ? 1 : 0 }; o.w = wAt(id, o.d); n = o.d.length;
    function at(d) { for (var j = 0; j < n - 1 && o.d[j] < d;) j++; return j; }
    f.concat([['9999', 1]]).forEach(function (x) { if (x[1] < .5 && !a) a = x[0]; else if (x[1] >= .5 && a) { if (x[0] > o.d[0]) runs.push([a, x[0]]); a = null; } });
    o.runs = runs.length;
    runs.sort(function (p, q) { return Date.parse(q[1] > '9' ? '2100-01-01' : q[1]) - Date.parse(q[0]) - Date.parse(p[1] > '9' ? '2100-01-01' : p[1]) + Date.parse(p[0]); }).slice(0, most).sort().forEach(function (r) {
      if (r[0] >= o.d[0]) o.marks.push([at(r[0]), 0]); if (r[1] < '9') { i = at(r[1]); if (r[0] >= o.d[0] && i === at(r[0])) i = Math.min(n - 1, i + 1); o.marks.push([i, 1]); }
    });
    o.shown = Math.min(most, runs.length);
    return o;
  }
  function indi(id, all, P) { // 아래 칸
    var o = { d: P.d, axis: 1, lv: [], lines: [], cap: IND[id] }, v, z, src;
    if (id === 'pe') { src = D.pe.map(function (x) { var t = x[0] + '-28'; return [t > D.meta.latest_date ? D.meta.latest_date : t, Math.round(x[1] / x[2] * 10) / 10]; }); v = src.map(function (x) { return x[1]; }); o.y = fill(o.d, src); }
    else if (id === 'aaii_md') { src = D.yoy.map(function (x) { return [use(x[0]), x[1]]; }); v = src.map(function (x) { return x[1]; }); o.y = fill(o.d, src, 1); }
    else { z = { fg25: ['fg', 'wf'], rsi: ['rsi', 'wr'], vol: ['vix', 'wv'], dd: ['dd', 'wx'] }[id]; v = D[z[1]].slice(P.k0); o.y = all ? v : D[z[0]]; }
    o.real = o.y;
    if (id === 'dd') { o.lv = [[-10, '−10%']]; return o; }
    var cut = id === 'pe' ? 50 : null, u = v.filter(function (x) { return x !== null && (!cut || x <= cut); }), avg = u.reduce(function (a, b) { return a + b; }, 0) / u.length, sd = Math.sqrt(u.reduce(function (a, b) { return a + (b - avg) * (b - avg); }, 0) / u.length), lo = Math.min.apply(0, u), hi = Math.max.apply(0, u);
    o.st = { avg: avg, sd: sd };
    if (all || id === 'pe') {
      o.band = { avg: avg, sd: sd, name: BAND[id], unit: id === 'pe' ? '배' : id === 'aaii_md' ? '%' : '', dp: id === 'pe' ? 1 : 0 };
      o.range = id === 'fg25' ? [0, 100] : [Math.max(lo - sd * .3, id === 'vol' ? 5 : -1e9), Math.max(cut ? Math.min(cut, hi) : hi, avg + 2.6 * sd)];
      if (cut) o.y = o.y.map(function (x) { return x === null ? null : Math.min(x, o.range[1]); });
      if (all && (id === 'rsi' || id === 'fg25')) o.pick = id === 'rsi' ? 4 : 2; // 16~36년치 주봉은 빽빽해서 몇 주에 한 점만 잇는다
    }
    else if (id === 'fg25') { o.range = [0, 100]; o.lv = [[75, '탐욕 75'], [25, '공포 25']]; o.ticks = [0, 50, 100]; }
    else if (id === 'rsi') { o.range = [15, 90]; o.lv = [[70, '과열 70'], [30, '과매도 30']]; o.ticks = [30, 50, 70]; }
    else if (id === 'vol') o.lv = [[20, 'VIX 20'], [30, 'VIX 30'], [40, 'VIX 40']];
    else o.lv = [[0, '0% 아래면 줄임']];
    return o;
  }

  // ---------- 첫 화면 ----------
  function ratio(w) { return '<span class="rt"><b>' + wl(w) + '</b>' + bar(w) + '</span>'; }
  function lamps() { var l = D.lamps; return [['추세', l.trend], ['방향', l.slope], ['신용', l.credit]]; }
  function big(s) { return '<span class="bg"><span>CAGR <u>연평균수익</u><b>' + pc(s.cagr) + '</b></span><span>MDD <u>최대낙폭</u><b class="n">' + pc(s.mdd, 0) + '</b></span></span>'; }
  function aria(s) { return 'aria-label="' + s.name + ' 자세히 보기. CAGR(연평균수익) ' + pc(s.cagr) + ', MDD(최대낙폭) ' + pc(s.mdd, 0) + ', 오늘 주식 ' + Math.round(s.w * 100) + ' 대 채권 ' + Math.round(100 - s.w * 100) + '"'; }
  function seg() { return '<div class="ibh-seg" role="group" aria-label="지수 고르기">' + ['ndx', 'spx'].map(function (k) { return '<button type="button" data-ix="' + k + '" aria-pressed="' + (k === idx) + '">' + esc(IX[k]) + '</button>'; }).join('') + '</div>'; }
  function grid() {
    var late = (Date.now() - Date.parse(D.meta.latest_date + 'T21:00:00Z')) / 864e5 > 5;
    box.className = 'ibd';
    var own = { temp: '1991년부터 수익 ' + rank('temp', 'long'), temp_b: '2011년부터 수익 ' + rank('temp_b', 'late') };
    box.innerHTML = '<div class="ibd-top"><h1>미국증시 투자전략<span> ' + md(D.meta.latest_date) + ' 마감' + (late ? ' · 갱신이 늦어지고 있어요' : '') + '</span></h1><span class="ky"><b>오늘의 비율</b><i></i>주식(' + ETF[idx] + ')<i class="bd"></i>채권(SGOV)</span>' + seg() + '</div>' +
      '<div class="ibd-h">' + HOME.map(function (id) {
        var s = S[id], r = RULE(id);
        return '<a class="k' + (own[id] ? ' o' : '') + '" ' + hue(id) + ' data-s="' + id + '" href="/strategy/' + URL_[id] + '/" ' + aria(s) + '><h2>' + s.name + '</h2>' + (own[id] ? '<em>' + own[id] + '</em>' : '') + '<p>' + r[0] + '<q> · </q><br>' + r[1] + '</p>' + ratio(s.w) + '<span class="v" data-v="' + id + '"></span>' + big(s) + '</a>';
      }).join('') + '</div>' +
      '<div class="ibd-k"><span>순위는 이 여덟 전략끼리 비교. 공포탐욕지수는 자료가 2011년부터라 성적도 2011년부터이고, 1991년부터 순위에서는 빠져요</span><span>다른 전략 ' + MORE.map(function (id) { return '<a href="/strategy/' + URL_[id] + '/">' + S[id].name + '</a>'; }).join(' · ') + '</span></div>';
    paint();
  }
  function paint() {
    var small = innerWidth < 760;
    Array.prototype.forEach.call(box.querySelectorAll('[data-v]'), function (el) {
      var id = el.getAttribute('data-v'), o, v; if (!el.clientWidth) return;
      if (id === 'temp' || id === 'temp_b') { o = signal(id, small ? '1997' : '1991', '2100', 12); o.sw = small ? 1.4 : 1.8; o.tag = !small; o.yr = 2; }
      else { o = spec(id, small ? 250 : 756); o.sw = small ? 1.3 : 1.6; o.yr = 1; }
      v = id === 'pe' ? D.pe_now || Math.round(D.pe[D.pe.length-1][1]/D.pe[D.pe.length-1][2]*10)/10 : o.y[o.y.length - 1]; o.badge = v >= 1000 ? n0(v) : String(v).replace('-', '−') + (id === 'pe' ? '배' : id === 'dd' ? '%' : ''); o.pr = o.badge.length * 7.4 + 12;
      plot(el, o);
    });
  }
  function n0(v) { return Math.round(v).toLocaleString('ko-KR'); }

  // ---------- 크게 보기 ----------
  function rows(r) { return r.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join(''); }
  function limits(s) { // 성적의 한계. 접지 않고 회색으로 늘 보인다
    var own = s.id === 'temp' || s.id === 'temp_b', r = [];
    if (own) r.push(['약점', s.id === 'temp' ? '2020년처럼 빠른 폭락은 못 피함' : idx === 'ndx' ? '2020년 −28%, 2025년 −23%는 겪음' : '2020년 −34%는 겪음']);
    if (s.from === '1991') r.push(['2011년 이후', pc(s.late_cagr) + (own ? ' (여덟 전략 중 ' + rank(s.id, 'late') + ')' : '') + ', 그냥 보유 ' + pc(D.hold.late_cagr)]);
    if (G5[s.id]) r.push(['안전장치의 대가', '2011년 이후 수익은 안전장치 때문에 연 ' + (idx === 'ndx' ? '1~2' : '2~4') + '%p 낮아짐']);
    r.push([s.from + '년부터 그냥 보유', pc(s.hold_cagr) + ', MDD ' + pc(s.hold_mdd, 0)]);
    return rows(r);
  }
  function more(s) {
    var f = s.flips.slice(1).slice(-2).reverse().map(function (x) { return dot(x[0]) + ' ' + wl(x[1]); }).join(', '), r = [['줄이는 속도', s.speed.indexOf('5거래일') === 7 ? '5거래일 이어질 때' : s.speed], ['최근 변경', f || '없음'], ['평균 주식 비중', s.stock_avg + '%']];
    if (s.id === 'temp') r.push(['채권으로 옮긴 횟수', s.moves_done + '번 중 ' + s.moves_won + '번 더 싸게 되삼']);
    return rows(r);
  }
  function lampPanel(s) {
    if (s.id === 'temp_b') {
      var v = D.votes;
      var q = [['중기 추세', '50일선이 200일선보다 ' + Math.abs(v.gap50).toFixed(1) + '% ' + (v.gap50 < 0 ? '아래' : '위')], ['1년 수익', '지수 ' + pc(v.r12) + ', 국채 ' + pc(v.t12)], ['신용', '회사채 금리차 3년 중 ' + v.credit + '점(75부터 나쁨)'], ['과매도', '60일 안 RSI 최저 ' + v.low60 + '(30 이하면 좋음)']];
      return '<div class="ibd-l3 l4">' + q.map(function (x, i) { return '<div><b><i' + (v.on[i] ? '' : ' class="r"') + '></i>' + x[0] + ' ' + (v.on[i] ? '좋음' : '나쁨') + '</b>' + x[1] + '</div>'; }).join('') + '</div>';
    }
    if (s.id !== 'temp') return '';
    var l = D.lamps;
    var t = [['추세', l.trend, '200일선보다 ' + Math.abs(l.gap).toFixed(1) + '% ' + (l.gap < 0 ? '아래' : '위')], ['방향', l.slope, '200일선이 한 달 새 ' + sg(l.slope20, 1) + '%'], ['신용', l.credit, '회사채 금리차 ' + (l.baa === null ? '-' : l.baa.toFixed(2) + '%') + (l.baa20 === null ? '' : ', 한 달 새 ' + sg(l.baa20, 2))]];
    return '<div class="ibd-l3">' + t.map(function (x) { return '<div><b><i' + (x[1] ? ' class="r"' : '') + '></i>' + x[0] + ' ' + (x[1] ? '빨간불' : '초록불') + '</b>' + x[2] + '</div>'; }).join('') + '</div>';
  }
  function why(s) { // 오늘 비율의 이유 한 줄
    var l = D.lamps, n;
    if (s.id === 'temp') { n = [l.trend, l.slope, l.credit].filter(Boolean).length; return s.w > .5 ? '빨간불 ' + n + '개. 셋 다 빨간불이면 채권으로 옮겨요.' : n === 3 ? '셋 다 빨간불이에요.' : '빨간불은 줄었고, 추세가 돌아오면 주식으로 옮겨요.'; }
    if (s.id === 'temp_b') { n = D.votes.on.filter(Boolean).length; return '네 신호 중 좋은 신호 ' + n + '개' + (Math.abs([0, .4, .7, 1, 1][n] - s.w) < .01 ? '예요.' : '. 5거래일 이어지면 비율을 줄여요.'); }
    var v = s.levels.filter(function (x) { return Math.abs(x.w - s.w) < .01; })[0]; return v ? v.when : '';
  }
  function detail() {
    var id = page;
    var s = S[id], own = id === 'temp' || id === 'temp_b', rule = id === 'temp' ? '추세가 꺾이고 회사채 시장까지 불안할 때만 채권으로 옮겨 큰 폭락을 피하는 전략' : s.rule;
    var note = '신호 다음 거래일 종가에 거래, 비용 0.1%, 세금과 배당은 빼고 계산. 1999년 전 QQQ와 2020년 전 SGOV는 지수와 3개월 국채 금리로 대신 계산. ' + (NOTE[id] || '') + (G5[id] ? GUARD : '') + ' 과거 자료를 보고 고른 규칙이라 앞으로도 같은 결과가 나온다는 뜻은 아닙니다.';
    box.className = 'ibd big' + (IND[id] ? ' two' : ''); if (!zooms(id).some(function (z) { return z[0] === zoom; })) zoom = zooms(id)[0][0];
    box.innerHTML = '<div class="ibd-top"><a class="bk" href="/" data-back>← 전략 모두 보기</a>' + seg() + '</div><section class="ibd-e' + (own ? ' my' : '') + '" ' + hue(id) + ' aria-label="' + s.name + '">' + (own ? '<span class="lb">수익 1991년부터 ' + rank(id, 'long') + ', 2011년부터 ' + rank(id, 'late') + '</span>' : '') +
      '<div class="hd"><div class="nm"><h1>' + s.name + '</h1><p class="now"><b>오늘 ' + wl(s.w) + '</b>' + bar(s.w) + '<span>' + why(s) + '</span></p></div>' + big(s) + '</div>' +
      '<div class="cp"><span class="rd"></span><span class="zm" role="group" aria-label="기간 고르기">' + zooms(id).map(function (z) { return '<button type="button" data-z="' + z[0] + '" aria-pressed="' + (z[0] === zoom) + '">' + z[1] + '</button>'; }).join('') + '</span></div><div class="ibd-ch"></div>' + (IND[id] ? '<div class="ibd-ch c2"></div>' : '') + '<div class="lg"></div><p class="bn"></p>' +
      '<div class="ds">' + lampPanel(s) + '<div class="inf"><dl>' + s.levels.map(function (l) { return '<div class="lv' + (Math.abs(l.w - s.w) < .01 ? ' on' : '') + '"><dt><b>' + wl(l.w) + '</b>' + bar(l.w) + '</dt><dd>' + l.when + '</dd></div>'; }).join('') + '</dl><dl class="fx">' + limits(s) + '</dl></div><div class="ft"><details><summary>규칙과 계산 기준</summary><p>' + rule + '</p><dl class="fx">' + more(s) + '</dl><p>' + note + '</p></details>' + (GO[id] ? '<a class="go" href="' + GO[id][0] + '">' + GO[id][1] + '</a>' : '') + '</div></div></section>' + simHtml(id) + '<nav class="ibd-o" aria-label="다른 전략"><b>다른 전략</b>' + D.strategies.filter(function (x) { return x.id !== id; }).map(function (x) { return '<a href="/strategy/' + URL_[x.id] + '/">' + x.name + '<span>' + wl(x.w) + '</span></a>'; }).join('') + '</nav>';
    bigChart(id); simLoad();
  }
  function zooms(id) { return id === 'temp' || id === 'temp_b' ? [['all', '전체'], ['00', '2000~03'], ['08', '2007~09'], ['new', '최근 7년']] : [['3y', '최근 3년'], ['all', '전체']].concat(id === 'pe' ? [['one', 'PER 밴드']] : id === 'aaii_md' ? [['one', '대출 잔고']] : []); }
  function bigChart(id) {
    var s = S[id], own = id === 'temp' || id === 'temp_b', o, el = box.querySelector('.ibd-ch'), rd = box.querySelector('.rd'), k;
    if (own) {
      var R = { all: ['1991', '2100'], '00': ['2000', '2004'], '08': ['2007', '2010'], 'new': [String(new Date().getFullYear() - 7), '2100'] }[zoom];
      o = signal(id, R[0], R[1], zoom === 'all' ? 12 : 0); o.tag = 1;
      if (zoom !== 'all') { k = D.wd.map(iso).indexOf(o.d[0]); o.lines = [[D.wm.slice(k, k + o.d.length), 'var(--ma)', '5 4', 1.4]]; o.key = [['var(--ma)', '200일선']]; }
      o.rec = D.recession; o.ev = D.crash; o.evdrop = 1;
    } else if (zoom === 'one') o = spec(id, 756);
    else {
      o = price(id, zoom === 'all', el.clientWidth < 700 ? 5 : 8); o.pr = IND[id] ? 66 : 0; o.nox = IND[id] ? 1 : 0; o.cap = IX[idx];
      if (zoom === 'all') { o.rec = D.recession; o.ev = D.crash; o.evdrop = 1; }
      if (id === 'supertrend' && zoom !== 'all') { k = spec(id, 756); o.lines = k.lines; o.key = k.key; }
      else { o.lines = [[zoom === 'all' ? D.wm.slice(o.k0) : D.ma, 'var(--ma)', '', 1.3]]; o.key = [['var(--ma)', '200일선']]; }
    }
    o.axis = 1; o.sw = zoom === 'all' ? 1.7 : 2;
    var c2 = box.querySelector('.c2'), two = c2 && zoom !== 'one', B = null, P2 = null; box.classList.toggle('two', !!two); if (c2) c2.hidden = !two;
    var P = plot(el, o); if (!P) return;
    if (two) { B = indi(id, zoom === 'all', o); B.pr = 66; B.rec = o.rec; B.sw = zoom === 'all' ? 1.2 : 1.6; P2 = plot(c2, B); }
    var few = o.runs > o.shown ? ', 길게 이어진 ' + o.shown + '번만(모두 ' + o.runs + '번)' : '';
    box.querySelector('.lg').innerHTML = s.levels.map(function (l) { return '<span><i style="background:' + col(l.w) + '"></i>' + wl(l.w) + '</span>'; }).join('') + (o.key || []).map(function (x) { return '<span><i style="background:' + x[0] + ';height:2px"></i>' + x[1] + '</span>'; }).join('') + (o.marks ? '<span><b style="color:var(--sl)">▼</b> SELL ' + (id === 'temp' ? '채권으로' : '채권이 절반 넘음') + '</span><span><b style="color:var(--by)">▲</b> BUY ' + (id === 'temp' ? '주식으로' : '주식이 절반 넘음') + few + '</span>' : '') + (o.rec ? '<span><i style="background:var(--rc2);height:10px;vertical-align:-1px"></i>미국 침체</span>' : '');
    var bn = box.querySelector('.bn'), n = o.y.length - 1;
    if (B && B.st) { var z = (B.real[n] - B.st.avg) / B.st.sd, nm = BAND[id][z > 2 ? 0 : z > 1 ? 1 : z >= -1 ? 2 : z >= -2 ? 3 : 4]; bn.innerHTML = '<b>지금 ' + nm + '</b> 평균보다 ' + sg(z, 1) + 'σ (' + (id === 'fg25' ? '2011' : '1991') + '년부터' + (id === 'pe' ? ', 50배 넘은 때 제외)' : ')'); } else bn.textContent = '';
    function vt(v) { return v === null || v === undefined ? '자료 없음' : Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('ko-KR') : String(v).replace('-', '−'); }
    function show(i) { rd.innerHTML = '<b>' + (zoom === 'one' ? o.d[i].slice(0, 7) : o.d[i]).replace(/-/g, '.') + '</b> ' + (zoom === 'one' ? (id === 'pe' ? 'S&P 500' : '마진대출(10억 달러)') : esc(IX[idx])) + ' ' + vt(o.y[i]) + (B ? ' · ' + esc(IND[id].replace(/\(.*/, '')) + ' <b>' + vt(B.real[i]) + (B.real[i] === null ? '' : id === 'dd' || id === 'aaii_md' ? '%' : id === 'pe' ? '배' : '') + '</b>' : '') + ' · <b>' + wl(o.w[i]) + '</b>'; }
    show(n);
    [el, two && c2].forEach(function (t) {
      if (!t) return;
      t.onpointermove = t.onpointerdown = function (e) { var i = P.at(e.clientX - t.getBoundingClientRect().left); show(i); P.line(i); if (P2) P2.line(i); };
      t.onpointerleave = function () { show(n); P.line(null); if (P2) P2.line(null); };
    });
  }

  // ---------- 이 전략대로 넣었다면 ----------
  function won(m) { m = Math.round(m); if (m < 10000) return m.toLocaleString('ko-KR') + '만원'; var e = Math.floor(m / 10000), r = m % 10000; return e.toLocaleString('ko-KR') + '억' + (r && e < 100 ? ' ' + r.toLocaleString('ko-KR') + '만' : '') + '원'; }
  function simHtml(id) {
    var y1 = Number(D.meta.latest_date.slice(0, 4)), y0 = S[id].from === '2011' ? 2011 : 1991, o = '', def = y1 - 10;
    for (var y = y1; y >= y0; y--) o += '<option value="' + y + '"' + (y === def ? ' selected' : '') + '>' + y + '년 초</option>';
    var pre = [[2000, '닷컴 버블 직전'], [2008, '금융위기 직전'], [2020, '코로나 직전']].filter(function (p) { return p[0] >= y0; });
    return '<section class="ibd-e ibd-sim" aria-label="계산기"><h2>이 전략대로 내 돈을 넣었다면</h2><div class="in">' +
      '<label>처음 넣는 돈<span><input id="ibS0" type="number" inputmode="numeric" min="0" max="1000000" step="100" value="1000">만원</span></label>' +
      '<label>매달 넣는 돈<span><input id="ibS1" type="number" inputmode="numeric" min="0" max="100000" step="10" value="50">만원</span></label>' +
      '<label>언제부터<span><select id="ibS2">' + o + '</select></span></label></div>' +
      '<div class="pre">' + pre.map(function (p) { return '<button type="button" data-y="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div>' +
      '<div class="out" aria-live="polite"></div><div class="ibd-ch sc"></div><div class="lg"><span><i style="background:var(--s4)"></i>내 돈</span><span><i style="background:var(--mu);height:2px"></i>넣은 돈</span></div>' +
      '<p class="bn">과거 계산이며 앞으로의 수익이 아니에요. 비용 0.1% 포함, 세금·환율·배당 제외. 출처: Yahoo Finance, FRED, ' + md(D.meta.latest_date) + '</p>' +
      '<div class="rl"><a href="/capital-gains-tax/">양도세 계산기</a><a href="' + CALC[id][0] + '">' + CALC[id][1] + '</a></div></section>';
  }
  function run(a, i0, first, add) { // 월말마다 넣고, 낙폭은 넣은 돈의 영향을 뺀 하루 단위 전략 낙폭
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
    var r = run(a, i0, first, add), h = run(X.hold, X.hold.m.indexOf(a.m[i0]), first, add), paid = r.y.map(function (_, i) { return first + add * Math.min(i, r.y.length - 2); }), last = r.y[r.y.length - 1], sum = paid[paid.length - 1];
    if (!sum) { out.innerHTML = '<p>넣을 돈을 적어 주세요.</p>'; box.querySelector('.sc').innerHTML = ''; return; }
    out.innerHTML = '<div class="m"><u>지금 금액</u><b>' + won(last) + '</b></div><div><u>넣은 돈</u><b>' + won(sum) + '</b></div><div><u>불어난 배수</u><b>' + (last / sum).toFixed(1) + '배</b></div><div><u>MDD 최대낙폭</u><b class="n">' + pc(r.mdd, 0) + '</b></div><p>그냥 보유했다면 ' + won(h.y[h.y.length - 1]) + ', MDD ' + pc(h.mdd, 0) + '</p>';
    var hi = Math.max.apply(0, r.y.concat(paid)), raw = hi / 4, p10 = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), st = [1, 2, 5, 10].filter(function (k) { return k * p10 >= raw; })[0] * p10, tk = [];
    for (var t = 0; t <= hi; t += st) tk.push(t);
    plot(box.querySelector('.sc'), { d: a.m.slice(i0).map(function (m) { return m + '-28'; }), y: r.y, lines: [[paid, 'var(--mu)', '5 4', 1.6]], range: [0, hi * 1.03], ticks: tk, fmt: function (v) { return v >= 10000 ? String(Math.round(v / 1000) / 10) + '억' : v ? v.toLocaleString('ko-KR') + '만' : '0'; }, axis: 1, sw: 1.8 });
  }
  function simLoad() {
    var k = idx; if (M[k] !== undefined) return sim();
    get('/data/strategies_sim_' + k + '.json').then(function (j) { return j && j.hold ? j : get('/assets/ib_strategies_sim_' + k + '.json?v=3'); }).then(function (j) { M[k] = j && j.hold ? j : null; if (k === idx) sim(); });
  }
  box.addEventListener('input', function (e) { if (e.target.closest('.ibd-sim')) sim(); });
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
    else if (b.hasAttribute('data-y')) { document.getElementById('ibS2').value = b.getAttribute('data-y'); sim(); track('dash_sim', { id: page }); }
    else if (b.hasAttribute('data-z')) { zoom = b.getAttribute('data-z'); Array.prototype.forEach.call(box.querySelectorAll('[data-z]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); bigChart(page); }
  });
  function restore() { // 전략 쪽에서 돌아오면 보던 자리로
    try { var y = sessionStorage.getItem('ib_dash_y'); sessionStorage.removeItem('ib_dash_y'); if (y !== null && (((performance.getEntriesByType('navigation')[0] || {}).type === 'back_forward') || /\/strategy\//.test(document.referrer))) scrollTo(0, Number(y)); } catch (e) {}
  }
  var rz; function redraw() { if (!D || !box.clientWidth) return; if (page) { bigChart(page); sim(); } else paint(); }
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(redraw, 150); });
  if (window.ResizeObserver) { var w0 = 0; new ResizeObserver(function () { var w = box.clientWidth; if (w && w !== w0) { w0 = w; redraw(); } }).observe(box); }

  function get(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function good(j) { return j && j.strategies && j.strategies.length >= 10 ? j : null; }
  function load() {
    var k = idx, p = J[k] ? Promise.resolve(J[k]) : (window.__ibD && window.__ibD[k] || get('/data/strategies_' + k + '.json')).then(function (j) { return good(j) || get('/assets/ib_strategies_' + k + '.json?v=3'); });
    p.then(function (j) {
      if (k !== idx) return;
      if (!good(j)) { box.innerHTML = '<div class="ibh-c">지금은 전략 값을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</div>'; return; }
      J[k] = D = j; S = {}; j.strategies.forEach(function (s) { S[s.id] = s; });
      if (page) detail(); else grid();
      if (!seen) { seen = true; if (!page) restore(); track('dash_view', {}); }
    });
  }
  load();
})();
