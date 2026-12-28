/* 투자전략 하단 스윙·레버리지 전략 TOP 4 (ib_swing_top4.json 연동) 2026-12-28 V1.02 */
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
  var state = { period: '30y', data: null };

  function esc(s){
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function urlOf(id){
    return '/strategy/' + (SLUG_MAP[id] || 'swing-max') + '/';
  }

  function fmt10m(man){
    var n = Number(man);
    if(!isFinite(n)) return '-';
    if(n >= 10000) return (n / 10000).toFixed(2) + '억';
    return Math.round(n).toLocaleString('ko-KR') + '만';
  }

  function buildSpark(stArr, bmArr){
    if(!Array.isArray(stArr) || stArr.length < 2) return '';
    var vals = stArr.concat(Array.isArray(bmArr) ? bmArr : []);
    var logV = vals.map(function(v){ return Math.log(Math.max(0.1, Number(v) || 0.1)); });
    var mn = Math.min.apply(null, logV);
    var mx = Math.max.apply(null, logV);
    var span = (mx - mn) || 1;
    var W = 240, H = 44, pad = 3;
    function toPath(arr){
      var len = arr.length - 1;
      return arr.map(function(v, i){
        var x = (i / len) * W;
        var y = H - pad - ((Math.log(Math.max(0.1, Number(v) || 0.1)) - mn) / span) * (H - pad * 2);
        return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
    }
    var pBm = Array.isArray(bmArr) && bmArr.length === stArr.length ? '<path class="sp-bm" d="' + toPath(bmArr) + '"/>' : '';
    var pSt = '<path class="sp-st" d="' + toPath(stArr) + '"/>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + pBm + pSt + '</svg>';
  }

  function render(){
    var root = document.getElementById(MOUNT_ID);
    var d = state.data;
    if(!root || !d || !Array.isArray(d.strategies)) return;

    var p = state.period;
    var pLabel = p === '30y' ? '30년(1997~2026)' : (p === '20y' ? '20년(2007~2026)' : '10년(2017~2026)');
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
      var diffCagr = (Number(st.cagr) - Number(bm.cagr)).toFixed(1);
      var diffStr = (Number(diffCagr) >= 0 ? '+' : '') + diffCagr + '%p vs QQQ';
      var sparkSvg = buildSpark(s.curve_10y, d.curve_10y_qqq);
      var stepsHtml = (Array.isArray(s.rule_steps) ? s.rule_steps : []).map(function(line){
        return '<li>' + esc(line) + '</li>';
      }).join('');
      var href = urlOf(s.id);
      return (
        '<article class="ibs-card ibs-clickable" data-ibs-id="' + esc(s.id) + '" data-ibs-href="' + esc(href) + '" role="link" tabindex="0" aria-label="' + esc(s.name) + ' 상세 전략 보기">' +
          '<div class="ibs-top">' +
            '<span class="ibs-rank">TOP ' + esc(s.rank) + ' · ' + esc(s.badge) + '</span>' +
            '<span class="ibs-sig ' + esc(s.now && s.now.tone || 'dn') + '">' + esc(s.now && s.now.signal || '-') + '</span>' +
          '</div>' +
          '<h3 class="ibs-name"><a class="ibs-title-a" href="' + esc(href) + '">' + esc(s.name) + ' <span class="ibs-arr" aria-hidden="true">↗</span></a></h3>' +
          '<div class="ibs-etfs">' + esc((s.etfs || []).join(' · ')) + ' · ' + esc(s.tag) + '</div>' +
          '<div class="ibs-alloc"><small>오늘 권장 비중 (' + esc(s.now && s.now.date) + ')</small><b>' + esc(s.now && s.now.alloc) + '</b></div>' +
          '<div class="ibs-kpis">' +
            '<div class="ibs-kpi"><span>연복리(CAGR)</span><b class="up">' + esc(st.cagr) + '%</b><em>' + esc(diffStr) + '</em></div>' +
            '<div class="ibs-kpi"><span>최대낙폭(MDD)</span><b class="gd">' + esc(st.mdd) + '%</b><em>1천만→' + esc(fmt10m(st.final_10m_man)) + '</em></div>' +
            '<div class="ibs-kpi"><span>연간 승률</span><b>' + esc(st.win_rate) + '%</b><em>' + esc(st.win_yrs) + '/' + esc(st.tot_yrs) + '년 플러스</em></div>' +
            '<div class="ibs-kpi"><span>연 매매횟수</span><b>연 ' + esc(st.trades_yr) + '회</b><em>칼마 ' + esc(st.calmar) + '</em></div>' +
          '</div>' +
          '<div class="ibs-spark" title="최근 10년 수익곡선 (실선: 전략, 점선: QQQ)">' + sparkSvg + '</div>' +
          '<div class="ibs-foot">' +
            '<a class="ibs-detail-a" href="' + esc(href) + '">상세 전략 보기 ↗</a>' +
            '<button type="button" class="ibs-rule-btn" data-ibs-rule="' + esc(s.id) + '" aria-expanded="false">3단계 규칙</button>' +
          '</div>' +
          '<div class="ibs-rule-box" id="ibsRule-' + esc(s.id) + '" hidden>' +
            '<div>' + esc(s.rule_short) + '</div>' +
            '<ul>' + stepsHtml + '</ul>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    root.innerHTML =
      '<div class="ibs-head">' +
        '<div class="ibs-head-l">' +
          '<h2>스윙·레버리지 전략 TOP 4</h2>' +
          '<span class="ibs-sub">30년 검증 · QLD·SGOV 3단계 · 카드 클릭 시 상세 전략·배분 가이드 이동</span>' +
        '</div>' +
        '<div class="ibs-bar">' + segHtml + '</div>' +
      '</div>' +
      nowBarHtml +
      '<div class="ibs-grid">' + cardsHtml + '</div>' +
      '<div class="ibs-meta">' +
        '<span>출처: ' + esc(d.source) + '</span>' +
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

    root.querySelectorAll('[data-ibs-rule]').forEach(function(btn){
      btn.addEventListener('click', function(e){
        e.stopPropagation();
        var id = btn.getAttribute('data-ibs-rule');
        var box = document.getElementById('ibsRule-' + id);
        if(!box) return;
        var open = box.hasAttribute('hidden');
        if(open) box.removeAttribute('hidden'); else box.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    root.querySelectorAll('.ibs-card[data-ibs-href]').forEach(function(card){
      card.addEventListener('click', function(e){
        if(e.target.closest('button, a, .ibs-rule-box')) return;
        var href = card.getAttribute('data-ibs-href');
        if(href) window.location.href = href;
      });
      card.addEventListener('keydown', function(e){
        if(e.key === 'Enter' || e.key === ' '){
          if(e.target.closest('button, a')) return;
          e.preventDefault();
          var href = card.getAttribute('data-ibs-href');
          if(href) window.location.href = href;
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
