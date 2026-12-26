/* 상단 탭 3개: 투자전략 · 투자정보 · 투자시뮬레이터 (2026-12-26)
 * 모든 페이지가 이 파일 하나를 씁니다. 메뉴를 바꿀 때는 아래 G만 고치세요.
 * 홈과 지표 페이지는 <script src="/assets/ib_nav.js">를 직접 넣고, 나머지는 monetize_config.js가 불러옵니다.
 */
(function () {
  'use strict';
  if (window.__ibNav3) return;
  var path = location.pathname.replace(/index\.html$/, '');
  if (/^\/(wall-st-|en\/|links\/)/.test(path) || /[?&]embed=/.test(location.search)) return;
  window.__ibNav3 = 1;
  // [이름, 주소, 홈 안의 화면 id]
  var G = [
    { t: '투자전략', m: [
      ['전략 대시보드', '/', 'tab-temp'], ['신호 기록', '/signal-record/'], ['전략 도구', '/?tab=tab-strategy', 'tab-strategy'],
      ['과거 백테스트', '/?tab=tab-bt', 'tab-bt'], ['포트폴리오', '/?tab=tab-pf', 'tab-pf']] },
    { t: '투자정보', m: [
      ['추세·밸류', '/?tab=tab-macro', 'tab-macro'], ['공포탐욕', '/fear-greed/'], ['지금 비싼가', '/valuation-band/'], ['200일선', '/nasdaq-200ma/'],
      ['하락 폭', '/nasdaq-backtest/'], ['기술적 차트', '/?tab=tab-chart', 'tab-chart'], ['ETF 비교', '/?tab=tab-etf', 'tab-etf'],
      ['미국주식·배당', '/?tab=tab-hub-us', 'tab-hub-us'], ['투자 대가 13F', '/guru-portfolio/'], ['경제 일정', '/?tab=tab-events', 'tab-events'], ['지표 설명', '/indicator-guide/']] },
    { t: '투자시뮬레이터', m: [
      ['전체 보기', '/?tab=tab-hub-budget', 'tab-hub-budget'], ['월급·세금', '/?tab=tab-hub-tax', 'tab-hub-tax'], ['대출·부동산', '/?tab=tab-hub-loan', 'tab-hub-loan'],
      ['배당', '/?tab=tab-div', 'tab-div'], ['양도세', '/?tab=tab-tax', 'tab-tax'], ['ISA·은퇴·환율', '/?tab=tab-worker', 'tab-worker'],
      ['투자 게임', '/?tab=tab-hub-game', 'tab-hub-game'], ['계산기 찾기', '/calculators/']] }
  ];
  var INFO = /^\/(ticker|etf-compare|etf-overlap|econ-calendar|dividend-calendar|ai-semi-2027|guru|indicator-guide|seohak-temp|fear-greed|valuation-band|nasdaq-200ma|nasdaq-backtest)/;
  var PLAN = /^\/(strategy|signal-record|monte-carlo-stock|dip-buying-backtest|rebalancing-backtest|momentum-ma-backtest|kelly-position-size|portfolio-b|crash-test)/;
  var home = path === '/';

  var css = document.createElement('style');
  css.textContent = 'nav.v9-nav-bar,.ibp-h nav,#ibMobMenuBtn{display:none!important}' +
    '.ibn{--t:#f1f5f9;--m:#a3b1c6;--l:#26344f;--a:#5b8cff;--b:#0b1120;--h:#18233a;display:block;width:100%;background:var(--b);border-bottom:1px solid var(--l);color:var(--t);font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;letter-spacing:-.03em;box-sizing:border-box;margin:0;padding:0;line-height:1.2;text-align:left;clear:both;flex:none}' +
    '.ibn.w{--t:#14181f;--m:#5a6472;--l:#dbe3ee;--a:#1f4fd8;--b:#fff;--h:#eef2f8}' +
    '.ibn *{box-sizing:border-box}.ibn-i{max-width:1080px;margin:0 auto;padding:0 12px}' +
    '.ibn-t{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '.ibn a{color:var(--m)!important;text-decoration:none!important;background:none!important;-webkit-tap-highlight-color:transparent}' +
    '.ibn-t a{display:flex;align-items:center;justify-content:center;height:46px;font-size:17px;font-weight:700;white-space:nowrap;border-bottom:3px solid transparent}' +
    '.ibn-t a.on{color:var(--t)!important;font-weight:800;border-bottom-color:var(--a)}' +
    '.ibn-s{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;border-top:1px solid var(--l);margin:0 -12px;padding:0 6px;position:relative}.ibn-s::-webkit-scrollbar{display:none}' +
    '.ibn-s a{flex:none;display:flex;align-items:center;height:40px;padding:0 10px;font-size:14.5px;font-weight:500;white-space:nowrap}.ibn-s a.on{color:var(--a)!important;font-weight:800}' +
    '.ibn a:hover{color:var(--t)!important}.ibn a:focus-visible{outline:2px solid var(--a);outline-offset:-3px;border-radius:6px}' +
    '@media(min-width:760px){.ibn-t{display:flex;gap:8px}.ibn-t a{padding:0 20px;font-size:18px;height:50px}.ibn-t a:first-child{margin-left:-8px}.ibn-s{margin:0;padding:0}.ibn-s a:first-child{padding-left:12px}}' +
    '@media(max-width:360px){.ibn-t a{font-size:16px}}';
  (document.head || document.documentElement).appendChild(css);

  var nav = document.createElement('nav');
  nav.className = 'ibn'; nav.id = 'ibNav'; nav.setAttribute('aria-label', '주요 메뉴');
  nav.innerHTML = '<div class="ibn-i"><div class="ibn-t"></div><div class="ibn-s"></div></div>';
  var top = nav.firstChild.firstChild, sub = nav.firstChild.lastChild, cur = null;

  function link(x, on) { return '<a href="' + x[1] + '"' + (x[2] ? ' data-tab="' + x[2] + '"' : '') + (on ? ' class="on" aria-current="page"' : '') + '>' + x[0] + '</a>'; }
  function find() {
    var tab = null, i, j, p = path;
    if (home) {
      var el = document.querySelector('.tab-pane.active'); tab = el && el.id;
      if (!tab || tab === 'tab-temp') { var q = new URLSearchParams(location.search).get('tab'); tab = !document.body || document.readyState === 'loading' ? q || 'tab-temp' : tab || 'tab-temp'; }
    }
    for (i = 0; i < 3; i++) for (j = 0; j < G[i].m.length; j++) if (tab ? G[i].m[j][2] === tab : G[i].m[j][1] === p) return [i, j];
    if (tab) return [2, 0];
    return [PLAN.test(p) ? 0 : INFO.test(p) ? 1 : 2, -1];
  }
  function draw(at) {
    at = at || find(); var k = at.join(); if (k === cur) return; cur = k;
    top.innerHTML = G.map(function (g, i) { return link([g.t, g.m[0][1], g.m[0][2]], i === at[0]); }).join('');
    sub.innerHTML = G[at[0]].m.map(function (x, j) { return link(x, j === at[1]); }).join('');
    var on = sub.querySelector('.on'); sub.scrollLeft = on && sub.clientWidth ? Math.max(0, on.offsetLeft - sub.clientWidth / 2 + on.offsetWidth / 2) : 0;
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
      if (window.ibDashClose) window.ibDashClose();
      window.switchTab(t, true, true); draw(); window.scrollTo(0, 0);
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
