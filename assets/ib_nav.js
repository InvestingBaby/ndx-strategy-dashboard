/* 상단 탭 8개 (2026-12-26)
 * 투자전략 | 투자정보 | 투자시뮬레이터 | 미국주식·배당 | 월급·세금 | 대출·부동산 | 투자 게임 | 가계·전체
 * 모든 페이지가 이 파일 하나를 씁니다. 메뉴를 바꿀 때는 아래 G만 고치세요. m: [이름, 작은 설명, 주소, 홈 안의 화면 id]
 * 홈과 지표 페이지는 <script src="/assets/ib_nav.js">를 직접 넣고, 나머지는 monetize_config.js가 불러옵니다.
 */
(function () {
  'use strict';
  if (window.__ibNav3) return;
  var path = location.pathname.replace(/index\.html$/, '');
  if (/^\/(wall-st-|en\/|links\/)/.test(path) || /[?&]embed=/.test(location.search)) return;
  window.__ibNav3 = 1;
  var G = [
    { t: "투자전략", tab: "tab-temp", u: "/",
      svg: '<path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 2v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="M20 12h2"></path><path d="M2 12h2"></path><path d="m19.07 4.93-1.41 1.41"></path><path d="M12 12 16 8"></path><path d="M5.6 18.4A9 9 0 1 1 18.4 18.4"></path>',
      m: [["전략 10개 한눈에", "대시보드", "/", "tab-temp"],
        ["증시온도계", "우리 전략 A", "/strategy/thermometer/"],
        ["증시신호등", "우리 전략 B", "/strategy/traffic-light/"],
        ["공포탐욕지수", "", "/strategy/fear-greed/"],
        ["200일선", "", "/strategy/ma200/"],
        ["낙폭", "", "/strategy/drawdown/"],
        ["PER 밴드", "", "/strategy/per-band/"],
        ["마진대출", "", "/strategy/margin-debt/"],
        ["슈퍼트렌드", "", "/strategy/supertrend/"],
        ["RSI", "", "/strategy/rsi/"],
        ["VIX 조절", "", "/strategy/vix/"],
        ["신호 성적표", "틀린 기록까지", "/signal-record/"]] },
    { t: "투자정보", tab: "tab-macro", u: "/?tab=tab-macro",
      svg: '<path d="M3 17l6-6 4 4 8-8"></path><path d="M15 7h6v6"></path>',
      m: [["투자정보 전체 보기", "밸류·심리·신용", "/?tab=tab-macro", "tab-macro"],
        ["나스닥·S&P 추세 차트", "기술적 분석", "/?tab=tab-chart", "tab-chart"],
        ["오늘의 공포탐욕지수", "심리", "/fear-greed/"],
        ["나스닥 200일선", "추세", "/nasdaq-200ma/"],
        ["지금 비싼가", "PER·CAPE", "/valuation-band/"],
        ["하락 폭과 회복 기간", "낙폭", "/nasdaq-backtest/"],
        ["투자 대가 13F", "보유 종목", "/guru-portfolio/"],
        ["미국 경제 일정", "FOMC·물가", "/?tab=tab-events", "tab-events"],
        ["지표 설명", "용어", "/indicator-guide/"]] },
    { t: "투자시뮬레이터", tab: "tab-strategy", u: "/?tab=tab-strategy",
      svg: '<path d="M12 2 2 7l10 5 10-5-10-5Z"></path><path d="m2 12 10 5 10-5"></path><path d="m2 17 10 5 10-5"></path>',
      m: [["투자시뮬레이터 전체 보기", "대시보드", "/?tab=tab-strategy", "tab-strategy"],
        ["🔥 내 주식 5년 뒤 확률 시뮬레이터", "인기", "/monte-carlo-stock/"],
        ["🔥 폭락장 물타기 vs 적립식 비교", "인기", "/dip-buying-backtest/"],
        ["주식·채권 비중 조절(리밸런싱)", "자산배분", "/rebalancing-backtest/"],
        ["하락장 대피(이동평균선) 백테스터", "방어전략", "/momentum-ma-backtest/"],
        ["1종목 적정 비중 계산기", "비중관리", "/kelly-position-size/"],
        ["과거 백테스트 (지금 샀다면?)", "내장 도구", "/?tab=tab-bt", "tab-bt"],
        ["한·미 ETF 심층 비교", "내장 도구", "/?tab=tab-etf", "tab-etf"],
        ["포트폴리오 · 리밸런싱", "자산배분", "/?tab=tab-pf", "tab-pf"],
        ["미국 ETF 포트폴리오 비교", "ETF", "/portfolio-backtest/"],
        ["QQQ·QQQM·국내 ETF 보수 비교", "ETF", "/etf-compare/"]] },
    { t: "미국주식·배당", tab: "tab-hub-us", u: "/?tab=tab-hub-us",
      svg: '<circle cx="12" cy="12" r="9"></circle><path d="M14.5 9a2.5 2.5 0 0 0-2.5-2h-1a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4h-1a2.5 2.5 0 0 1-2.5-2"></path><path d="M12 5v2m0 10v2"></path>',
      m: [["📊 미국주식·배당 전체 대시보드", "14종 보기", "/?tab=tab-hub-us", "tab-hub-us"],
        ["📅 해외주식 양도세 연말 매도 마감일", "12/29 T+1", "/overseas-stock-tax-year-end-sell-date/"],
        ["🔥 주식 적정주가 계산기 (DCF)", "인기", "/dcf-fair-value/"],
        ["🔥 내년 목표주가·예상 수익률", "인기", "/wallst-target-price/"],
        ["🔥 S&P500 vs 코스피 10년 비교", "인기", "/sp500-vs-kospi/"],
        ["🔥 월배당 100만 6종 ETF 조합", "인기", "/monthly-dividend-6etf/"],
        ["2027 AI 반도체·미국주식 예측", "2027", "/ai-semi-2027/"],
        ["미국주식 양도소득세 계산기", "250만 공제", "/capital-gains-tax/"],
        ["미국 고배당 · 월배당 계산기", "배당", "/dividend-calc/"]] },
    { t: "월급·세금", tab: "tab-hub-tax", u: "/?tab=tab-hub-tax",
      svg: '<rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path>',
      m: [["📊 월급·세금·연금 통합 대시보드", "전체 보기", "/?tab=tab-hub-tax", "tab-hub-tax"],
        ["🔥 2027 생산적금융 ISA 절세 계산기", "인기", "/productive-isa/"],
        ["🔥 건보료 2,000만 × 국민연금 절벽", "인기", "/pension-nhis-cliff/"],
        ["2027 연봉 실수령액 계산기", "월급", "/salary-net-2026/"],
        ["2026 연말정산 환급액 시뮬레이터", "세금", "/year-end-tax-2026/"],
        ["퇴직금 · IRP 퇴직소득세 절세", "퇴직", "/severance-irp/"],
        ["ISA · 연금저축 절세 비교", "절세", "/isa-pension/"]] },
    { t: "대출·부동산", tab: "tab-hub-loan", u: "/?tab=tab-hub-loan",
      svg: '<path d="m3 10 9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"></path><path d="M9 22V12h6v10"></path>',
      m: [["📊 대출·부동산 5종 대시보드", "한눈에 보기", "/?tab=tab-hub-loan", "tab-hub-loan"],
        ["🔥 전세 3억 vs 월세+S&P500 10년 비교", "인기", "/jeonse-vs-sp500/"],
        ["스트레스 DSR 3단계 대출 한도", "3단계", "/stress-dsr-calc/"],
        ["주담대 원리금 vs 원금균등 vs 체증식", "이자 절감", "/mortgage-compare/"],
        ["전세 vs 월세 기회비용 비교", "주거", "/jeonse-vs-wolse/"],
        ["내집마련 · DSR 초정밀 시뮬레이터", "내집마련", "/sim-home-buy/"]] },
    { t: "투자 게임", tab: "tab-hub-game", u: "/?tab=tab-hub-game",
      svg: '<rect x="2" y="6" width="20" height="12" rx="4"></rect><path d="M6 12h4"></path><path d="M8 10v4"></path><circle cx="15.5" cy="11" r="1"></circle><circle cx="17.5" cy="13" r="1"></circle>',
      m: [["🎮 투자 게임 아케이드 보기", "3종 전체", "/?tab=tab-hub-game", "tab-hub-game"],
        ["♟️ 월가 체스 (오토배틀러)", "대표작", "/wall-st-chess/"],
        ["⚔️ 월가 던전 (로그라이크)", "신작", "/wall-st-dungeon/"],
        ["📈 나스닥 예측 미니게임", "적중률", "/nasdaq-game/"]] },
    { t: "가계·전체", tab: "tab-hub-budget", u: "/?tab=tab-hub-budget",
      svg: '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',
      m: [["📊 전체 시뮬레이터 대시보드", "인기·검색", "/?tab=tab-hub-budget", "tab-hub-budget"],
        ["🗺️ 목표 자산(1억·5억·10억) 로드맵", "인기", "/goal-asset-roadmap/"],
        ["🧭 전체 계산기 디렉터리 페이지", "전용 허브", "/calculators/"]] }
  ];
  window.IB_NAV = G;
  // 메뉴에 없는 페이지가 어느 탭에 속하는지(위에서부터 먼저 맞는 것)
  var KIND = [
    [0, /^\/(strategy|signal-record)/],
    [6, /^\/(nasdaq-game|ant-survival|mental-test|daily-predict)/],
    [5, /^\/(stress-dsr|mortgage|jeonse|sim-home-buy|housing|refinance|subscription|loan-)/],
    [2, /^\/(etf-|qqq-vs|monte-carlo|dip-buying|rebalancing|momentum|kelly|portfolio|crash-test|lump-vs)/],
    [1, /^\/(econ-|13f|guru|indicator|seohak|fear-greed|valuation|nasdaq-)/],
    [4, /^\/(salary|severance|job-switch|unemployment|parental|year-end|isa-|productive|pension|national-pension|irp|dc-vs-db|financial-income|freelancer|side-hustle|gift-tax|tax-account|annual-leave|weekly-holiday|vat-|card-|sim-fire|retirement)/],
    [3, /^\/(ticker|dividend|schd|covered|leverage|tqqq|stock-averaging|capital-gains|overseas|us-stock|if-bought|what-if|drip|sim-us-tax|dcf|wallst|sp500|monthly-dividend|ai-semi)/]
  ];
  var TAB = { 'tab-hub-salary': 4, 'tab-worker': 4, 'tab-div': 3, 'tab-tax': 3 };
  var home = path === '/';

  var css = document.createElement('style');
  css.textContent = 'nav.v9-nav-bar,.ibp-h nav,#ibMobMenuBtn{display:none!important}' +
    '.ibn{--t:#f1f5f9;--m:#b3c0d3;--l:#26344f;--a:#f2c65c;--b:#0b1120;--p:#141d30;--o:#2a2719;--s:#8fa0b8;display:block;width:100%;background:var(--b);border-bottom:1px solid var(--l);color:var(--t);font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;letter-spacing:-.03em;box-sizing:border-box;margin:0;padding:0;line-height:1.2;text-align:left;clear:both;flex:none;position:relative;z-index:60}' +
    '.ibn.w{--t:#14181f;--m:#3f4a5a;--l:#dbe3ee;--a:#865a00;--b:#fff;--p:#f4f6fa;--o:#fdf4dd;--s:#66717f}' +
    '.ibn *{box-sizing:border-box}.ibn-i{max-width:1280px;margin:0 auto;padding:8px 20px 9px;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px}' +
    '.ibn-g{position:relative;min-width:0}.ibn a{color:var(--m)!important;text-decoration:none!important;-webkit-tap-highlight-color:transparent}' +
    '.ibn-g>a{display:flex;align-items:center;justify-content:center;gap:6px;height:42px;border-radius:10px;border:1px solid transparent;font-size:15px;font-weight:600;white-space:nowrap;background:none}' +
    '.ibn-g>a svg{width:16px;height:16px;flex:none;opacity:.85}.ibn-g>a:hover,.ibn-g:hover>a{color:var(--t)!important;background:var(--p)}' +
    '.ibn-g>a.on{color:var(--a)!important;background:var(--o);border-color:var(--a);font-weight:800}' +
    '.ibn-d{display:none;position:absolute;top:100%;left:0;width:310px;padding-top:6px;z-index:70}.ibn-g:nth-child(n+6) .ibn-d{left:auto;right:0}' +
    '.ibn-d div{background:var(--b);border:1px solid var(--l);border-radius:14px;padding:8px;box-shadow:0 14px 34px rgba(0,0,0,.28)}' +
    '.ibn-d a{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:38px;padding:6px 10px;border-radius:8px;font-size:14.5px;font-weight:600;line-height:1.3;color:var(--t)!important}.ibn-d a:hover,.ibn-d a:focus{background:var(--p)}.ibn-d a.on{color:var(--a)!important}.ibn-d small{color:var(--s);font-size:12px;font-weight:400;white-space:nowrap}' +
    '@media(hover:hover) and (min-width:900px){.ibn-g:hover .ibn-d,.ibn-g:focus-within .ibn-d{display:block}.ibn.shut .ibn-d{display:none!important}}' +
    '.ibn a:focus-visible{outline:2px solid var(--a);outline-offset:-2px}' +
    '@media(max-width:1100px){.ibn-g>a svg{display:none}.ibn-g>a{font-size:14px}}' +
    '@media(max-width:899px){.ibn-i{grid-template-columns:1fr 1fr 1.16fr 1.06fr;gap:5px;padding:7px 10px 8px}.ibn-g>a{height:40px;font-size:13px;letter-spacing:-.06em;border-color:var(--l);background:var(--p);border-radius:9px}}' +
    '@media(max-width:374px){.ibn-i{padding-left:7px;padding-right:7px;gap:4px}.ibn-g>a{font-size:12.5px;letter-spacing:-.075em}}';
  (document.head || document.documentElement).appendChild(css);

  var nav = document.createElement('nav');
  nav.className = 'ibn'; nav.id = 'ibNav'; nav.setAttribute('aria-label', '주요 메뉴');
  function link(u, tab, x) { return '<a href="' + u + '"' + (tab ? ' data-tab="' + tab + '"' : '') + '>' + x + '</a>'; }
  nav.innerHTML = '<div class="ibn-i">' + G.map(function (g) {
    return '<div class="ibn-g">' + link(g.u, g.tab, '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + g.svg + '</svg><span>' + g.t + '</span>') +
      '<div class="ibn-d"><div>' + g.m.map(function (m) { return link(m[2], m[3], '<span>' + m[0] + '</span>' + (m[1] ? '<small>' + m[1] + '</small>' : '')); }).join('') + '</div></div></div>';
  }).join('') + '</div>';
  var cur = null;
  function find() {
    var tab = null, i, j, m;
    if (home) {
      var el = document.querySelector('.tab-pane.active'); tab = el && el.id;
      if (!tab || tab === 'tab-temp') { var q = new URLSearchParams(location.search).get('tab'); tab = !document.body || document.readyState === 'loading' ? q || 'tab-temp' : tab || 'tab-temp'; }
      if (TAB[tab] !== undefined) return TAB[tab];
    }
    for (i = 0; i < G.length; i++) for (m = G[i].m, j = 0; j < m.length; j++) if (tab ? m[j][3] === tab : m[j][2] === path) return i;
    if (!tab) for (i = 0; i < KIND.length; i++) if (KIND[i][1].test(path)) return KIND[i][0];
    return 7;
  }
  function draw() {
    var k = find(); if (k === cur) return; cur = k;
    Array.prototype.forEach.call(nav.querySelectorAll('.ibn-g>a'), function (a, i) { a.classList.toggle('on', i === k); if (i === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  function tone() { // 페이지 바탕이 밝으면 밝은 메뉴
    var h = document.documentElement, b = document.body; if (!b) return;
    var c = null, e = [b, h];
    for (var i = 0; i < 2 && !c; i++) { var m = getComputedStyle(e[i]).backgroundColor.match(/[\d.]+/g); if (m && (m.length < 4 || Number(m[3]) > .5)) c = m; }
    var lum = c ? (c[0] * .3 + c[1] * .59 + c[2] * .11) : (h.classList.contains('light') ? 255 : 0);
    nav.classList.toggle('w', home || document.querySelector('.ibp-h') ? h.classList.contains('light') : lum > 140);
  }
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    try { (window.ibTrack || function () {})('nav3', { to: a.textContent }); } catch (x) {}
    var t = a.getAttribute('data-tab');
    if (home && t && document.getElementById(t) && window.switchTab) {
      e.preventDefault();
      nav.classList.add('shut'); setTimeout(function () { nav.classList.remove('shut'); }, 400); a.blur();
      window.switchTab(t, true, true);
      try { var q = new URL(location.href); if (q.searchParams.get('tab') !== t) { q.searchParams.set('tab', t); history.replaceState({ tab: t }, '', q); } } catch (x) {}
      draw(); window.scrollTo(0, 0);
    }
  });

  function place() {
    if (nav.parentNode) return;
    var me = document.querySelector('script[data-ib-nav]'), old = document.querySelector('nav.v9-nav-bar'), hd;
    if (me) me.parentNode.insertBefore(nav, me);
    else if (old) old.parentNode.insertBefore(nav, old);
    else if ((hd = document.querySelector('body > header, body > * > header, header'))) hd.parentNode.insertBefore(nav, hd.nextSibling);
    else document.body.insertBefore(nav, document.body.firstChild);
    if (old) old.style.setProperty('display', 'none', 'important');
    tone(); draw();
  }
  if (document.querySelector('script[data-ib-nav]') || document.readyState !== 'loading') place();
  function later() {
    place(); tone(); cur = null; draw();
    new MutationObserver(tone).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    if (document.body) new MutationObserver(tone).observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    if (home) {
      var main = document.getElementById('main') || document.body;
      new MutationObserver(function () { draw(); }).observe(main, { attributes: true, subtree: true, attributeFilter: ['class'] });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later); else later();
  window.addEventListener('load', function () { tone(); cur = null; draw(); });
})();
