/* 투자전략 대시보드와 전략별 쪽 (2026-12-28)
 * 첫 화면: 투자정보 스타일 상단 히어로 배너 + 전략 여덟 칸(HOME).
 * 각 전략별 픽토그램·테마 테두리·한 줄 설명·주식/채권 표기·CAGR/5년수익/MDD(회색).
 * 전략별 쪽: <div id="ibDash" data-page="전략 id">. 1D/1W/1M 주기, 멀티 지표 비교(오버레이+동기화 서브패널), 원클릭 3종 프리셋 시뮬레이터.
 * 데이터: /data/strategies_{ndx,spx}.json, 계산기·5년수익은 /data/strategies_sim_{ndx,spx}.json (없으면 /assets/ib_strategies_*.json)
 */
(function () {
  'use strict';
  var box = document.getElementById('ibDash'); if (!box) return;
  var idx = 'ndx', J = {}, D = null, S = {}, M = {}, page = box.getAttribute('data-page'), zoom = '', tf = '', seen = false;
  var cmp = { ov: {}, sub: [] };
  try { if (JSON.parse(localStorage.getItem('ib_home_v3') || '{}').idx === 'spx') idx = 'spx'; } catch (e) {}
  var ETF = { ndx: 'QQQ', spx: 'SPY' }, IX = { ndx: '나스닥100', spx: 'S&P 500' };
  var URL_ = { temp: 'thermometer', temp_b: 'traffic-light', fg25: 'fear-greed', ma200: 'ma200', dd: 'drawdown', pe: 'per-band', aaii_md: 'margin-debt', supertrend: 'supertrend', rsi: 'rsi', vol: 'vix' };
  var HOME = ['temp', 'temp_b', 'fg25', 'ma200', 'dd', 'pe', 'supertrend', 'rsi'], MORE = ['vol', 'aaii_md'];
  var HUE = { temp: ['#edb83d', '#b07a00'], temp_b: ['#4fcf9f', '#0b8a60'], fg25: ['#ea8c46', '#c05a12'], ma200: ['#9d86ea', '#6a4fc4'], dd: ['#45b3c9', '#0f7f96'], pe: ['#dc8fcf', '#a8469a'], supertrend: ['#a7c64f', '#5f8200'], rsi: ['#93c5fd', '#2563eb'], vol: ['#c79be6', '#8650ae'], aaii_md: ['#cfa27a', '#8f5f35'] };
  var ICO_PATH = {
    temp: '<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/><line x1="11.5" y1="10" x2="11.5" y2="16.5"/>',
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
      temp: '200일선·추세·회사채 3개 악화 시만 채권 100%',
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
  var CALC = { temp: ['/rebalancing-backtest/', '비율 조정 계산기'], temp_b: ['/rebalancing-backtest/', '비율 조정 계산기'], fg25: ['/dip-buying-backtest/', '하락 때 매수 계산기'], dd: ['/dip-buying-backtest/', '하락 때 매수 계산기'], ma200: ['/momentum-ma-backtest/', '이동평균 계산기'], supertrend: ['/momentum-ma-backtest/', '이동평균 계산기'], pe: ['/dcf-fair-value/', '적정 주가 계산기'], aaii_md: ['/lump-vs-dca/', '한 번에 vs 나눠서'], rsi: ['/lump-vs-dca/', '한 번에 vs 나눠서'], vol: ['/monte-carlo-stock/', '내 주식 확률 계산기'] };
  var SUB_LIST = [['fg25', '공포탐욕'], ['rsi', 'RSI'], ['dd', '고점대비하락'], ['vol', 'VIX'], ['pe', 'PER'], ['aaii_md', '마진대출']];
  var IND = { fg25: '공포탐욕지수', rsi: 'RSI(14일)', vol: 'VIX', dd: '최고가 대비 하락(%)', pe: 'S&P 500 PER(배)', aaii_md: '마진대출 전년 대비(%)' };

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

  // ---------- 그림 ----------
  function plot(el, o) {
    var W = el.clientWidth, H = el.clientHeight; if (!W || !H || !o.y || !o.y.length) return null;
    var q = o.axis ? (W > 700 ? 1.25 : 1.05) : 1, n = o.y.length, pl = 2, pr = o.badge ? o.pr : o.pr ? o.pr * q : o.band ? 66 * q : o.axis ? 46 * q : 6, pt = o.band && o.ev ? 36 * q : o.axis || o.tag ? 20 * q : 4, pb = o.nox ? 6 : o.axis ? 24 * q : o.yr ? 22 : 4, f = o.log ? Math.log : function (x) { return x; };
    var a = o.y.slice(); (o.lines || []).forEach(function (l) { a = a.concat(l[0]); }); (o.lv || []).forEach(function (l) { a.push(l[0]); }); a = a.filter(function (v) { return v !== null && v !== undefined && isFinite(v); });
    if (!a.length) return null;
    var lo = o.range ? o.range[0] : Math.min.apply(0, a), hi = o.range ? o.range[1] : Math.max.apply(0, a), fl = f(lo), fh = f(hi); if (fh === fl) fh = fl + 1;
    function X(i) { return n <= 1 ? pl : pl + (W - pl - pr) * i / (n - 1); }
    function Y(v) { return pt + (H - pt - pb) * (1 - (f(v) - fl) / (fh - fl)); }
    function path(y, s, e) { var p = '', on = 0; for (var i = s || 0; i <= (e === undefined ? n - 1 : e); i++) { if (o.pick && y === o.y && y[i] !== null && (n - 1 - i) % o.pick) continue; if (y[i] === null || y[i] === undefined || !isFinite(y[i])) { on = 0; continue; } p += (on ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y[i]).toFixed(1); on = 1; } return p; }
    var g = '', post = '', i, st;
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
      tk.forEach(function (v) { g += '<path d="M' + pl + ' ' + Y(v).toFixed(1) + 'H' + (W - pr) + '" stroke="var(--ln)"/><text x="' + (W - pr + 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" fill="var(--mu)" font-size="' + 12 * q + '">' + (o.fmt ? o.fmt(v) : v >= 1000 ? Math.round(v).toLocaleString('ko-KR') : String(v).replace('-', '−')) + '</text>'; });
      if (!o.nox) { var yrs = [], last = '', monMode = n < 300 && o.d[0].slice(0, 4) === o.d[n - 1].slice(0, 4) || (o.d[n - 1].slice(0, 4) - o.d[0].slice(0, 4) <= 1);
        if (monMode) {
          o.d.forEach(function (d, k) { var ym = d.slice(0, 7); if (last && ym !== last) yrs.push([k, Number(ym.slice(5)) + '월']); last = ym; });
        } else {
          o.d.forEach(function (d, k) { var y = d.slice(0, 4); if (last && y !== last) yrs.push([k, y]); last = y; });
        }
        var gap = Math.ceil(yrs.length / (W < 480 ? 5 : 9)) || 1; yrs.forEach(function (yr, k) { if (k % gap === 0 && X(yr[0]) < W - pr - 14 && X(yr[0]) > 14) g += '<text x="' + X(yr[0]).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" fill="var(--mu)" font-size="' + 12 * q + '">' + yr[1] + '</text>'; }); }
    }
    if (o.shade) for (i = 0; i < n; i++) if (o.w[i] < o.shade) { st = i; while (i < n - 1 && o.w[i + 1] < o.shade) i++; g += '<rect x="' + X(st).toFixed(1) + '" y="' + pt + '" width="' + Math.max(1.5, X(Math.min(i + 1, n - 1)) - X(st)).toFixed(1) + '" height="' + (H - pt - pb) + '" fill="var(--sh)"/>'; }
    (o.lv || []).forEach(function (l) { var y = Y(l[0]).toFixed(1); g += '<path d="M' + pl + ' ' + y + 'H' + (W - pr) + '" stroke="var(--mu)" stroke-dasharray="4 4" opacity=".7"/>'; if ((o.axis || o.yr) && l[1]) post += '<text x="' + (pl + 2) + '" y="' + (y - 5) + '" fill="var(--mu)" font-size="' + 12 * q + '" font-weight="700" paint-order="stroke" stroke="var(--cd)" stroke-width="4">' + l[1] + '</text>'; });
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
    if (o.badge) { var by = Math.max(10, Math.min(H - pb - 10, Y(o.y[z]))); g += '<rect x="' + (W - pr + 5) + '" y="' + (by - 10).toFixed(1) + '" width="' + (pr - 5) + '" height="20" rx="4" fill="var(--s4)"/><text x="' + (W - pr / 2 + 2.5) + '" y="' + (by + 4.5).toFixed(1) + '" text-anchor="middle" fill="var(--cd)" font-size="12" font-weight="800">' + o.badge + '</text>'; }
    if (o.axis) g += '<path class="cx" d="" stroke="var(--mu)"/>';
    el.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + g + '</svg>';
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
    o = { d: d.slice(a, b), y: D.wc.slice(a, b), log: 1, shade: id === 'temp' ? .1 : .5, marks: [] }; var cutw = o.shade; o.w = wAt(id, o.d);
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
    return { tf: curTf, d: ds, y: ys, ma: mas, st: null, sd: null, mapIdx: mapIdx, all: z === 'all' };
  }
  function buildMainChart(id, base, most) {
    var o = { d: base.d, y: base.y, lines: [], key: [], marks: [], shade: id === 'temp' ? .1 : .5, axis: 1, tag: 1, log: base.all || zoom === 'new' ? 1 : 0 };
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
      o.lines.push([base.ma, 'var(--ma)', '5 4', 1.15]);
      o.key.push(['var(--ma)', '200일선']);
    }
    if (cmp.ov.st && base.st && base.sd) {
      o.lines.push([base.st.map(function (v, k) { return base.sd[k] ? v : null; }), 'var(--gd)', '', 1.25]);
      o.lines.push([base.st.map(function (v, k) { return base.sd[k] ? null : v; }), 'var(--al)', '', 1.25]);
      o.key.push(['var(--gd)', '슈퍼트렌드(상승)'], ['var(--al)', '슈퍼트렌드(하락)']);
    }
    if (zoom === 'all' || zoom === '00' || zoom === '08' || zoom === 'new') {
      o.rec = D.recession; o.ev = D.crash; o.evdrop = 1;
    }
    return o;
  }
  function buildSub(subId, base, isLast) {
    var o = { d: base.d, axis: 1, lv: [], lines: [], cap: IND[subId], capCol: HUE[subId] ? HUE[subId][0] : 'var(--tx)', stroke: HUE[subId] ? HUE[subId][0] : 'var(--s4)', nox: !isLast }, v, src, z;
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
    if (subId === 'dd') { o.lv = [[-10, '−10%']]; return o; }
    var cut = subId === 'pe' ? 50 : null, u = v.filter(function (x) { return x !== null && x !== undefined && (!cut || x <= cut); });
    if (u.length) {
      var avg = u.reduce(function (a, b) { return a + b; }, 0) / u.length, sd = Math.sqrt(u.reduce(function (a, b) { return a + (b - avg) * (b - avg); }, 0) / u.length), lo = Math.min.apply(0, u), hi = Math.max.apply(0, u);
      o.st = { avg: avg, sd: sd };
      if (base.all || subId === 'pe') {
        o.band = { avg: avg, sd: sd, name: BAND[subId], unit: subId === 'pe' ? '배' : subId === 'aaii_md' ? '%' : '', dp: subId === 'pe' ? 1 : 0 };
        o.range = subId === 'fg25' ? [0, 100] : [Math.max(lo - sd * .3, subId === 'vol' ? 5 : -1e9), Math.max(cut ? Math.min(cut, hi) : hi, avg + 2.6 * sd)];
        if (cut) o.y = o.y.map(function (x) { return x === null ? null : Math.min(x, o.range[1]); });
        if (base.all && base.tf === '1W' && (subId === 'rsi' || subId === 'fg25')) o.pick = subId === 'rsi' ? 4 : 2;
      } else if (subId === 'fg25') { o.range = [0, 100]; o.lv = [[75, '탐욕 75'], [25, '공포 25']]; o.ticks = [0, 50, 100]; }
      else if (subId === 'rsi') { o.range = [15, 90]; o.lv = [[70, '과열 70'], [30, '과매도 30']]; o.ticks = [30, 50, 70]; }
      else if (subId === 'vol') o.lv = [[20, 'VIX 20'], [30, 'VIX 30'], [40, 'VIX 40']];
      else o.lv = [[0, '0% 아래면 줄임']];
    }
    return o;
  }

  // ---------- 첫 화면 ----------
  function ratio(w) { return '<span class="rt"><b>' + wl(w) + '</b>' + bar(w) + '</span>'; }
  function big(s) {
    return '<span class="bg"><span>CAGR <u>연평균</u><b>' + pc(s.cagr) + '</b></span><span>5년수익 <u>최근 5년</u><b class="r5" data-r5="' + s.id + '">' + r5Txt(s.id) + '</b></span><span>MDD <u>최대낙폭</u><b class="n">' + pc(s.mdd, 0) + '</b></span></span>';
  }
  function aria(s) { return 'aria-label="' + s.name + ' 자세히 보기. CAGR ' + pc(s.cagr) + ', 5년수익 ' + r5Txt(s.id) + ', MDD ' + pc(s.mdd, 0) + ', 오늘 ' + wl(s.w) + '"'; }
  function seg() { return '<div class="ibh-seg" role="group" aria-label="지수 고르기">' + ['ndx', 'spx'].map(function (k) { return '<button type="button" data-ix="' + k + '" aria-pressed="' + (k === idx) + '">' + esc(IX[k]) + '</button>'; }).join('') + '</div>'; }
  function grid() {
    var late = (Date.now() - Date.parse(D.meta.latest_date + 'T21:00:00Z')) / 864e5 > 5;
    box.className = 'ibd';
    var own = { temp: 1, temp_b: 1 };
    box.innerHTML =
      '<header class="ibd-hero">' +
        '<div class="ibd-ht">' +
          '<h1>미국증시 투자전략</h1>' +
          '<p>' + md(D.meta.latest_date) + ' 마감 · 오늘의 주식·채권 비율과 8가지 핵심 전략을 한눈에 봅니다' + (late ? ' (갱신 지연 중)' : '') + '</p>' +
        '</div>' +
        '<div class="ibd-hr">' +
          '<span class="ky"><b>오늘의 비율</b><i></i>주식(' + ETF[idx] + ')<i class="bd"></i>채권(SGOV)</span>' +
          seg() +
        '</div>' +
      '</header>' +
      '<div class="ibd-h">' + HOME.map(function (id) {
        var s = S[id];
        return '<a class="k' + (own[id] ? ' o' : '') + '" ' + hue(id) + ' data-s="' + id + '" href="/strategy/' + URL_[id] + '/" ' + aria(s) + '><h2>' + ico(id) + '<span>' + s.name + '</span></h2><span class="ar" aria-hidden="true">↗</span><p>' + RULE1(id) + '</p>' + ratio(s.w) + '<span class="v" data-v="' + id + '"></span>' + big(s) + '</a>';
      }).join('') + '</div>' +
      '<div class="ibd-k"><span>공포탐욕지수는 자료가 2011년부터라 성적도 2011년부터예요 · 상세 비교·시뮬레이션은 각 전략 클릭</span><span>다른 전략 ' + MORE.map(function (id) { return '<a href="/strategy/' + URL_[id] + '/">' + S[id].name + '</a>'; }).join(' · ') + '</span></div>';
    paint();
    simLoad();
  }
  function paint() {
    var small = innerWidth < 760;
    Array.prototype.forEach.call(box.querySelectorAll('[data-v]'), function (el) {
      var id = el.getAttribute('data-v'), o, v; if (!el.clientWidth) return;
      if (id === 'temp' || id === 'temp_b') { o = signal(id, small ? '1997' : '1991', '2100', 12); o.sw = small ? 1.05 : 1.25; o.tag = !small; o.yr = 2; }
      else { o = spec(id, small ? 250 : 756); o.sw = small ? 1.0 : 1.15; o.yr = 1; }
      v = id === 'pe' ? D.pe_now || Math.round(D.pe[D.pe.length - 1][1] / D.pe[D.pe.length - 1][2] * 10) / 10 : o.y[o.y.length - 1];
      o.badge = v >= 1000 ? n0(v) : String(v).replace('-', '−') + (id === 'pe' ? '배' : id === 'dd' ? '%' : '');
      o.pr = o.badge.length * 7.4 + 12;
      plot(el, o);
    });
  }
  function n0(v) { return Math.round(v).toLocaleString('ko-KR'); }

  // ---------- 크게 보기 ----------
  function rows(r) { return r.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join(''); }
  function limits(s) {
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
  function why(s) {
    var l = D.lamps, n;
    if (s.id === 'temp') { n = [l.trend, l.slope, l.credit].filter(Boolean).length; return s.w > .5 ? '빨간불 ' + n + '개. 셋 다 빨간불이면 채권으로 옮겨요.' : n === 3 ? '셋 다 빨간불이에요.' : '빨간불은 줄었고, 추세가 돌아오면 주식으로 옮겨요.'; }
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
    var base = id === 'temp' || id === 'temp_b'
      ? [['all', '전체'], ['00', '2000~03'], ['08', '2007~09'], ['new', '최근 7년'], ['3y', '3년'], ['1y', '1년']]
      : [['3y', '최근 3년'], ['1y', '1년'], ['new', '7년'], ['all', '전체']];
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
  function detail() {
    var id = page;
    initCmp(id);
    var s = S[id], own = id === 'temp' || id === 'temp_b', rule = id === 'temp' ? '추세가 꺾이고 회사채 시장까지 불안할 때만 채권으로 옮겨 큰 폭락을 피하는 전략' : s.rule;
    var note = '신호 다음 거래일 종가에 거래, 비용 0.1%, 세금과 배당은 빼고 계산. 1999년 전 QQQ와 2020년 전 SGOV는 지수와 3개월 국채 금리로 대신 계산. ' + (NOTE[id] || '') + (G5[id] ? GUARD : '') + ' 과거 자료를 보고 고른 규칙이라 앞으로도 같은 결과가 나온다는 뜻은 아닙니다.';
    if (!zooms(id).some(function (z) { return z[0] === zoom; })) zoom = zooms(id)[0][0];
    if (!tf) tf = (zoom === '3y' || zoom === '1y') ? '1D' : '1W';
    box.className = 'ibd big' + (cmp.sub.length ? ' two' : '');
    box.innerHTML = '<div class="ibd-top"><a class="bk" href="/" data-back>← 전략 모두 보기</a>' + seg() + '</div>' +
      '<section class="ibd-e' + (own ? ' my' : '') + '" ' + hue(id) + ' aria-label="' + s.name + '">' +
      (own ? '<span class="lb">1991년부터 수익 ' + rank(id, 'long') + ' · 2011년부터 수익 ' + rank(id, 'late') + ' (여덟 전략 비교)</span>' : '') +
      '<div class="hd"><div class="nm"><h1>' + ico(id) + '<span>' + s.name + '</span></h1><p class="now"><b>오늘 ' + wl(s.w) + '</b>' + bar(s.w) + '<span>' + why(s) + '</span></p></div>' + big(s) + '</div>' +
      '<div class="cp"><span class="rd"></span><div class="ctrl"><span class="tf" role="group" aria-label="봉 주기">' +
      ['1D', '1W', '1M'].map(function (t) { return '<button type="button" data-tf="' + t + '" aria-pressed="' + (t === tf) + '">' + t + '</button>'; }).join('') +
      '</span><span class="zm" role="group" aria-label="기간 고르기">' +
      zooms(id).map(function (z) { return '<button type="button" data-z="' + z[0] + '" aria-pressed="' + (z[0] === zoom) + '">' + z[1] + '</button>'; }).join('') +
      '</span></div></div>' +
      cmpBarHtml() +
      '<div class="ibd-ch"></div><div class="ibd-subs"></div><div class="lg"></div><p class="bn"></p>' +
      '<div class="ds">' + lampPanel(s) + '<div class="inf"><dl>' + s.levels.map(function (l) { return '<div class="lv' + (Math.abs(l.w - s.w) < .01 ? ' on' : '') + '"><dt><b>' + wl(l.w) + '</b>' + bar(l.w) + '</dt><dd>' + l.when + '</dd></div>'; }).join('') + '</dl><dl class="fx">' + limits(s) + '</dl></div><div class="ft"><details><summary>규칙과 계산 기준</summary><p>' + rule + '</p><dl class="fx">' + more(s) + '</dl><p>' + note + '</p></details>' + (GO[id] ? '<a class="go" href="' + GO[id][0] + '">' + GO[id][1] + '</a>' : '') + '</div></div></section>' +
      simHtml(id) +
      '<nav class="ibd-o" aria-label="다른 전략"><b>다른 전략</b>' + D.strategies.filter(function (x) { return x.id !== id; }).map(function (x) { return '<a href="/strategy/' + URL_[x.id] + '/">' + x.name + '<span>' + wl(x.w) + '</span></a>'; }).join('') + '</nav>';
    bigChart(id); simLoad();
  }
  function bigChart(id) {
    var s = S[id], o, el = box.querySelector('.ibd-ch'), subsEl = box.querySelector('.ibd-subs'), rd = box.querySelector('.rd');
    if (!el || !subsEl) return;
    var activeSubs = zoom === 'one' ? [] : cmp.sub.slice();
    box.classList.toggle('two', activeSubs.length > 0);
    var base = null, BList = [], PList = [];
    if (zoom === 'one') {
      o = spec(id, 756); o.axis = 1; o.sw = 1.45;
      subsEl.innerHTML = '';
    } else {
      base = buildBase(id, zoom, tf);
      o = buildMainChart(id, base, el.clientWidth < 700 ? 5 : 8);
      o.pr = activeSubs.length ? 66 : 0;
      o.nox = activeSubs.length ? 1 : 0;
      o.cap = IX[idx] + ' (' + tf + ')';
      o.sw = base.all ? 1.25 : 1.45;
    }
    var P = plot(el, o); if (!P) return;
    subsEl.innerHTML = activeSubs.map(function (subId) { return '<div class="ibd-ch c2" data-sub-box="' + subId + '"></div>'; }).join('');
    activeSubs.forEach(function (subId, i) {
      var subEl = subsEl.children[i];
      var B = buildSub(subId, base, i === activeSubs.length - 1);
      B.pr = 66; B.rec = o.rec; B.sw = base.all ? 1.05 : 1.25;
      var Ps = plot(subEl, B);
      if (Ps) { BList.push({ id: subId, B: B, el: subEl, P: Ps }); PList.push(Ps); }
    });
    var few = o.runs > o.shown ? ', 길게 이어진 ' + o.shown + '번만(모두 ' + o.runs + '번)' : '';
    box.querySelector('.lg').innerHTML = s.levels.map(function (l) { return '<span><i style="background:' + col(l.w) + '"></i>' + wl(l.w) + '</span>'; }).join('') +
      (o.key || []).map(function (x) { return '<span><i style="background:' + x[0] + ';height:2px"></i>' + x[1] + '</span>'; }).join('') +
      BList.map(function (x) { return '<span><i style="background:' + HUE[x.id][0] + ';height:2px"></i>' + esc(IND[x.id].replace(/\(.*/, '')) + '</span>'; }).join('') +
      (o.marks ? '<span><b style="color:var(--sl)">▼</b> SELL ' + (id === 'temp' ? '채권으로' : '채권이 절반 넘음') + '</span><span><b style="color:var(--by)">▲</b> BUY ' + (id === 'temp' ? '주식으로' : '주식이 절반 넘음') + few + '</span>' : '') +
      (o.rec ? '<span><i style="background:var(--rc2);height:10px;vertical-align:-1px"></i>미국 침체</span>' : '');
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
        return ' · ' + esc(IND[x.id].replace(/\(.*/, '')) + ' <b style="color:' + HUE[x.id][0] + '">' + vt(val) + unit + '</b>';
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
    var pre = [[2000, '닷컴 버블 직전'], [2008, '금융위기 직전'], [2020, '코로나 직전']].filter(function (p) { return p[0] >= y0; });
    return '<section class="ibd-e ibd-sim" aria-label="계산기"><h2>이 전략대로 내 돈을 넣었다면</h2>' +
      '<div class="pre-set" role="group" aria-label="기본 세팅 3종">' +
      presets.map(function (p, i) { return '<button type="button" data-pre="' + p[0] + '" data-p0="' + p[3] + '" data-p1="' + p[4] + '" data-p2="' + p[5] + '" aria-pressed="' + (i === 0) + '"><b>' + p[1] + '</b><span>' + p[2] + '</span></button>'; }).join('') +
      '</div>' +
      '<div class="in">' +
      '<label>처음 넣는 돈<span><input id="ibS0" type="number" inputmode="numeric" min="0" max="1000000" step="100" value="500">만원</span></label>' +
      '<label>매달 넣는 돈<span><input id="ibS1" type="number" inputmode="numeric" min="0" max="100000" step="10" value="100">만원</span></label>' +
      '<label>언제부터<span><select id="ibS2">' + o + '</select></span></label></div>' +
      '<div class="pre">' + pre.map(function (p) { return '<button type="button" data-y="' + p[0] + '">' + p[1] + '</button>'; }).join('') + '</div>' +
      '<div class="out" aria-live="polite"></div><div class="ibd-ch sc"></div><div class="lg"><span><i style="background:var(--s4)"></i>내 돈</span><span><i style="background:var(--mu);height:2px"></i>넣은 돈</span></div>' +
      '<p class="bn">과거 계산이며 앞으로의 수익이 아니에요. 비용 0.1% 포함, 세금·환율·배당 제외. 출처: Yahoo Finance, FRED, ' + md(D.meta.latest_date) + '</p>' +
      '<div class="rl"><a href="' + CALC[id][0] + '">' + CALC[id][1] + '</a><a href="/capital-gains-tax/">양도세 계산기</a><a href="/sim-us-tax-isa/">미국주식·ISA 절세 시뮬레이터</a><a href="/sim-fire-retirement/">은퇴·FIRE 시뮬레이터</a></div></section>';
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
    var r = run(a, i0, first, add), h = run(X.hold, X.hold.m.indexOf(a.m[i0]), first, add), paid = r.y.map(function (_, i) { return first + add * Math.min(i, r.y.length - 2); }), last = r.y[r.y.length - 1], sum = paid[paid.length - 1];
    if (!sum) { out.innerHTML = '<p>넣을 돈을 적어 주세요.</p>'; box.querySelector('.sc').innerHTML = ''; return; }
    out.innerHTML = '<div class="m"><u>지금 금액</u><b>' + won(last) + '</b></div><div><u>넣은 돈</u><b>' + won(sum) + '</b></div><div><u>불어난 배수</u><b>' + (last / sum).toFixed(1) + '배</b></div><div><u>MDD 최대낙폭</u><b class="n">' + pc(r.mdd, 0) + '</b></div><p>그냥 보유했다면 ' + won(h.y[h.y.length - 1]) + ', MDD ' + pc(h.mdd, 0) + '</p>';
    var hi = Math.max.apply(0, r.y.concat(paid)), raw = hi / 4, p10 = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), st = [1, 2, 5, 10].filter(function (k) { return k * p10 >= raw; })[0] * p10, tk = [];
    for (var t = 0; t <= hi; t += st) tk.push(t);
    plot(box.querySelector('.sc'), { d: a.m.slice(i0).map(function (m) { return m + '-28'; }), y: r.y, lines: [[paid, 'var(--mu)', '5 4', 1.2]], range: [0, hi * 1.03], ticks: tk, fmt: function (v) { return v >= 10000 ? String(Math.round(v / 1000) / 10) + '억' : v ? v.toLocaleString('ko-KR') + '만' : '0'; }, axis: 1, sw: 1.8 });
  }
  function simLoad() {
    var k = idx;
    if (M[k] !== undefined) { updateR5(); if (page) sim(); return; }
    get('/data/strategies_sim_' + k + '.json').then(function (j) { return j && j.hold ? j : get('/assets/ib_strategies_sim_' + k + '.json?v=3'); }).then(function (j) {
      M[k] = j && j.hold ? j : null;
      if (k === idx) { updateR5(); if (page) sim(); }
    });
  }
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
      if ((zoom === 'all' || zoom === '00' || zoom === '08' || zoom === 'new') && tf === '1D') {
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
