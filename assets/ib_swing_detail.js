/* 스윙·레버리지 전략 개별 상세 페이지 렌더러 (ib_swing_top4.json 연동) 2026-12-30 V1.26 */
(function () {
  'use strict';
  var root = document.getElementById('ibSwingDetail');
  if (!root) return;
  var TARGET_ID = root.getAttribute('data-swing-id') || 'step3_balance';
  var DATA_URL = '/data/ib_swing_top4.json?v=20261230v126';
  var SLUG_MAP = {
    step3_simple: 'swing-simple',
    step3_balance: 'swing-balance',
    step3_safe: 'swing-safe',
    step3_max: 'swing-max'
  };
  var state = { period: '10y', investMan: 1000, data: null };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function numOk(v) { return typeof v === 'number' && isFinite(v); }
  function fmtMan(man) {
    var n = Number(man);
    if (!isFinite(n)) return '미확인';
    if (n >= 10000) return (n / 10000).toFixed(2) + '억 원';
    return Math.round(n).toLocaleString('ko-KR') + '만 원';
  }
  function fmtPct(v) {
    var n = Number(v);
    if (!isFinite(n)) return '-';
    return (n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }
  function track(ev, params) {
    try {
      if (typeof window.ibTrackEvent === 'function') window.ibTrackEvent(ev, params || {});
      else if (typeof window.gtag === 'function') window.gtag('event', ev, params || {});
    } catch (e) {}
  }

  function renderChart(box, dates, stArr, bmArr, name) {
    if (!box || !Array.isArray(stArr) || stArr.length < 2) return;
    var W = Math.max(300, box.clientWidth || 720), H = 250;
    var PL = 10, PR = 54, PT = 14, PB = 26;
    var PW = W - PL - PR, PH = H - PT - PB;
    var all = stArr.concat(bmArr || []);
    var logs = all.map(function (v) { return Math.log(Math.max(0.1, Number(v) || 0.1)); });
    var lo = Math.min.apply(null, logs), hi = Math.max.apply(null, logs);
    var pad = (hi - lo) * 0.08 || 0.2;
    lo -= pad; hi += pad;
    var n = stArr.length;
    function x(i) { return PL + (i / (n - 1)) * PW; }
    function y(v) { return PT + (1 - (Math.log(Math.max(0.1, Number(v) || 0.1)) - lo) / (hi - lo)) * PH; }
    function pathOf(arr) {
      return arr.map(function (v, i) { return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ');
    }

    var grid = '';
    var ticks = [1, 2, 3, 5, 8, 10, 15, 20, 30].filter(function (t) {
      var lt = Math.log(t);
      return lt >= lo && lt <= hi;
    });
    if (ticks.length < 3) {
      ticks = [Math.exp(lo + (hi - lo) * 0.2), Math.exp(lo + (hi - lo) * 0.5), Math.exp(lo + (hi - lo) * 0.85)];
    }
    ticks.forEach(function (t) {
      var yy = y(t).toFixed(1);
      grid += '<path d="M' + PL + ' ' + yy + 'H' + (W - PR) + '" stroke="var(--ln)" stroke-width="1"/>' +
        '<text x="' + (W - PR + 6) + '" y="' + (Number(yy) + 4) + '" fill="var(--mu)" font-size="11">' + (t >= 10 ? t.toFixed(0) : t.toFixed(1)) + '배</text>';
    });

    var lastYr = '', lastX = -99;
    for (var i = 0; i < n; i++) {
      var yr = (dates[i] || '').slice(0, 4);
      if (yr && yr !== lastYr) {
        if (x(i) - lastX > 48 && x(i) < W - PR - 18) {
          grid += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 6) + '" fill="var(--mu)" font-size="11">' + yr + '</text>';
          lastX = x(i);
        }
        lastYr = yr;
      }
    }

    var pBm = Array.isArray(bmArr) && bmArr.length === n
      ? '<path d="' + pathOf(bmArr) + '" fill="none" stroke="var(--mu)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.75"/>' : '';
    var pSt = '<path d="' + pathOf(stArr) + '" fill="none" stroke="var(--gd,#f59e0b)" stroke-width="2.4" stroke-linejoin="round"/>';
    var endDot = '<circle cx="' + x(n - 1).toFixed(1) + '" cy="' + y(stArr[n - 1]).toFixed(1) + '" r="4.5" fill="var(--gd,#f59e0b)"/>';

    box.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(name) + ' 최근 10년 수익곡선">' +
        grid + pBm + pSt + endDot +
        '<line class="ibsd-cx" x1="0" y1="' + PT + '" x2="0" y2="' + (H - PB) + '" stroke="var(--bl,#38bdf8)" stroke-width="1" stroke-dasharray="3 3" opacity="0"/>' +
      '</svg>';

    var svg = box.querySelector('svg');
    var cx = box.querySelector('.ibsd-cx');
    var read = document.getElementById('ibsdChartRead');
    function showIdx(idx) {
      idx = Math.max(0, Math.min(n - 1, idx));
      var dStr = dates[idx] || '';
      var sv = Number(stArr[idx]), bv = bmArr ? Number(bmArr[idx]) : null;
      if (cx) {
        cx.setAttribute('x1', x(idx).toFixed(1));
        cx.setAttribute('x2', x(idx).toFixed(1));
        cx.setAttribute('opacity', '0.85');
      }
      if (read) {
        read.innerHTML = '<b>' + esc(dStr) + '</b> · ' + esc(name) + ' <b>' + sv.toFixed(2) + '배</b>' +
          (bv ? ' · QQQ 단순보유 <b>' + bv.toFixed(2) + '배</b>' : '');
      }
    }
    showIdx(n - 1);
    function onMove(clientX) {
      var rect = svg.getBoundingClientRect();
      var rel = (clientX - rect.left) / rect.width * W;
      var idx = Math.round((rel - PL) / PW * (n - 1));
      showIdx(idx);
    }
    svg.addEventListener('mousemove', function (e) { onMove(e.clientX); });
    svg.addEventListener('touchmove', function (e) { if (e.touches && e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener('mouseleave', function () { showIdx(n - 1); if (cx) cx.setAttribute('opacity', '0'); });
  }

  function updateSim(s, bm, bmQld) {
    var out = document.getElementById('ibsdSimOut');
    if (!out) return;
    var amt = Number(state.investMan);
    if (!isFinite(amt) || amt <= 0) {
      out.innerHTML = '<p class="ibsd-guide">1만 원 이상의 투자 금액을 입력해 주세요.</p>';
      return;
    }
    var st = (s.stats && s.stats[state.period]) ? s.stats[state.period] : {};
    var multS = Number(st.multiple);
    var multQ = bm ? Number(bm.multiple) : NaN;
    var multL = bmQld ? Number(bmQld.multiple) : NaN;
    var endS = isFinite(multS) ? amt * multS : NaN;
    var endQ = isFinite(multQ) ? amt * multQ : NaN;
    var endL = isFinite(multL) ? amt * multL : NaN;
    var diffQ = (isFinite(endS) && isFinite(endQ)) ? (endS - endQ) : NaN;
    out.innerHTML =
      '<div class="ibsd-sim-grid">' +
        '<div class="ibsd-k"><span>' + esc(s.name) + ' 예상 평가액</span><b class="up">' + esc(fmtMan(endS)) + '</b><em>원금 대비 ' + (isFinite(multS) ? multS.toFixed(1) + '배' : '미확인') + ' · MDD ' + esc(st.mdd) + '%</em></div>' +
        '<div class="ibsd-k"><span>QQQ 단순보유 대비</span><b class="' + (diffQ >= 0 ? 'up' : 'dn') + '">' + (isFinite(diffQ) ? ((diffQ >= 0 ? '+' : '-') + fmtMan(Math.abs(diffQ))) : '미확인') + '</b><em>QQQ 최종 ' + esc(fmtMan(endQ)) + ' (MDD ' + esc(bm && bm.mdd) + '%)</em></div>' +
        '<div class="ibsd-k"><span>QLD 단순보유 참고</span><b class="gd">' + esc(fmtMan(endL)) + '</b><em>MDD ' + esc(bmQld && bmQld.mdd) + '% (극심한 변동성 주의)</em></div>' +
      '</div>';
  }

  function render() {
    var d = state.data;
    if (!d || !Array.isArray(d.strategies)) return;
    var s = d.strategies.filter(function (it) { return it.id === TARGET_ID; })[0] || d.strategies[0];
    var p = state.period;
    var pLabel = p === '30y' ? '30년 (1997~2026)' : (p === '20y' ? '20년 (2007~2026)' : (p === '5y' ? '5년 (2022~2026)' : '10년 (2017~2026)'));
    var st = (s.stats && s.stats[p]) ? s.stats[p] : {};
    var bm = (d.benchmark_qqq && d.benchmark_qqq[p]) ? d.benchmark_qqq[p] : { cagr: 0, mdd: 0, final_10m_man: 0, multiple: 0 };
    var bmQld = (d.benchmark_qld && d.benchmark_qld[p]) ? d.benchmark_qld[p] : null;
    var mn = d.market_now || {};
    var now = s.now || {};
    var qldPct = Number(now.qld_pct) || 0;
    var qqqPct = Number(now.qqq_pct) || 0;
    var safePct = Number(now.safe_pct) || 0;
    var diffCagr = (numOk(st.cagr) && numOk(bm.cagr)) ? (st.cagr - bm.cagr).toFixed(1) : '-';
    var distNum = Number(mn.ndx_vs_200ma_pct);
    var volNum = Number(mn.vol20_pct);
    var distSign = isFinite(distNum) && distNum >= 0 ? '+' : '';
    var prox = isFinite(distNum) ? Math.max(8, Math.min(96, Math.round(100 - Math.min(10, Math.abs(distNum)) * 9))) : 50;

    var ruleRows = (s.rule_table || []).map(function (r) {
      return '<tr><td><span class="ibs-sig-pill ' + esc(r.tone || 'gd') + '">' + esc(r.stage) + '</span></td><td>' + esc(r.cond) + '</td><td><b>' + esc(r.alloc) + '</b></td></tr>';
    }).join('');

    var crisisYears = ['2000', '2001', '2002', '2008', '2020', '2022', '2023', '2024', '2025', '2026'];
    var crisisHead = crisisYears.map(function (y) { return '<th>' + y + '</th>'; }).join('');
    var crisisRow = crisisYears.map(function (y) {
      var v = s.crisis && s.crisis[y];
      if (v == null) return '<td>-</td>';
      return '<td class="' + (Number(v) >= 0 ? 'pl' : 'mi') + '">' + fmtPct(v) + '</td>';
    }).join('');

    var otherSwing = d.strategies.filter(function (it) { return it.id !== s.id; }).map(function (it) {
      return '<a class="ibsd-nav-a" href="/strategy/' + esc(SLUG_MAP[it.id] || 'swing-balance') + '/">' +
        '<strong>' + esc(it.name) + ' (' + esc(it.role) + ') ↗</strong>' +
        '<span>' + esc(it.badge) + ' · 오늘 ' + esc(it.now && it.now.alloc) + '</span>' +
      '</a>';
    }).join('');

    var coreLinks = [
      ['미국주식 양도세 계산기', '/capital-gains-tax/', '스윙 매매 시 250만 원 공제·22% 세후 계산'],
      ['TQQQ vs QLD 비교', '/etf-compare/tqqq-vs-qld/', '2배·3배 레버리지 변동성 끌림 비교'],
      ['증시온도계', '/strategy/thermometer/', '시장 과열·침체 종합 온도 체크'],
      ['증시변속기 (1배 대표)', '/strategy/gear/', '1배 QQQ·채권 3단 변속 전략']
    ].map(function (it) {
      return '<a class="ibsd-nav-a" href="' + it[1] + '"><strong>' + it[0] + ' ↗</strong><span>' + it[2] + '</span></a>';
    }).join('');

    root.innerHTML =
      '<div class="ibsd">' +
        '<div class="ibsd-bc"><a href="/">← 투자전략 메인</a> <span>/</span> <span>' + esc(s.role) + ' · ' + esc(s.name) + '</span></div>' +
        '<section class="ibsd-hero">' +
          '<div class="ibsd-hero-top">' +
            '<span class="ibs-role-tag">' + esc(s.role) + ' · ' + esc(s.badge) + '</span>' +
            '<span class="ibs-sig-pill ' + esc(now.tone || 'dn') + '">오늘 ' + esc(now.signal || '미확인') + ' (' + esc(now.date || d.updated_at) + ')</span>' +
          '</div>' +
          '<h1 class="ibsd-h1">' + esc(s.name) + '</h1>' +
          '<p class="ibsd-sub">' + esc(s.subtitle) + ' · ' + esc((s.etfs || []).join(' · ')) + '</p>' +
          '<div class="ibsd-now">' +
            '<div class="ibsd-box">' +
              '<small>오늘 권장 계좌 배분 (' + esc(now.date || d.updated_at) + ' 종가 기준)</small>' +
              '<div class="ibsd-alloc-big">' + esc(now.alloc || '미확인') + '</div>' +
              '<div class="ibsd-bar-track" aria-hidden="true">' +
                (qldPct > 0 ? '<div class="ibsd-bar-qld" style="width:' + qldPct + '%"></div>' : '') +
                (qqqPct > 0 ? '<div class="ibsd-bar-qqq" style="width:' + qqqPct + '%"></div>' : '') +
                (safePct > 0 ? '<div class="ibsd-bar-safe" style="width:' + safePct + '%"></div>' : '') +
              '</div>' +
              '<p class="ibsd-guide"><b>실행 규칙:</b> 종가 기준 3거래일 연속 확인 후 다음 거래일(T+1) 종가 리밸런싱<br>' +
              '<b>1,000만 원 체감(' + esc(pLabel) + '):</b> ' + esc(fmtMan(st.final_10m_man)) + ' (' + esc(st.multiple) + '배) vs QQQ ' + esc(fmtMan(bm.final_10m_man)) + '</p>' +
            '</div>' +
            '<div class="ibsd-box">' +
              '<small>전환 임박도 (내일 체크포인트)</small>' +
              '<div class="ibsd-chips">' +
                '<span class="ibsd-chip ' + (isFinite(distNum) && distNum >= 0 ? 'up' : 'dn') + '">200일선 ' + (isFinite(distNum) ? distSign + distNum.toFixed(2) + '%' : '미확인') + '</span>' +
                '<span class="ibsd-chip">20일 변동성 ' + (isFinite(volNum) ? volNum.toFixed(1) + '%' : '미확인') + '</span>' +
                '<span class="ibsd-chip gd">확인 카운트 ' + esc(now.confirm_streak != null ? now.confirm_streak : 0) + '/3일</span>' +
              '</div>' +
              '<div class="ibs-trig-bar" style="margin:10px 0 8px" aria-hidden="true"><i style="width:' + prox + '%"></i></div>' +
              '<p class="ibsd-guide"><b>다음 전환:</b> ' + esc(s.trigger_hint || '') + '</p>' +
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
              '<button type="button" data-p="5y" aria-pressed="' + (p === '5y') + '">5년</button>' +
            '</div>' +
          '</div>' +
          '<div class="ibsd-kpi4">' +
            '<div class="ibsd-k"><span>연복리 (CAGR)</span><b class="up">' + esc(st.cagr) + '%</b><em>QQQ 대비 ' + (Number(diffCagr) >= 0 ? '+' : '') + esc(diffCagr) + '%p</em></div>' +
            '<div class="ibsd-k"><span>최대낙폭 (MDD)</span><b class="gd">' + esc(st.mdd) + '%</b><em>QQQ 단순보유 ' + esc(bm.mdd) + '%</em></div>' +
            '<div class="ibsd-k"><span>1,000만 원 최종</span><b>' + esc(fmtMan(st.final_10m_man)) + '</b><em>' + esc(st.multiple) + '배 · 칼마 ' + esc(st.calmar) + '</em></div>' +
            '<div class="ibsd-k"><span>연간 승률 · 매매</span><b>' + esc(st.win_rate) + '%</b><em>' + esc(st.win_yrs) + '/' + esc(st.tot_yrs) + '년 플러스 · 연 ' + esc(st.trades_yr) + '회</em></div>' +
          '</div>' +
        '</section>' +

        '<section class="ibsd-sec" id="ibsdSim">' +
          '<div class="ibsd-sec-hd"><h2>내 금액으로 시뮬레이션 (' + esc(pLabel) + ' 세전 기준)</h2></div>' +
          '<div class="ibsd-sim-bar">' +
            '<label for="ibsdAmt">투자 원금(만 원)</label>' +
            '<input id="ibsdAmt" type="number" inputmode="numeric" min="1" step="100" value="' + esc(state.investMan) + '" class="ibsd-inp"/>' +
            '<div class="ibsd-presets">' +
              '<button type="button" class="ibsd-pre" data-amt="1000">1,000만</button>' +
              '<button type="button" class="ibsd-pre" data-amt="3000">3,000만</button>' +
              '<button type="button" class="ibsd-pre" data-amt="5000">5,000만</button>' +
              '<button type="button" class="ibsd-pre" data-amt="10000">1억</button>' +
            '</div>' +
          '</div>' +
          '<div id="ibsdSimOut"></div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>최근 10년 누적 수익곡선 (로그 스케일)</h2></div>' +
          '<div class="ibsd-lg"><span><i style="border-color:var(--gd,#f59e0b)"></i>' + esc(s.name) + '</span><span><i style="border-color:var(--mu);border-top-style:dashed"></i>QQQ 단순보유</span></div>' +
          '<div class="ibsd-chart-read" id="ibsdChartRead"></div>' +
          '<div class="ibsd-chart-wrap" id="ibsdChartBox"></div>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>3초 매매 조건표 & 주요 국면 연도별 수익률</h2></div>' +
          '<div class="ibsd-tbl-sc">' +
            '<table class="ibsd-tbl ibsd-rule-tbl"><thead><tr><th>국면</th><th>전환 조건</th><th>권장 비중</th></tr></thead><tbody>' + ruleRows + '</tbody></table>' +
          '</div>' +
          '<div class="ibsd-weak"><strong>반드시 알 약점 · 한계:</strong> ' + esc(s.weakness || '') + ' (과최적화 방지를 위해 3거래일 연속 확인 · 단일 규칙만 적용, 해외주식 일반 계좌 매도 시 양도세 22% 별도 고려 필요)</div>' +
          '<div class="ibsd-tbl-sc" style="margin-top:14px">' +
            '<table class="ibsd-tbl"><thead><tr>' + crisisHead + '</tr></thead><tbody><tr>' + crisisRow + '</tr></tbody></table>' +
          '</div>' +
          '<p class="ibsd-guide" style="margin-top:10px">출처: ' + esc(d.source) + ' · ' + esc(d.disclaimer) + '</p>' +
        '</section>' +

        '<section class="ibsd-sec">' +
          '<div class="ibsd-sec-hd"><h2>다른 스윙 전략 & 이어서 쓰기 좋은 도구</h2></div>' +
          '<div class="ibsd-nav-grid">' + otherSwing + coreLinks + '</div>' +
        '</section>' +
      '</div>';

    renderChart(document.getElementById('ibsdChartBox'), d.curve_10y_dates || [], s.curve_10y || [], d.curve_10y_qqq || [], s.name);
    updateSim(s, bm, bmQld);

    root.querySelectorAll('[data-p]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-p');
        if (next && next !== state.period) {
          state.period = next;
          track('swing_detail_period', { strategy_id: s.id, period: next });
          render();
        }
      });
    });

    var inp = document.getElementById('ibsdAmt');
    if (inp) {
      inp.addEventListener('input', function () {
        state.investMan = Number(inp.value);
        updateSim(s, bm, bmQld);
      });
    }
    root.querySelectorAll('[data-amt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.investMan = Number(btn.getAttribute('data-amt'));
        if (inp) inp.value = state.investMan;
        track('swing_sim_preset', { strategy_id: s.id, period: state.period });
        updateSim(s, bm, bmQld);
      });
    });
  }

  window.addEventListener('resize', function () { if (state.data) render(); });

  fetch(DATA_URL, { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (json) { state.data = json; render(); })
    .catch(function () {
      root.innerHTML = '<div class="ibsd"><section class="ibsd-sec"><p class="ibsd-guide">전략 데이터를 불러오지 못했습니다 (미확인). 잠시 후 새로고침해 주세요.</p></section></div>';
    });
})();
