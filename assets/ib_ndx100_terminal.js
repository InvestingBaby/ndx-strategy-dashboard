/* 나스닥 개별주분석 V1.19 (나스닥 100 · Finviz 터미널 + 좌측 탐색탭 + 시장 브레드스 + 관심종목 + 볼린저/주봉 + 전략 자동연결) */
(function () {
  var host = document.getElementById('ibNdx100');
  if (!host) return;

  if (!document.getElementById('ibNdx100Css')) {
    var st = document.createElement('style');
    st.id = 'ibNdx100Css';
    st.textContent =
      '.ibnx-wrap{background:var(--cd,#0f172a);border:1px solid var(--ln,#1e293b);border-radius:16px;padding:16px 18px;margin:14px 0;color:var(--tx,#f1f5f9)}' +
      '.ibnx-top{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}' +
      '.ibnx-top h2{margin:0;font-size:18px;font-weight:900;letter-spacing:-.03em;color:var(--tx,#f1f5f9)}' +
      '.ibnx-top .sub{font-size:11.5px;color:var(--mu,#94a3b8);margin-top:2px}' +
      /* Breadth bar */
      '.ibnx-breadth{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:12px;padding:8px 10px;border-radius:10px;background:var(--bg,#0b1120);border:1px solid var(--ln,#1e293b);font-size:11.5px}' +
      '.ibnx-bpill{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:7px;border:1px solid var(--ln,#23324d);background:var(--cd,#111a2c);color:var(--mu,#94a3b8);font-size:11px;font-weight:800;cursor:pointer;font-family:inherit;transition:.12s;font-variant-numeric:tabular-nums}' +
      '.ibnx-bpill:hover{border-color:#38bdf8;color:var(--tx,#f1f5f9)}' +
      '.ibnx-bpill.on{background:#38bdf8;border-color:#38bdf8;color:#041522}' +
      '.ibnx-bpill.on b{color:#041522!important}' +
      /* Main 2-col layout */
      '.ibnx-grid{display:grid;grid-template-columns:274px minmax(0,1fr);gap:12px;align-items:start}' +
      /* Left sidebar */
      '.ibnx-side{background:var(--bg,#0b1120);border:1px solid var(--ln,#1e293b);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:7px}' +
      '.ibnx-search{width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--ln,#334155);background:var(--cd,#111a2c);color:var(--tx,#f1f5f9);font-size:12.5px;font-weight:700;outline:none;font-family:inherit}' +
      '.ibnx-search:focus{border-color:#38bdf8}' +
      '.ibnx-sorts,.ibnx-secs{display:flex;gap:4px;flex-wrap:wrap}' +
      '.ibnx-chip{border:1px solid var(--ln,#23324d);background:var(--cd,#111a2c);color:var(--mu,#94a3b8);font-size:11px;font-weight:800;padding:4px 8px;border-radius:7px;cursor:pointer;font-family:inherit;transition:.12s}' +
      '.ibnx-chip:hover{color:var(--tx,#f1f5f9);border-color:#38bdf8}' +
      '.ibnx-chip.on{background:#38bdf8;border-color:#38bdf8;color:#041522}' +
      '.ibnx-cnt{font-size:10.5px;color:var(--mu,#94a3b8);display:flex;justify-content:space-between;align-items:center;padding:0 2px}' +
      '.ibnx-list{max-height:540px;overflow-y:auto;display:flex;flex-direction:column;gap:3px;padding-right:2px;scrollbar-width:thin}' +
      '.ibnx-row{display:grid;grid-template-columns:20px 20px minmax(0,1fr) auto;align-items:center;gap:5px;padding:7px 8px;border-radius:8px;cursor:pointer;border:1px solid transparent;transition:.12s}' +
      '.ibnx-row:hover{background:var(--cd,#111a2c)}' +
      '.ibnx-row.on{background:color-mix(in srgb,#38bdf8 15%,var(--cd,#111a2c));border-color:color-mix(in srgb,#38bdf8 55%,var(--ln,#23324d))}' +
      '.ibnx-star{border:0;background:transparent;padding:0;cursor:pointer;font-size:13px;line-height:1;color:var(--mu,#64748b)}' +
      '.ibnx-star.on{color:#f59e0b}' +
      '.ibnx-rk{font-size:10.5px;font-weight:800;color:var(--mu,#94a3b8);text-align:center;font-variant-numeric:tabular-nums}' +
      '.ibnx-nm{min-width:0}.ibnx-nm b{display:block;font-size:12.5px;font-weight:900;line-height:1.15;color:var(--tx,#f1f5f9)}.ibnx-nm span{display:block;font-size:10.5px;color:var(--mu,#94a3b8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.ibnx-pr{text-align:right;font-variant-numeric:tabular-nums}.ibnx-pr b{display:block;font-size:12px;font-weight:800;color:var(--tx,#f1f5f9)}.ibnx-pr span{font-size:10.5px;font-weight:800}' +
      /* Right Finviz Terminal */
      '.ibnx-term{background:var(--bg,#0b1120);border:1px solid var(--ln,#1e293b);border-radius:12px;overflow:hidden}' +
      '.ibnx-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 14px;border-bottom:1px solid var(--ln,#1e293b);background:var(--cd,#111a2c)}' +
      '.ibnx-hd-l{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
      '.ibnx-hd-l h3{margin:0;font-size:20px;font-weight:900;letter-spacing:-.02em;color:var(--tx,#f1f5f9)}' +
      '.ibnx-hd-l .kn{font-size:13px;font-weight:700;color:var(--mu,#94a3b8)}' +
      '.ibnx-badge{display:inline-flex;align-items:center;padding:2px 7px;border-radius:6px;font-size:10.5px;font-weight:800;border:1px solid var(--ln,#334155);background:var(--bg,#0b1120);color:var(--mu,#94a3b8)}' +
      '.ibnx-badge.gc{background:rgba(34,197,94,.15);color:#4ade80;border-color:rgba(34,197,94,.4)}' +
      '.ibnx-badge.dc{background:rgba(244,63,94,.15);color:#fb7185;border-color:rgba(244,63,94,.4)}' +
      '.ibnx-hd-r{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-variant-numeric:tabular-nums}' +
      '.ibnx-hd-r .pr{font-size:22px;font-weight:900;color:var(--tx,#f1f5f9)}' +
      '.ibnx-links{display:flex;gap:5px;align-items:center;flex-wrap:wrap}' +
      '.ibnx-links a{font-size:10.5px;font-weight:800;color:var(--mu,#94a3b8);text-decoration:none;padding:4px 8px;border-radius:6px;border:1px solid var(--ln,#334155);background:var(--bg,#0b1120)}' +
      '.ibnx-links a:hover{color:#38bdf8;border-color:#38bdf8}' +
      '.ibnx-diag{padding:8px 14px;border-bottom:1px solid var(--ln,#1e293b);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;background:color-mix(in srgb,#2dd4bf 7%,var(--bg,#0b1120))}' +
      '.ibnx-scores{display:inline-flex;gap:5px;flex-wrap:wrap;font-size:10.5px;font-weight:800}' +
      '.ibnx-scores span{padding:2px 6px;border-radius:5px;background:var(--cd,#111a2c);border:1px solid var(--ln,#23324d);color:var(--mu,#94a3b8)}' +
      '.ibnx-scores b{color:#2dd4bf;margin-left:2px}' +
      '.ibnx-chart-box{padding:8px 12px 6px;border-bottom:1px solid var(--ln,#1e293b)}' +
      '.ibnx-bar-ctrl{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;font-size:11px;color:var(--mu,#94a3b8);font-variant-numeric:tabular-nums}' +
      '.ibnx-seg{display:inline-flex;background:var(--cd,#111a2c);border:1px solid var(--ln,#23324d);border-radius:7px;padding:2px;gap:2px}' +
      '.ibnx-seg button{border:0;background:transparent;color:var(--mu,#94a3b8);font-size:11px;font-weight:800;padding:4px 8px;border-radius:5px;cursor:pointer;font-family:inherit}' +
      '.ibnx-seg button.on{background:#38bdf8;color:#041522}' +
      '.ibnx-52w{padding:9px 14px;border-bottom:1px solid var(--ln,#1e293b);display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--mu,#94a3b8);font-variant-numeric:tabular-nums}' +
      '.ibnx-track{flex:1;min-width:130px;position:relative;height:7px;border-radius:99px;background:var(--cd,#111a2c);border:1px solid var(--ln,#23324d)}' +
      '.ibnx-fill{position:absolute;top:0;bottom:0;left:0;border-radius:99px;background:linear-gradient(90deg,#f43f5e,#f59e0b,#22c55e)}' +
      '.ibnx-pin{position:absolute;top:-4px;width:13px;height:13px;border-radius:50%;background:#fff;border:2.5px solid #38bdf8;transform:translateX(-50%)}' +
      /* Strategy auto-match bridge */
      '.ibnx-strat{padding:10px 14px;border-bottom:1px solid var(--ln,#1e293b);background:color-mix(in srgb,#38bdf8 6%,var(--bg,#0b1120));display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}' +
      '.ibnx-strat-l{font-size:12px;line-height:1.4}.ibnx-strat-l b{color:var(--tx,#f1f5f9)}' +
      '.ibnx-strat-l span{display:block;font-size:11px;color:var(--mu,#94a3b8)}' +
      '.ibnx-strat-btns{display:flex;gap:6px;flex-wrap:wrap}' +
      '.ibnx-slink{display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:8px;font-size:11.5px;font-weight:800;text-decoration:none;border:1px solid color-mix(in srgb,#38bdf8 48%,var(--ln,#334155));background:var(--cd,#111a2c);color:var(--tx,#f1f5f9);transition:.12s}' +
      '.ibnx-slink:hover{border-color:#38bdf8;color:#38bdf8}' +
      '.ibnx-slink.pri{background:#38bdf8;border-color:#38bdf8;color:#041522}' +
      '.ibnx-slink.pri:hover{filter:brightness(1.06);color:#041522}' +
      '.ibnx-peers{padding:8px 14px;border-bottom:1px solid var(--ln,#1e293b);display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:11px;color:var(--mu,#94a3b8)}' +
      '.ibnx-peer{padding:4px 8px;border-radius:6px;border:1px solid var(--ln,#334155);background:var(--cd,#111a2c);color:var(--tx,#f1f5f9);font-size:11px;font-weight:800;cursor:pointer;font-family:inherit}' +
      '.ibnx-peer:hover{border-color:#38bdf8;color:#38bdf8}' +
      /* Desktop 6-col Finviz matrix */
      '.ibnx-tbl-wrap{overflow-x:auto}' +
      '.ibnx-tbl{width:100%;border-collapse:collapse;font-size:11.5px;font-variant-numeric:tabular-nums}' +
      '.ibnx-tbl td{padding:6px 8px;border-bottom:1px solid var(--ln,#1e293b);border-right:1px solid var(--ln,#1e293b);white-space:nowrap}' +
      '.ibnx-tbl td:last-child{border-right:0}.ibnx-tbl tr:last-child td{border-bottom:0}' +
      '.ibnx-tbl td.k{color:var(--mu,#94a3b8);font-weight:600}' +
      '.ibnx-tbl td.v{font-weight:800;text-align:right;color:var(--tx,#f1f5f9)}' +
      /* Mobile 2-col card grid (hidden on desktop) */
      '.ibnx-mkvs{display:none;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:10px}' +
      '.ibnx-mkv{padding:7px 9px;border-radius:8px;background:var(--cd,#111a2c);border:1px solid var(--ln,#1e293b);display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;font-variant-numeric:tabular-nums}' +
      '.ibnx-mkv span{color:var(--mu,#94a3b8)}.ibnx-mkv b{font-weight:800;text-align:right}' +
      /* Calc footer strip */
      '.ibnx-calcs{padding:8px 14px;border-top:1px solid var(--ln,#1e293b);display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--mu,#94a3b8);background:var(--cd,#111a2c)}' +
      '.ibnx-calcs a{color:var(--tx,#f1f5f9);text-decoration:none;padding:3px 8px;border-radius:6px;border:1px solid var(--ln,#334155);font-weight:700;font-size:11px}' +
      '.ibnx-calcs a:hover{border-color:#38bdf8;color:#38bdf8}' +
      '.ibnx-pos{color:#22c55e!important}.ibnx-neg{color:#f43f5e!important}' +
      /* Light theme high-contrast fixes */
      'html.light .ibnx-wrap{background:#fff;border-color:#cbd5e1;color:#0f172a}' +
        'html.light .ibnx-top h2,html.light .ibnx-tk,html.light .ibnx-pr,html.light .ibnx-nm,html.light .ibnx-row .tk,html.light .ibnx-row .pr,html.light .ibnx-mkv b,html.light .ibnx-tbl td.v,html.light .ibnx-strat-title{color:#0f172a!important}' +
        'html.light .ibnx-top .sub,html.light .ibnx-meta,html.light .ibnx-row .nm,html.light .ibnx-tbl td.k,html.light .ibnx-mkv span,html.light .ibnx-strat-desc{color:#475569!important}' +
        'html.light .ibnx-chip,html.light .ibnx-bpill,html.light .ibnx-peer,html.light .ibnx-seg button{color:#334155}' +
      'html.light .ibnx-breadth,html.light .ibnx-side,html.light .ibnx-term{background:#f8fafc;border-color:#cbd5e1}' +
      'html.light .ibnx-hd,html.light .ibnx-search,html.light .ibnx-chip,html.light .ibnx-bpill,html.light .ibnx-peer,html.light .ibnx-seg,html.light .ibnx-slink,html.light .ibnx-mkv,html.light .ibnx-calcs{background:#fff;border-color:#cbd5e1}' +
      'html.light .ibnx-slink.pri{background:#0284c7;border-color:#0284c7;color:#fff}' +
      'html.light .ibnx-scores b{color:#0d9488}' +
      'html.light .ibnx-badge.gc{background:rgba(5,150,105,.12);color:#047857;border-color:rgba(5,150,105,.35)}' +
      'html.light .ibnx-badge.dc{background:rgba(225,29,72,.1);color:#be123c;border-color:rgba(225,29,72,.35)}' +
      'html.light .ibnx-pos{color:#059669!important}html.light .ibnx-neg{color:#e11d48!important}' +
      /* Mobile <= 900px & <= 759px */
      '@media(max-width:900px){.ibnx-grid{grid-template-columns:1fr}.ibnx-list{max-height:230px}}' +
      '@media(max-width:759px){.ibnx-wrap{padding:12px}.ibnx-chip,.ibnx-bpill,.ibnx-seg button{min-height:32px;padding:5px 9px;font-size:11.5px}.ibnx-tbl-wrap{display:none}.ibnx-mkvs{display:grid}}';
    document.head.appendChild(st);
  }

  var WATCH_KEY = 'ib_ndx100_watch_v1';
  function loadWatch() {
    try {
      var arr = JSON.parse(localStorage.getItem(WATCH_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveWatch(arr) {
    try { localStorage.setItem(WATCH_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  var state = {
    items: [],
    updated: '',
    cur: null,
    q: '',
    sec: '전체',
    sort: 'rk',
    breadth: 'all', // all | above200 | oversold | overbought | deepdd | watch
    range: 90,
    tf: 'D',        // D | W
    mode: 'candle', // candle | area
    bb: false,      // Bollinger Band (20, 2σ) overlay
    watch: loadWatch(),
    built: false
  };

  var SECS = ['전체', '반도체', '소프트웨어', '빅테크·HW', '커뮤니케이션', '소비재', '헬스케어', '산업·에너지'];
  var SORTS = [['rk', '시총순'], ['d1', '1D↑'], ['m1', '1M↑'], ['y1', '1Y↑'], ['rsi', 'RSI↓']];

  function fmt(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + '%'; }
  function cCls(v) { return v > 0 ? 'ibnx-pos' : v < 0 ? 'ibnx-neg' : ''; }
  function fmtVol(v) {
    if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B';
    if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M';
    if (v >= 1e3) return (v / 1e3).toFixed(0) + 'K';
    return String(v || 0);
  }
  function isWatched(tk) { return state.watch.indexOf(tk) >= 0; }
  function toggleWatch(tk) {
    var i = state.watch.indexOf(tk);
    if (i >= 0) state.watch.splice(i, 1);
    else state.watch.push(tk);
    saveWatch(state.watch);
    renderBreadth();
    renderList();
    renderTerminal();
  }

  function scores(s) {
    var tr = s.g200 > 15 ? 5 : s.g200 > 5 ? 4 : s.g200 > -5 ? 3 : s.g200 > -15 ? 2 : 1;
    var mo = s.m1 > 12 ? 5 : s.m1 > 4 ? 4 : s.m1 > -4 ? 3 : s.m1 > -12 ? 2 : 1;
    var y1 = s.y1 > 40 ? 5 : s.y1 > 18 ? 4 : s.y1 > 0 ? 3 : s.y1 > -15 ? 2 : 1;
    var st = s.vol20 < 20 ? 5 : s.vol20 < 30 ? 4 : s.vol20 < 42 ? 3 : s.vol20 < 55 ? 2 : 1;
    var p52 = (s.p - s.lo52) / Math.max(0.01, s.hi52 - s.lo52);
    var lo = p52 > 0.8 ? 5 : p52 > 0.6 ? 4 : p52 > 0.4 ? 3 : p52 > 0.2 ? 2 : 1;
    return [tr, mo, y1, st, lo];
  }

  function diagText(s) {
    var tr = s.g200 >= 0 ? '200일선 위 상승 추세' : '200일선 아래 조정 구간';
    var rs = s.rsi14 >= 70 ? 'RSI 과열(' + s.rsi14 + ')' : s.rsi14 <= 30 ? 'RSI 과매도(' + s.rsi14 + ')' : 'RSI 중립(' + s.rsi14 + ')';
    var vl = s.vol20 >= 45 ? '고변동성(' + s.vol20 + '%)' : s.vol20 >= 30 ? '변동성 보통(' + s.vol20 + '%)' : '변동성 안정(' + s.vol20 + '%)';
    return tr + ' · ' + rs + ' · ' + vl;
  }

  // Match InvestingBaby strategy based on stock's real state
  function matchStrategy(s) {
    if (s.rsi14 <= 35) {
      return {
        title: '과매도 반등 점검 구간 (RSI ' + s.rsi14 + ')',
        desc: '단기 과매도 구간입니다. 과매도 반등·분할 매수 규칙이 담긴 전략을 함께 확인해 보세요.',
        links: [
          { href: '/strategy/rsi/', label: 'RSI 전략 보기', pri: true },
          { href: '/strategy/simple/', label: '간단전략 (RSI3 반등)', pri: false }
        ]
      };
    }
    if (s.g200 >= 0 && s.rsi14 >= 70) {
      return {
        title: '상승 추세 + 단기 과열 구간 (RSI ' + s.rsi14 + ')',
        desc: '추세는 양호하지만 단기 과열권입니다. 과열 시 비중을 줄이는 전략 기준을 참고하세요.',
        links: [
          { href: '/strategy/thermometer/', label: '증시온도계 (과열감속)', pri: true },
          { href: '/strategy/rsi/', label: 'RSI 전략 보기', pri: false }
        ]
      };
    }
    if (s.dd52 <= -20 && s.g200 < 0) {
      return {
        title: '52주 고점 대비 깊은 조정 (' + fmt(s.dd52) + ')',
        desc: '200일선 이탈 및 고점 대비 20% 이상 하락 구간입니다. 방어·낙폭 분할 전략과 비교해 보세요.',
        links: [
          { href: '/strategy/drawdown/', label: '고점 대비 하락 전략', pri: true },
          { href: '/strategy/trend/', label: '추세전략 (방어 기준)', pri: false }
        ]
      };
    }
    if (s.g200 >= 0) {
      return {
        title: '200일선 위 추세 유지 구간 (' + fmt(s.g200) + ')',
        desc: '장기 이동평균선 위에서 흐름을 유지 중입니다. 추세 추종·단계 변속 전략과 궁합이 좋습니다.',
        links: [
          { href: '/strategy/gear/', label: '증시변속기 (3단 추세)', pri: true },
          { href: '/strategy/ma200/', label: '200일선 전략 보기', pri: false }
        ]
      };
    }
    return {
      title: '200일선 아래 방어 점검 구간 (' + fmt(s.g200) + ')',
      desc: '장기 추세선 아래에 머물러 있습니다. 이탈 시 채권 대피·재진입 기준을 점검해 보세요.',
      links: [
        { href: '/strategy/simple/', label: '간단전략 (추세 방어)', pri: true },
        { href: '/strategy/gear/', label: '증시변속기 (중립·방어)', pri: false }
      ]
    };
  }

  function toWeekly(bars) {
    var out = [];
    for (var i = 0; i < bars.length; i += 5) {
      var chunk = bars.slice(i, i + 5);
      if (!chunk.length) continue;
      var o = chunk[0][1];
      var h = Math.max.apply(null, chunk.map(function (c) { return c[2]; }));
      var l = Math.min.apply(null, chunk.map(function (c) { return c[3]; }));
      var last = chunk[chunk.length - 1];
      var vol = chunk.reduce(function (a, c) { return a + c[5]; }, 0);
      out.push([last[0], o, h, l, last[4], vol, last[6], last[7], last[8], last[9]]);
    }
    return out;
  }

  function calcBB(bars, win) {
    var w = win || 20;
    if (bars.length < w) w = Math.max(4, Math.min(bars.length - 1, Math.floor(bars.length / 2) || 4));
    var up = [], dn = [];
    for (var i = 0; i < bars.length; i++) {
      if (i < w - 1) { up.push(null); dn.push(null); continue; }
      var sum = 0;
      for (var j = i - w + 1; j <= i; j++) sum += bars[j][4];
      var m = sum / w, v = 0;
      for (var k = i - w + 1; k <= i; k++) v += Math.pow(bars[k][4] - m, 2);
      var sd = Math.sqrt(v / w);
      up.push(m + 2 * sd);
      dn.push(m - 2 * sd);
    }
    return { up: up, dn: dn, win: w };
  }

  function buildChart(s) {
    var raw = s.bars || [];
    var bars = state.tf === 'W' ? toWeekly(raw) : raw.slice(-Math.min(state.range, raw.length));
    if (bars.length < 4) return '';
    var bb = state.bb ? calcBB(bars, state.tf === 'W' ? Math.min(20, Math.max(5, Math.floor(bars.length * 0.45))) : 20) : null;
    var W = 820, H = 235, Hr = 62, padL = 6, padR = 52, padT = 10, padB = 18;
    var n = bars.length, mn = 1e9, mx = -1e9, maxV = 1;
    bars.forEach(function (b, idx) {
      if (b[3] < mn) mn = b[3];
      if (b[2] > mx) mx = b[2];
      if (b[5] > maxV) maxV = b[5];
      [b[6], b[7], b[8]].forEach(function (m) { if (m != null) { if (m < mn) mn = m; if (m > mx) mx = m; } });
      if (bb && bb.up[idx] != null) {
        if (bb.dn[idx] < mn) mn = bb.dn[idx];
        if (bb.up[idx] > mx) mx = bb.up[idx];
      }
    });
    var py = (mx - mn) * 0.06; mn -= py; mx += py;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var X = function (i) { return padL + ((i + 0.5) / n) * plotW; };
    var Y = function (v) { return padT + (1 - (v - mn) / Math.max(0.01, mx - mn)) * plotH; };

    var g = '';
    for (var k = 0; k <= 4; k++) {
      var gv = mn + (mx - mn) * (k / 4), gy = Y(gv);
      g += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="rgba(148,163,184,.14)"/>';
      g += '<text x="' + (W - padR + 5) + '" y="' + (gy + 3.5).toFixed(1) + '" fill="var(--mu,#94a3b8)" font-size="10">' + gv.toFixed(gv >= 100 ? 0 : 1) + '</text>';
    }

    // Optional Bollinger Band ribbon
    if (bb) {
      var uPts = [], dPts = [];
      for (var bi = 0; bi < n; bi++) {
        if (bb.up[bi] != null) {
          uPts.push(X(bi).toFixed(1) + ',' + Y(bb.up[bi]).toFixed(1));
          dPts.unshift(X(bi).toFixed(1) + ',' + Y(bb.dn[bi]).toFixed(1));
        }
      }
      if (uPts.length > 1) {
        g += '<polygon points="' + uPts.join(' ') + ' ' + dPts.join(' ') + '" fill="rgba(56,189,248,.09)"/>';
        g += '<polyline fill="none" stroke="rgba(56,189,248,.45)" stroke-dasharray="3,3" stroke-width="1" points="' + uPts.join(' ') + '"/>';
        g += '<polyline fill="none" stroke="rgba(56,189,248,.45)" stroke-dasharray="3,3" stroke-width="1" points="' + dPts.slice().reverse().join(' ') + '"/>';
      }
    }

    var bw = Math.max(2.0, (plotW / n) * 0.62);
    bars.forEach(function (b, i) {
      var vh = (b[5] / maxV) * (plotH * 0.22), up = b[4] >= b[1];
      g += '<rect x="' + (X(i) - bw / 2).toFixed(1) + '" y="' + (H - padB - vh).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + vh.toFixed(1) + '" fill="' + (up ? 'rgba(34,197,94,.22)' : 'rgba(244,63,94,.22)') + '"/>';
    });

    if (state.mode === 'area') {
      var pts = bars.map(function (b, i) { return X(i).toFixed(1) + ',' + Y(b[4]).toFixed(1); }).join(' ');
      var col = s.m1 >= 0 ? '#22c55e' : '#f43f5e';
      g += '<polygon points="' + X(0).toFixed(1) + ',' + (H - padB) + ' ' + pts + ' ' + X(n - 1).toFixed(1) + ',' + (H - padB) + '" fill="' + (s.m1 >= 0 ? 'rgba(34,197,94,.16)' : 'rgba(244,63,94,.14)') + '"/>';
      g += '<polyline fill="none" stroke="' + col + '" stroke-width="2.1" points="' + pts + '"/>';
    } else {
      bars.forEach(function (b, i) {
        var cx = X(i), up = b[4] >= b[1], col = up ? '#22c55e' : '#f43f5e';
        var y1 = Y(b[2]), y2 = Y(b[3]), yo = Y(b[1]), yc = Y(b[4]);
        g += '<line x1="' + cx.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="1"/>';
        g += '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + Math.min(yo, yc).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1.2, Math.abs(yc - yo)).toFixed(1) + '" fill="' + col + '"/>';
      });
    }

    [[6, '#c084fc'], [7, '#f59e0b'], [8, '#38bdf8']].forEach(function (cfg) {
      var pts = [];
      bars.forEach(function (b, i) { if (b[cfg[0]] != null) pts.push(X(i).toFixed(1) + ',' + Y(b[cfg[0]]).toFixed(1)); });
      if (pts.length > 1) g += '<polyline fill="none" stroke="' + cfg[1] + '" stroke-width="1.35" opacity=".9" points="' + pts.join(' ') + '"/>';
    });

    var prevM = '';
    bars.forEach(function (b, i) {
      var m = b[0].slice(0, 5);
      if (m !== prevM) {
        prevM = m;
        g += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 4) + '" fill="var(--mu,#94a3b8)" font-size="10">' + m + '</text>';
      }
    });

    var ly = Y(s.p);
    g += '<rect x="' + (W - padR + 2) + '" y="' + (ly - 8).toFixed(1) + '" width="48" height="16" rx="3" fill="#eab308"/>';
    g += '<text x="' + (W - padR + 26) + '" y="' + (ly + 3.5).toFixed(1) + '" text-anchor="middle" fill="#0b1120" font-size="10" font-weight="900">' + s.p.toFixed(s.p >= 100 ? 1 : 2) + '</text>';

    var rTop = H + 7, Yr = function (v) { return rTop + (1 - v / 100) * Hr; };
    g += '<rect x="' + padL + '" y="' + Yr(70).toFixed(1) + '" width="' + plotW + '" height="' + (Yr(30) - Yr(70)).toFixed(1) + '" fill="rgba(148,163,184,.06)"/>';
    [30, 50, 70].forEach(function (rv) {
      g += '<line x1="' + padL + '" y1="' + Yr(rv).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + Yr(rv).toFixed(1) + '" stroke="rgba(148,163,184,.2)" stroke-dasharray="3,3"/>';
      g += '<text x="' + (W - padR + 5) + '" y="' + (Yr(rv) + 3).toFixed(1) + '" fill="var(--mu,#94a3b8)" font-size="9.5">' + rv + '</text>';
    });
    var rPts = [];
    bars.forEach(function (b, i) { if (b[9] != null) rPts.push(X(i).toFixed(1) + ',' + Yr(b[9]).toFixed(1)); });
    if (rPts.length > 1) g += '<polyline fill="none" stroke="#f59e0b" stroke-width="1.5" points="' + rPts.join(' ') + '"/>';
    g += '<text x="' + (padL + 4) + '" y="' + (rTop + 11) + '" fill="var(--mu,#94a3b8)" font-size="10" font-weight="800">RSI(14) ' + s.rsi14 + '</text>';

    // Theme-safe crosshair
    g += '<line id="ibnxXhair" x1="0" y1="' + padT + '" x2="0" y2="' + (H + Hr + 7) + '" stroke="var(--tx,#f1f5f9)" stroke-opacity=".38" stroke-dasharray="3,3" style="display:none"/>';
    g += '<rect id="ibnxHit" x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + (H + Hr) + '" fill="transparent" style="cursor:crosshair"/>';

    return '<svg id="ibnxSvg" viewBox="0 0 ' + W + ' ' + (H + Hr + 14) + '" width="100%" style="display:block" data-n="' + n + '" data-pl="' + padL + '" data-pw="' + plotW + '">' + g + '</svg>';
  }

  function filteredItems() {
    var ql = state.q.trim().toLowerCase();
    var arr = state.items.filter(function (x) {
      if (state.breadth === 'above200' && !(x.g200 >= 0)) return false;
      if (state.breadth === 'oversold' && !(x.rsi14 <= 30)) return false;
      if (state.breadth === 'overbought' && !(x.rsi14 >= 70)) return false;
      if (state.breadth === 'deepdd' && !(x.dd52 <= -20)) return false;
      if (state.breadth === 'watch' && !isWatched(x.t)) return false;
      if (state.sec !== '전체' && x.s !== state.sec) return false;
      if (!ql) return true;
      return x.t.toLowerCase().indexOf(ql) >= 0 || x.n.toLowerCase().indexOf(ql) >= 0 || x.s.toLowerCase().indexOf(ql) >= 0;
    });
    if (state.sort === 'd1') arr.sort(function (a, b) { return b.d1 - a.d1; });
    else if (state.sort === 'm1') arr.sort(function (a, b) { return b.m1 - a.m1; });
    else if (state.sort === 'y1') arr.sort(function (a, b) { return b.y1 - a.y1; });
    else if (state.sort === 'rsi') arr.sort(function (a, b) { return (a.rsi14 || 99) - (b.rsi14 || 99); });
    else arr.sort(function (a, b) { return a.rk - b.rk; });
    return arr;
  }

  function buildShell() {
    host.innerHTML =
      '<div class="ibnx-wrap">' +
        '<div class="ibnx-top">' +
          '<div><h2>나스닥 개별주분석</h2><div class="sub">나스닥 100 전종목(' + state.items.length + '종목) · ' + state.updated + ' 종가 기준 (Yahoo Finance 실데이터)</div></div>' +
        '</div>' +
        '<div class="ibnx-breadth" id="ibnxBreadth"></div>' +
        '<div class="ibnx-grid">' +
          '<aside class="ibnx-side">' +
            '<input type="text" class="ibnx-search" id="ibnxSearch" placeholder="티커·종목명 검색 (예: NVDA, 애플)" />' +
            '<div class="ibnx-sorts" id="ibnxSorts"></div>' +
            '<div class="ibnx-secs" id="ibnxSecs"></div>' +
            '<div class="ibnx-cnt" id="ibnxCnt"></div>' +
            '<div class="ibnx-list" id="ibnxList"></div>' +
          '</aside>' +
          '<div class="ibnx-term" id="ibnxTerm"></div>' +
        '</div>' +
      '</div>';

    // Bind search once — NEVER destroys input DOM, preventing Korean IME composition glitches
    var inp = document.getElementById('ibnxSearch');
    if (inp) {
      inp.addEventListener('input', function (e) {
        state.q = e.target.value;
        renderList();
      });
    }
    state.built = true;
  }

  function renderBreadth() {
    var el = document.getElementById('ibnxBreadth');
    if (!el) return;
    var items = state.items;
    var up = items.filter(function (x) { return x.d1 > 0; }).length;
    var dn = items.filter(function (x) { return x.d1 < 0; }).length;
    var ab200 = items.filter(function (x) { return x.g200 >= 0; }).length;
    var ovs = items.filter(function (x) { return x.rsi14 <= 30; }).length;
    var ovb = items.filter(function (x) { return x.rsi14 >= 70; }).length;
    var ddd = items.filter(function (x) { return x.dd52 <= -20; }).length;

    var pills = [
      ['all', '전체 ' + items.length + ' (상승 <b class="ibnx-pos">' + up + '</b> · 하락 <b class="ibnx-neg">' + dn + '</b>)'],
      ['above200', '200일선 상회 <b>' + ab200 + '%</b>'],
      ['oversold', 'RSI 과매도(≤30) <b class="ibnx-pos">' + ovs + '</b>'],
      ['overbought', 'RSI 과열(≥70) <b class="ibnx-neg">' + ovb + '</b>'],
      ['deepdd', '고점 -20%↓ <b>' + ddd + '</b>'],
      ['watch', '★ 관심 <b>' + state.watch.length + '</b>']
    ];
    el.innerHTML = pills.map(function (p) {
      return '<button type="button" class="ibnx-bpill' + (state.breadth === p[0] ? ' on' : '') + '" data-br="' + p[0] + '">' + p[1] + '</button>';
    }).join('');
    Array.prototype.forEach.call(el.querySelectorAll('[data-br]'), function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-br');
        state.breadth = (state.breadth === v && v !== 'all') ? 'all' : v;
        renderBreadth();
        renderList();
      });
    });
  }

  function renderControls() {
    var sEl = document.getElementById('ibnxSorts');
    var cEl = document.getElementById('ibnxSecs');
    if (sEl) {
      sEl.innerHTML = SORTS.map(function (st) {
        return '<button type="button" class="ibnx-chip' + (state.sort === st[0] ? ' on' : '') + '" data-sort="' + st[0] + '">' + st[1] + '</button>';
      }).join('');
      Array.prototype.forEach.call(sEl.querySelectorAll('[data-sort]'), function (b) {
        b.addEventListener('click', function () { state.sort = b.getAttribute('data-sort'); renderControls(); renderList(); });
      });
    }
    if (cEl) {
      cEl.innerHTML = SECS.map(function (scName) {
        return '<button type="button" class="ibnx-chip' + (state.sec === scName ? ' on' : '') + '" data-sec="' + scName + '">' + scName + '</button>';
      }).join('');
      Array.prototype.forEach.call(cEl.querySelectorAll('[data-sec]'), function (b) {
        b.addEventListener('click', function () { state.sec = b.getAttribute('data-sec'); renderControls(); renderList(); });
      });
    }
  }

  function renderList() {
    var listEl = document.getElementById('ibnxList');
    var cntEl = document.getElementById('ibnxCnt');
    if (!listEl) return;
    var list = filteredItems();
    var s = state.cur;
    if (cntEl) cntEl.innerHTML = '<span>표시 중 <b>' + list.length + '</b> / ' + state.items.length + '종목</span><span>클릭해 분석</span>';

    var sortVal = function (x) {
      if (state.sort === 'm1') return fmt(x.m1);
      if (state.sort === 'y1') return fmt(x.y1);
      if (state.sort === 'rsi') return 'RSI ' + x.rsi14;
      return fmt(x.d1);
    };
    var sortCls = function (x) {
      if (state.sort === 'm1') return cCls(x.m1);
      if (state.sort === 'y1') return cCls(x.y1);
      if (state.sort === 'rsi') return x.rsi14 <= 30 ? 'ibnx-pos' : x.rsi14 >= 70 ? 'ibnx-neg' : '';
      return cCls(x.d1);
    };

    listEl.innerHTML = list.length ? list.map(function (x) {
      var w = isWatched(x.t);
      return '<div class="ibnx-row' + (s && x.t === s.t ? ' on' : '') + '" data-t="' + x.t + '">' +
        '<button type="button" class="ibnx-star' + (w ? ' on' : '') + '" data-st="' + x.t + '" aria-label="관심종목">' + (w ? '★' : '☆') + '</button>' +
        '<span class="ibnx-rk">' + x.rk + '</span>' +
        '<div class="ibnx-nm"><b>' + x.t + '</b><span>' + x.n + '</span></div>' +
        '<div class="ibnx-pr"><b>$' + x.p.toFixed(x.p >= 100 ? 1 : 2) + '</b><span class="' + sortCls(x) + '">' + sortVal(x) + '</span></div>' +
      '</div>';
    }).join('') : '<div style="padding:18px;text-align:center;font-size:12px;color:var(--mu)">조건에 맞는 종목이 없습니다.</div>';

    Array.prototype.forEach.call(listEl.querySelectorAll('.ibnx-star'), function (b) {
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        toggleWatch(b.getAttribute('data-st'));
      });
    });
    Array.prototype.forEach.call(listEl.querySelectorAll('.ibnx-row'), function (row) {
      row.addEventListener('click', function () { selectTicker(row.getAttribute('data-t')); });
    });
  }

  function renderTerminal() {
    var term = document.getElementById('ibnxTerm');
    var s = state.cur;
    if (!term || !s) return;

    var sc = scores(s);
    var gc = s.s50 && s.s200 ? (s.s50 >= s.s200) : null;
    var pos52 = Math.max(0, Math.min(100, ((s.p - s.lo52) / Math.max(0.01, s.hi52 - s.lo52)) * 100));
    var peers = state.items.filter(function (x) { return x.s === s.s && x.t !== s.t; }).slice(0, 6);
    var strat = matchStrategy(s);
    var w = isWatched(s.t);

    var rows = [
      [['지수', 'NDX 100'], ['시가(Open)', '$' + s.o], ['SMA 20', (s.s20 ? '$' + s.s20 : '—') + ' (' + fmt(s.g20) + ')', cCls(s.g20)], ['거래량', fmtVol(s.v)], ['52주 최고', '$' + s.hi52], ['1일 등락', fmt(s.d1), cCls(s.d1)]],
      [['섹터', s.s], ['고가(High)', '$' + s.h], ['SMA 50', (s.s50 ? '$' + s.s50 : '—') + ' (' + fmt(s.g50) + ')', cCls(s.g50)], ['20일 평균', fmtVol(s.avgV)], ['고점 대비', fmt(s.dd52), cCls(s.dd52)], ['1주 / 1개월', fmt(s.w1) + ' / ' + fmt(s.m1), cCls(s.m1)]],
      [['기준일', s.dt], ['저가(Low)', '$' + s.l], ['SMA 200', (s.s200 ? '$' + s.s200 : '—') + ' (' + fmt(s.g200) + ')', cCls(s.g200)], ['상대 거래량', s.relV + 'x'], ['52주 최저', '$' + s.lo52], ['3개월 / 6개월', fmt(s.q1) + ' / ' + fmt(s.h6), cCls(s.q1)]],
      [['RSI (14)', s.rsi14], ['종가(Close)', '$' + s.p], ['볼린저 %B', s.bb + '%'], ['ATR / 변동성', '$' + s.atr14 + ' / ' + s.vol20 + '%'], ['저점 대비', fmt(s.up52), cCls(s.up52)], ['YTD / 1년', fmt(s.ytd) + ' / ' + fmt(s.y1), cCls(s.y1)]]
    ];
    var trs = rows.map(function (r) {
      return '<tr>' + r.map(function (c) {
        return '<td class="k">' + c[0] + '</td><td class="v ' + (c[2] || '') + '">' + c[1] + '</td>';
      }).join('') + '</tr>';
    }).join('');

    // Flat 12 key-value cards for clean mobile (390px) 2-column grid (zero horizontal scroll)
    var mobKvs = [
      ['1일 / 1개월', fmt(s.d1) + ' / ' + fmt(s.m1), cCls(s.m1)],
      ['YTD / 1년', fmt(s.ytd) + ' / ' + fmt(s.y1), cCls(s.y1)],
      ['SMA 20 이격', fmt(s.g20), cCls(s.g20)],
      ['SMA 50 이격', fmt(s.g50), cCls(s.g50)],
      ['SMA 200 이격', fmt(s.g200), cCls(s.g200)],
      ['RSI(14) · BB%B', s.rsi14 + ' · ' + s.bb + '%', ''],
      ['52주 고점 대비', fmt(s.dd52), cCls(s.dd52)],
      ['52주 저점 대비', fmt(s.up52), cCls(s.up52)],
      ['거래량 · 상대량', fmtVol(s.v) + ' (' + s.relV + 'x)', ''],
      ['ATR · 연변동성', '$' + s.atr14 + ' · ' + s.vol20 + '%', '']
    ];

    term.innerHTML =
      '<div class="ibnx-hd">' +
        '<div class="ibnx-hd-l">' +
          '<button type="button" class="ibnx-star' + (w ? ' on' : '') + '" id="ibnxHdStar" style="font-size:18px" aria-label="관심종목 등록">' + (w ? '★' : '☆') + '</button>' +
          '<h3>' + s.t + '</h3><span class="kn">' + s.n + '</span><span class="ibnx-badge">' + s.s + '</span>' +
          (gc !== null ? '<span class="ibnx-badge ' + (gc ? 'gc' : 'dc') + '">' + (gc ? '골든크로스 (50>200)' : '데드크로스 (50<200)') + '</span>' : '') +
        '</div>' +
        '<div class="ibnx-hd-r">' +
          '<span class="pr">$' + s.p.toFixed(2) + '</span>' +
          '<span class="' + cCls(s.d1) + '" style="font-weight:800;font-size:13px">' + fmt(s.d1) + '</span>' +
          '<div class="ibnx-links">' +
            '<a href="https://www.tradingview.com/symbols/NASDAQ-' + encodeURIComponent(s.t) + '/" target="_blank" rel="noopener">TradingView ↗</a>' +
            '<a href="https://finviz.com/quote.ashx?t=' + encodeURIComponent(s.t) + '" target="_blank" rel="noopener">Finviz ↗</a>' +
            '<a href="https://finance.yahoo.com/quote/' + encodeURIComponent(s.t) + '/" target="_blank" rel="noopener">Yahoo ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="ibnx-diag">' +
        '<span>진단: ' + diagText(s) + '</span>' +
        '<div class="ibnx-scores"><span>추세<b>' + sc[0] + '/5</b></span><span>모멘텀<b>' + sc[1] + '/5</b></span><span>1년<b>' + sc[2] + '/5</b></span><span>안정<b>' + sc[3] + '/5</b></span><span>52주<b>' + sc[4] + '/5</b></span></div>' +
      '</div>' +
      '<div class="ibnx-chart-box">' +
        '<div class="ibnx-bar-ctrl">' +
          '<span id="ibnxOhlc"><b>' + s.dt + '</b> · O <b>' + s.o + '</b> H <b>' + s.h + '</b> L <b>' + s.l + '</b> C <b>' + s.p + '</b> · Vol <b>' + fmtVol(s.v) + '</b></span>' +
          '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">' +
            '<span><b style="color:#c084fc">━20</b> <b style="color:#f59e0b">━50</b> <b style="color:#38bdf8">━200</b></span>' +
            '<div class="ibnx-seg">' +
              '<button type="button" data-tf="D" class="' + (state.tf === 'D' ? 'on' : '') + '">일봉</button>' +
              '<button type="button" data-tf="W" class="' + (state.tf === 'W' ? 'on' : '') + '">주봉</button>' +
            '</div>' +
            (state.tf === 'D' ? '<div class="ibnx-seg">' +
              '<button type="button" data-rg="22" class="' + (state.range === 22 ? 'on' : '') + '">1M</button>' +
              '<button type="button" data-rg="63" class="' + (state.range === 63 ? 'on' : '') + '">3M</button>' +
              '<button type="button" data-rg="90" class="' + (state.range === 90 ? 'on' : '') + '">전체</button>' +
            '</div>' : '') +
            '<div class="ibnx-seg">' +
              '<button type="button" data-md="candle" class="' + (state.mode === 'candle' ? 'on' : '') + '">캔들</button>' +
              '<button type="button" data-md="area" class="' + (state.mode === 'area' ? 'on' : '') + '">라인</button>' +
              '<button type="button" id="ibnxBbBtn" class="' + (state.bb ? 'on' : '') + '">BB</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        buildChart(s) +
      '</div>' +
      '<div class="ibnx-52w">' +
        '<span>52주 최저 <b>$' + s.lo52 + '</b></span>' +
        '<div class="ibnx-track"><div class="ibnx-fill" style="width:' + pos52.toFixed(1) + '%"></div><div class="ibnx-pin" style="left:' + pos52.toFixed(1) + '%"></div></div>' +
        '<span>52주 최고 <b>$' + s.hi52 + '</b> (고점 대비 <b class="' + cCls(s.dd52) + '">' + fmt(s.dd52) + '</b>)</span>' +
      '</div>' +
      '<div class="ibnx-strat">' +
        '<div class="ibnx-strat-l"><b>연결 추천 전략 · ' + strat.title + '</b><span>' + strat.desc + '</span></div>' +
        '<div class="ibnx-strat-btns">' + strat.links.map(function (lk) {
          return '<a class="ibnx-slink' + (lk.pri ? ' pri' : '') + '" href="' + lk.href + '">' + lk.label + ' →</a>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="ibnx-peers"><span>동종 섹터 (' + s.s + '):</span>' +
        peers.map(function (p) { return '<button type="button" class="ibnx-peer" data-t="' + p.t + '">' + p.t + ' <span class="' + cCls(p.d1) + '">' + fmt(p.d1) + '</span></button>'; }).join('') +
      '</div>' +
      '<div class="ibnx-tbl-wrap"><table class="ibnx-tbl"><tbody>' + trs + '</tbody></table></div>' +
      '<div class="ibnx-mkvs">' + mobKvs.map(function (kv) {
        return '<div class="ibnx-mkv"><span>' + kv[0] + '</span><b class="' + kv[2] + '">' + kv[1] + '</b></div>';
      }).join('') + '</div>' +
      '<div class="ibnx-calcs"><span>이 종목 바로 계산:</span>' +
        '<a href="/stock-averaging/">물타기 평단가 ↗</a>' +
        '<a href="/us-stock-fx-return/">환율 포함 수익률 ↗</a>' +
        '<a href="/capital-gains-tax/">미국주식 양도세 ↗</a>' +
      '</div>';

    var hStar = document.getElementById('ibnxHdStar');
    if (hStar) hStar.addEventListener('click', function () { toggleWatch(s.t); });
    Array.prototype.forEach.call(term.querySelectorAll('.ibnx-peer'), function (b) {
      b.addEventListener('click', function () { selectTicker(b.getAttribute('data-t')); });
    });
    Array.prototype.forEach.call(term.querySelectorAll('[data-tf]'), function (b) {
      b.addEventListener('click', function () { state.tf = b.getAttribute('data-tf'); renderTerminal(); });
    });
    Array.prototype.forEach.call(term.querySelectorAll('[data-rg]'), function (b) {
      b.addEventListener('click', function () { state.range = Number(b.getAttribute('data-rg')); renderTerminal(); });
    });
    Array.prototype.forEach.call(term.querySelectorAll('[data-md]'), function (b) {
      b.addEventListener('click', function () { state.mode = b.getAttribute('data-md'); renderTerminal(); });
    });
    var bbBtn = document.getElementById('ibnxBbBtn');
    if (bbBtn) bbBtn.addEventListener('click', function () { state.bb = !state.bb; renderTerminal(); });

    // Crosshair hover
    var hit = document.getElementById('ibnxHit');
    var svg = document.getElementById('ibnxSvg');
    var xh = document.getElementById('ibnxXhair');
    var ohlcEl = document.getElementById('ibnxOhlc');
    if (hit && svg && xh && ohlcEl) {
      var rawBars = s.bars || [];
      var bars = state.tf === 'W' ? toWeekly(rawBars) : rawBars.slice(-Math.min(state.range, rawBars.length));
      var n = bars.length, pl = Number(svg.getAttribute('data-pl')), pw = Number(svg.getAttribute('data-pw'));
      hit.addEventListener('mousemove', function (ev) {
        var r = svg.getBoundingClientRect();
        var sx = ((ev.clientX - r.left) / r.width) * 820;
        var idx = Math.max(0, Math.min(n - 1, Math.floor(((sx - pl) / pw) * n)));
        var b = bars[idx];
        if (!b) return;
        var cx = pl + ((idx + 0.5) / n) * pw;
        xh.setAttribute('x1', cx.toFixed(1));
        xh.setAttribute('x2', cx.toFixed(1));
        xh.style.display = 'block';
        ohlcEl.innerHTML = '<b>20' + b[0] + '</b> · O <b>' + b[1] + '</b> H <b>' + b[2] + '</b> L <b>' + b[3] + '</b> C <b>' + b[4] + '</b> · Vol <b>' + fmtVol(b[5]) + '</b>' + (b[9] != null ? ' · RSI <b>' + b[9] + '</b>' : '');
      });
      hit.addEventListener('mouseleave', function () {
        xh.style.display = 'none';
        ohlcEl.innerHTML = '<b>' + s.dt + '</b> · O <b>' + s.o + '</b> H <b>' + s.h + '</b> L <b>' + s.l + '</b> C <b>' + s.p + '</b> · Vol <b>' + fmtVol(s.v) + '</b>';
      });
    }
  }

  function selectTicker(tk, scrollTo) {
    var f = state.items.filter(function (x) { return x.t === tk; })[0];
    if (f) {
      state.cur = f;
      renderList();
      renderTerminal();
      if (scrollTo && host.scrollIntoView) {
        host.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  window.ibSelectNdxStock = function (tk) { selectTicker(tk, true); };

  host.innerHTML = '<div class="ibnx-wrap" style="text-align:center;color:var(--mu);font-size:13px">나스닥 100 개별주 데이터를 불러오는 중...</div>';

  fetch('/assets/ib_ndx100_data.json?v=20261228v119', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !Array.isArray(j.items) || !j.items.length) {
        host.innerHTML = '<div class="ibnx-wrap" style="text-align:center;color:var(--mu);font-size:13px">나스닥 100 데이터를 불러오지 못했습니다.</div>';
        return;
      }
      state.items = j.items;
      state.updated = j.updated || '';
      state.cur = j.items[0];
      buildShell();
      renderBreadth();
      renderControls();
      renderList();
      renderTerminal();
    })
    .catch(function () {
      host.innerHTML = '<div class="ibnx-wrap" style="text-align:center;color:var(--mu);font-size:13px">나스닥 100 데이터 연결에 실패했습니다.</div>';
    });
})();
