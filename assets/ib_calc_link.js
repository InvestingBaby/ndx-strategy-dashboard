/* 계산기 바로가기 공통 기능
 * 1) 주소에 든 값(?inp_sal=5000)으로 바로 계산  2) 제목 아래에 답 한 줄 고정
 * 3) 겹치는 버튼·홍보 묶음 숨김              4) ?embed=1 이면 계산기 카드만 표시
 */
(function () {
  'use strict';
  if (window.__ibCalcLink) return;
  window.__ibCalcLink = true;

  var qs = new URLSearchParams(location.search);
  var root = document.documentElement;
  var embed = qs.get('embed') === '1';

  var css =
    '.ib-ux-quickbar,#ibFavPinBtn,#ibTrustBadge2026,.ib20-assume-line,#ibViralShareBar,' +
    '#ib20BenchActionStrip .ib20-share-row,#ibResultPromoWrap,#ibSecondaryPromoWrap,#ibRoutineStrip,' +
    '#ibCoreSeoFaq261223,#ibStickyResultBar,.ib20-chip-row{display:none!important}' +
    'main h1{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}' +
    '.ib-answer{position:sticky;top:var(--ib-answer-top,0px);z-index:30;display:flex;align-items:baseline;' +
    'justify-content:space-between;gap:10px;margin:0 0 12px;padding:11px 14px;border-radius:12px;' +
    'background:#0f2a2b;border:1px solid rgba(94,234,212,.45);color:#e2e8f0}' +
    '.ib-answer span{font-size:13px;font-weight:600;line-height:1.35}' +
    '.ib-answer b{font-size:20px;font-weight:800;color:#5eead4;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    'html.ib-embed header,html.ib-embed footer,html.ib-embed .hdr,html.ib-embed .bc,html.ib-embed .lead,' +
    'html.ib-embed #ibGlobalDisclaimer,html.ib-embed #ibBrandFooterBadge,html.ib-embed .ib-embed-off{display:none!important}' +
    'html.ib-embed main{padding:8px!important}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* 주소의 값을 같은 id의 입력칸에 넣는다. 공통 스크립트가 먼저 넣었으면 그대로 둔다. */
  function prefill() {
    var n = 0;
    qs.forEach(function (v, k) {
      if (!/^[A-Za-z][\w-]{0,39}$/.test(k) || /^utm_|^embed$/.test(k)) return;
      var el = document.getElementById(k);
      if (!el || !/^(INPUT|SELECT)$/.test(el.tagName) || el.closest('header,nav,footer')) return;
      if (el.type === 'checkbox') {
        var on = v === '1' || v === 'true';
        if (el.checked === on) { n++; return; }
        el.checked = on;
      } else {
        if (el.type === 'number' && (v === '' || !isFinite(Number(v)))) return;
        if (el.tagName === 'SELECT' && ![].some.call(el.options, function (o) { return o.value === v; })) return;
        if (el.value === v) { n++; return; }
        el.value = v;
      }
      n++;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    return n;
  }

  function resultBox() {
    return document.querySelector('#kpiOut,#yeTaxOut,#txOut,#nyTaxOut');
  }

  function readAnswer() {
    var kv = document.querySelector('#kpiOut .kv');
    if (kv) {
      var kl = kv.parentNode.querySelector('.kl');
      return { l: kl ? kl.textContent.trim() : '계산 결과', v: kv.textContent.trim() };
    }
    var big = document.querySelector('#yeTaxOut,#txOut');
    return big ? { l: '예상 양도소득세 (22%)', v: big.textContent.trim() } : null;
  }

  function mountAnswer(linked) {
    var h1 = document.querySelector('main h1');
    var box = resultBox();
    if (!h1 || !box) return;
    var main = h1.closest('main');
    var inCard = h1.parentNode !== main;   /* 제목이 카드 안에 있으면 값이 들어온 방문에만 맨 위에 */
    if (inCard && !linked) return;
    var bar = document.createElement('div');
    bar.className = 'ib-answer';
    bar.setAttribute('role', 'status');
    var label = document.createElement('span');
    var value = document.createElement('b');
    bar.appendChild(label);
    bar.appendChild(value);
    if (inCard) main.insertBefore(bar, main.firstChild);
    else h1.insertAdjacentElement('afterend', bar);

    var hdr = document.querySelector('header');
    function place() {
      var sticky = hdr && !embed && getComputedStyle(hdr).position === 'sticky';
      root.style.setProperty('--ib-answer-top', (sticky ? hdr.offsetHeight + 4 : 0) + 'px');
    }
    place();
    window.addEventListener('load', place);
    window.addEventListener('resize', place);
    setTimeout(place, 1500);
    function sync() {
      var a = readAnswer();
      if (!a) return;
      if (label.textContent !== a.l) label.textContent = a.l;
      if (value.textContent !== a.v) value.textContent = a.v;
    }
    sync();
    new MutationObserver(sync).observe(box, { childList: true, subtree: true, characterData: true });
  }

  function enterEmbed() {
    var box = resultBox();
    var card = box && box.closest('.card,.ib-ux-calc-card');
    var main = document.querySelector('main');
    if (!card || !main) return;
    root.classList.add('ib-embed');
    var keep = card;
    while (keep.parentNode && keep.parentNode !== main) keep = keep.parentNode;
    function sweep() {
      [].forEach.call(main.children, function (c) {
        if (c !== keep && c.tagName !== 'H1' && !c.classList.contains('ib-answer')) c.classList.add('ib-embed-off');
      });
    }
    sweep();
    new MutationObserver(sweep).observe(main, { childList: true });
  }

  function start() {
    var filled = prefill();
    mountAnswer(filled > 0);
    if (embed) enterEmbed();
    if (filled && typeof window.gtag === 'function') {
      window.gtag('event', 'calc_linked_open', {
        page_path: location.pathname,
        campaign: qs.get('utm_campaign') || '(none)'
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
