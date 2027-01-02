/* 사이트 상단 한 곳 (2026-12-26): 로고 줄 + 탭 8개.
 * 모든 페이지의 상단은 이 파일만 만듭니다. 페이지마다 따로 만들지 마세요. <body> 바로 뒤에 <script src="/assets/ib_nav.js" data-ib-nav></script>
 * 메뉴는 G, 검색 목록은 ib_search.js. 페이지 모양의 영향을 받지 않게 shadow DOM 안에 그립니다. (체스·던전만 제외)
 * m: [이름, 작은 설명, 주소, 홈 안의 화면 id]
 */
(function () {
  'use strict';
  if (window.__ibNav3) return;
  var path = location.pathname.replace(/index\.html$/, '');
  if (/^\/wall-st-/.test(path) || /[?&]embed=/.test(location.search)) return;
  window.__ibNav3 = 1;
  var G = [
    { t: "투자전략", tab: "tab-temp", c: ["#e6b84c", "#865a00"], u: "/",
      svg: '<path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 2v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="M20 12h2"></path><path d="M2 12h2"></path><path d="m19.07 4.93-1.41 1.41"></path><path d="M12 12 16 8"></path><path d="M5.6 18.4A9 9 0 1 1 18.4 18.4"></path>',
      m: [["전략 한눈에", "대시보드", "/", "tab-temp"],
        ["풀파워 빠른 복귀", "핵심전략", "/strategy/fast-return/"],
        ["켜고 끄기", "핵심전략", "/strategy/on-off/"],
        ["풀파워 1.5배", "핵심전략", "/strategy/full-power-15/"],
        ["하락 방패", "핵심전략", "/strategy/swing-safe/"],
        ["증시온도계", "200일선+RSI", "/strategy/thermometer/"],
        ["증시변속기", "3단 비중 조절", "/strategy/gear/"],
        ["간단전략", "180일선+RSI", "/strategy/simple/"],
        ["추세전략", "180일선 추세", "/strategy/trend/"],
        ["증시신호등", "네 신호 투표", "/strategy/traffic-light/"],
        ["공포탐욕지수", "", "/strategy/fear-greed/"],
        ["200일선", "", "/strategy/ma200/"],
        ["고점 대비 하락", "", "/strategy/drawdown/"],
        ["PER 밴드", "", "/strategy/per-band/"],
        ["마진대출", "", "/strategy/margin-debt/"],
        ["슈퍼트렌드", "", "/strategy/supertrend/"],
        ["RSI", "", "/strategy/rsi/"],
        ["VIX 조절", "", "/strategy/vix/"],
        ["신호 성적표", "틀린 기록까지", "/signal-record/"]] },
    { t: "투자정보", tab: "tab-macro", c: ["#8b93d6", "#5862b5"], u: "/?tab=tab-macro",
      svg: '<path d="M3 17l6-6 4 4 8-8"></path><path d="M15 7h6v6"></path>',
      m: [["투자정보 전체 보기", "밸류·심리·신용", "/?tab=tab-macro", "tab-macro"],
        ["나스닥·S&P 추세 차트", "기술적 분석", "/?tab=tab-chart", "tab-chart"],
        ["오늘의 공포탐욕지수", "심리", "/fear-greed/"],
        ["나스닥 200일선", "추세", "/nasdaq-200ma/"],
        ["지금 비싼가", "PER·CAPE", "/valuation-band/"],
        ["하락 폭과 회복 기간", "낙폭", "/nasdaq-backtest/"],
        ["투자 대가 13F", "보유 종목", "/guru-portfolio/"],
        ["미국 경제 일정", "FOMC·물가", "/?tab=tab-events", "tab-events"],
        ["리서치 가이드", "심층 분석", "/guide/"],
        ["지표 설명", "용어", "/indicator-guide/"]] },
    { t: "투자시뮬레이터", tab: "tab-strategy", c: ["#45b08c", "#1f8a67"], u: "/?tab=tab-strategy",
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
    { t: "미국주식·배당", tab: "tab-hub-us", c: ["#d46a7e", "#b84359"], u: "/?tab=tab-hub-us",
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
    { t: "월급·세금", tab: "tab-hub-tax", c: ["#d4a04a", "#8f6212"], u: "/?tab=tab-hub-tax",
      svg: '<rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path>',
      m: [["📊 월급·세금·연금 통합 대시보드", "전체 보기", "/?tab=tab-hub-tax", "tab-hub-tax"],
        ["🔥 2027 생산적금융 ISA 절세 계산기", "인기", "/productive-isa/"],
        ["🔥 건보료 2,000만 × 국민연금 절벽", "인기", "/pension-nhis-cliff/"],
        ["2027 연봉 실수령액 계산기", "월급", "/salary-net-2026/"],
        ["2026 연말정산 환급액 시뮬레이터", "세금", "/year-end-tax-2026/"],
        ["퇴직금 · IRP 퇴직소득세 절세", "퇴직", "/severance-irp/"],
        ["ISA · 연금저축 절세 비교", "절세", "/isa-pension/"]] },
    { t: "대출·부동산", tab: "tab-hub-loan", c: ["#d48655", "#b86532"], u: "/?tab=tab-hub-loan",
      svg: '<path d="m3 10 9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"></path><path d="M9 22V12h6v10"></path>',
      m: [["📊 대출·부동산 5종 대시보드", "한눈에 보기", "/?tab=tab-hub-loan", "tab-hub-loan"],
        ["🔥 전세 3억 vs 월세+S&P500 10년 비교", "인기", "/jeonse-vs-sp500/"],
        ["스트레스 DSR 3단계 대출 한도", "3단계", "/stress-dsr-calc/"],
        ["주담대 원리금 vs 원금균등 vs 체증식", "이자 절감", "/mortgage-compare/"],
        ["전세 vs 월세 기회비용 비교", "주거", "/jeonse-vs-wolse/"],
        ["내집마련 · DSR 초정밀 시뮬레이터", "내집마련", "/sim-home-buy/"]] },
    { t: "투자 게임", tab: "tab-hub-game", c: ["#4bb5a8", "#1e8a7d"], u: "/?tab=tab-hub-game",
      svg: '<rect x="2" y="6" width="20" height="12" rx="4"></rect><path d="M6 12h4"></path><path d="M8 10v4"></path><circle cx="15.5" cy="11" r="1"></circle><circle cx="17.5" cy="13" r="1"></circle>',
      m: [["🎮 투자 게임 아케이드 보기", "4종 전체", "/?tab=tab-hub-game", "tab-hub-game"],
        ["♟️ 월가 체스 (오토배틀러)", "대표작", "/wall-st-chess/"],
        ["⚔️ 월가 던전 (로그라이크)", "로그라이크", "/wall-st-dungeon/"],
        ["🎒 월가 백팩 배틀 (인벤토리)", "신작", "/wall-st-backpack/"],
        ["🛡️ 월가 택틱스 (전략 SRPG)", "신작", "/wall-st-tactics/"]] },
    { t: "가계·전체", tab: "tab-hub-budget", c: ["#9d7cd8", "#704bb5"], u: "/?tab=tab-hub-budget",
      svg: '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',
      m: [["📊 전체 시뮬레이터 대시보드", "인기·검색", "/?tab=tab-hub-budget", "tab-hub-budget"],
        ["🗺️ 목표 자산(1억·5억·10억) 로드맵", "인기", "/goal-asset-roadmap/"],
        ["🧭 전체 계산기 디렉터리 페이지", "전용 허브", "/calculators/"],
        ["📖 리서치 가이드 허브", "심층 글 4편", "/guide/"],
        ["ℹ️ 운영자·사이트 소개", "데이터·면책", "/about/"]] }
  ];
  window.IB_NAV = G;
  // 메뉴에 없는 페이지가 어느 탭에 속하는지(위에서부터 먼저 맞는 것)
  var KIND = [
    [0, /^\/(strategy|signal-record)/],
    [6, /^\/(nasdaq-game|ant-survival|mental-test|daily-predict)/],
    [5, /^\/(stress-dsr|mortgage|jeonse|sim-home-buy|housing|refinance|subscription|loan-)/],
    [2, /^\/(etf-|qqq-vs|monte-carlo|dip-buying|rebalancing|momentum|kelly|portfolio|crash-test|lump-vs)/],
    [1, /^\/(guide|econ-|13f|guru|indicator|seohak|fear-greed|valuation|nasdaq-)/],
    [4, /^\/(salary|severance|job-switch|unemployment|parental|year-end|isa-|productive|pension|national-pension|irp|dc-vs-db|financial-income|freelancer|side-hustle|gift-tax|tax-account|annual-leave|weekly-holiday|vat-|card-|sim-fire|retirement)/],
    [3, /^\/(ticker|dividend|schd|covered|leverage|tqqq|stock-averaging|capital-gains|overseas|us-stock|if-bought|what-if|drip|sim-us-tax|dcf|wallst|sp500|monthly-dividend|ai-semi)/]
  ];
  var TAB = { 'tab-hub-salary': 4, 'tab-worker': 4, 'tab-div': 3, 'tab-tax': 3 };
  var home = path === '/';

  var R = document.documentElement, H = document.createElement('div'), SH = H.attachShadow({ mode: 'open' });
  H.id = 'ibTop';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function theme() { return get('ndx_theme_v2') === 'light' ? 'light' : 'dark'; }

  // 페이지마다 있던 옛 상단과 두 번째 테마 단추를 감춤 (게임 조작 단추, 제목이 든 줄은 남김)
  var GAME = { '/ant-survival/': '.topbar .back-link,#btnTheme', '/daily-predict/': '.topbar .brand,#themeToggle', '/nasdaq-game/': '#themeToggle,#btnTheme', '/mental-test/': '.topbar' };
  var TITLED = /^\/(calculators|sim-[^/]+|year-end-tax-2026)\/$/;
  var hide = 'nav.v9-nav-bar,header.v9-hdr,header.top-hdr,header.ib-hdr,header.ibp-h,header.hdr,main>.hdr';
  if (GAME[path]) hide = GAME[path] + ',#ibThemeFab';
  else if (TITLED.test(path)) hide += ',#btnTheme,body>div:has(+header):not(#ibTop)';
  else if (path === '/what-if-timemachine/') hide += ',header';
  else hide += ',#ibThemeFab,header.topbar,.wrap>header,body>header:not(:has(h1))';
  // 한 가지 바탕색으로만 만든 페이지: 원래 색으로 두고, 반대쪽을 고르면 통째로 뒤집음 (그림은 그대로)
  var BOTH = /^\/($|strategy\/|fear-greed\/|nasdaq-200ma\/|nasdaq-backtest\/|signal-record\/|valuation-band\/|calculators\/|sim-|year-end-tax|what-if|mental-test|daily-predict|ant-survival)/.test(path);
  var PALE = /^\/(covered-call-sim|dip-buying-backtest|goal-asset-roadmap|kelly-position-size|momentum-ma-backtest)\//.test(path); // 밝은색만 있던 다섯 쪽: 색 이름만 바꿔 어둡게
  var ONLY = BOTH || PALE ? '' : 'dark'; // 나머지는 어두운 화면 기준으로 만든 쪽
  var doc = document.createElement('style');
  doc.textContent = hide.split(',').map(function (x) { return x + '{display:none!important}'; }).join('') + (TITLED.test(path) ? 'body>header{position:static!important}body>header>div{height:auto!important;min-height:56px;padding-top:10px!important;padding-bottom:10px!important}' : '') +
    (PALE ? 'html.dark{--bg:#0b1120!important;--card:#141d30!important;--ink:#f1f5f9!important;--muted:#b3c0d3!important;--line:#2a3854!important;--brand:#5fb8e8!important;--brand-soft:#1b2740!important;--blue:#7fb0ff!important;--accent:#7fb0ff!important;--teal:#4fd1c0!important;--amber:#f5b54a!important;--warn:#f5b54a!important;--danger:#ff8a8a!important;--ok:#4fcf9f!important}html.dark body{background:#0b1120!important;color:#f1f5f9!important}html.dark :is(.s-btn,.g-btn,.p-btn):not(.active):not(.on),html.dark .b-link,html.dark th,html.dark .ib-basis-body{background:#1b2740!important;color:#dbe5f2!important;border-color:#33435f!important}html.dark :is(tr,td){background:transparent!important}html.dark strong[style]{color:#f1f5f9!important}' : '') +
    (BOTH ? 'html.light .ib-fav-pin{color:#7a5200!important;background:#fff6dc!important;border-color:#e3c46f!important}html.light .ib-fav-pin+*{background:#eef6f2!important;color:#2f4a40!important}' : '') +
    (ONLY ? 'html.ib-flip body{background:#f1f4f9!important}html.ib-flip body>*:not(#ibTop),html.ib-flip body>*:not(#ibTop) :is(img,video,iframe){filter:invert(1) hue-rotate(180deg)}' : '');
  (document.head || R).appendChild(doc);
  if (!document.querySelector('link[href*="retendard"]')) { var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css'; f.media = 'print'; f.onload = function () { f.media = 'all'; }; (document.head || R).appendChild(f); }

  function apply() { // 고른 바탕색을 모든 페이지에 똑같이
    var t = theme(), l = t === 'light';
    if (get('ib_theme') !== t) put('ib_theme', t);
    var n = ONLY || t;
    R.classList.toggle('light', n === 'light'); R.classList.toggle('dark', n === 'dark'); R.classList.toggle('ib-flip', n !== t);
    if (R.getAttribute('data-theme') !== n) R.setAttribute('data-theme', n);
    BOX.classList.toggle('w', l);
    var b = SH.getElementById('th'); if (b) b.textContent = l ? '다크' : '라이트';
  }
  var css = document.createElement('style'), BOX = document.createElement('div');
  BOX.className = 'ibn';
  css.textContent = ':host{all:initial}' + '.ibn{--t:#f1f5f9;--m:#b3c0d3;--l:#26344f;--a:#f2c65c;--b:#0b1120;--p:#141d30;--o:#2a2719;--s:#8fa0b8;display:block;width:100%;background:var(--b);border-bottom:1px solid var(--l);color:var(--t);font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;letter-spacing:-.03em;box-sizing:border-box;margin:0;padding:0;line-height:1.2;text-align:left;clear:both;flex:none;position:relative;z-index:60}' +
    '.ibn.w{--t:#14181f;--m:#3f4a5a;--l:#dbe3ee;--a:#865a00;--b:#fff;--p:#f4f6fa;--o:#fdf4dd;--s:#66717f}' +
    '.ibn *{box-sizing:border-box}.ibn-i{max-width:1280px;margin:0 auto;padding:8px 20px 9px;display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px}' +
    '.ibn-g{--a:var(--cd);position:relative;min-width:0}.ibn.w .ibn-g{--a:var(--cl)}.ibn a{color:var(--m)!important;text-decoration:none!important;-webkit-tap-highlight-color:transparent}' +
    '.ibn-g>a{display:flex;align-items:center;justify-content:center;gap:6px;height:42px;border-radius:10px;border:1px solid transparent;font-size:15px;font-weight:600;white-space:nowrap;background:none}' +
    '.ibn-g>a svg{width:16px;height:16px;flex:none;opacity:.85}.ibn-g>a:hover,.ibn-g:hover>a{color:var(--t)!important;background:var(--p)}' +
    '.ibn-g>a svg{color:var(--a)}.ibn-g>a.on{color:var(--a)!important;background:color-mix(in srgb,var(--a) 17%,var(--b));border-color:var(--a);font-weight:800}' +
    '.ibn-d{display:none;position:absolute;top:100%;left:0;width:310px;padding-top:6px;z-index:70}.ibn-g:nth-child(n+6) .ibn-d{left:auto;right:0}' +
    '.ibn-d div{background:var(--b);border:1px solid var(--l);border-radius:14px;padding:8px;box-shadow:0 14px 34px rgba(0,0,0,.28)}' +
    '.ibn-d a{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:38px;padding:6px 10px;border-radius:8px;font-size:14.5px;font-weight:600;line-height:1.3;color:var(--t)!important}.ibn-d a:hover,.ibn-d a:focus{background:var(--p)}.ibn-d a.on{color:var(--a)!important}.ibn-d small{color:var(--s);font-size:12px;font-weight:400;white-space:nowrap}' +
    '@media(hover:hover) and (min-width:900px){.ibn-g:hover .ibn-d,.ibn-g:focus-within .ibn-d{display:block}.shut .ibn-d{display:none!important}}' +
    '.ibn a:focus-visible{outline:2px solid var(--a);outline-offset:-2px}' +
    '@media(max-width:1100px){.ibn-g>a svg{display:none}.ibn-g>a{font-size:14px}}' +
    '@media(max-width:899px){.ibn-i{grid-template-columns:1fr 1fr 1.16fr 1.06fr;gap:5px;padding:7px 10px 8px}.ibn-g>a{height:40px;font-size:13px;letter-spacing:-.06em;border-color:color-mix(in srgb,var(--a) 42%,var(--b));background:color-mix(in srgb,var(--a) 11%,var(--b));color:color-mix(in srgb,var(--a) 62%,var(--t))!important;border-radius:9px}.ibn-g>a.on{background:color-mix(in srgb,var(--a) 28%,var(--b))}}' +
    '@media(max-width:374px){.ibn-i{padding-left:7px;padding-right:7px;gap:4px}.ibn-g>a{font-size:12.5px;letter-spacing:-.075em}}' +
    '.ibn button,.ibn input{font:inherit;color:inherit;margin:0;letter-spacing:inherit}.ibn{font-size:14.5px;font-weight:400}' +
    '.tp{background:#0f1419;border-bottom:1px solid transparent}.w .tp{background:#fff}.ti{max-width:1280px;height:64px;margin:0 auto;padding:0 20px;display:flex;align-items:center;gap:12px}' +
    '.br{display:inline-flex;align-items:center;gap:9px;flex:none;white-space:nowrap}.br svg{width:30px;height:30px;display:block}.br b{font-size:16.5px;font-weight:800;color:var(--t);letter-spacing:-.03em}.br span{font-size:12px;font-weight:600;color:#64748b;letter-spacing:0;margin-left:-2px}' +
    '.fr{position:relative;flex:none}.ibn .fr>button{display:flex;align-items:center;justify-content:center;gap:7px;width:158px;height:36px;padding:0;border-radius:99px;border:1px solid rgba(52,211,153,.36);background:rgba(16,185,129,.14);color:#34d399;font-size:12px;font-weight:700;letter-spacing:-.01em;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:pointer}.fr i{width:7px;height:7px;border-radius:50%;background:currentColor}.ibn.w .fr>button{color:#047857}.ibn .fr.late>button{color:#f5b54a;border-color:rgba(245,181,74,.4);background:rgba(245,181,74,.13)}.ibn.w .fr.late>button{color:#a65300}' +
    '.pp{display:none;position:absolute;top:100%;margin-top:6px;right:0;z-index:80;background:var(--b);border:1px solid var(--l);border-radius:12px;padding:12px 14px;box-shadow:0 14px 34px rgba(0,0,0,.28);font-size:13.5px;line-height:1.7;color:var(--t);white-space:nowrap}.fr .pp{left:0;right:auto}.open>.pp{display:block}.pp p{margin:0;display:flex;justify-content:space-between;gap:22px}.pp p span{color:var(--s)}.pp label{display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer}.pp b{font-weight:700}' +
    '.rt{margin-left:auto;display:flex;align-items:center;gap:8px;flex:none}.se{position:relative}.se svg{position:absolute;left:10px;top:9px;width:15px;height:15px;color:var(--s);pointer-events:none}.ibn .se input{width:228px;height:34px;border-radius:9px;border:1px solid #44556c;background:#161d26;color:var(--t);padding:0 10px 0 32px;font-size:13px;outline:0;-webkit-appearance:none;appearance:none}.se input::placeholder{color:var(--s);opacity:1}.ibn .se input:focus{border-color:#7fa7d8}.ibn.w .se input{background:#f4f6fa;border-color:#c5cfdd}' +
    '.sr{width:360px;padding:6px;white-space:normal}.ibn .sr a{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:40px;padding:6px 10px;border-radius:8px;font-size:14px;font-weight:600;line-height:1.35;color:var(--t)!important}.sr a:hover,.sr a:focus,.sr a.k{background:var(--p)}.sr small{flex:none;font-size:12px;color:var(--s)}.sr div{padding:12px;color:var(--s)}' +
    '.ibn .bt{height:36px;min-width:38px;padding:0 13px;border-radius:10px;border:1px solid #44556c;background:#1e2733;color:var(--t);font-size:13px;font-weight:700;white-space:nowrap;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}.ibn .bt:hover{border-color:#7d90ab}.ibn.w .bt{background:#f4f6fa;border-color:#c5cfdd}#th{width:62px}.bt svg{width:16px;height:16px}.mo{display:none!important}.st{position:relative}.ibn button:focus-visible{outline:2px solid #7fa7d8;outline-offset:1px}' +
    '.ts{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#f1f5f9;color:#14181f;font-size:14px;font-weight:700;padding:11px 18px;border-radius:99px;box-shadow:0 8px 24px rgba(0,0,0,.35);z-index:99;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}.ts.on{opacity:1}' +
    '@media(max-width:1020px){.br span{display:none}.ibn .se input{width:170px}}' +
    '@media(max-width:899px){.ti{height:50px;padding:0 10px;gap:8px}.br{gap:7px}.br svg{width:28px;height:28px}.br b{font-size:15px}.fr,.pc{display:none!important}.mo{display:inline-flex!important}.rt{gap:6px}.ibn .bt{height:36px;min-width:40px;padding:0 9px}#th{width:54px}.se{display:none}.se.show{display:block;position:absolute;left:0;right:0;top:0;height:50px;padding:5px 10px;background:var(--b);z-index:90}.se.show input{width:100%!important;height:40px!important;font-size:16px!important}.se.show>svg{left:20px;top:18px}.sr{left:10px;right:10px;width:auto;margin-top:0}}';
  SH.appendChild(css); SH.appendChild(BOX);
  var S = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var LENS = '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>';
  var top = document.createElement('div'); top.className = 'tp';
  top.innerHTML = '<div class="ti"><a class="br" href="/" data-tab="tab-temp" aria-label="투자데이터허브 홈"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0284c7"/><stop offset="1" stop-color="#10b981"/></linearGradient></defs><rect width="100" height="100" rx="22" fill="url(#g)"/><path d="M15 71 36.5 48 52.5 61 83.5 24M63.5 24H83.5V44" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg><b>투자데이터허브</b><span>by InvestingBaby</span></a>' +
    '<div class="fr" id="fr"><button type="button" aria-expanded="false"><i></i><span id="ft">갱신 시각 확인 중</span></button><div class="pp" id="fp"></div></div>' +
    '<div class="rt"><div class="se" id="se">' + S(LENS) + '<input id="q" type="search" placeholder="지표 · 계산기 · 용어 검색" autocomplete="off" aria-label="사이트 검색"><div class="pp sr" id="sr"></div></div>' +
    '<button class="bt mo" id="so" type="button" aria-label="검색">' + S(LENS) + '</button><button class="bt" id="th" type="button" aria-label="밝은 화면과 어두운 화면 바꾸기">라이트</button>' +
    '<div class="st pc" id="st"><button class="bt" type="button" aria-expanded="false">설정</button><div class="pp"><b>상승·하락 색</b><label><input type="radio" name="cv" value="kr">상승 빨강 · 하락 파랑</label><label><input type="radio" name="cv" value="us">상승 초록 · 하락 빨강</label></div></div>' +
    '<button class="bt pc" id="rf" type="button" aria-label="새로고침" title="새로고침">' + S('<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 4v7h-7"/>') + '</button><button class="bt" id="sh" type="button" aria-label="이 페이지 공유"><span class="pc">공유</span><span class="mo">' + S('<path d="M12 15V4"/><path d="m8 7 4-4 4 4"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>') + '</span></button></div></div><div class="ts" id="ts" role="status"></div>';
  BOX.appendChild(top);
  var $ = function (i) { return SH.getElementById(i); };
  function toast(x) { var t = $('ts'); t.textContent = x; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 1900); }
  function old(id) { return home ? document.getElementById(id) : null; }

  // 갱신 시각: 데이터 파일 앞부분만 읽음. 지난 값은 바로 보여 주어 페이지를 옮겨도 비지 않게
  function fresh(m) {
    var a = /(\d{4})-(\d\d)-(\d\d)[ T](\d\d:\d\d)/.exec(m.u || ''); if (!a) return;
    var n = Date.parse(m.n || ''), late = n && Date.now() - n > 18e5, h = n ? Math.max(0, Math.ceil((n - Date.now()) / 6e4)) : 0;
    $('ft').textContent = a[2] + '/' + a[3] + ' ' + a[4] + (late ? ' 갱신 지연' : ' KST 갱신');
    $('fr').classList.toggle('late', !!late);
    $('fp').innerHTML = [['미국장 마감일', m.d || '-'], ['마지막 갱신', a[2] + '/' + a[3] + ' ' + a[4]], ['갱신 주기', '화~토 07:30 KST'], ['다음 갱신', late ? '늦어지는 중' : n ? Math.floor(h / 60) + '시간 ' + h % 60 + '분 뒤' : '-']].map(function (x) { return '<p><span>' + x[0] + '</span><b>' + x[1] + '</b></p>'; }).join('');
  }
  try { fresh(JSON.parse(get('ib_fresh_v1')) || {}); } catch (e) {}
  function load() {
    if (!window.fetch || !window.TextDecoder) return;
    fetch('/data/market_data.json?t=' + Math.floor(Date.now() / 6e5)).then(function (r) {
      if (!r.ok || !r.body) return; var rd = r.body.getReader(), d = new TextDecoder(), x = '';
      return (function go() { return rd.read().then(function (c) {
        x += c.value ? d.decode(c.value, { stream: true }) : ''; var p = function (k) { var q = new RegExp('"' + k + '"\\s*:\\s*"([^"]+)"').exec(x); return q && q[1]; };
        if (p('latest_date') || c.done || x.length > 2e4) { rd.cancel().catch(function () {}); var m = { u: p('updated_at_kst'), n: p('next_update_iso'), d: p('latest_date') }; if (m.u) { put('ib_fresh_v1', JSON.stringify(m)); fresh(m); } return; }
        return go();
      }); })();
    }).catch(function () {});
  }

  // 바탕색, 설정, 새로고침, 공유
  $('th').addEventListener('click', function () {
    var t = theme() === 'light' ? 'dark' : 'light', o = old('btnTheme');
    if (o) o.click();
    put('ndx_theme_v2', t); apply();
    try { document.dispatchEvent(new CustomEvent('ib-theme', { detail: t })); window.dispatchEvent(new Event('resize')); } catch (e) {}
  });
  function pop(id) { var b = $(id), n = b.firstElementChild; n.addEventListener('click', function () { var o = !b.classList.contains('open'); shut(); b.classList.toggle('open', o); n.setAttribute('aria-expanded', o); }); }
  function shut() { ['fr', 'st', 'se'].forEach(function (i) { $(i).classList.remove('open', 'show'); }); }
  pop('fr'); pop('st');
  Array.prototype.forEach.call(SH.querySelectorAll('[name=cv]'), function (r) {
    r.checked = r.value === (get('ndx_color_conv') || 'kr');
    r.addEventListener('change', function () { put('ndx_color_conv', r.value); var o = home && document.querySelector('input[name=conv][value=' + r.value + ']'); if (o) o.click(); });
  });
  $('rf').addEventListener('click', function () { var o = old('btnRefresh'); if (o) { o.click(); load(); toast('최신 데이터로 바꿨어요'); } else location.reload(); });
  $('sh').addEventListener('click', function () {
    var u = location.href.split('#')[0];
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { navigator.share({ title: document.title, url: u }).catch(function () {}); return; }
    var no = function () { var i = document.createElement('textarea'); i.value = u; i.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(i); i.select(); try { document.execCommand('copy'); toast('주소를 복사했어요'); } catch (e) { toast('주소창의 주소를 복사해 주세요'); } i.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function () { toast('주소를 복사했어요'); }, no); else no();
  });

  // 검색
  var Q = $('q'), hit = -1;
  var _sLoading = false, _sQ = [];
  function list(cb) {
    if (window.__ibSearch) return cb();
    _sQ.push(cb);
    if (_sLoading) return;
    _sLoading = true;
    var x = document.createElement('script');
    x.src = '/assets/ib_search.js?v=20261226g';
    x.onload = function () { _sLoading = false; var q = _sQ.splice(0); q.forEach(function (fn) { fn(); }); };
    x.onerror = function () { _sLoading = false; _sQ.length = 0; };
    document.head.appendChild(x);
  }
  function look() {
    list(function () {
      var w = Q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), A = window.__ibSearch || [];
      var r = w.length ? A.map(function (x) { var n = x[0].toLowerCase(), z = n + ' ' + (x[1] + ' ' + x[2]).toLowerCase(), sc = 0; for (var i = 0; i < w.length; i++) { if (z.indexOf(w[i]) < 0) return null; sc += n.indexOf(w[i]) === 0 ? 3 : n.indexOf(w[i]) > 0 ? 2 : 0; } return [sc, x]; }).filter(Boolean).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 8).map(function (x) { return x[1]; }) : A.slice(0, 6);
      hit = -1; $('se').classList.add('show', 'open');
      $('sr').innerHTML = r.length ? r.map(function (x) { return link(x[3], x[4], '<span>' + x[0] + '</span><small>' + x[1] + '</small>'); }).join('') : '<div>찾는 말이 없어요. 짧은 낱말로 찾아보세요.</div>';
    });
  }
  var _sT = null;
  function lookDebounced() {
    $('se').classList.add('show', 'open');
    clearTimeout(_sT);
    _sT = setTimeout(look, 120);
  }
  Q.addEventListener('focus', look);
  Q.addEventListener('input', lookDebounced);
  Q.addEventListener('compositionend', look);
  Q.addEventListener('keydown', function (e) {
    e.stopPropagation(); var a = $('sr').querySelectorAll('a');
    if (e.key === 'Escape') { shut(); Q.blur(); }
    else if (e.key === 'Enter') { var g = a[Math.max(0, hit)]; if (g) g.click(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!a.length) return; hit = (hit + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; Array.prototype.forEach.call(a, function (x, i) { x.classList.toggle('k', i === hit); }); }
  });
  function openSearch() { shut(); $('se').classList.add('show'); Q.focus(); }
  $('so').addEventListener('click', openSearch);
  document.addEventListener('click', function (e) {
    if (!e.isTrusted) return;
    var p = e.composedPath ? e.composedPath() : [];
    if (p.indexOf($('fr')) < 0 && p.indexOf($('st')) < 0 && p.indexOf($('se')) < 0 && p.indexOf($('so')) < 0) shut();
    var m = e.target.closest && e.target.closest('[data-mob-action="search"]'); if (m) { scrollTo(0, 0); openSearch(); }
  });

  var nav = document.createElement('nav');
  nav.setAttribute('aria-label', '주요 메뉴');
  function link(u, tab, x) { return '<a href="' + u + '"' + (tab ? ' data-tab="' + tab + '"' : '') + '>' + x + '</a>'; }
  nav.innerHTML = '<div class="ibn-i">' + G.map(function (g) {
    return '<div class="ibn-g" style="--cd:' + g.c[0] + ';--cl:' + g.c[1] + '">' + link(g.u, g.tab, '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + g.svg + '</svg><span>' + g.t + '</span>') +
      '<div class="ibn-d"><div>' + g.m.map(function (m) { return link(m[2], m[3], '<span>' + m[0] + '</span>' + (m[1] ? '<small>' + m[1] + '</small>' : '')); }).join('') + '</div></div></div>';
  }).join('') + '</div>';
  BOX.appendChild(nav);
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
  BOX.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    try { (window.ibTrack || function () {})('nav3', { to: a.textContent }); } catch (x) {}
    var t = a.getAttribute('data-tab');
    if (home && t && document.getElementById(t) && window.switchTab) {
      e.preventDefault();
      nav.classList.add('shut'); setTimeout(function () { nav.classList.remove('shut'); }, 400); a.blur(); shut(); Q.value = '';
      window.switchTab(t, true, true);
      try { var q = new URL(location.href); if (q.searchParams.get('tab') !== t) { q.searchParams.set('tab', t); history.replaceState({ tab: t }, '', q); } } catch (x) {}
      draw(); window.scrollTo(0, 0);
    }
  });

  function pad() { // 본문에 여백이 있는 페이지에서도 화면 끝까지
    var b = document.body, c = getComputedStyle(b), r;
    H.style.cssText = 'all:initial!important;display:block!important;position:relative!important;z-index:90!important;margin:-' + c.paddingTop + ' -' + c.paddingRight + ' ' + c.paddingTop + ' -' + c.paddingLeft + '!important';
    r = H.getBoundingClientRect(); // 본문이 가운데 정렬이거나 폭이 좁은 페이지
    if (Math.abs(r.left + scrollX) > 6 || Math.abs(r.width - R.clientWidth) > 8) H.style.cssText = 'all:initial!important;display:block!important;position:absolute!important;z-index:90!important;top:0!important;left:0!important;width:100%!important';
  }
  function place() {
    if (H.parentNode || !document.body) return;
    document.body.insertBefore(H, document.body.firstChild);
    pad(); draw();
  }
  apply(); place();
  function later() {
    place(); pad(); apply(); cur = null; draw(); load();
    new MutationObserver(function () { var n = ONLY || theme(); if (R.classList.contains('light') !== (n === 'light') || R.getAttribute('data-theme') !== n) apply(); }).observe(R, { attributes: true, attributeFilter: ['class', 'data-theme'] });
    if (home) new MutationObserver(function () { draw(); }).observe(document.getElementById('main') || document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later); else later();
  window.addEventListener('load', function () { apply(); pad(); cur = null; draw(); });
  window.addEventListener('resize', pad);
  window.addEventListener('storage', function (e) { if (e.key === 'ndx_theme_v2') apply(); });
})();

/* 2027-01-01 입력 상한: 너무 큰 값으로 ∞·NaN·e+ 가 나오지 않게 한다 */
(function(){
  if(window.__ibLimit)return; window.__ibLimit=1;
  var def=new WeakMap(), timer=new WeakMap();
  function isNum(el){return el&&el.tagName==='INPUT'&&(el.type==='number'||/^(numeric|decimal)$/.test(el.inputMode||''));}
  function context(el){
    var s=(el.getAttribute('aria-label')||'')+' '+((el.labels&&el.labels[0]&&el.labels[0].textContent)||''),p=el.parentElement;
    for(var i=0;i<2&&p;i++,p=p.parentElement){ if(p.querySelectorAll('input,select').length>1)break; s+=' '+p.textContent; }
    return s.replace(/\s+/g,' ').slice(0,80)+' '+el.id;
  }
  function limit(el){
    var m=parseFloat(el.getAttribute('max')); if(isFinite(m)&&m<1e11)return m; /* 1e11은 자동으로 붙은 값이라 무시 */
    var c=context(el), d=Math.abs(parseFloat(String(def.has(el)?def.get(el):el.defaultValue).replace(/,/g,'')))||0;
    if(d>=1900&&d<=2100&&/연도|년도|출생/.test(c))return 2100;
    if(/EPS|PER|PEG|배수|달러|\$/i.test(c))return Math.max(1e6,d*100);
    if(/원|금액|자산|소득|연봉|월급|가격|시드|투자금|보증금|대출/.test(c)&&!/%|\(년\)|기간|나이/.test(c))return d>=100000?1e11:Math.max(1e7,d*100);
    if(/%|금리|수익률|이율|상승률|성장률|배당률|비율|rate|pct/i.test(c))return Math.max(300,d*10);
    if(/개월|month/i.test(c))return Math.max(1200,d);
    if(/년|나이|세\)|만 ?\d*세|기간|year|age/i.test(c)&&d<=120)return 100;
    return Math.max(1e7,d*1000);
  }
  function note(el,text){
    var id='ib-limit-note', n=el.__ibNote;
    if(!n){n=document.createElement('div');n.className=id;n.setAttribute('role','status');
      n.style.cssText='font-size:12px;line-height:1.4;color:#d97706;margin:4px 0 0;width:100%';
      var host=el.parentElement&&getComputedStyle(el.parentElement).display.indexOf('flex')>=0?el.parentElement:el;
      host.insertAdjacentElement('afterend',n);el.__ibNote=n;}
    n.textContent=text;n.hidden=false;clearTimeout(timer.get(el));timer.set(el,setTimeout(function(){n.hidden=true;},4000));
  }
  function check(e){
    var el=e.target; if(!isNum(el))return;
    var raw=String(el.value).replace(/,/g,''); if(raw==='')return;
    var v=Number(raw); if(isNaN(v))return;
    var max=limit(el), min=parseFloat(el.getAttribute('min'));
    if(Math.abs(v)>max){el.value=String(v<0?-max:max);note(el,'최대 '+max.toLocaleString('ko-KR')+'까지 계산해요');}
    else if(v<0&&e.type==='change'&&!(min<0)&&!/%|수익률|상승률|성장률|등락|손익/.test(context(el))){el.value='0';note(el,'0 이상으로 입력해 주세요');}
  }
  document.addEventListener('focusin',function(e){var el=e.target;if(isNum(el)&&!def.has(el))def.set(el,el.value);},true);
  document.addEventListener('input',check,true);
  document.addEventListener('change',check,true);
})();
