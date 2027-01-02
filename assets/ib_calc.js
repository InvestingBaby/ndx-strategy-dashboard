/* 재테크베이비 계산기 공통 틀 v1 (2027-01-01). 쪽마다 window.IBX 설정만 다르다. */
(function(){
  var C=window.IBX; if(!C||/[?&]embed=1/.test(location.search))return;
  function $(s,r){return (r||document).querySelector(s);}
  function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
  function start(){
    var main=$('main'), card=$('#txGain')?$('#txGain').closest('.card'):$('main input').closest('.card');
    if(!main||!card||card.classList.contains('ibx-calc'))return;
    document.documentElement.classList.add('ibx');
    var cols=el('div','ibx-cols'), left=el('div','ibx-in'), right=el('div','ibx-out');
    var hero=el('div','ibx-hero','<div class="k"></div><div class="v"></div><p class="ibx-mean" aria-live="polite"></p>');
    var gauge=el('div','ibx-gauge','<div class="bar"><i></i></div><div class="t"></div>');
    var tools=el('div','ibx-tools'), share=el('div','ibx-pop'), ab=el('div','ibx-pop'); share.hidden=ab.hidden=true;
    function toggle(label,pop){var b=el('button','ibx-btn',label);b.type='button';b.setAttribute('aria-expanded','false');b.onclick=function(){pop.hidden=!pop.hidden;b.setAttribute('aria-expanded',String(!pop.hidden));};tools.appendChild(b);}
    toggle('공유·저장',share); toggle('비교하기',ab);
    var help=el('button','ibx-btn','사용법 보기'); help.type='button'; help.onclick=function(){tour(true);}; tools.appendChild(help);
    var stop=$('.kpi-grid,.res-box',card);
    [].slice.call(card.children).some(function(c){ if(c===stop)return true; if(c.matches('h2'))return false; left.appendChild(c); return false; });
    right.appendChild(hero); right.appendChild(gauge);
    var kg=$('.kpi-grid,.res-box',card); if(kg)right.appendChild(kg);
    right.appendChild(tools); right.appendChild(share); right.appendChild(ab);
    cols.appendChild(left); cols.appendChild(right); card.classList.add('ibx-calc'); card.insertBefore(cols,card.firstChild);

    var guide=$('#ibx-guide');
    var more=el('section','ibx-more','<h2>더 보기</h2><div class="g"></div>');
    (C.more||[]).slice(0,3).forEach(function(m){var a=el('a',null,m[0]);a.href=m[1];if(/^http/.test(m[1])){a.target='_blank';a.rel='noopener';}$('.g',more).appendChild(a);});
    var after=card;
    if(guide){after.insertAdjacentElement('afterend',guide);after=guide;}
    after.insertAdjacentElement('afterend',more);

    /* 덧붙은 상자 정리: 기능 있는 것은 옮기고, 중복 안내는 접는다 */
    function tidy(){
      ['#ibSaveBar','#ibShareActionBar','#qwActionBar','#ibFavPinBtn'].forEach(function(s){var n=$(s);if(n&&n.parentElement!==share)share.appendChild(n);});
      [].forEach.call(card.querySelectorAll('button,a'),function(b){if(!share.contains(b)&&!tools.contains(b)&&/PNG|링크 복사/.test(b.textContent))share.appendChild(b);});
      var n=$('#ibScenarioAbBar'); if(n&&n.parentElement!==ab)ab.appendChild(n);
      [].forEach.call(document.querySelectorAll('#ibTrustUxBadge,.ib-answer,#ib3ChBridgeCard,#ibNextToolCard,#ib20BenchActionStrip,#ib-static-guide,.ib-funnel-v129,.ib-crosslink-box,.ib-seo-note,#qwRelated3,#verdictOut,main>.trust,main>.bc~p.lead,main>.v9-slot1-cta,main>.v9-rel-sec,#subAdSlot,#ibTrustBadge2026,#ibRoutineStrip,.ib-ux-quickbar,p.ib20-assume-line'),function(x){x.classList.add('ibx-hide');});
      [].forEach.call(main.children,function(x){ if(x!==card&&x!==guide&&x!==more&&x.matches('.card,.v9-faq-card,.ib-editorial-guide,.ib-p2-guide-faq,.ib-source-box,.foot-note'))x.classList.add('ibx-hide'); });
    }
    function bar(){var b=$('#ibStickyResultBar');if(b){var q=right.getBoundingClientRect();b.style.visibility=(q.top<innerHeight&&q.bottom>0)?'hidden':'';}}
    addEventListener('scroll',bar,{passive:true}); setInterval(bar,600);
    tidy(); new MutationObserver(tidy).observe(document.body,{childList:true,subtree:true});

    var lead=$('h1',main); if(lead&&C.what){lead.insertAdjacentElement('afterend',el('p','ibx-lead',C.what));}
    var last='';
    function paint(){
      var r=C.read(); if(!r)return; var key=JSON.stringify(r); if(key===last)return; last=key;
      $('.k',hero).textContent=r.label; $('.v',hero).textContent=r.value; $('.ibx-mean',hero).innerHTML=r.mean;
      var i=$('.bar i',gauge); i.style.width=Math.max(3,Math.min(100,r.pct*100))+'%';
      [].forEach.call(document.querySelectorAll('.ibx-out .kpi'),function(q){var v=q.querySelector('.kv,.v');q.style.display=v&&v.textContent.trim()===r.value?'none':'';});
      i.style.background={good:'#34d399',mid:'#fbbf24',warn:'#fb7185'}[r.level]; $('.t',gauge).textContent=r.gauge;
    }
    paint(); ['input','change','click'].forEach(function(t){document.addEventListener(t,function(){setTimeout(paint,60);});}); setInterval(paint,800);

    /* 어려운 말 */
    [].forEach.call(document.querySelectorAll('#ibx-guide [data-term]'),function(t){
      t.setAttribute('role','button');t.tabIndex=0;t.className='ibx-term';
      t.onclick=t.onkeydown=function(e){if(e.type==='keydown'&&e.key!=='Enter')return;var n=t.parentElement.querySelector('.ibx-tip');if(n){n.remove();return;}t.parentElement.appendChild(el('span','ibx-tip',t.textContent+': '+t.dataset.term));};
    });

    /* 시범과 3단계 안내 */
    var running=false;
    function tour(force){
      var KEY='ibx_tour_done'; if(running)return;
      try{if(!force&&localStorage.getItem(KEY))return;}catch(e){}
      running=true;
      var shade=el('div','ibx-shade','<div class="ibx-ring"></div>'), box=el('div','ibx-card'), ring=shade.firstChild, step=0, timers=[];
      box.setAttribute('role','dialog'); box.setAttribute('aria-label','사용법');
      document.body.appendChild(shade); document.body.appendChild(box);
      var demo=document.getElementById(C.demo.id), old=demo.value;
      function set(v){demo.value=v;demo.dispatchEvent(new Event('input',{bubbles:true}));demo.dispatchEvent(new Event('change',{bubbles:true}));setTimeout(paint,60);}
      var steps=[[left,C.steps[0]],[hero,C.steps[1]],[tools,C.steps[2]]];
      function place(t){var r=t.getBoundingClientRect();ring.style.cssText='left:'+(r.left-6)+'px;top:'+(r.top-6)+'px;width:'+(r.width+12)+'px;height:'+(r.height+12)+'px';}
      function end(){timers.forEach(clearTimeout);if(demo.value!==old)set(old);shade.remove();box.remove();running=false;try{localStorage.setItem(KEY,'1');}catch(e){}window.removeEventListener('scroll',move);}
      var cur=right; function move(){place(cur);} window.addEventListener('scroll',move,{passive:true});
      function show(t,text,next){
        cur=t; var r=t.getBoundingClientRect(); window.scrollTo(0,Math.max(0,r.top+window.pageYOffset-90)); place(t);
        box.innerHTML='<span></span><div><button type="button">건너뛰기</button><button type="button" class="go"></button></div>';
        box.firstChild.textContent=text; var b=box.querySelectorAll('button'); b[0].onclick=end; b[1].textContent=next; b[1].onclick=go;
      }
      function go(){ timers.forEach(clearTimeout); if(demo.value!==old)set(old); if(step>=steps.length){end();return;} var s=steps[step++]; show(s[0],step+'/3 · '+s[1],step===steps.length?'시작하기':'다음'); }
      /* 10초 남짓한 시범: 예시 값이 들어가고 결과가 바뀐다 */
      show(right,'먼저 구경해 보세요. '+C.demo.text,'직접 해보기');
      C.demo.values.forEach(function(v,i){timers.push(setTimeout(function(){set(v);},2000+i*3000));});
      timers.push(setTimeout(go,2000+C.demo.values.length*3000+1500));
    }
    if(!navigator.webdriver||window.IBX_TOUR)setTimeout(function(){tour(false);},700);
  }
  if(document.readyState==='complete')setTimeout(start,350);else window.addEventListener('load',function(){setTimeout(start,350);});
})();
