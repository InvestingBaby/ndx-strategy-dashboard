/* 스윙·레버리지 전략 TOP 4 — 재방문·고전환 UI (ib_swing_top4.json 연동) 2026-12-30 V1.26 */
(function () {
  'use strict';
  var MOUNT_ID = 'ibSwingTop4';
  var DATA_URL = '/data/ib_swing_top4.json?v=20270102v136';
  var SLUG_MAP = {
    step3_simple: 'swing-simple',
    step3_balance: 'swing-balance',
    step3_safe: 'swing-safe',
    step3_max: 'swing-max'
  };
  var HUE_MAP = {
    step3_simple: 'simple',
    step3_balance: 'balance',
    step3_safe: 'safe',
    step3_max: 'max'
  };
  var ICON_MAP = {
    step3_simple: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="4" rx="1.2"/><rect x="2" y="9" width="12" height="4" rx="1.2"/></svg>',
    step3_balance: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v12M3 6h10M4 6l-1.5 4h3L4 6zM12 6l-1.5 4h3L12 6z"/></svg>',
    step3_safe: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.5l5 2v4.3c0 3.2-2.2 5.4-5 6.7-2.8-1.3-5-3.5-5-6.7V3.5l5-2z"/></svg>',
    step3_max: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8l1-5.5z"/></svg>'
  };
  var state = { period: '10y', filter: 'all', data: null };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function numOk(v) { return typeof v === 'number' && isFinite(v); }
  function fmtMan(man) {
    var n = Number(man);
    if (!isFinite(n)) return '미확인';
    if (n >= 10000) return (n / 10000).toFixed(2) + '억';
    return Math.round(n).toLocaleString('ko-KR') + '만';
  }
  function urlOf(id) { return '/strategy/' + (SLUG_MAP[id] || 'swing-balance') + '/'; }
  function track(ev, params) {
    try {
      if (typeof window.ibTrackEvent === 'function') window.ibTrackEvent(ev, params || {});
      else if (typeof window.gtag === 'function') window.gtag('event', ev, params || {});
    } catch (e) {}
  }

  function buildSpark(stArr, bmArr, uid) {
    if (!Array.isArray(stArr) || stArr.length < 2) return '';
    var vals = stArr.concat(Array.isArray(bmArr) ? bmArr : []);
    var logV = vals.map(function (v) { return Math.log(Math.max(0.1, Number(v) || 0.1)); });
    var mn = Math.min.apply(null, logV);
    var mx = Math.max.apply(null, logV);
    var span = (mx - mn) || 1;
    var W = 260, H = 76, pt = 6, pb = 6, pl = 2, pr = 8;
    var pw = W - pl - pr, ph = H - pt - pb;
    var len = stArr.length - 1;
    function X(i) { return pl + (i / len) * pw; }
    function Y(v) { return H - pb - ((Math.log(Math.max(0.1, Number(v) || 0.1)) - mn) / span) * ph; }
    function toPath(arr) {
      return arr.map(function (v, i) {
        return (i === 0 ? 'M' : 'L') + X(i).toFixed(1) + ',' + Y(v).toFixed(1);
      }).join(' ');
    }
    var pStD = toPath(stArr);
    var pAreaD = pStD + ' L' + X(len).toFixed(1) + ',' + (H - pb).toFixed(1) + ' L' + X(0).toFixed(1) + ',' + (H - pb).toFixed(1) + ' Z';
    var gradId = 'ibsG_' + uid;
    var grid =
      '<line class="sp-grid" x1="' + pl + '" y1="' + (pt + ph * 0.33).toFixed(1) + '" x2="' + (W - pr) + '" y2="' + (pt + ph * 0.33).toFixed(1) + '"/>' +
      '<line class="sp-grid" x1="' + pl + '" y1="' + (pt + ph * 0.67).toFixed(1) + '" x2="' + (W - pr) + '" y2="' + (pt + ph * 0.67).toFixed(1) + '"/>';
    var pBm = Array.isArray(bmArr) && bmArr.length === stArr.length ? '<path class="sp-bm" d="' + toPath(bmArr) + '"/>' : '';
    var pArea = '<path class="sp-area" d="' + pAreaD + '" fill="url(#' + gradId + ')"/>';
    var pSt = '<path class="sp-st" d="' + pStD + '"/>';
    var ex = X(len).toFixed(1), ey = Y(stArr[len]).toFixed(1);
    var dot = '<circle class="sp-dot" cx="' + ex + '" cy="' + ey + '" r="3.4"/>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<defs><linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" class="sp-gs1"/><stop offset="100%" class="sp-gs2"/>' +
      '</linearGradient></defs>' +
      grid + pArea + pBm + pSt + dot + '</svg>';
  }

  function triggerGauge(mn, s) {
    var dist = Number(mn && mn.ndx_vs_200ma_pct);
    var vol = Number(mn && mn.vol20_pct);
    var hasDist = isFinite(dist);
    var hasVol = isFinite(vol);
    if (!hasDist) return '<div class="ibs-trig"><span class="ibs-trig-tx">전환 거리: 미확인</span></div>';
    // Proximity % (100% = right at 200MA trigger boundary)
    var prox = Math.max(8, Math.min(96, Math.round(100 - Math.min(10, Math.abs(dist)) * 9)));
    var distTxt = dist < 0 ? ('200일선 돌파까지 ' + Math.abs(dist).toFixed(2) + '%p') : ('200일선 위 +' + dist.toFixed(2) + '%p');
    var streak = (s.now && numOk(s.now.confirm_streak)) ? s.now.confirm_streak : 0;
    var cdays = (s.now && numOk(s.now.confirm_days)) ? s.now.confirm_days : 3;
    var streakTxt = streak > 0 ? (' · 확인 ' + streak + '/' + cdays + '일') : '';
    return (
      '<div class="ibs-trig" title="다음 신호 전환 임박도">' +
        '<div class="ibs-trig-top"><span>전환 임박도</span><b>' + esc(distTxt + streakTxt) + '</b></div>' +
        '<div class="ibs-trig-bar" aria-hidden="true"><i style="width:' + prox + '%"></i></div>' +
      '</div>'
    );
  }

  function renderError(root) {
    root.innerHTML =
      '<div class="ibs-head"><div class="ibs-head-l"><h2>스윙전략</h2></div></div>' +
      '<div class="ibs-nowbar"><span>실시간 전략 데이터: <strong>미확인</strong> (잠시 후 새로고침해 주세요)</span></div>';
  }

  function render() {
    var root = document.getElementById(MOUNT_ID);
    var d = state.data;
    if (!root || !d || !Array.isArray(d.strategies)) return;

    var p = state.period, ps = d.period_start || { '30y': 1997, '20y': 2007, '10y': 2017, '5y': 2022 };
    var pLabel = parseInt(p, 10) + '년(' + ps[p] + '~' + String(d.updated_at).slice(0, 4) + ')';
    var pShort = p === '30y' ? '30년' : (p === '20y' ? '20년' : (p === '5y' ? '5년' : '10년'));
    var bm = (d.benchmark_qqq && d.benchmark_qqq[p]) ? d.benchmark_qqq[p] : null;
    var mn = d.market_now || {};

    var periods = [
      { key: '30y', label: '30년' },
      { key: '20y', label: '20년' },
      { key: '10y', label: '10년' },
      { key: '5y', label: '5년' }
    ];
    var segHtml = '<div class="ibm-s ibs-seg" role="group" aria-label="백테스트 기간 선택">' +
      periods.map(function (it) {
        return '<button type="button" class="ibs-pbtn" data-ibs-p="' + it.key + '" aria-pressed="' + (p === it.key ? 'true' : 'false') + '">' + it.label + '</button>';
      }).join('') + '</div>';

    var roles = [
      { key: 'all', label: '전체 3종' },
      { key: 'simple', label: '직장인 초간단' },
      { key: 'balance', label: '대표 올라운더' },
      { key: 'max', label: '수익 극대화' }
    ];
    var roleHtml = '<div class="ibs-roles" role="group" aria-label="투자 성향별 추천 필터">' +
      roles.map(function (r) {
        return '<button type="button" class="ibs-rbtn' + (state.filter === r.key ? ' on' : '') + '" data-ibs-role="' + r.key + '" aria-pressed="' + (state.filter === r.key ? 'true' : 'false') + '">' + r.label + '</button>';
      }).join('') + '</div>';

    var distNum = Number(mn.ndx_vs_200ma_pct);
    var volNum = Number(mn.vol20_pct);
    var distStr = isFinite(distNum) ? ((distNum >= 0 ? '+' : '') + distNum.toFixed(2) + '%') : '미확인';
    var volStr = isFinite(volNum) ? (volNum.toFixed(1) + '%') : '미확인';
    var bmStr = (bm && numOk(bm.cagr) && numOk(bm.mdd))
      ? ('연 ' + bm.cagr.toFixed(1) + '% · MDD ' + bm.mdd.toFixed(1) + '%')
      : '미확인';

    var nowBarHtml =
      '<div class="ibs-nowbar">' +
        '<span>기준일 <strong>' + esc(d.updated_at || '미확인') + '</strong></span>' +
        '<span class="ibs-chip ' + (isFinite(distNum) && distNum >= 0 ? 'up' : 'dn') + '">200일선 ' + esc(distStr) + '</span>' +
        '<span class="ibs-chip">20일 변동성 ' + esc(volStr) + ' (기준 25%)</span>' +
        '<span class="ibs-chip gd">3일 연속 확인</span>' +
        '<span>QQQ 단순보유(' + esc(pLabel) + '): <strong>' + esc(bmStr) + '</strong></span>' +
      '</div>';

    var cardsHtml = d.strategies.filter(function (s) { return s.group !== 'core'; }).map(function (s) {
      var st = (s.stats && s.stats[p]) ? s.stats[p] : {};
      var now = s.now || {};
      var qldPct = Math.max(0, Math.min(100, Number(now.qld_pct || 0)));
      var qqqPct = Math.max(0, Math.min(100, Number(now.qqq_pct || 0)));
      var safePct = Math.max(0, Math.min(100, Number(now.safe_pct != null ? now.safe_pct : (100 - qldPct - qqqPct))));
      var sigTone = now.tone || 'dn';
      var sigText = now.signal || '미확인';
      var allocText = now.alloc || '미확인';
      var hue = HUE_MAP[s.id] || 'balance';
      var icon = ICON_MAP[s.id] || ICON_MAP.step3_balance;
      var sparkSvg = buildSpark(s.curve_10y, d.curve_10y_qqq, hue);
      var href = urlOf(s.id);
      var mddTxt = numOk(st.mdd) ? (String(st.mdd.toFixed(1)).replace('-', '−') + '%') : '미확인';
      var cagrTxt = numOk(st.cagr) ? (st.cagr.toFixed(1) + '%') : '미확인';
      var trTxt = numOk(st.trades_yr) ? ('연 ' + st.trades_yr.toFixed(1) + '회') : '미확인';
      var moneyTxt = numOk(st.final_10m_man) ? ('1,000만 → ' + fmtMan(st.final_10m_man)) : '미확인';
      var bmMoneyTxt = (bm && numOk(bm.final_10m_man)) ? ('QQQ ' + fmtMan(bm.final_10m_man)) : '';
      var dimmed = (state.filter !== 'all' && state.filter !== s.role_key) ? ' is-dim' : '';
      var picked = (state.filter !== 'all' && state.filter === s.role_key) ? ' is-pick' : '';

      return (
        '<article class="ibs-card ibs-h-' + esc(hue) + dimmed + picked + '" data-ibs-id="' + esc(s.id) + '" data-role="' + esc(s.role_key) + '">' +
          '<div class="ibs-top">' +
            '<span class="ibs-role-tag">' + esc(s.role || '') + '</span>' +
            '<span class="ibs-sig-pill ' + esc(sigTone) + '">오늘 ' + esc(sigText) + '</span>' +
          '</div>' +
          '<div class="ibs-hd">' +
            '<h3><a class="ibs-title-link" href="' + esc(href) + '"><span class="ibs-ic">' + icon + '</span><span class="ibs-t">' + esc(s.name) + '</span></a></h3>' +
            '<span class="ibs-badge-mini">' + esc(s.badge || '') + '</span>' +
          '</div>' +
          '<p class="ibs-ru">' + esc(s.subtitle || s.rule_short || '') + '</p>' +
          '<div class="ibs-rt">' +
            '<b>' + esc(allocText) + '</b>' +
            '<span class="ibs-b4" aria-hidden="true">' +
              (qldPct > 0 ? '<i class="eq" style="width:' + qldPct + '%"></i>' : '') +
              (qqqPct > 0 ? '<i class="qq" style="width:' + qqqPct + '%"></i>' : '') +
              (safePct > 0 ? '<i class="bd" style="width:' + safePct + '%"></i>' : '') +
            '</span>' +
          '</div>' +
          triggerGauge(mn, s) +
          '<div class="ibs-spark" title="최근 10년 수익곡선 (실선: 전략, 점선: QQQ)">' + sparkSvg + '</div>' +
          '<div class="ibs-bg">' +
            '<span>' + esc(pShort) + ' 연복리<b>' + esc(cagrTxt) + '</b></span>' +
            '<span>최대낙폭<b class="n">' + esc(mddTxt) + '</b></span>' +
            '<span>매매빈도<b class="r5">' + esc(trTxt) + '</b></span>' +
          '</div>' +
          '<div class="ibs-money"><strong>' + esc(moneyTxt) + '</strong>' + (bmMoneyTxt ? '<span>vs ' + esc(bmMoneyTxt) + '</span>' : '') + '</div>' +
          '<div class="ibs-cta-row">' +
            '<a class="ibs-btn-pri" href="' + esc(href) + '" data-ibs-go="' + esc(s.id) + '">상세 전략 보기</a>' +
            '<a class="ibs-btn-sec" href="' + esc(href) + '#ibsdSim" data-ibs-sim="' + esc(s.id) + '">내 금액 계산</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    root.innerHTML =
      '<div class="ibs-head">' +
        '<div class="ibs-head-l">' +
          '<h2>스윙전략</h2>' +
          '<span class="ibs-sub">' + esc(pShort) + ' 실데이터 검증 · QLD는 나스닥100의 하루 움직임을 2배로 따르는 상품 · 하락 방패는 위 <a href="/strategy/swing-safe/">핵심전략</a>에 있습니다</span>' +
        '</div>' +
        '<div class="ibs-bar">' + segHtml + '</div>' +
      '</div>' +
      roleHtml +
      nowBarHtml +
      '<div class="ibs-grid">' + cardsHtml + '</div>' +
      '<div class="ibs-meta">' +
        '<span>출처: ' + esc(d.source || 'Yahoo Finance') + '</span>' +
        (d.fix_note ? '<span>' + esc(d.fix_note) + '</span>' : '') +
        '<span>' + esc(d.disclaimer || '') + '</span>' +
      '</div>';

    root.querySelectorAll('[data-ibs-p]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-ibs-p');
        if (next && next !== state.period) {
          state.period = next;
          track('swing_period_change', { period: next });
          render();
        }
      });
    });

    root.querySelectorAll('[data-ibs-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-ibs-role');
        if (next && next !== state.filter) {
          state.filter = next;
          track('swing_role_filter', { role: next });
          render();
        }
      });
    });

    root.querySelectorAll('[data-ibs-go],[data-ibs-sim]').forEach(function (a) {
      a.addEventListener('click', function () {
        var sid = a.getAttribute('data-ibs-go') || a.getAttribute('data-ibs-sim');
        var kind = a.hasAttribute('data-ibs-sim') ? 'sim' : 'detail';
        track('swing_card_click', { strategy_id: sid, action: kind, period: state.period });
      });
    });
  }

  function init() {
    var root = document.getElementById(MOUNT_ID);
    if (!root) return;
    if (window.__IB_SWING_TOP4_DATA) {
      state.data = window.__IB_SWING_TOP4_DATA;
      render();
      return;
    }
    fetch(DATA_URL, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (json) { state.data = json; render(); })
      .catch(function () { renderError(root); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
