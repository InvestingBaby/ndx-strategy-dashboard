/* 미국증시 섹터 히트맵 (Finviz 스타일 · 1D / 1M / 1Y) */
(function () {
  var FALLBACK = {"updated":"2026-12-24","source":"Yahoo Finance (1D·1M·1Y 종가 기준)","items":[{"t":"NVDA","n":"엔비디아","s":"기술","c":3400,"p":141.83,"d1":0.72,"m1":-8.57,"y1":-25.27,"dt":"2026-12-24"},{"t":"AAPL","n":"애플","s":"기술","c":3350,"p":345.67,"d1":0.95,"m1":-2.37,"y1":26.87,"dt":"2026-12-24"},{"t":"MSFT","n":"마이크로소프트","s":"기술","c":3100,"p":466.63,"d1":1.4,"m1":-5.95,"y1":-3.53,"dt":"2026-12-24"},{"t":"AVGO","n":"브로드컴","s":"기술","c":1050,"p":398.38,"d1":-0.32,"m1":32.56,"y1":13.97,"dt":"2026-12-24"},{"t":"ORCL","n":"오라클","s":"기술","c":480,"p":120.04,"d1":1.88,"m1":9.63,"y1":-38.56,"dt":"2026-12-24"},{"t":"AMD","n":"AMD","s":"기술","c":210,"p":481.1,"d1":-1.34,"m1":16.41,"y1":123.78,"dt":"2026-12-24"},{"t":"CRM","n":"세일즈포스","s":"기술","c":320,"p":156.67,"d1":1.87,"m1":-18.7,"y1":-40.55,"dt":"2026-12-24"},{"t":"PLTR","n":"팔란티어","s":"기술","c":180,"p":208.16,"d1":0.16,"m1":29.15,"y1":10.31,"dt":"2026-12-24"},{"t":"GOOGL","n":"알파벳","s":"커뮤니케이션","c":2300,"p":292.91,"d1":1.21,"m1":5.05,"y1":-6.32,"dt":"2026-12-24"},{"t":"META","n":"메타","s":"커뮤니케이션","c":1550,"p":736.89,"d1":0.91,"m1":25.03,"y1":11.47,"dt":"2026-12-24"},{"t":"NFLX","n":"넷플릭스","s":"커뮤니케이션","c":390,"p":65.59,"d1":1.3,"m1":11.41,"y1":-30.57,"dt":"2026-12-24"},{"t":"TMUS","n":"티모바일","s":"커뮤니케이션","c":250,"p":172.89,"d1":2.01,"m1":4.07,"y1":-11.99,"dt":"2026-12-24"},{"t":"DIS","n":"디즈니","s":"커뮤니케이션","c":200,"p":136.27,"d1":0.99,"m1":12.1,"y1":21.86,"dt":"2026-12-24"},{"t":"AMZN","n":"아마존","s":"임의소비재","c":2350,"p":274.21,"d1":0.35,"m1":8.69,"y1":17.93,"dt":"2026-12-24"},{"t":"TSLA","n":"테슬라","s":"임의소비재","c":1300,"p":393.52,"d1":-0.13,"m1":2.3,"y1":-17.19,"dt":"2026-12-24"},{"t":"HD","n":"홈디포","s":"임의소비재","c":390,"p":332.4,"d1":0.3,"m1":-5.4,"y1":-2.27,"dt":"2026-12-24"},{"t":"MCD","n":"맥도날드","s":"임의소비재","c":210,"p":287.03,"d1":0.77,"m1":2.97,"y1":-5.14,"dt":"2026-12-24"},{"t":"BRK-B","n":"버크셔","s":"금융","c":1000,"p":587.84,"d1":0.41,"m1":1.84,"y1":17.97,"dt":"2026-12-24"},{"t":"JPM","n":"JP모건","s":"금융","c":680,"p":311.5,"d1":0.81,"m1":-1.77,"y1":-3.17,"dt":"2026-12-24"},{"t":"V","n":"비자","s":"금융","c":610,"p":447.41,"d1":1.51,"m1":7.35,"y1":27.02,"dt":"2026-12-24"},{"t":"MA","n":"마스터카드","s":"금융","c":480,"p":685.49,"d1":1.8,"m1":5.88,"y1":19.03,"dt":"2026-12-24"},{"t":"BAC","n":"BOA","s":"금융","c":340,"p":47.45,"d1":1.19,"m1":-1.62,"y1":-13.59,"dt":"2026-12-24"},{"t":"LLY","n":"일라이릴리","s":"헬스케어","c":760,"p":1349.81,"d1":1.55,"m1":-4.1,"y1":26.0,"dt":"2026-12-24"},{"t":"UNH","n":"유나이티드헬스","s":"헬스케어","c":470,"p":350.35,"d1":1.17,"m1":3.14,"y1":8.36,"dt":"2026-12-24"},{"t":"JNJ","n":"존슨앤존슨","s":"헬스케어","c":360,"p":257.76,"d1":0.62,"m1":-6.76,"y1":26.77,"dt":"2026-12-24"},{"t":"ABBV","n":"애브비","s":"헬스케어","c":320,"p":292.62,"d1":0.65,"m1":-2.55,"y1":31.05,"dt":"2026-12-24"},{"t":"MRK","n":"머크","s":"헬스케어","c":250,"p":138.86,"d1":0.71,"m1":-1.29,"y1":33.57,"dt":"2026-12-24"},{"t":"WMT","n":"월마트","s":"필수소비재","c":740,"p":124.71,"d1":1.1,"m1":-5.56,"y1":12.54,"dt":"2026-12-24"},{"t":"COST","n":"코스트코","s":"필수소비재","c":420,"p":1051.81,"d1":0.5,"m1":-3.65,"y1":24.55,"dt":"2026-12-24"},{"t":"PG","n":"P&G","s":"필수소비재","c":390,"p":176.49,"d1":0.78,"m1":2.33,"y1":25.48,"dt":"2026-12-24"},{"t":"KO","n":"코카콜라","s":"필수소비재","c":270,"p":94.07,"d1":0.51,"m1":-3.1,"y1":38.01,"dt":"2026-12-24"},{"t":"GE","n":"GE에어로","s":"산업재","c":190,"p":360.12,"d1":1.14,"m1":13.23,"y1":14.89,"dt":"2026-12-24"},{"t":"CAT","n":"캐터필러","s":"산업재","c":180,"p":588.78,"d1":0.41,"m1":8.91,"y1":1.85,"dt":"2026-12-24"},{"t":"RTX","n":"RTX","s":"산업재","c":160,"p":211.38,"d1":0.95,"m1":8.22,"y1":15.83,"dt":"2026-12-24"},{"t":"XOM","n":"엑손모빌","s":"에너지","c":480,"p":160.16,"d1":0.62,"m1":1.22,"y1":38.03,"dt":"2026-12-24"},{"t":"CVX","n":"셰브론","s":"에너지","c":270,"p":209.73,"d1":0.59,"m1":0.48,"y1":44.9,"dt":"2026-12-24"},{"t":"NEE","n":"넥스트에라","s":"유틸·소재","c":150,"p":83.95,"d1":0.5,"m1":-0.02,"y1":7.46,"dt":"2026-12-24"},{"t":"LIN","n":"린데","s":"유틸·소재","c":210,"p":508.25,"d1":0.7,"m1":-1.36,"y1":21.2,"dt":"2026-12-24"}]};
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
      '.ibhm-map{position:relative;width:100%;height:420px;border-radius:10px;overflow:hidden;background:#111827;border:1px solid var(--ln,#1e293b)}' +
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
      'html.light .ibhm-wrap{background:#fff;border-color:#e2e8f0}' +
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
          '<div class="ibhm-title"><h2>미국증시 섹터 히트맵</h2><span>' + (data.updated || '') + ' 종가 기준 · ' + LABELS[period] + ' · 시가총액 비중 크기</span></div>' +
          '<div class="ibhm-ctrl">' +
            '<div class="ibhm-seg" role="tablist" aria-label="히트맵 기간">' +
              '<button type="button" data-p="d1" class="' + (period === 'd1' ? 'on' : '') + '" aria-pressed="' + (period === 'd1') + '">1D</button>' +
              '<button type="button" data-p="m1" class="' + (period === 'm1' ? 'on' : '') + '" aria-pressed="' + (period === 'm1') + '">1M</button>' +
              '<button type="button" data-p="y1" class="' + (period === 'y1' ? 'on' : '') + '" aria-pressed="' + (period === 'y1') + '">1Y</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ibhm-map" id="ibhmMap" role="img" aria-label="미국 주요 38종목 섹터 히트맵"></div>' +
        '<div class="ibhm-ft"><span>주요 38개 대표주 · 마우스 올리면 1D/1M/1Y 동시 확인 (Yahoo Finance 종가)</span><div class="ibhm-leg">' + legHtml + '</div></div>' +
      '</div>';

    Array.prototype.forEach.call(host.querySelectorAll('.ibhm-seg button'), function (b) {
      b.addEventListener('click', function () {
        period = b.getAttribute('data-p');
        render();
      });
    });

    var mapEl = document.getElementById('ibhmMap');
    var W = mapEl.clientWidth || 720;
    var H = mapEl.clientHeight || 420;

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
        td.addEventListener('click', function (e) { showTip(e, it); });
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
  fetch('/assets/ib_heatmap_data.json?v=20261228v116', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (j && Array.isArray(j.items) && j.items.length >= 10) {
        data = j;
        render();
      }
    })
    .catch(function () {});
})();
