// 재테크베이비 투자 허브 v5 수익화·분석·뉴스레터 설정
// 도메인 구매 후 customDomain만 변경하면 sitemap/공유/애드센스가 즉시 전환됩니다.
window.IB_MONETIZE = {
  brand: "재테크베이비",
  blogUrl: "https://blog.naver.com/investingbaby",
  youtubeUrl: "https://www.youtube.com/@investingbaby",
  clipUrl: "https://clip.naver.com/@investingbaby",
  xUrl: "https://x.com/investingbaby",
  customDomain: "https://investingbaby.com", // 예: "https://investingbaby.kr" (도메인 연결 후 입력)
  ga4: {
    enabled: true,
    measurementId: "G-LLL58NH3H5"
  },
  adsense: {
    enabled: false, // 커스텀 도메인 연결 + 애드센스 승인 후 true로 변경
    client: "ca-pub-XXXXXXXXXXXXXXXX",
    slots: {
      top: "1111111111",
      inContent: "2222222222",
      footer: "3333333333"
    }
  },
  newsletter: {
    title: "월요일 아침 나스닥 온도계 레터",
    subtitle: "매주 월요일 오전 07:30 · 공포탐욕·200일선·서학개미 TOP10을 1분 요약으로 받아보세요.",
    formAction: "", // 스티비(Stibee) 또는 메일리(Mailiy) 구독 폼 URL 입력 시 자동 연동
    provider: "stibee"
  },
  coupangBanner: {
    enabled: true,
    id: 1069414,
    template: "carousel",
    trackingCode: "AF3424710",
    width: 680,
    height: 140,
    tsource: "",
    notice: "이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
  },
  affiliates: {
    tradingview: {
      name: "TradingView 실시간 차트",
      badge: "공식 파트너 제휴",
      desc: "나스닥100 일목균형표·매물대·알림을 실시간으로 확인해 보세요. (제휴 링크를 통해 가입 시 운영자에게 소정의 수수료가 지급될 수 있습니다)",
      url: "https://kr.tradingview.com/pricing/",
      cta: "TradingView 무료로 시작하기 →"
    },
    seekingalpha: {
      name: "Seeking Alpha 퀀트 리서치",
      badge: "글로벌 리서치 제휴",
      desc: "미국 개별주 밸류에이션·배당 안전도·월가 실적 컨센서스를 한눈에 비교할 수 있습니다.",
      url: "https://seekingalpha.com/",
      cta: "Seeking Alpha 살펴보기 →"
    },
    books_tax: {
      name: "직장인 미국주식 절세 · 자산배분 추천 도서",
      badge: "쿠팡 파트너스",
      desc: "ISA·연금저축·해외주식 양도세 전략을 체계적으로 정리한 베스트셀러 모음입니다. (쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 제공받습니다)",
      url: "https://link.coupang.com/a/jB9Z64767M",
      cta: "추천 도서 목록 보기 →"
    },
    digital_sheet: {
      name: "ISA · 연금저축 · 해외직투 절세 엑셀 시트 (출시 예정)",
      badge: "비자문 계산 도구",
      desc: "종목 추천이 아닌 순수 계산 자동화 템플릿입니다. 뉴스레터 구독 시 얼리버드 알림을 드립니다.",
      url: "#newsletterBox",
      cta: "출시 알림 받기 →"
    }
  }
};

window.ibTrack = function(eventName, params) {
  try {
    if (window.gtag && window.IB_MONETIZE?.ga4?.enabled) {
      window.gtag('event', eventName, params || {});
    }
  } catch (_e) {}
};

// 모든 페이지(홈 + 계산기 6종 + 링크 허브) 자동 GA4 로더 (중복 실행 방지)
(function() {
  try {
    if (window.__ibGa4Booted) return;
    var g = window.IB_MONETIZE && window.IB_MONETIZE.ga4;
    var id = (g && g.enabled && g.measurementId) ? String(g.measurementId).trim() : "";
    if (!id || !id.startsWith("G-") || id.indexOf("XXXX") !== -1) return;
    window.__ibGa4Booted = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    (document.head || document.documentElement).appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  } catch (_e) {}
})();

// 쿠팡 파트너스 다이나믹 배너 자동 마운트 (홈 + 계산기 6종 하단, 모바일 반응형 + document.write 안전 격리)
(function() {
  try {
    if (window.__ibCoupangBannerBooted) return;
    var cb = window.IB_MONETIZE && window.IB_MONETIZE.coupangBanner;
    if (!cb || !cb.enabled || !cb.id || !cb.trackingCode) return;
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1) return;
    window.__ibCoupangBannerBooted = true;

    function mountCoupangBanner() {
      if (document.getElementById("ibCoupangDynamicWrap")) return;
      var footer = document.querySelector("footer");
      if (!footer || !footer.parentNode) return;

      var wrap = document.createElement("section");
      wrap.id = "ibCoupangDynamicWrap";
      wrap.setAttribute("aria-label", "추천 상품 배너");
      wrap.style.cssText = "max-width:740px;margin:28px auto 12px;padding:16px 14px 12px;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;text-align:center;box-sizing:border-box;overflow:hidden;";

      var availW = Math.min(Number(cb.width) || 680, Math.max(300, Math.floor((window.innerWidth || 720) - 56)));
      var h = Number(cb.height) || 140;

      var iframe = document.createElement("iframe");
      iframe.title = "쿠팡 파트너스 추천 상품";
      iframe.width = String(availW);
      iframe.height = String(h);
      iframe.frameBorder = "0";
      iframe.scrolling = "no";
      iframe.loading = "lazy";
      iframe.style.cssText = "border:0;max-width:100%;display:block;margin:0 auto;overflow:hidden;";

      var cfgJson = JSON.stringify({
        id: cb.id,
        template: cb.template || "carousel",
        trackingCode: cb.trackingCode,
        width: String(availW),
        height: String(h),
        tsource: cb.tsource || ""
      });
      iframe.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center;align-items:center;}</style></head><body><script src="https://ads-partners.coupang.com/g.js"><\/script><script>new PartnersCoupang.G(' + cfgJson + ');<\/script></body></html>';

      var note = document.createElement("p");
      note.style.cssText = "margin:8px 0 0;font-size:11.5px;color:#64748b;line-height:1.45;";
      note.textContent = cb.notice || "이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

      wrap.appendChild(iframe);
      wrap.appendChild(note);
      footer.parentNode.insertBefore(wrap, footer);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountCoupangBanner);
    } else {
      mountCoupangBanner();
    }
  } catch (_e) {}
})();
