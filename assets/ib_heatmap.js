/* 나스닥 100 섹터 히트맵 (Finviz 스타일 · 1D / 1M / 1Y) */
(function () {
  var FALLBACK = {"index":"NDX100","updated":"2026-12-24","source":"Yahoo Finance (나스닥100 핵심 55종목 1D·1M·1Y 종가 기준)","items":[{"t":"NVDA","n":"엔비디아","s":"반도체","c":3400,"p":141.83,"d1":0.72,"m1":-8.57,"y1":-25.27,"dt":"2026-12-24"},{"t":"AVGO","n":"브로드컴","s":"반도체","c":1050,"p":398.38,"d1":-0.32,"m1":32.56,"y1":13.97,"dt":"2026-12-24"},{"t":"AMD","n":"AMD","s":"반도체","c":210,"p":481.1,"d1":-1.34,"m1":16.41,"y1":123.78,"dt":"2026-12-24"},{"t":"TXN","n":"텍사스인스트루먼트","s":"반도체","c":175,"p":293.69,"d1":-0.0,"m1":13.64,"y1":69.66,"dt":"2026-12-24"},{"t":"QCOM","n":"퀄컴","s":"반도체","c":175,"p":164.86,"d1":0.41,"m1":0.49,"y1":-3.69,"dt":"2026-12-24"},{"t":"MU","n":"마이크론","s":"반도체","c":110,"p":760.19,"d1":-1.41,"m1":20.71,"y1":167.23,"dt":"2026-12-24"},{"t":"AMAT","n":"어플라이드머티리얼즈","s":"반도체","c":135,"p":297.52,"d1":-1.52,"m1":-8.1,"y1":14.18,"dt":"2026-12-24"},{"t":"LRCX","n":"램리서치","s":"반도체","c":95,"p":179.05,"d1":-1.23,"m1":-8.58,"y1":1.01,"dt":"2026-12-24"},{"t":"KLAC","n":"KLA","s":"반도체","c":95,"p":138.6,"d1":-1.4,"m1":3.7,"y1":8.88,"dt":"2026-12-24"},{"t":"ADI","n":"아날로그디바이스","s":"반도체","c":105,"p":359.32,"d1":-0.91,"m1":15.18,"y1":31.37,"dt":"2026-12-24"},{"t":"MRVL","n":"마벨테크","s":"반도체","c":90,"p":160.61,"d1":-2.41,"m1":22.07,"y1":86.33,"dt":"2026-12-24"},{"t":"INTC","n":"인텔","s":"반도체","c":90,"p":57.07,"d1":-1.6,"m1":4.14,"y1":57.65,"dt":"2026-12-24"},{"t":"ARM","n":"ARM","s":"반도체","c":145,"p":184.79,"d1":-1.5,"m1":14.38,"y1":67.58,"dt":"2026-12-24"},{"t":"ASML","n":"ASML","s":"반도체","c":280,"p":1344.54,"d1":-1.5,"m1":0.63,"y1":26.1,"dt":"2026-12-24"},{"t":"AAPL","n":"애플","s":"빅테크·HW","c":3350,"p":345.67,"d1":0.95,"m1":-2.37,"y1":26.87,"dt":"2026-12-24"},{"t":"CSCO","n":"시스코","s":"빅테크·HW","c":240,"p":133.23,"d1":1.63,"m1":41.75,"y1":73.61,"dt":"2026-12-24"},{"t":"MSFT","n":"마이크로소프트","s":"소프트웨어","c":3100,"p":466.63,"d1":1.4,"m1":-5.95,"y1":-3.53,"dt":"2026-12-24"},{"t":"PLTR","n":"팔란티어","s":"소프트웨어","c":180,"p":208.16,"d1":0.16,"m1":29.15,"y1":10.31,"dt":"2026-12-24"},{"t":"PANW","n":"팔로알토네트웍스","s":"소프트웨어","c":125,"p":500.95,"d1":0.88,"m1":41.92,"y1":165.83,"dt":"2026-12-24"},{"t":"CRWD","n":"크라우드스트라이크","s":"소프트웨어","c":90,"p":259.64,"d1":1.0,"m1":23.13,"y1":115.83,"dt":"2026-12-24"},{"t":"ADBE","n":"어도비","s":"소프트웨어","c":195,"p":209.3,"d1":2.07,"m1":-9.82,"y1":-40.84,"dt":"2026-12-24"},{"t":"INTU","n":"인튜이트","s":"소프트웨어","c":175,"p":284.41,"d1":1.94,"m1":1.79,"y1":-57.37,"dt":"2026-12-24"},{"t":"ADP","n":"ADP","s":"소프트웨어","c":120,"p":317.59,"d1":1.63,"m1":2.81,"y1":26.21,"dt":"2026-12-24"},{"t":"CDNS","n":"케이던스","s":"소프트웨어","c":80,"p":279.62,"d1":0.34,"m1":-5.72,"y1":-12.31,"dt":"2026-12-24"},{"t":"SNPS","n":"시놉시스","s":"소프트웨어","c":75,"p":425.73,"d1":0.79,"m1":2.63,"y1":-10.77,"dt":"2026-12-24"},{"t":"FTNT","n":"포티넷","s":"소프트웨어","c":75,"p":202.14,"d1":1.37,"m1":52.56,"y1":147.84,"dt":"2026-12-24"},{"t":"WDAY","n":"워크데이","s":"소프트웨어","c":65,"p":167.04,"d1":2.62,"m1":-6.8,"y1":-24.31,"dt":"2026-12-24"},{"t":"TEAM","n":"아틀라시안","s":"소프트웨어","c":60,"p":128.68,"d1":2.67,"m1":-8.61,"y1":-21.13,"dt":"2026-12-24"},{"t":"GOOGL","n":"알파벳","s":"커뮤니케이션","c":2300,"p":292.91,"d1":1.21,"m1":5.05,"y1":-6.32,"dt":"2026-12-24"},{"t":"META","n":"메타","s":"커뮤니케이션","c":1550,"p":736.89,"d1":0.91,"m1":25.03,"y1":11.47,"dt":"2026-12-24"},{"t":"NFLX","n":"넷플릭스","s":"커뮤니케이션","c":390,"p":65.59,"d1":1.3,"m1":11.41,"y1":-30.57,"dt":"2026-12-24"},{"t":"TMUS","n":"티모바일","s":"커뮤니케이션","c":250,"p":172.89,"d1":2.01,"m1":4.07,"y1":-11.99,"dt":"2026-12-24"},{"t":"CMCSA","n":"컴캐스트","s":"커뮤니케이션","c":145,"p":27.36,"d1":0.96,"m1":7.8,"y1":3.7,"dt":"2026-12-24"},{"t":"APP","n":"앱러빈","s":"커뮤니케이션","c":110,"p":505.65,"d1":1.84,"m1":32.68,"y1":-29.2,"dt":"2026-12-24"},{"t":"AMZN","n":"아마존","s":"임의소비재","c":2350,"p":274.21,"d1":0.35,"m1":8.69,"y1":17.93,"dt":"2026-12-24"},{"t":"TSLA","n":"테슬라","s":"임의소비재","c":1300,"p":393.52,"d1":-0.13,"m1":2.3,"y1":-17.19,"dt":"2026-12-24"},{"t":"BKNG","n":"부킹홀딩스","s":"임의소비재","c":165,"p":153.0,"d1":1.18,"m1":4.63,"y1":-28.98,"dt":"2026-12-24"},{"t":"SBUX","n":"스타벅스","s":"임의소비재","c":105,"p":106.66,"d1":1.2,"m1":0.26,"y1":28.4,"dt":"2026-12-24"},{"t":"MELI","n":"메르카도리브레","s":"임의소비재","c":90,"p":1529.8,"d1":0.82,"m1":5.48,"y1":-23.73,"dt":"2026-12-24"},{"t":"ABNB","n":"에어비앤비","s":"임의소비재","c":85,"p":184.62,"d1":0.56,"m1":6.48,"y1":34.94,"dt":"2026-12-24"},{"t":"DASH","n":"도어대시","s":"임의소비재","c":75,"p":177.34,"d1":1.6,"m1":10.75,"y1":-24.2,"dt":"2026-12-24"},{"t":"MAR","n":"메리어트","s":"임의소비재","c":75,"p":403.45,"d1":1.1,"m1":-3.07,"y1":28.83,"dt":"2026-12-24"},{"t":"COST","n":"코스트코","s":"필수소비재","c":420,"p":1051.81,"d1":0.5,"m1":-3.65,"y1":24.55,"dt":"2026-12-24"},{"t":"PEP","n":"펩시코","s":"필수소비재","c":210,"p":141.93,"d1":1.6,"m1":0.54,"y1":2.81,"dt":"2026-12-24"},{"t":"MNST","n":"몬스터베버리지","s":"필수소비재","c":50,"p":44.52,"d1":0.27,"m1":5.57,"y1":15.17,"dt":"2026-12-24"},{"t":"MDLZ","n":"몬델리즈","s":"필수소비재","c":80,"p":63.89,"d1":0.98,"m1":-4.66,"y1":21.09,"dt":"2026-12-24"},{"t":"ISRG","n":"인튜이티브서지컬","s":"헬스케어","c":185,"p":438.28,"d1":0.52,"m1":0.88,"y1":-24.15,"dt":"2026-12-24"},{"t":"AMGN","n":"암젠","s":"헬스케어","c":145,"p":476.44,"d1":0.54,"m1":0.53,"y1":46.88,"dt":"2026-12-24"},{"t":"GILD","n":"길리어드","s":"헬스케어","c":115,"p":163.33,"d1":0.84,"m1":-7.92,"y1":34.02,"dt":"2026-12-24"},{"t":"VRTX","n":"버텍스","s":"헬스케어","c":105,"p":525.41,"d1":0.59,"m1":-6.83,"y1":13.5,"dt":"2026-12-24"},{"t":"REGN","n":"리제네론","s":"헬스케어","c":80,"p":1049.51,"d1":0.59,"m1":6.32,"y1":34.35,"dt":"2026-12-24"},{"t":"LIN","n":"린데","s":"산업·인프라","c":210,"p":508.25,"d1":0.7,"m1":-1.36,"y1":21.2,"dt":"2026-12-24"},{"t":"HON","n":"하니웰","s":"산업·인프라","c":145,"p":234.48,"d1":1.15,"m1":4.3,"y1":15.17,"dt":"2026-12-24"},{"t":"CEG","n":"컨스텔레이션","s":"산업·인프라","c":75,"p":280.65,"d1":-0.36,"m1":14.63,"y1":-21.67,"dt":"2026-12-24"},{"t":"CSX","n":"CSX","s":"산업·인프라","c":65,"p":49.51,"d1":0.86,"m1":-0.87,"y1":36.81,"dt":"2026-12-24"}]};
  var host = document.getElementById('ibHeatmap');
  if (!host) return;

  // CSS 주입 (다크·라이트 공통)
  if (!document.getElementById('ibHeatmapCss')) {
    var st = document.createElement('style');
    st.id = 'ibHeatmapCss';
    st.textContent =
      '.ibhm-wrap{background:var(--cd,#0f172a);border:1px solid var(--ln,#1e293b);border-radius:16px;padding:16px 18px;margin:14px 0}' +
      '.ibhm-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}' +
      '.ibhm-title{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}' +
      '.ibhm-title h2{margin:0;font-size:17px;font-weight:800;letter-spacing:-.03em;color:var(--tx,#f1f5f9)}' +
      '.ibhm-title span{font-size:11.5px;color:var(--mu,#94a3b8)}' +
      '.ibhm-ctrl{display:flex;align-items:center;gap:6px}' +
      '.ibhm-seg{display:inline-flex;background:var(--bg,#0b1120);border:1px solid var(--ln,#334155);border-radius:10px;padding:2px;gap:2px}' +
      '.ibhm-seg button{border:0;background:transparent;color:var(--mu,#94a3b8);font-size:12px;font-weight:800;padding:5px 11px;border-radius:8px;cursor:pointer;font-family:inherit;transition:.14s}' +
      '.ibhm-seg button:hover{color:var(--tx,#f1f5f9)}' +
      '.ibhm-seg button.on{background:#10b981;color:#052e16}' +
      '.ibhm-map{position:relative;width:100%;height:460px;border-radius:10px;overflow:hidden;background:#111827;border:1px solid var(--ln,#1e293b)}' +
      '.ibhm-sec{position:absolute;box-sizing:border-box;border:1.5px solid #0b1120;overflow:hidden;background:#0b1120}' +
      '.ibhm-slbl{position:absolute;top:0;left:0;right:0;height:17px;line-height:17px;padding:0 5px;font-size:10px;font-weight:800;color:#e2e8f0;background:rgba(11,17,32,.92);letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:2;pointer-events:none}' +
      '.ibhm-tile{position:absolute;box-sizing:border-box;border:1px solid #0b1120;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;cursor:pointer;user-select:none;overflow:hidden;transition:filter .12s,transform .12s}' +
      '.ibhm-tile:hover{filter:brightness(1.16);z-index:4;outline:1.5px solid #fff}' +
      '.ibhm-tile .tk{font-weight:900;line-height:1.05;letter-spacing:-.02em;text-shadow:0 1px 2px rgba(0,0,0,.45)}' +
      '.ibhm-tile .pc{font-weight:700;line-height:1.15;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px rgba(0,0,0,.45);margin-top:2px}' +
      '.ibhm-ft{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:9px;font-size:11px;color:var(--mu,#94a3b8)}' +
      '.ibhm-leg{display:inline-flex;align-items:center;gap:2px}' +
      '.ibhm-leg i{display:inline-block;min-width:34px;text-align:center;padding:2px 4px;font-style:normal;font-size:10px;font-weight:800;color:#fff;border-radius:3px;font-variant-numeric:tabular-nums}' +
      '.ibhm-tip{position:fixed;z-index:9999;pointer-events:none;background:rgba(11,17,32,.96);color:#f1f5f9;border:1px solid #334155;border-radius:10px;padding:8px 11px;font-size:12px;line-height:1.45;box-shadow:0 12px 28px rgba(0,0,0,.45);max-width:240px}' +
      '.ibhm-tip b{font-size:13px;font-weight:900;margin-right:4px}' +
      '.ibhm-tip .r{display:flex;justify-content:space-between;gap:12px;font-variant-numeric:tabular-nums}' +
      '.ibhm-tip .pos{color:#4ade80;font-weight:800}.ibhm-tip .neg{color:#f87171;font-weight:800}' +
      'html.light .ibhm-wrap{background:#fff;border-color:#cbd5e1;color:#0f172a}' +
        'html.light .ibhm-title h2{color:#0f172a!important}' +
        'html.light .ibhm-title span,html.light .ibhm-ft{color:#475569!important}' +
      'html.light .ibhm-seg{background:#f1f5f9;border-color:#cbd5e1}' +
      'html.light .ibhm-seg button{color:#475569}' +
      'html.light .ibhm-seg button.on{background:#059669;color:#fff}' +
      '@media(max-width:759px){.ibhm-wrap{padding:12px}.ibhm-map{height:360px}}';
    document.head.appendChild(st);
  }

  var period = 'd1';
  var data = FALLBACK;
  var tip = null;

  var SCALE = { d1: 3, m1: 15, y1: 50 };
  var LABELS = { d1: '1일 등락', m1: '1개월 등락', y1: '1년 등락' };

  function lerp(a, b, t) { return Math.round(a + (b - a) * t); }
  function colorFor(v, p) {
    var max = SCALE[p] || 3;
    var x = Math.max(-1, Math.min(1, v / max));
    if (x >= 0) {
      // neutral slate (#333c4d) -> bright finviz green (#1ea34e)
      return 'rgb(' + lerp(52, 24, x) + ',' + lerp(60, 163, x) + ',' + lerp(76, 78, x) + ')';
    }
    var a = -x;
    // neutral slate (#333c4d) -> bright finviz red (#d6333c)
    return 'rgb(' + lerp(52, 214, a) + ',' + lerp(60, 51, a) + ',' + lerp(76, 60, a) + ')';
  }

  function fmt(v) {
    return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + '%';
  }

  // Squarified-style recursive binary split treemap (stable, crisp proportions)
  function layout(items, x, y, w, h) {
    var out = [];
    if (!items.length || w <= 0 || h <= 0) return out;
    if (items.length === 1) {
      out.push({ item: items[0], x: x, y: y, w: w, h: h });
      return out;
    }
    var total = 0;
    for (var i = 0; i < items.length; i++) total += items[i].c;
    if (total <= 0) return out;
    var half = total / 2, acc = 0, split = 0;
    for (var j = 0; j < items.length - 1; j++) {
      acc += items[j].c;
      split = j + 1;
      if (acc >= half) break;
    }
    var ratio = acc / total;
    var a = items.slice(0, split), b = items.slice(split);
    if (w >= h) {
      var w1 = w * ratio;
      return layout(a, x, y, w1, h).concat(layout(b, x + w1, y, w - w1, h));
    }
    var h1 = h * ratio;
    return layout(a, x, y, w, h1).concat(layout(b, x, y + h1, w, h - h1));
  }

  function showTip(ev, it) {
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'ibhm-tip';
      document.body.appendChild(tip);
    }
    tip.innerHTML =
      '<div><b>' + it.t + '</b><span>' + it.n + '</span></div>' +
      '<div style="color:#94a3b8;font-size:11px;margin-bottom:4px">' + it.s + ' · 종가 $' + it.p.toFixed(2) + '</div>' +
      '<div class="r"><span>1D</span><span class="' + (it.d1 >= 0 ? 'pos' : 'neg') + '">' + fmt(it.d1) + '</span></div>' +
      '<div class="r"><span>1M</span><span class="' + (it.m1 >= 0 ? 'pos' : 'neg') + '">' + fmt(it.m1) + '</span></div>' +
      '<div class="r"><span>1Y</span><span class="' + (it.y1 >= 0 ? 'pos' : 'neg') + '">' + fmt(it.y1) + '</span></div>';
    tip.style.display = 'block';
    var pad = 12;
    var tx = Math.min(window.innerWidth - 250, Math.max(8, ev.clientX + pad));
    var ty = Math.min(window.innerHeight - 130, Math.max(8, ev.clientY + pad));
    tip.style.left = tx + 'px';
    tip.style.top = ty + 'px';
  }
  function hideTip() { if (tip) tip.style.display = 'none'; }

  function render() {
    var m = SCALE[period];
    var steps = [-m, -m * 0.5, 0, m * 0.5, m];
    var legHtml = steps.map(function (sv) {
      var lbl = (sv > 0 ? '+' : sv < 0 ? '−' : '') + Math.abs(sv).toFixed(period === 'd1' && Math.abs(sv) === 1.5 ? 1 : 0) + '%';
      return '<i style="background:' + colorFor(sv, period) + '">' + lbl + '</i>';
    }).join('');

    host.innerHTML =
      '<div class="ibhm-wrap">' +
        '<div class="ibhm-hd">' +
          '<div class="ibhm-title"><h2>나스닥 100 섹터 히트맵</h2><span>' + (data.updated || '') + ' 종가 기준 · ' + LABELS[period] + ' · 시가총액 비중 크기</span></div>' +
          '<div class="ibhm-ctrl">' +
            '<div class="ibhm-seg" role="tablist" aria-label="히트맵 기간">' +
              '<button type="button" data-p="d1" class="' + (period === 'd1' ? 'on' : '') + '" aria-pressed="' + (period === 'd1') + '">1D</button>' +
              '<button type="button" data-p="m1" class="' + (period === 'm1' ? 'on' : '') + '" aria-pressed="' + (period === 'm1') + '">1M</button>' +
              '<button type="button" data-p="y1" class="' + (period === 'y1' ? 'on' : '') + '" aria-pressed="' + (period === 'y1') + '">1Y</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ibhm-map" id="ibhmMap" role="img" aria-label="나스닥 100 핵심 55종목 섹터 히트맵"></div>' +
        '<div class="ibhm-ft"><span>나스닥 100 핵심 55종목 · 마우스 올리면 1D/1M/1Y 동시 확인 (Yahoo Finance 종가)</span><div class="ibhm-leg">' + legHtml + '</div></div>' +
      '</div>';

    Array.prototype.forEach.call(host.querySelectorAll('.ibhm-seg button'), function (b) {
      b.addEventListener('click', function () {
        period = b.getAttribute('data-p');
        render();
      });
    });

    var mapEl = document.getElementById('ibhmMap');
    var W = mapEl.clientWidth || 720;
    var H = mapEl.clientHeight || 460;

    // Group by sector
    var secMap = {};
    (data.items || []).forEach(function (it) {
      if (!secMap[it.s]) secMap[it.s] = { t: it.s, c: 0, items: [] };
      secMap[it.s].c += it.c;
      secMap[it.s].items.push(it);
    });
    var secs = Object.keys(secMap).map(function (k) {
      secMap[k].items.sort(function (a, b) { return b.c - a.c; });
      return secMap[k];
    }).sort(function (a, b) { return b.c - a.c; });

    var secBoxes = layout(secs, 0, 0, W, H);
    var frag = document.createDocumentFragment();
    var HDR = 17;

    secBoxes.forEach(function (sb) {
      var sd = document.createElement('div');
      sd.className = 'ibhm-sec';
      sd.style.left = sb.x.toFixed(1) + 'px';
      sd.style.top = sb.y.toFixed(1) + 'px';
      sd.style.width = sb.w.toFixed(1) + 'px';
      sd.style.height = sb.h.toFixed(1) + 'px';

      var lbl = document.createElement('div');
      lbl.className = 'ibhm-slbl';
      lbl.textContent = sb.item.t;
      sd.appendChild(lbl);

      var innerH = Math.max(0, sb.h - HDR);
      var tiles = layout(sb.item.items, 0, HDR, sb.w, innerH);
      tiles.forEach(function (tb) {
        var it = tb.item;
        var val = it[period];
        var td = document.createElement('div');
        td.className = 'ibhm-tile';
        td.style.left = tb.x.toFixed(1) + 'px';
        td.style.top = tb.y.toFixed(1) + 'px';
        td.style.width = tb.w.toFixed(1) + 'px';
        td.style.height = tb.h.toFixed(1) + 'px';
        td.style.background = colorFor(val, period);

        var areaMin = Math.min(tb.w, tb.h);
        if (tb.w >= 34 && tb.h >= 24) {
          var fTk = Math.max(9.5, Math.min(20, Math.round(areaMin * 0.24)));
          var fPc = Math.max(8.5, Math.min(13, Math.round(fTk * 0.68)));
          var html = '<span class="tk" style="font-size:' + fTk + 'px">' + it.t + '</span>';
          if (tb.h >= 34 && tb.w >= 42) {
            html += '<span class="pc" style="font-size:' + fPc + 'px">' + fmt(val) + '</span>';
          }
          td.innerHTML = html;
        }
        td.addEventListener('mousemove', function (e) { showTip(e, it); });
        td.addEventListener('mouseleave', hideTip);
        td.addEventListener('click', function (e) { showTip(e, it); if (window.ibSelectNdxStock) window.ibSelectNdxStock(it.t); });
        sd.appendChild(td);
      });
      frag.appendChild(sd);
    });
    mapEl.appendChild(frag);
  }

  render();

  var rT = null;
  window.addEventListener('resize', function () {
    clearTimeout(rT);
    rT = setTimeout(render, 120);
  });

  // 최신 JSON 비동기 갱신 시도
  fetch('/assets/ib_heatmap_data.json?v=20261228v117', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (j && Array.isArray(j.items) && j.items.length >= 10) {
        data = j;
        render();
      }
    })
    .catch(function () {});
})();
