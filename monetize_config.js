// 재테크베이비 투자 허브 v5 수익화·분석·뉴스레터 설정
// 도메인 구매 후 customDomain만 변경하면 sitemap/공유/애드센스가 즉시 전환됩니다.
window.IB_MONETIZE = {
  brand: "재테크베이비",
  blogUrl: "https://blog.naver.com/investingbaby",
  youtubeUrl: "https://www.youtube.com/@investingbaby",
  clipUrl: "https://clip.naver.com/@investingbaby",
  xUrl: "https://x.com/investingbaby",
  blogRssUrl: "https://rss.blog.naver.com/investingbaby.xml",
  youtubeShortsUrl: "https://www.youtube.com/@investingbaby/shorts",
  latestBlogFallback: [
    { date: "2026.12.19", tag: "NVDA", cat: "미국 개별주", title: "엔비디아(NVDA) 주가 전망 · 밸류에이션 & 200일선 핵심 체크", url: "https://blog.naver.com/investingbaby", accent: "#22c55e", metric: "200MA" },
    { date: "2026.12.19", tag: "AMD", cat: "AI 반도체", title: "AMD 실적·AI 가속기 점유율 분석 및 분할 접근 구간 정리", url: "https://blog.naver.com/investingbaby", accent: "#60a5fa", metric: "PER" },
    { date: "2026.12.19", tag: "AAPL", cat: "빅테크", title: "애플(AAPL) 현금흐름·자사주 매입과 현 주가 위치 점검", url: "https://blog.naver.com/investingbaby", accent: "#a78bfa", metric: "FCF" },
    { date: "2026.12.18", tag: "MU", cat: "메모리", title: "마이크론(MU) HBM 사이클 체크 · 지금 사도 될까?", url: "https://blog.naver.com/investingbaby", accent: "#f59e0b", metric: "HBM" }
  ],
  latestShorts: [
    { ticker: "NVDA", title: "엔비디아 지금 사면 안 되는 1가지 조건", date: "12.19", stat: "-2.9% vs 200MA", accent: "#22c55e", videoId: "", url: "https://www.youtube.com/@investingbaby/shorts" },
    { ticker: "AMD", title: "AMD 30초 핵심 지표 & 무효화 라인", date: "12.19", stat: "AI GPU 체크", accent: "#60a5fa", videoId: "", url: "https://www.youtube.com/@investingbaby/shorts" },
    { ticker: "AAPL", title: "애플 조정장 분할매수 기준선 30초 요약", date: "12.19", stat: "8단계 -2구간", accent: "#a78bfa", videoId: "", url: "https://www.youtube.com/@investingbaby/shorts" }
  ],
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

// 쿠팡 파트너스 다이나믹 배너 자동 마운트 (공식 g.js container 옵션 직접 마운트 — 홈 + 계산기 6종 하단)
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
      wrap.setAttribute("aria-label", "쿠팡 파트너스 추천 상품");
      wrap.style.cssText = "max-width:740px;margin:28px auto 14px;padding:16px 14px 12px;background:#0d121a;border:1px solid #1e293b;border-radius:14px;text-align:center;box-sizing:border-box;overflow:hidden;";

      var slot = document.createElement("div");
      slot.id = "ibCoupangBannerSlot";
      slot.style.cssText = "min-height:140px;display:flex;justify-content:center;align-items:center;overflow:hidden;";

      var note = document.createElement("p");
      note.style.cssText = "margin:10px 0 0;font-size:11.5px;color:#94a3b8;line-height:1.45;";
      note.textContent = cb.notice || "이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

      wrap.appendChild(slot);
      wrap.appendChild(note);
      footer.parentNode.insertBefore(wrap, footer);

      var availW = Math.min(Number(cb.width) || 680, Math.max(300, Math.floor((window.innerWidth || 720) - 56)));
      var h = Number(cb.height) || 140;

      function initWidget() {
        if (!window.PartnersCoupang || !window.PartnersCoupang.G) return;
        new window.PartnersCoupang.G({
          id: cb.id,
          template: cb.template || "carousel",
          trackingCode: cb.trackingCode,
          width: String(availW),
          height: String(h),
          tsource: cb.tsource || "",
          container: slot
        });
      }

      if (window.PartnersCoupang && window.PartnersCoupang.G) {
        initWidget();
      } else {
        var s = document.createElement("script");
        s.src = "https://ads-partners.coupang.com/g.js";
        s.async = true;
        s.onload = initWidget;
        (document.head || document.body).appendChild(s);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountCoupangBanner);
    } else {
      mountCoupangBanner();
    }
  } catch (_e) {}
})();
