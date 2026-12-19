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
  affiliates: {
    tradingview: {
      name: "TradingView 실시간 차트",
      badge: "공식 파트너 제휴",
      desc: "나스닥100 일목균형표·매물대·알림을 실시간으로 확인해 보세요. (제휴 링크를 통해 가입 시 운영자에게 소정의 수수료가 지급될 수 있습니다)",
      url: "https://kr.tradingview.com/pricing/?share_your_love=YOUR_PARTNER_ID",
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
      url: "https://www.coupang.com/np/search?q=%EB%AF%B8%EA%B5%AD%EC%A3%BC%EC%8B%9D+%EC%A0%88%EC%84%B8+ETF",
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
