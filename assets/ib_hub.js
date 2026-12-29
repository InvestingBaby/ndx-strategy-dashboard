/* 7개 탭의 첫 화면 공통 틀 (2026-12-26): 탭 이름과 한 줄 → 자주 쓰는 도구 3개 → 나머지 도구.
 * 도구를 더하거나 뺄 때는 아래 H만 고치세요. [이름, 회색 한 줄, 주소, 홈 안의 화면 id 또는 #위치]
 * 예전 카드(.v103-hub-hero, .v103-tool-grid)는 숨겨 둡니다. 모양은 ib_board.css
 */
(function () {
  'use strict';
  if (location.pathname.replace(/index\.html$/, '') !== '/') return;
  var H = {
    'tab-macro': { t: '투자정보', s: '지금 시장이 어디쯤인지 봅니다', big: [
      ['오늘의 공포탐욕지수', '시장 심리와 과거 결과', '/fear-greed/'],
      ['미국주식 지금 비싼가', 'PER·CAPE로 본 위치', '/valuation-band/'],
      ['기술적분석 차트', '이동평균선·RSI·MACD', '/?tab=tab-chart', 'tab-chart', 'M3 17l6-6 4 4 8-8|M15 7h6v6']],
      g: [['', [
        ['나스닥 200일선', '추세와 거리', '/nasdaq-200ma/'], ['나스닥 하락 폭·회복 기간', '10%·20%·30% 빠진 뒤', '/nasdaq-backtest/'], ['신호 성적표', '틀린 기록까지', '/signal-record/'],
        ['투자 대가 13F', '버핏·달리오 보유 종목', '/guru-portfolio/'], ['미국 경제 일정', 'FOMC·물가·고용', '/?tab=tab-events', 'tab-events'], ['미국 증시 경제 캘린더', '배당락·13F 포함', '/econ-calendar/'],
        ['서학개미 온도계', '하루 변화 세 줄', '/seohak-temp/'], ['미국주식 지표 가이드', '처음이라면 여기부터', '/indicator-guide/']]]], more: '지표 자세히' },
    'tab-strategy': { t: '투자시뮬레이터', s: '투자하기 전에 숫자로 먼저 해 봅니다', big: [
      ['내 주식 5년 뒤 확률 예측', '오를 확률과 잃을 확률', '/monte-carlo-stock/'],
      ['폭락장 물타기 vs 적립식', '어느 쪽이 나았나', '/dip-buying-backtest/'],
      ['지금 샀다면', '과거 같은 때의 결과', '/?tab=tab-bt', 'tab-bt', 'M12 7v5l3 2|M3.5 9a9 9 0 1 1-.5 4|M3 4v5h5']],
      g: [['전략 시험', [
        ['주식·채권 리밸런싱 비교', '리밸런싱 효과', '/rebalancing-backtest/'], ['이동평균선 대피 백테스트', '50일·200일선', '/momentum-ma-backtest/'], ['하락장 대응 시뮬레이터', '2008·2020·2022년', '/crash-test/'], ['한 종목 적정 비중', '얼마까지 살까', '/kelly-position-size/'],
        ['거치식 vs 적립식 비교', '목돈과 매달 나눠 넣기', '/lump-vs-dca/'], ['그때 이 주식 샀다면', '지출을 투자로 바꾸면', '/if-bought-stock/'], ['타임머신 수익률 비교', '두 종목을 과거부터', '/what-if-timemachine/']]],
        ['ETF·포트폴리오', [
        ['나스닥100 ETF 보수 비교', 'QQQ·QQQM·국내 ETF', '/etf-compare/'], ['한·미 ETF 비교', '최대 4종', '/?tab=tab-etf', 'tab-etf'], ['미국 ETF 겹침 확인', '같은 종목이 얼마나', '/etf-overlap/'], ['ETF 포트폴리오 비교', '미국 ETF 조합', '/portfolio-backtest/'],
        ['포트폴리오 만들기', '나이·성향별 비중', '/portfolio-builder/'], ['비중 맞추기', '사고팔 금액 계산', '/?tab=tab-pf', 'tab-pf']]]], more: '바로 해 보기' },
    'tab-hub-us': { t: '미국주식·배당', s: '세금, 배당, 적정 주가를 계산합니다', big: [
      ['미국주식 양도세', '250만 원 공제 뒤 22%', '/capital-gains-tax/'],
      ['미국 월배당 계산기', '세금 뺀 매달 배당금', '/dividend-calc/'],
      ['물타기 평단가', '더 사면 평단이 얼마', '/stock-averaging/']],
      g: [['세금·환율', [
        ['양도세 연말 매도 마감일', '올해 공제 쓰는 마지막 날', '/overseas-stock-tax-year-end-sell-date/'], ['양도세 vs ISA', '직접 투자와 세후 비교', '/sim-us-tax-isa/'], ['환율 반영 수익', '환차익과 수수료', '/us-stock-fx-return/'], ['빠른 양도세', '환율까지 한 번에', '/?tab=tab-tax', 'tab-tax']]],
        ['배당', [
        ['월배당 100만 원 조합', 'ETF 6종', '/monthly-dividend-6etf/'], ['SCHD 1억 배당', '세후 월 얼마', '/schd-1eok-monthly-dividend/'], ['배당 재투자', '10~30년 복리', '/drip-compound/'], ['월배당 달력', '1~12월 배당', '/dividend-calendar/'], ['커버드콜 비교', 'JEPI·JEPQ 원금 변화', '/covered-call-sim/'], ['빠른 월배당', '금액만 넣기', '/?tab=tab-div', 'tab-div']]],
        ['주가', [
        ['적정주가(DCF)', '현금흐름으로 계산', '/dcf-fair-value/'], ['내년 목표주가', '이익 전망 × PER', '/wallst-target-price/'], ['S&P 500 vs 코스피', '10년 세후 비교', '/sp500-vs-kospi/'], ['2027 AI 반도체', '금리·실적별 결과', '/ai-semi-2027/'], ['레버리지 ETF', '횡보장에서 녹는 돈', '/leverage-decay/'], ['TQQQ 횡보장', '1년 보유 결과', '/tqqq-sideways-decay/'], ['종목·ETF별 계산 (QQQ 등)', 'QQQ·NVDA·TSLA 등', '/ticker/qqq/']]]] },
    'tab-hub-tax': { t: '월급·세금', s: '실수령액, 환급액, 절세 계좌를 계산합니다', big: [
      ['연봉 실수령액', '매달 통장에 들어오는 돈', '/salary-net-2026/'],
      ['연말정산 환급 계산기', '돌려받을까, 더 낼까', '/year-end-tax-2026/'],
      ['ISA·연금저축 절세 비교', '어디에 먼저 넣을까', '/isa-pension/']],
      g: [['월급·퇴직', [
        ['퇴직금·IRP', '일시금과 연금 세금', '/severance-irp/'], ['이직 연봉 비교', '세후로 얼마 오르나', '/job-switch-offer/'], ['실업급여', '금액과 기간', '/unemployment-benefit/'], ['육아휴직 급여', '6+6 부모육아', '/parental-leave/'], ['연차수당', '남은 연차를 돈으로', '/annual-leave-pay/'], ['주휴수당', '시급을 월급으로', '/weekly-holiday-pay/']]],
        ['세금', [
        ['금융소득종합과세·건보료', '넘으면 세금·건보료', '/financial-income-tax/'], ['프리랜서 3.3% 환급', '5월 환급액', '/freelancer-tax/'], ['직장인 부업 세금·건보료', '합산 세금', '/side-hustle-tax/'], ['증여세·10년 공제 계산기', '10년 공제 계획', '/gift-tax-planner/'], ['자녀 증여 2,000만 복리', '2,000만 원을 투자하면', '/child-gift-compound/'], ['부가세 계산기', '공급가액·간이과세', '/vat-calc/']]],
        ['연금·은퇴', [
        ['생산적금융 ISA 비교', '2027년 새 ISA', '/productive-isa/'], ['절세 계좌 납입 순서', 'ISA·연금·IRP', '/tax-account-order/'], ['국민연금 수령 시기 손익', '일찍·늦게 손익', '/national-pension-bep/'], ['건보료 2,000만·국민연금', '피부양자 탈락 기준', '/pension-nhis-cliff/'], ['퇴직연금 DB형 vs DC형', '퇴직연금 비교', '/dc-vs-db-pension/'], ['은퇴자금 4% 룰 인출', '4%씩 쓰면 언제까지', '/retirement-drawdown/'], ['파이어족 은퇴 계산기', '은퇴 가능한 해', '/sim-fire-retirement/'], ['ISA·환율 한 번에', '통합 도구', '/?tab=tab-worker', 'tab-worker']]]] },
    'tab-hub-loan': { t: '대출·부동산', s: '대출 한도와 이자, 집 비용을 계산합니다', big: [
      ['스트레스 DSR 한도 계산기', '최대 얼마까지 빌리나', '/stress-dsr-calc/'],
      ['주담대 상환 방식 비교', '이자 차이 비교', '/mortgage-compare/'],
      ['전세 vs 월세 비교', '실제로 싼 쪽', '/jeonse-vs-wolse/']],
      g: [['', [
        ['연봉별 주담대 한도', '5천만~1억 원', '/stress-dsr-income-limit/'], ['내집마련 한도·취득세', '살 수 있는 집값', '/sim-home-buy/'], ['전세 vs 월세+S&P500', '10년 뒤 자산', '/jeonse-vs-sp500/'], ['대출이자 계산기', '세 가지 상환 방식', '/loan-interest/']]]] },
    'tab-hub-game': { t: '투자 게임', s: '설치 없이 바로 합니다', big: [
      ['월가 체스', '빅테크를 키워 보스를 이기는 게임', '/wall-st-chess/', '', '', '/assets/thumb_wall_st_chess.png'],
      ['월가 던전', '포트폴리오로 하락장 돌파', '/wall-st-dungeon/', '', '', '/assets/thumb_wall_st_dungeon.png'],
      ['월가 백팩 배틀', '가방 정리로 완성하는 포트폴리오', '/wall-st-backpack/', '', '', '/assets/thumb_wall_st_backpack.png'],
      ['월가 택틱스', '그리드 위에서 펼치는 턴제 전략', '/wall-st-tactics/', '', '', '/assets/thumb_wall_st_tactics.png']],
      g: [] },
    'tab-hub-budget': { t: '가계·전체', s: '모든 도구를 찾습니다', find: 1, big: [
      ['1억·5억·10억 모으기', '1억·5억·10억까지 몇 년', '/goal-asset-roadmap/'],
      ['내 순자산 상위 %', '또래와 비교', '/net-worth-rank/'],
      ['예금·적금 이자 계산기', '세금 뺀 실제 이자', '/deposit-interest/']],
      g: [['', [['전체 계산기 목록', '분류와 검색', '/calculators/']]]], more: '사이트 안내' }
  };
  // 도구마다 붙는 그림(예전 카드에 쓰던 것). 탭 색은 ib_board.css의 [data-h]
  var E = {'/fear-greed/': '🌡️', '/valuation-band/': '📊', 'tab-chart': '📈', '/nasdaq-200ma/': '🎯', '/nasdaq-backtest/': '🕰️', '/signal-record/': '📝', '/guru-portfolio/': '🏛️', 'tab-events': '🗓️', '/econ-calendar/': '📅', '/seohak-temp/': '🐜', '/indicator-guide/': '📖', '/monte-carlo-stock/': '🎲', '/dip-buying-backtest/': '📉', 'tab-bt': '🚀', '/rebalancing-backtest/': '⚖️', '/momentum-ma-backtest/': '🛡️', '/crash-test/': '🌪️', '/kelly-position-size/': '📐', '/lump-vs-dca/': '🪙', '/if-bought-stock/': '💹', '/what-if-timemachine/': '⏰', '/etf-compare/': '🔍', 'tab-etf': '🌏', '/etf-overlap/': '🔗', '/portfolio-backtest/': '📚', '/portfolio-builder/': '🧩', 'tab-pf': '🥧', '/capital-gains-tax/': '🧾', '/dividend-calc/': '💰', '/stock-averaging/': '📉', '/overseas-stock-tax-year-end-sell-date/': '📅', '/sim-us-tax-isa/': '🏛️', '/us-stock-fx-return/': '💱', 'tab-tax': '⏱️', '/monthly-dividend-6etf/': '💸', '/schd-1eok-monthly-dividend/': '🏆', '/drip-compound/': '🌱', '/dividend-calendar/': '🗓️', '/covered-call-sim/': '🔄', 'tab-div': '💵', '/dcf-fair-value/': '💎', '/wallst-target-price/': '🎯', '/sp500-vs-kospi/': '🇺🇸', '/ai-semi-2027/': '🤖', '/leverage-decay/': '⚡', '/tqqq-sideways-decay/': '🎢', '/ticker/qqq/': '🔍', '/salary-net-2026/': '💵', '/year-end-tax-2026/': '📋', '/isa-pension/': '🏛️', '/severance-irp/': '🏦', '/job-switch-offer/': '🚀', '/unemployment-benefit/': '🛡️', '/parental-leave/': '👶', '/annual-leave-pay/': '🌴', '/weekly-holiday-pay/': '🕒', '/financial-income-tax/': '⚖️', '/freelancer-tax/': '💼', '/side-hustle-tax/': '📊', '/gift-tax-planner/': '🎁', '/child-gift-compound/': '🎓', '/vat-calc/': '🧾', '/productive-isa/': '🏛️', '/tax-account-order/': '🧭', '/national-pension-bep/': '⏳', '/pension-nhis-cliff/': '⚠️', '/dc-vs-db-pension/': '🔄', '/retirement-drawdown/': '🏖️', '/sim-fire-retirement/': '🔥', 'tab-worker': '🧰', '/stress-dsr-calc/': '🏦', '/mortgage-compare/': '🏠', '/jeonse-vs-wolse/': '🔑', '/stress-dsr-income-limit/': '💳', '/sim-home-buy/': '🏡', '/jeonse-vs-sp500/': '📈', '/loan-interest/': '🧮', '/wall-st-chess/': '♟️', '/wall-st-dungeon/': '⚔️', '/wall-st-backpack/': '🎒', '/wall-st-tactics/': '🛡️', '/nasdaq-game/': '🎮', '/daily-predict/': '🗳️', '/mental-test/': '🧠', '/ant-survival/': '🐜', '/goal-asset-roadmap/': '🗺️', '/net-worth-rank/': '🏅', '/deposit-interest/': '🐷', '/calculators/': '🧭'};
  function pic(m) { return E[m[3]] || E[m[2]] || '🧮'; }
  function esc(s) { return s.replace(/&(?!\w+;)/g, '&amp;'); }
  function a(m, c, x) { return '<a class="' + c + '" href="' + m[2] + '"' + (m[3] ? ' data-tab="' + m[3] + '"' : '') + ' data-q="' + esc(m[0] + ' ' + m[1]).toLowerCase() + '">' + (x || '') + '<span><b>' + esc(m[0]) + '</b><small>' + esc(m[1]) + '</small></span></a>'; }
  function grid(l) { return '<div class="ibk-g">' + l.map(function (m) { return a(m, 'ibk-c', '<i aria-hidden="true">' + pic(m) + '</i>'); }).join('') + '</div>'; }
  function ico(m) { return m[5] ? '<img src="' + m[5] + '" alt="" loading="lazy" decoding="async">' : '<i aria-hidden="true">' + pic(m) + '</i>'; }
  function build(id, k) {
    var pane = document.getElementById(id), h = H[k || id]; if (!pane || pane.querySelector('.ibk')) return;
    var o = '<header><em aria-hidden="true"></em><h2>' + h.t + '</h2><p>' + h.s + '</p></header>' +
      (h.find ? '<input class="ibk-f" type="search" placeholder="도구 이름으로 찾기" aria-label="도구 이름으로 찾기">' : '') +
      '<div class="ibk-b">' + h.big.map(function (m) { return a(m, 'ibk-x' + (m[5] ? ' im' : ''), ico(m)); }).join('') + '</div>' +
      h.g.map(function (g) { return '<section>' + (g[0] ? '<h3>' + g[0] + '</h3>' : '') + grid(g[1]) + '</section>'; }).join('');
    if (h.find) Object.keys(H).forEach(function (t) {
      if (t === id) return; var l = H[t].big.slice(); H[t].g.forEach(function (g) { l = l.concat(g[1]); });
      o += '<section data-h="' + t + '"><h3>' + H[t].t + '</h3>' + grid(l) + '</section>';
    });
    if (h.more) o += '<h3 class="ibk-m">' + h.more + '</h3>';
    var d = document.createElement('div'); d.className = 'ibk'; d.setAttribute('data-h', k || id); d.innerHTML = o;
    pane.insertBefore(d, pane.firstChild); pane.classList.add('ibk-on');
    d.addEventListener('click', function (e) {
      var l = e.target.closest('a[data-tab]'); if (!l || e.metaKey || e.ctrlKey || !window.switchTab) return;
      e.preventDefault(); window.switchTab(l.getAttribute('data-tab'), true, true); window.scrollTo(0, 0);
    });
    var f = d.querySelector('.ibk-f');
    if (f) f.addEventListener('input', function () {
      var q = f.value.trim().toLowerCase().split(/\s+/);
      Array.prototype.forEach.call(d.querySelectorAll('.ibk-c,.ibk-x'), function (c) { var t = c.getAttribute('data-q'); c.hidden = !q.every(function (w) { return t.indexOf(w) >= 0; }); });
      Array.prototype.forEach.call(d.querySelectorAll('section,.ibk-b'), function (s) { s.hidden = !s.querySelector('a:not([hidden])'); });
    });
  }
  Object.keys(H).forEach(function (id) { build(id); });
  build('tab-hub-salary', 'tab-hub-tax');
  // 옮긴 안내 글로 가는 링크(#ibGuide, #glossarySection): 맞는 탭을 열고 접힌 글을 편다
  var AT = { ibGuide: 'tab-hub-budget', glossarySection: 'tab-macro' };
  function open(id) {
    var x = document.getElementById(id); if (!x || !window.switchTab) return;
    window.switchTab(AT[id], true, true);
    var d = x.closest('details') || x.querySelector('details'); if (d) d.open = true;
    setTimeout(function () { x.scrollIntoView(); }, 350);
  }
  document.addEventListener('click', function (e) {
    var l = e.target.closest('a[href]'), h = l && (l.getAttribute('href').split('#')[1] || ''); if (!h || !AT[h] || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); open(h);
  });
  window.addEventListener('load', function () { var h = location.hash.slice(1); if (AT[h]) setTimeout(function () { open(h); }, 600); });
})();
