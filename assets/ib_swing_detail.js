/* 스윙·레버리지 전략 개별 상세 페이지 렌더러 (ib_swing_top4.json 연동) 2026-12-28 */
(function(){
  'use strict';
  var root = document.getElementById('ibSwingDetail');
  if(!root) return;
  var TARGET_ID = root.getAttribute('data-swing-id') || 'step3_max';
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
  function fmt10m(man){
    var n = Number(man);
    if(!isFinite(n)) return '-';
    if(n >= 10000) return (n / 10000).toFixed(2) + '억 원';
    return Math.round(n).toLocaleString('ko-KR') + '만 원';
  }
  function fmtPct(v){
    var n = Number(v);
    if(!isFinite(n)) return '-';
    return (n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  function renderChart(box, dates, stArr, bmArr, name){
    if(!box || !Array.isArray(stArr) || stArr.length < 2) return;
    var W = Math.max(300, box.clientWidth || 720), H = 250;
    var PL = 10, PR = 54, PT = 14, PB = 26;
    var PW = W - PL - PR, PH = H - PT - PB;
    var all = stArr.concat(bmArr || []);
    var logs = all.map(function(v){ return Math.log(Math.max(0.1, Number(v) || 0.1)); });
    var lo = Math.min.apply(null, logs), hi = Math.max.apply(null, logs);
    var pad = (hi - lo) * 0.08 || 0.2;
    lo -= pad; hi += pad;
    var n = stArr.length;
    function x(i){ return PL + (i / (n - 1)) * PW; }
    function y(v){ return PT + (1 - (Math.log(Math.max(0.1, Number(v) || 0.1)) - lo) / (hi - lo)) * PH; }
    function pathOf(arr){
      return arr.map(function(v, i){ return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ');
    }

    var grid = '';
    var ticks = [1, 2, 3, 5, 8, 10, 15, 20].filter(function(t){
      var lt = Math.log(t);
      return lt >= lo && lt <= hi;
    });
    if(ticks.length < 3){
      ticks = [Math.exp(lo + (hi-lo)*0.2), Math.exp(lo + (hi-lo)*0.5), Math.exp(lo + (hi-lo)*0.85)];
    }
    ticks.forEach(function(t){
      var yy = y(t).toFixed(1);
      grid += '<path d="M' + PL + ' ' + yy + 'H' + (W - PR) + '" stroke="var(--ln)" stroke-width="1"/>' +
        '<text x="' + (W - PR + 6) + '" y="' + (Number(yy) + 4) + '" fill="var(--mu)" font-size="11">' + (t >= 10 ? t.toFixed(0) : t.toFixed(1)) + '배</text>';
    });

    var lastYr = '', lastX = -99;
    for(var i = 0; i < n; i++){
      var yr = (dates[i] || '').slice(0, 4);
      if(yr && yr !== lastYr){
        if(x(i) - lastX > 48 && x(i) < W - PR - 18){
          grid += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 6) + '" fill="var(--mu)" font-size="11">' + yr + '</text>';
          lastX = x(i);
        }
        lastYr = yr;
      }
    }

    var pBm = Array.isArray(bmArr) && bmArr.length === n
      ? '<path d="' + pathOf(bmArr) + '" fill="none" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.75"/>' : '';
    var pSt = '<path d="' + pathOf(stArr) + '" fill="none" stroke="var(--gd,#f59e0b)" stroke-width="2.4" stroke-linejoin="round"/>';
    var endDot = '<circle cx="' + x(n-1).toFixed(1) + '" cy="' + y(stArr[n-1]).toFixed(1) + '" r="4.5" fill="var(--gd,#f59e0b)"/>';

    box.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(name) + ' 최근 10년 수익곡선">' +
        grid + pBm + pSt + endDot +
        '<line class="ibsd-cx" x1="0" y1="' + PT + '" x2="0" y2="' + (H - PB) + '" stroke="var(--bl,#38bdf8)" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>' +
      '</svg>';

    var svg = box.querySelector('svg');
    var cx = box.querySelector('.ibsd-cx');
    var read = document.getElementById('ibsdChartRead');
    function showIdx(idx){
      idx = Math.max(0, Math.min(n - 1, idx));
      var dStr = dates[idx] || '';
      var sv = Number(stArr[idx]), bv = bmArr ? Number(bmArr[idx]) : null;
      if(cx){
        cx.setAttribute('x1', x(idx).toFixed(1));
        cx.setAttribute('x2', x(idx).toFixed(1));
        cx.setAttribute('opacity', '0.85');
      }
      if(read){
        read.innerHTML = '<b>' + esc(dStr) + '</b> · ' + esc(name) + ' <b>' + sv.toFixed(2) + '배</b>' +
          (bv ? ' · QQQ 단순보유 <b>' + bv.toFixed(2) + '배</b>' : '');
      }
    }
    showIdx(n - 1);
    function onMove(clientX){
      var rect = svg.getBoundingClientRect();
      var rel = (clientX - rect.left) / rect.width * W;
      var idx = Math.round((rel - PL) / PW * (n - 1));
      showIdx(idx);
    }
    svg.addEventListener('mousemove', function(e){ onMove(e.clientX); });
    svg.addEventListener('touchmove', function(e){ if(e.touches && e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener('mouseleave', function(){ showIdx(n - 1); if(cx) cx.setAttribute('opacity', '0'); });
  }

  function render(){
    var d = state.data;
    if(!d || !Array.isArray(d.strategies)) return;
    var s = d.strategies.filter(function(it){ return it.id === TARGET_ID; })[0] || d.strategies[0];
    var p = state.period;
    var pLabel = p === '30y' ? '30년 (1997~2026)' : (p === '20y' ? '20년 (2007~2026)' : '10년 (2017~2026)');
    var st = (s.stats && s.stats[p]) ? s.stats[p] : {};
    var bm = (d.benchmark_qqq && d.benchmark_qqq[p]) ? d.benchmark_qqq[p] : { cagr: 0, mdd: 0, final_10m_man: 0, multiple: 0 };
    var mn = d.market_now || {};
    var now = s.now || {};
    var qldPct = Number(now.qld_pct) || 0;
    var safePct = Number(now.safe_pct) || 0;
    var safeEtf = now.safe_etf || 'SGOV';
    var diffCagr = (Number(st.cagr) - Number(bm.cagr)).toFixed(1);
    var distSign = Number(mn.ndx_vs_200ma_pct) >= 0 ? '+' : '';
    var to200 = Number(mn.ndx_vs_200ma_pct) < 1 ? ('200일선 +1.0% 돌파까지 약 +' + (1.0 - Number(mn.ndx_vs_200ma_pct)).toFixed(1) + '%p 남음') : '200일선 상단 유지 중';

    var crisisYears = ['2000','2001','2002','2008','2020','2022','2023','2024','2025','2026'];
    var crisisHead = crisisYears.map(function(y){ return '<th>' + y + '</th>'; }).join('');
    var crisisRow = crisisYears.map(function(y){
      var v = s.crisis && s.crisis[y];
      if(v == null) return '<td>-</td>';
      return '<td class="' + (Number(v) >= 0 ? 'pl' : 'mi') + '">' + fmtPct(v) + '</td>';
    }).join('');

    var otherSwing = d.strategies.filter(function(it){ return it.id !== s.id; }).map(function(it){
      return '<a class="ibsd-nav-a" href="/strategy/' + esc(SLUG_MAP[it.id] || 'swing-max') + '/">' +
        '<strong>TOP ' + esc(it.rank) + ' · ' + esc(it.name) + ' ↗</strong>' +
        '<span>' + esc(it.badge) + ' · 오늘 ' + esc(it.now && it.now.alloc) + '</span>' +
      '</a>';
    }).join('');

    var coreLinks = [
      ['증시변속기 (대표 1배)', '/strategy/gear/', '180/50일선 3단 변속 + 중기채 방패'],
      ['증시온도계', '/strategy/thermometer/', '200일선 + RSI(10) + 회사채'],
      ['간단전략', '/strategy/simple/', '200일선 + RSI 2단계'],
      ['추세전략', '/strategy/trend/', '180일선 단독 추세']
    ].map(function(it){
      return '<a class="ibsd-nav-a" href="' + it[1] + '"><strong>' + it[0] + ' ↗</strong><span>' + it[2] + '</span></a>';
    }).join('');

    root.innerHTML =
      '<div class="ibsd">' +
        '<div class="ibsd-bc"><a href="/">← 투자전략 메인</a> <span>/</span> <span>스윙·레버리지 TOP ' + esc(s.rank) + '</span></div>' +
        '<section class="ibsd-hero">' +
          '<div class="ibsd-hero-top">' +
            '<span class="ibs-rank">TOP ' + esc(s.rank) + ' · ' + esc(s.badge) + '</span>' +
            '<span class="ibs-sig ' + esc(now.tone || 'dn') + '">' + esc(now.signal || '-') + ' (' + esc(now.date || d.updated_at) + ')</span>' +
          '</div>' +
          '<h1 class="ibsd-h1">' + esc(s.name) + '</h1>' +
          '<p class="ibsd-sub">' + esc((s.etfs || []).join(' · ')) + ' · ' + esc(s.rule_short) + '</p>' +
          '<div class="ibsd-now">' +
            '<div class="ibsd-box">' +
              '<small>오늘 권장 계좌 배분 (' + esc(now.date || d.updated_at) + ' 종가 기준)</small>' +
              '<div class="ibsd-alloc-big">' + esc(now.alloc) + '</div>' +
              '<div class="ibsd-bar-track" aria-hidden="true">' +
                '<div class="ibsd-bar-qld" style="width:' + qldPct + '%"></div>' +
                '<div class="ibsd-bar-safe" style="width:' + safePct + '%"></div>' +
              '</div>' +
              '<p class="ibsd-guide"><b>실행 가이드:</b> QLD ' + qldPct + '% + ' + esc(safeEtf) + ' ' + safePct + '% · 종가 확인 후 다음 거래일 리밸런싱<br>' +
              '<b>1,000만 원 체감(' + esc(pLabel) + '):</b> ' + esc(fmt10m(st.final_10m_man)) + ' (' + esc(st.multiple) + '배 · MDD ' + esc(st.mdd) + '%) vs QQQ ' + esc(fmt10m(bm.final_10m_man)) + ' (MDD ' + esc(bm.mdd) + '%)</p>' +
            '</div>' +
            '<div class="ibsd-box">' +
              '<small>실시간 시장 신호등 & 다음 전환 기준</small>' +
              '<div class="ibsd-chips">' +
                '<span class="ibsd-chip ' + (Number(mn.ndx_vs_200ma_pct) >= 0 ? 'up' : 'dn') + '">나스닥 200일선 ' + distSign + esc(mn.ndx_vs_200ma_pct) + '%</span>' +
                '<span class="ibsd-chip">20일 변동성 ' + esc(mn.vol20_pct) + '%</span>' +
                '<span class="ibsd-chip">Williams %R(5) ' + esc(mn.wr5) + '</span>' +
                '<span class="ibsd-chip">HY 스프레드 ' + esc(mn.hy_oas_pct) + '%</span>' +
                '<span class="ibsd-chip">VIX ' + esc(mn.vix) + '</span>' +
                '<span class="ibsd-chip gd">채권방패 ' + esc(mn.bond_shield) + '</span>' +
              '</div>' +
              '<p class="ibsd-guide"><b>다음 전환 체크:</b> ' + esc(to200) + ' · 20일 변동성 26% 하회 시 3단계 강세 전환 조건 충족</p>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd">' +
            '<h2>백테스트 성과 요약 (' + esc(pLabel) + ')</h2>' +
            '<div class="ibsd-seg" role="group" aria-label="기간 선택">' +
              '<button type="button" data-p="30y" aria-pressed="' + (p === '30y') + '">30년</button>' +
              '<button type="button" data-p="20y" aria-pressed="' + (p === '20y') + '">20년</button>' +
              '<button type="button" data-p="10y" aria-pressed="' + (p === '10y') + '">10년</button>' +
            '</div>' +
          '</div>' +
          '<div class="ibsd-kpi4">' +
            '<div class="ibsd-k"><span>연복리 (CAGR)</span><b class="up">' + esc(st.cagr) + '%</b><em>QQQ 대비 ' + (Number(diffCagr) >= 0 ? '+' : '') + esc(diffCagr) + '%p</em></div>' +
            '<div class="ibsd-k"><span>최대낙폭 (MDD)</span><b class="gd">' + esc(st.mdd) + '%</b><em>QQQ 단순보유 ' + esc(bm.mdd) + '%</em></div>' +
            '<div class="ibsd-k"><span>1,000만 원 최종</span><b>' + esc(fmt10m(st.final_10m_man)) + '</b><em>' + esc(st.multiple) + '배 · 칼마 ' + esc(st.calmar) + '</em></div>' +
            '<div class="ibsd-k"><span>연간 승률 · 매매</span><b>' + esc(st.win_rate) + '%</b><em>' + esc(st.win_yrs) + '/' + esc(st.tot_yrs) + '년 플러스 · 연 ' + esc(st.trades_yr) + '회</em></div>' +
          '</div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>최근 10년 누적 수익곡선 (로그 스케일)</h2></div>' +
          '<div class="ibsd-lg"><span><i style="border-color:var(--gd,#f59e0b)"></i>' + esc(s.name) + '</span><span><i style="border-color:var(--mu);border-top-style:dashed"></i>QQQ 단순보유</span></div>' +
          '<div class="ibsd-chart-read" id="ibsdChartRead"></div>' +
          '<div class="ibsd-chart-wrap" id="ibsdChartBox"></div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>3단계 매매 규칙 & 주요 국면 연도별 수익률</h2></div>' +
          '<ul class="ibsd-rules">' + (s.rule_steps || []).map(function(r){ return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
          '<div class="ibsd-tbl-sc" style="margin-top:14px">' +
            '<table class="ibsd-tbl"><thead><tr>' + crisisHead + '</tr></thead><tbody><tr>' + crisisRow + '</tr></tbody></table>' +
          '</div>' +
          '<p class="ibsd-guide" style="margin-top:10px">출처: ' + esc(d.source) + ' · ' + esc(d.disclaimer) + '</p>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>다른 스윙 전략 & 1배 대표 전략</h2></div>' +
          '<div class="ibsd-nav-grid">' + otherSwing + coreLinks + '</div>' +
        '</section>' +
      '</div>';

    renderChart(document.getElementById('ibsdChartBox'), d.curve_10y_dates || [], s.curve_10y || [], d.curve_10y_qqq || [], s.name);

    root.querySelectorAll('[data-p]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var next = btn.getAttribute('data-p');
        if(next && next !== state.period){
          state.period = next;
          render();
        }
      });
    });
  }

  window.addEventListener('resize', function(){
    if(state.data) render();
  });

  fetch(DATA_URL)
    .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function(json){ state.data = json; render(); })
    .catch(function(){});
})();
