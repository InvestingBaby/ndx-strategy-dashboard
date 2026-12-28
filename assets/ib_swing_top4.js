/* 투자전략 하단 스윙·레버리지 전략 TOP 4 (ib_swing_top4.json 연동) 2026-12-28 V1.09 */
(function(){
  'use strict';
  var MOUNT_ID = 'ibSwingTop4';
  var DATA_URL = '/data/ib_swing_top4.json?v=20261228a';
  var SLUG_MAP = {
    step3_max: 'swing-max',
    step3_simple: 'swing-simple',
    step3_balance: 'swing-balance',
    step3_safe: 'swing-safe'
  };
  var HUE_MAP = {
    step3_max: 'max',
    step3_simple: 'simple',
    step3_balance: 'balance',
    step3_safe: 'safe'
  };
  var ICON_MAP = {
    step3_max: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8l1-5.5z"/></svg>',
    step3_simple: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="4" rx="1.2"/><rect x="2" y="9" width="12" height="4" rx="1.2"/></svg>',
    step3_balance: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v12M3 6h10M4 6l-1.5 4h3L4 6zM12 6l-1.5 4h3L12 6z"/></svg>',
    step3_safe: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l5 2v4.3c0 3.2-2.2 5.4-5 6.7-2.8-1.3-5-3.5-5-6.7V3.5l5-2z"/></svg>'
  };
  var state = { period: '20y', data: null };

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function urlOf(id){
    return '/strategy/' + (SLUG_MAP[id] || 'swing-max') + '/';
  }

  function buildSpark(stArr, bmArr, badgeText, uid){
    if(!Array.isArray(stArr) || stArr.length < 2) return '';
    var vals = stArr.concat(Array.isArray(bmArr) ? bmArr : []);
    var logV = vals.map(function(v){ return Math.log(Math.max(0.1, Number(v) || 0.1)); });
    var mn = Math.min.apply(null, logV);
    var mx = Math.max.apply(null, logV);
    var span = (mx - mn) || 1;
    var W = 260, H = 96, pt = 8, pb = 8, pl = 2, pr = 8;
    var pw = W - pl - pr, ph = H - pt - pb;
    var len = stArr.length - 1;
    function X(i){ return pl + (i / len) * pw; }
    function Y(v){ return H - pb - ((Math.log(Math.max(0.1, Number(v) || 0.1)) - mn) / span) * ph; }
    function toPath(arr){
      return arr.map(function(v, i){
        return (i === 0 ? 'M' : 'L') + X(i).toFixed(1) + ',' + Y(v).toFixed(1);
      }).join(' ');
    }
    var pStD = toPath(stArr);
    var pAreaD = pStD + ' L' + X(len).toFixed(1) + ',' + (H - pb).toFixed(1) + ' L' + X(0).toFixed(1) + ',' + (H - pb).toFixed(1) + ' Z';
    var gradId = 'ibsG_' + uid;
    var grid =
      '<line class="sp-grid" x1="' + pl + '" y1="' + (pt + ph * 0.25).toFixed(1) + '" x2="' + (W - pr) + '" y2="' + (pt + ph * 0.25).toFixed(1) + '"/>' +
      '<line class="sp-grid" x1="' + pl + '" y1="' + (pt + ph * 0.50).toFixed(1) + '" x2="' + (W - pr) + '" y2="' + (pt + ph * 0.50).toFixed(1) + '"/>' +
      '<line class="sp-grid" x1="' + pl + '" y1="' + (pt + ph * 0.75).toFixed(1) + '" x2="' + (W - pr) + '" y2="' + (pt + ph * 0.75).toFixed(1) + '"/>';
    var pBm = Array.isArray(bmArr) && bmArr.length === stArr.length ? '<path class="sp-bm" d="' + toPath(bmArr) + '"/>' : '';
    var pArea = '<path class="sp-area" d="' + pAreaD + '" fill="url(#' + gradId + ')"/>';
    var pSt = '<path class="sp-st" d="' + pStD + '"/>';
    var ex = X(len).toFixed(1), ey = Y(stArr[len]).toFixed(1);
    var dot = '<circle class="sp-dot" cx="' + ex + '" cy="' + ey + '" r="3.4"/>';
    var badge = '';
    if(badgeText){
      var blen = 0;
      for(var bi = 0; bi < badgeText.length; bi++) blen += badgeText.charCodeAt(bi) > 127 ? 10.6 : 6.5;
      var bw = Math.max(46, blen + 14), bh = 20;
      var bx = Math.max(pl + 2, W - pr - bw);
      var by = H - pb - bh - 2;
      badge =
        '<rect class="sp-badge-bg" x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="5"/>' +
        '<text class="sp-badge-tx" x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by + 13.8).toFixed(1) + '" text-anchor="middle">' + esc(badgeText) + '</text>';
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<defs><linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" class="sp-gs1"/><stop offset="100%" class="sp-gs2"/>' +
      '</linearGradient></defs>' +
      grid + pArea + pBm + pSt + dot + badge + '</svg>';
  }

  function render(){
    var root = document.getElementById(MOUNT_ID);
    var d = state.data;
    if(!root || !d || !Array.isArray(d.strategies)) return;

    var p = state.period;
    var pLabel = p === '30y' ? '30년(1997~2026)' : (p === '20y' ? '20년(2007~2026)' : '10년(2017~2026)');
    var pShort = p === '30y' ? '30년' : (p === '20y' ? '20년' : '10년');
    var bm = (d.benchmark_qqq && d.benchmark_qqq[p]) ? d.benchmark_qqq[p] : { cagr: 0, mdd: 0, final_10m_man: 0 };
    var mn = d.market_now || {};

    var periods = [
      { key: '30y', label: '30년' },
      { key: '20y', label: '20년' },
      { key: '10y', label: '10년' }
    ];

    var segHtml = '<div class="ibm-s" role="group" aria-label="백테스트 기간 선택">' +
      periods.map(function(it){
        return '<button type="button" data-ibs-p="' + it.key + '" aria-pressed="' + (p === it.key ? 'true' : 'false') + '">' + it.label + '</button>';
      }).join('') + '</div>';

    var distSign = Number(mn.ndx_vs_200ma_pct) >= 0 ? '+' : '';
    var nowBarHtml =
      '<div class="ibs-nowbar">' +
        '<span>기준일 <strong>' + esc(d.updated_at) + '</strong></span>' +
        '<span class="ibs-chip ' + (Number(mn.ndx_vs_200ma_pct) >= 0 ? 'up' : 'dn') + '">나스닥 200일선 ' + distSign + esc(mn.ndx_vs_200ma_pct) + '%</span>' +
        '<span class="ibs-chip">20일 변동성 ' + esc(mn.vol20_pct) + '%</span>' +
        '<span class="ibs-chip gd">채권방패 ' + esc(mn.bond_shield) + '</span>' +
        '<span>QQQ 단순보유(' + esc(pLabel) + '): <strong>연 ' + esc(bm.cagr) + '% · MDD ' + esc(bm.mdd) + '%</strong></span>' +
      '</div>';

    var cardsHtml = d.strategies.map(function(s){
      var st = (s.stats && s.stats[p]) ? s.stats[p] : {};
      var now = s.now || {};
      var qldPct = Math.max(0, Math.min(100, Number(now.qld_pct != null ? now.qld_pct : 0)));
      var safePct = Math.max(0, Math.min(100, Number(now.safe_pct != null ? now.safe_pct : (100 - qldPct))));
      var safeName = now.safe_etf ? now.safe_etf : '채권';
      var sigText = now.signal || '-';
      var hue = HUE_MAP[s.id] || 'max';
      var icon = ICON_MAP[s.id] || ICON_MAP.step3_max;
      var sparkSvg = buildSpark(s.curve_10y, d.curve_10y_qqq, sigText, hue);
      var href = urlOf(s.id);
      var ruleLine = (Array.isArray(s.etfs) ? s.etfs.join('·') : '') + (s.tag ? ' · ' + s.tag : '');
      var mddTxt = String(st.mdd != null ? st.mdd : '-').replace('-', '−') + (st.mdd != null ? '%' : '');
      var wrTxt = st.win_rate != null ? (Number(st.win_rate).toFixed(1) + '%') : '-';
      var cagrTxt = st.cagr != null ? (Number(st.cagr).toFixed(1) + '%') : '-';
      return (
        '<a class="ibs-card ibs-h-' + esc(hue) + '" data-ibs-id="' + esc(s.id) + '" href="' + esc(href) + '" aria-label="' + esc(s.name) + ' 상세 전략 보기">' +
          '<div class="ibs-hd">' +
            '<h3><span class="ibs-ic">' + icon + '</span><span class="ibs-t">' + esc(s.name) + '</span></h3>' +
            '<span class="ibs-ar" aria-hidden="true">↗</span>' +
          '</div>' +
          '<p class="ibs-ru">' + esc(ruleLine) + '</p>' +
          '<div class="ibs-rt">' +
            '<b>QLD ' + Math.round(qldPct) + ' · ' + esc(safeName) + ' ' + Math.round(safePct) + '</b>' +
            '<span class="ibs-b4" aria-hidden="true">' +
              (qldPct > 0 ? '<i class="eq" style="width:' + qldPct + '%"></i>' : '') +
              (safePct > 0 ? '<i class="bd" style="width:' + safePct + '%"></i>' : '') +
            '</span>' +
          '</div>' +
          '<div class="ibs-spark" title="최근 10년 수익곡선 (실선: 전략, 점선: QQQ)">' + sparkSvg + '</div>' +
          '<div class="ibs-bg">' +
            '<span>CAGR<b>' + esc(cagrTxt) + '</b></span>' +
            '<span>승률<b class="r5">' + esc(wrTxt) + '</b></span>' +
            '<span>MDD<b class="n">' + esc(mddTxt) + '</b></span>' +
          '</div>' +
        '</a>'
      );
    }).join('');

    root.innerHTML =
      '<div class="ibs-head">' +
        '<div class="ibs-head-l">' +
          '<h2>스윙·레버리지 전략 TOP 4</h2>' +
          '<span class="ibs-sub">' + esc(pShort) + ' 검증 · QLD·SGOV 3단계 · 카드 클릭 시 상세 전략·배분 가이드 이동</span>' +
        '</div>' +
        '<div class="ibs-bar">' + segHtml + '</div>' +
      '</div>' +
      nowBarHtml +
      '<div class="ibs-grid">' + cardsHtml + '</div>' +
      '<div class="ibs-meta">' +
        '<span>출처: ' + esc(d.source) + ' · 차트 실선(최근 10년) vs 점선(QQQ)</span>' +
        '<span>' + esc(d.disclaimer) + '</span>' +
      '</div>';

    root.querySelectorAll('[data-ibs-p]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var next = btn.getAttribute('data-ibs-p');
        if(next && next !== state.period){
          state.period = next;
          render();
        }
      });
    });
  }

  function init(){
    if(!document.getElementById(MOUNT_ID)) return;
    if(window.__IB_SWING_TOP4_DATA){
      state.data = window.__IB_SWING_TOP4_DATA;
      render();
      return;
    }
    fetch(DATA_URL)
      .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(json){ state.data = json; render(); })
      .catch(function(){});
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
