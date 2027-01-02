// 재테크베이비 투자 허브 v10.6 수익화·퍼널·브랜드 배지 설정
// - 뉴스레터/텔레그램: formAction·telegramUrl 연결 전까지 enabled: false 1스위치 비노출
// - 쿠팡 다이나믹 배너: 애드센스 신청 전 임시 ON (배너 위아래 문구 제거, 최하단 푸터 10px 연한 안내만 유지)
// - 파트너 ID 미확보 외부 도구(TradingView/Seeking Alpha): 제휴 오인 문구 제거 (ID 발급 시 1줄 연동)
// - 양도세·ISA·월배당 결과 하단 [슬롯 1]: 무료 엑셀 프로시트 다운로드 카드 준비
// - 계산기 해설/FAQ 아래 [슬롯 2]: 애드센스 승인 전 다크모드 추천 도서 카드 / 승인 후 수동 애드센스 2슬롯
window.IB_MONETIZE = {
  brand: "재테크베이비",
  kakaoJsKey: "", // Wave 2: 카카오 JavaScript 앱키 입력 시 1순위 Kakao.Share 자동 활성
  brandSlogan: "성장하는 투자습관 · 미국증시 데이터 & 44종 금융 계산기",
  brandMarkPath: "/assets/brand-mark.png",
  blogUrl: "https://blog.naver.com/investingbaby",
  youtubeUrl: "https://www.youtube.com/@Invest_ing_Baby",
  clipUrl: "https://clip.naver.com/@investingbaby",
  xUrl: "https://x.com/Invest_ing_Baby",
  blogRssUrl: "https://rss.blog.naver.com/investingbaby.xml",
  youtubeShortsUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
  latestBlogFallback: [
    { date: "2026.12.21", tag: "양도세", cat: "절세 실전", title: "미국주식 양도소득세 250만원 공제·손익통산 연말 체크리스트", url: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EB%AF%B8%EA%B5%AD%EC%A3%BC%EC%8B%9D%20%EC%96%91%EB%8F%84%EC%84%B8&utm_source=site&utm_medium=blog_fallback&utm_campaign=capital_gains_tax", accent: "#38bdf8", metric: "250만원" },
    { date: "2026.12.21", tag: "연말정산", cat: "직장인 절세", title: "2026 연말정산 카드 황금비율·ISA/연금 세액공제 최대화 가이드", url: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EC%97%B0%EB%A7%90%EC%A0%95%EC%82%B0&utm_source=site&utm_medium=blog_fallback&utm_campaign=year_end_tax_2026", accent: "#10b981", metric: "환급" },
    { date: "2026.12.21", tag: "환율", cat: "미국주식", title: "미국주식 환율 손익분기점 계산법 · 원달러 변동 대응 전략", url: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%ED%99%98%EC%9C%A8%20%EC%86%90%EC%9D%B5%EB%B6%84%EA%B8%B0%EC%A0%90&utm_source=site&utm_medium=blog_fallback&utm_campaign=us_stock_fx_return", accent: "#818cf8", metric: "USD/KRW" },
    { date: "2026.12.21", tag: "SCHD", cat: "배당성장", title: "SCHD 월배당 복리 시뮬레이션 · 세후 배당성장 장기 전략", url: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EB%B0%B0%EB%8B%B9&utm_source=site&utm_medium=blog_fallback&utm_campaign=dividend_calc", accent: "#f59e0b", metric: "월배당" }
  ],
  contentBridge10: {
    "capital-gains-tax": {
      badge: "양도세 1:1 심화 해설",
      title: "해외주식 양도소득세 250만원 공제 · 손익통산 실전 체크리스트",
      blogLabel: "블로그 양도세 해설 보기",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EB%AF%B8%EA%B5%AD%EC%A3%BC%EC%8B%9D%20%EC%96%91%EB%8F%84%EC%84%B8",
      ytLabel: "유튜브 30초 양도세 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "capital_gains_tax"
    },
    "salary-net-2026": {
      badge: "연봉·실수령 1:1 심화 해설",
      title: "2027 연봉 실수령액 · 4대보험·비과세 식대 절세 포인트 정리",
      blogLabel: "블로그 연봉 실수령 글 보기",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=2026%20%EC%97%B0%EB%B4%89%20%EC%8B%A4%EC%88%98%EB%A0%B9%EC%95%A1",
      ytLabel: "유튜브 30초 월급 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "salary_net_2026"
    },
    "year-end-tax-2026": {
      badge: "연말정산 1:1 심화 해설",
      title: "2026 연말정산 신용·체크카드 황금비율 & 세액공제 한도 총정리",
      blogLabel: "블로그 연말정산 가이드",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EC%97%B0%EB%A7%90%EC%A0%95%EC%82%B0",
      ytLabel: "유튜브 30초 연말정산 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "year_end_tax_2026"
    },
    "us-stock-fx-return": {
      badge: "환율·수익률 1:1 심화 해설",
      title: "미국주식 환율 손익분기점 · 고환율 구간 분할 매수 전략",
      blogLabel: "블로그 환율 수익률 해설",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%ED%99%98%EC%9C%A8%20%EC%86%90%EC%9D%B5%EB%B6%84%EA%B8%B0%EC%A0%90",
      ytLabel: "유튜브 30초 환율 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "us_stock_fx_return"
    },
    "dividend-calc": {
      badge: "월배당·SCHD 1:1 심화 해설",
      title: "SCHD·미국 배당성장 ETF 세후 월배당 & 배당재투자 실전 리포트",
      blogLabel: "블로그 배당 투자 글 보기",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EB%B0%B0%EB%8B%B9",
      ytLabel: "유튜브 30초 배당 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "dividend_calc"
    },
    "etf-compare": {
      badge: "ETF 비교 1:1 심화 해설",
      title: "QQQ vs QQQM · 미국 대표 지수 ETF 보수·장기 복리 격차 분석",
      blogLabel: "블로그 QQQ·ETF 비교 글",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=QQQ",
      ytLabel: "유튜브 30초 ETF 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "etf_compare"
    },
    "tax-account-order": {
      badge: "절세계좌 1:1 심화 해설",
      title: "ISA · 연금저축 · IRP 납입 우선순위와 3계좌 세금 절감 시뮬레이션",
      blogLabel: "블로그 ISA·연금 가이드",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=ISA%20%EC%97%B0%EA%B8%88",
      ytLabel: "유튜브 30초 절세계좌 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "tax_account_order"
    },
    "stress-dsr-calc": {
      badge: "주담대·DSR 1:1 심화 해설",
      title: "스트레스 DSR 3단계 주담대 한도 축소 폭 & 금리 유형별 비교",
      blogLabel: "블로그 스트레스 DSR 글",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EC%8A%A4%ED%8A%B8%EB%A0%88%EC%8A%A4%20DSR",
      ytLabel: "유튜브 30초 대출·DSR 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "stress_dsr_calc"
    },
    "guru-portfolio": {
      badge: "월가 13F 1:1 심화 해설",
      title: "월가 거장 13F 포트폴리오 최신 매수·매도 종목과 비중 변화 해석",
      blogLabel: "블로그 포트폴리오 분석",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4",
      ytLabel: "유튜브 30초 거장 13F 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "guru_portfolio"
    },
    "car-buy-compare": {
      badge: "자동차 금융 1:1 심화 해설",
      title: "자동차 현금·할부·리스·장기렌트 5년 총비용 & 유지비 절약법",
      blogLabel: "블로그 자동차 비교 글",
      blogUrl: "https://blog.naver.com/PostSearchList.naver?blogId=investingbaby&SearchText=%EC%9E%90%EB%8F%99%EC%B0%A8",
      ytLabel: "유튜브 30초 재테크 쇼츠",
      ytUrl: "https://www.youtube.com/@Invest_ing_Baby/shorts",
      campaign: "car_buy_compare"
    }
  },
  latestShorts: [
    // S12: videoId 미확정 더미 카드 제거 완료 — 실영상 ID 확정 시 !영상/!자동화 협업 후 추가
  ],
  customDomain: "https://investingbaby.com",
  ga4: {
    enabled: true,
    measurementId: "G-LLL58NH3H5"
  },
  contactEmail: "hayoun3332@gmail.com",
  adsense: {
    enabled: false, // 애드센스 승인 완료 후 true + client/slots 입력 시 결과 하단·와이드 하단·닫기 가능한 바닥 스티키 자동 활성화
    client: "ca-pub-4059561725095326",
    stickyEnabled: true, // 환산주스탯식 ✕ 닫기 가능한 바닥 고정 앵커 배너
    slots: {
      top: "1111111111",
      inContent: "2222222222",
      footer: "3333333333",
      wideFooter: "4444444444",
      stickyBottom: "5555555555"
    }
  },
  adfit: {
    enabled: false, // 카카오 애드핏(adfit.kakao.com) 승인 후 DAN-xxxx 광고단위 ID 입력 + true 전환 시 즉시 활성화
    unitWide: "",   // PC 728x90 또는 970x250 광고단위 ID
    unitMobile: ""  // 모바일 320x100 광고단위 ID
  },
  newsletter: {
    enabled: false, // 스티비(Stibee)/메일리 폼 URL 연결 시 true로 전환하면 전 페이지 즉시 재노출
    title: "월요일 아침 미국증시온도 레터",
    subtitle: "매주 월요일 오전 07:30 · 공포탐욕·200일선·서학개미 TOP10을 1분 요약으로 받아보세요.",
    formAction: "",
    provider: "stibee"
  },
  coupangBanner: {
    enabled: false
  },
  retentionBanner: {
    enabled: false, // 텔레그램 알림방 URL 확정 시 true + telegramUrl 입력으로 즉시 재노출
    telegramUrl: "",
    title: "매일 아침 미국증시온도 · 절세 체크 알림 받기",
    subtitle: "시장 급변 구간과 연말 양도세·배당 절세 일정을 놓치지 않도록 무료 텔레그램 알림을 받아보세요."
  },
  resultSlot: {
    enabled: false, // [V1.31 AdSense GO-Gate] 애드센스 승인 확정 후 true로 복원
    secondaryEnabled: false, // [V1.31 AdSense GO-Gate] 애드센스 승인 확정 후 true로 복원
    chartSlugs: [
      "nasdaq-200ma",
      "fear-greed",
      "etf-compare",
      "stock-averaging",
      "leverage-decay",
      "lump-vs-dca",
      "us-stock-fx-return"
    ],
    freeSheetSlugs: [
      "capital-gains-tax",
      "isa-pension",
      "dividend-calc"
    ]
  },
  affiliates: {
    tradingview: {
      enabled: false, // [V1.31 AdSense GO-Gate] 애드센스 승인 확정 후 true로 즉시 복원
      partnerId: "1178037", // TradingView 공식 파트너 ID (2026-10-30 규정 준수: 임베드 위젯 외부 독립 CTA 카드 전용)
      name: "TradingView 실시간 차트 · 지표 알림",
      badge: "공식 파트너 · $15 할인",
      desc: "나스닥100 200일선·이격도·매물대와 가격 알림을 실시간 차트로 확인하세요. 아래 링크로 가입 후 첫 결제 시 $15 할인 쿠폰이 적용됩니다.",
      url: "https://www.tradingview.com/?aff_id=1178037&source=investingbaby",
      cta: "TradingView $15 할인 받기 →",
      notice: "이 링크는 TradingView 공식 파트너 제휴 링크이며, 가입·결제 시 일정 수수료를 제공받습니다."
    },
    seekingalpha: {
      partnerId: "",
      name: "Seeking Alpha 퀀트 리서치",
      badge: "글로벌 리서치 도구",
      desc: "미국 개별주 밸류에이션·배당 안전도·월가 실적 컨센서스를 한눈에 비교할 수 있습니다.",
      url: "https://seekingalpha.com/",
      cta: "Seeking Alpha 살펴보기 →"
    },
    books_tax: {
      name: "직장인 미국주식 절세 · 자산배분 계산기 모음",
      badge: "무료 도구 허브",
      desc: "ISA·연금저축·해외주식 양도세와 월급·은퇴 자산배분 계산기 44종을 로그인 없이 바로 비교해 보세요.",
      url: "/calculators/",
      cta: "전체 계산기 허브 보기 →",
      notice: ""
    },
    digital_sheet: {
      name: "재테크베이비 절세 · 미국증시온도 엑셀 프로시트 (무료 배포)",
      badge: "무료 다운로드 · 비자문 계산 도구",
      desc: "방금 계산한 해외주식 양도세·ISA·월배당과 나스닥 200일선 점검표를 내 포트폴리오에 그대로 저장해 관리할 수 있는 무료 엑셀 시트입니다.",
      url: "", // !자동화 검수 완료 후 무료 다운로드 URL 입력 시 즉시 원클릭 다운로드 활성화
      cta: "무료 엑셀 시트 받기 →",
      pendingCta: "무료 배포 링크 연결 준비 중",
      notice: "종목 추천이 아닌 순수 개인 계산·기록용 무료 엑셀 템플릿입니다."
    }
  }
};

// 안전한 GA4 단일 트래킹(금융 입력값·금액·개인정보 절대 전송 금지 화이트리스트)
window.ibTrackEvent = function(eventName, payload) {
  try {
    var ALLOWED_KEYS = {
      tool_slug: 1, target_slug: 1, preset_id: 1, cta_slot: 1, source_page: 1,
      slot: 1, page: 1, partner: 1, label: 1, category: 1, event_category: 1, event_label: 1,
      trigger: 1, target_path: 1, share_type: 1, target_channel: 1
    };
    var safe = {};
    if (payload && typeof payload === "object") {
      Object.keys(payload).forEach(function(k) {
        if (ALLOWED_KEYS[k] && typeof payload[k] === "string") {
          safe[k] = payload[k].slice(0, 64);
        }
      });
    }
    var fn = (typeof window.gtag === "function") ? window.gtag : (typeof gtag === "function" ? gtag : null);
    var gaEnabled = !(window.IB_MONETIZE && window.IB_MONETIZE.ga4 && window.IB_MONETIZE.ga4.enabled === false);
    if (fn && gaEnabled) {
      fn("event", eventName, safe);
    }
  } catch (_e) {}
};

window.ibTrack = function(eventName, params) {
  return window.ibTrackEvent(eventName, params);
};

// 0) 뉴스레터 비노출 제어 (enabled: false 또는 formAction 빈 값일 때 1스위치 일괄 숨김)
(function() {
  try {
    var nl = window.IB_MONETIZE && window.IB_MONETIZE.newsletter;
    var active = Boolean(nl && nl.enabled && nl.formAction && String(nl.formAction).trim());
    if (active) return;
    var st = document.createElement("style");
    st.id = "ibHideNewsletterStyle";
    st.textContent = "#newsletterBox, #toolNewsletterSlot, .v5-newsletter, .ib-nl-slot { display: none !important; }";
    (document.head || document.documentElement).appendChild(st);
  } catch (_e) {}
})();

// 1) 전 페이지 자동 GA4 로더 (중복 실행 방지)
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

// 2) 계산 결과 아래 [슬롯 1] + 해설/FAQ 아래 [슬롯 2] 자동 마운트
(function() {
  try {
    if (window.__ibResultSlotBooted) return;
    var cfg = window.IB_MONETIZE || {};
    if (!cfg.resultSlot || !cfg.resultSlot.enabled) return;
    var p = (window.location.pathname || "/").toLowerCase();
    if (p === "/" || p === "/index.html" || p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1 || p.indexOf("/contact") !== -1 || p.indexOf("/terms") !== -1 || p.indexOf("/calculators") !== -1) return;
    window.__ibResultSlotBooted = true;

    function buildCardHtml(card, accent, accentBg, slotType, isSponsored) {
      var hasUrl = Boolean(card.url && String(card.url).trim() && card.url !== "#newsletterBox");
      if (!hasUrl) return "";
      var relAttr = isSponsored ? 'noopener sponsored nofollow' : 'noopener';
      var btnHtml = hasUrl
        ? '<a href="' + card.url + '" target="_blank" rel="' + relAttr + '" ' +
            'onclick="if(window.ibTrack)window.ibTrack(\'slot_cta_click\',{slot:\'' + slotType + '\',page:location.pathname});" ' +
            'style="display:inline-flex;align-items:center;justify-content:center;padding:11px 18px;border-radius:12px;background:' + accent + ';color:#061018;font-size:13.5px;font-weight:800;text-decoration:none;white-space:nowrap;flex-shrink:0;">' +
            card.cta +
          '</a>'
        : '<span style="display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;border-radius:12px;background:rgba(148,163,184,0.14);border:1px solid rgba(148,163,184,0.28);color:#cbd5e1;font-size:12.5px;font-weight:700;white-space:nowrap;flex-shrink:0;">' +
            (card.pendingCta || "무료 배포 준비 중") +
          '</span>';

      return (
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">' +
          '<div style="flex:1 1 280px;min-width:0;">' +
            '<span style="display:inline-block;font-size:11px;font-weight:800;color:' + accent + ';background:' + accentBg + ';border:1px solid ' + accent + '44;padding:3px 9px;border-radius:999px;margin-bottom:6px;">' + card.badge + '</span>' +
            '<div style="font-size:15.5px;font-weight:800;color:#f8fafc;line-height:1.35;">' + card.name + '</div>' +
            '<div style="font-size:13px;color:#94a3b8;margin-top:4px;line-height:1.5;">' + card.desc + '</div>' +
          '</div>' +
          btnHtml +
        '</div>' +
        (card.notice ? '<div style="font-size:11px;color:#64748b;line-height:1.45;border-top:1px solid rgba(148,163,184,0.12);padding-top:8px;">' + card.notice + '</div>' : '')
      );
    }

    function mountSlots() {
      var chartSlugs = (cfg.resultSlot && cfg.resultSlot.chartSlugs) || [];
      var freeSheetSlugs = (cfg.resultSlot && cfg.resultSlot.freeSheetSlugs) || [];
      var isChartTool = chartSlugs.some(function(slug) { return p.indexOf("/" + slug) !== -1; });
      var isFreeSheetTool = freeSheetSlugs.some(function(slug) { return p.indexOf("/" + slug) !== -1; });

      var ads = cfg.adsense || {};
      var useAdsense = Boolean(ads.enabled && ads.client && String(ads.client).indexOf("XXXX") === -1 && ads.slots && ads.slots.inContent);

      // [슬롯 1] 계산 결과 카드 바로 아래
      if (!document.getElementById("ibResultPromoWrap")) {
        var wrap = document.createElement("section");
        wrap.id = "ibResultPromoWrap";
        wrap.setAttribute("aria-label", "추천 도구 안내");
        wrap.style.cssText = "margin:32px auto 24px;padding:18px 20px;min-height:120px;background:linear-gradient(135deg,#0f172a 0%,#131e33 100%);border:1px solid rgba(56,189,248,0.22);border-radius:16px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;";

        if (useAdsense) {
          wrap.innerHTML =
            '<div style="min-height:100px;display:flex;align-items:center;justify-content:center;">' +
              '<ins class="adsbygoogle" style="display:block;width:100%;min-height:100px;" data-ad-client="' + ads.client + '" data-ad-slot="' + ads.slots.inContent + '" data-ad-format="auto" data-full-width-responsive="true"></ins>' +
            '</div>';
        } else if (isFreeSheetTool && cfg.affiliates.digital_sheet) {
          wrap.style.borderColor = "rgba(52,211,153,0.32)";
          wrap.innerHTML = buildCardHtml(cfg.affiliates.digital_sheet, "#34d399", "rgba(52,211,153,0.12)", "free_excel_sheet_cta", false);
        } else if (isChartTool && cfg.affiliates.tradingview && cfg.affiliates.tradingview.enabled !== false) {
          var tvSponsored = Boolean(cfg.affiliates.tradingview.partnerId);
          wrap.innerHTML = buildCardHtml(cfg.affiliates.tradingview, "#38bdf8", "rgba(56,189,248,0.12)", "tradingview_result_cta", tvSponsored);
        } else if (cfg.affiliates.books_tax) {
          wrap.innerHTML = buildCardHtml(cfg.affiliates.books_tax, "#34d399", "rgba(52,211,153,0.12)", "books_result_cta", true);
        }

        if (wrap.innerHTML && wrap.innerHTML.trim()) {
          var subSlot = document.getElementById("subAdSlot");
          if (subSlot && subSlot.parentNode) {
            subSlot.parentNode.insertBefore(wrap, subSlot);
          } else {
            var verdict = document.getElementById("verdictOut");
            if (verdict) {
              var resultCard = verdict.closest ? verdict.closest("section, .card") : verdict.parentNode;
              if (resultCard && resultCard.parentNode) {
                resultCard.parentNode.insertBefore(wrap, resultCard.nextSibling);
              }
            }
          }
        }
        if (useAdsense && window.adsbygoogle) {
          try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_e) {}
        }
      }

      // [슬롯 2] 해설/FAQ 아래 ~ 연관 계산기 위 (핵심 6종 등 article.card 존재 페이지)
      if (cfg.resultSlot.secondaryEnabled && !document.getElementById("ibSecondaryPromoWrap")) {
        var articles = document.querySelectorAll("main article.card");
        if (articles && articles.length > 0) {
          var lastArticle = articles[articles.length - 1];
          if (lastArticle && lastArticle.parentNode) {
            var wrap2 = document.createElement("section");
            wrap2.id = "ibSecondaryPromoWrap";
            wrap2.setAttribute("aria-label", "추가 참고 도구");
            wrap2.style.cssText = "margin:28px auto 24px;padding:16px 20px;min-height:120px;background:linear-gradient(135deg,#0e1627 0%,#141f35 100%);border:1px solid rgba(148,163,184,0.2);border-radius:16px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;";

            if (useAdsense && ads.slots.footer) {
              wrap2.innerHTML =
                '<div style="min-height:100px;display:flex;align-items:center;justify-content:center;">' +
                  '<ins class="adsbygoogle" style="display:block;width:100%;min-height:100px;" data-ad-client="' + ads.client + '" data-ad-slot="' + ads.slots.footer + '" data-ad-format="auto" data-full-width-responsive="true"></ins>' +
                '</div>';
            } else if (cfg.affiliates.books_tax) {
              wrap2.innerHTML = buildCardHtml(cfg.affiliates.books_tax, "#34d399", "rgba(52,211,153,0.12)", "books_faq_below_cta", true);
            }

            if (wrap2.innerHTML && wrap2.innerHTML.trim()) lastArticle.parentNode.insertBefore(wrap2, lastArticle.nextSibling);
            if (useAdsense && ads.slots.footer && window.adsbygoogle) {
              try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_e) {}
            }
          }
        }
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountSlots);
    } else {
      mountSlots();
    }
  } catch (_e) {}
})();

// 3) 쿠팡 파트너스 다이나믹 배너 자동 마운트 (배너 위아래 문구 제거 · 깔끔한 다크 프레임)
(function() {
  try {
    if (window.__ibCoupangBannerBooted) return;
    var cb = window.IB_MONETIZE && window.IB_MONETIZE.coupangBanner;
    if (!cb || !cb.enabled || !cb.id || !cb.trackingCode) return;
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1 || p.indexOf("/contact") !== -1 || p.indexOf("/terms") !== -1) return;
    window.__ibCoupangBannerBooted = true;

    function findInsertAnchor() {
      var footer = document.querySelector("footer");
      if (footer && footer.parentNode) return { parent: footer.parentNode, before: footer };
      var footNote = document.querySelector(".foot-note");
      if (footNote && footNote.parentNode) return { parent: footNote.parentNode, before: footNote };
      var main = document.querySelector("main") || document.querySelector(".wrap") || document.body;
      return { parent: main, before: null };
    }

    function mountCoupangBanner() {
      if (document.getElementById("ibCoupangDynamicWrap")) return;
      var anchor = findInsertAnchor();
      if (!anchor || !anchor.parent) return;

      var wrap = document.createElement("section");
      wrap.id = "ibCoupangDynamicWrap";
      wrap.setAttribute("aria-label", "추천 상품 배너");
      wrap.style.cssText = "max-width:740px;margin:28px auto 16px;padding:10px;background:#111827;border:1px solid rgba(148,163,184,0.16);border-radius:14px;text-align:center;box-sizing:border-box;overflow:hidden;";

      var slot = document.createElement("div");
      slot.id = "ibCoupangBannerSlot";
      slot.style.cssText = "min-height:150px;display:flex;justify-content:center;align-items:center;overflow:hidden;border-radius:10px;background:#0b1120;";

      wrap.appendChild(slot);
      if (anchor.before) {
        anchor.parent.insertBefore(wrap, anchor.before);
      } else {
        anchor.parent.appendChild(wrap);
      }

      var availW = Math.min(Number(cb.width) || 680, Math.max(300, Math.floor((window.innerWidth || 720) - 64)));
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
        s.src = "";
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

// 4) 전 페이지 하단 재테크베이비 공식 브랜드 배지 + 최하단 10px 연한 안내 문구
(function() {
  try {
    if (window.__ibBrandFooterBooted) return;
    var cfg = window.IB_MONETIZE || {};
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("/links") !== -1) return;
    window.__ibBrandFooterBooted = true;

    function mountBrandFooter() {
      if (document.getElementById("ibBrandFooterBadge")) return;

      var bar = document.createElement("div");
      bar.id = "ibBrandFooterBadge";
      bar.style.cssText = "max-width:740px;margin:18px auto 10px;padding:12px 16px;background:rgba(15,23,42,0.82);border:1px solid rgba(148,163,184,0.16);border-radius:14px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;text-align:left;box-sizing:border-box;";

      var imgSrc = cfg.brandMarkPath || "/assets/brand-mark.png";
      bar.innerHTML =
        '<a href="/" style="display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0;">' +
          '<img src="' + imgSrc + '" alt="재테크베이비" width="46" height="46" loading="lazy" decoding="async" ' +
               'style="width:46px;height:46px;border-radius:12px;object-fit:cover;border:1px solid rgba(52,211,153,0.35);box-shadow:0 4px 12px rgba(0,0,0,0.3);flex-shrink:0;" />' +
          '<div style="min-width:0;">' +
            '<div style="font-size:14px;font-weight:800;color:#f8fafc;line-height:1.3;">' + (cfg.brand || "재테크베이비") + ' <span style="font-size:11.5px;font-weight:600;color:#34d399;margin-left:4px;">InvestingBaby</span></div>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:2px;line-height:1.4;">' + (cfg.brandSlogan || "성장하는 투자습관") + '</div>' +
          '</div>' +
        '</a>' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12px;font-weight:600;">' +
          '<a href="' + (cfg.blogUrl || "https://blog.naver.com/investingbaby") + '" target="_blank" rel="noopener" style="color:#cbd5e1;text-decoration:none;">블로그</a>' +
          '<span style="color:#334155;">·</span>' +
          '<a href="' + (cfg.youtubeUrl || "https://www.youtube.com/@Invest_ing_Baby") + '" target="_blank" rel="noopener" style="color:#cbd5e1;text-decoration:none;">유튜브</a>' +
          '<span style="color:#334155;">·</span>' +
          '<a href="/about/" style="color:#cbd5e1;text-decoration:none;">소개</a>' +
          '<span style="color:#334155;">·</span>' +
          '<a href="/privacy.html" style="color:#94a3b8;text-decoration:none;">개인정보처리방침</a>' +
          '<span style="color:#334155;">·</span>' +
          '<a href="/terms/" style="color:#94a3b8;text-decoration:none;">이용약관·면책고지</a>' +
          '<span style="color:#334155;">·</span>' +
          '<a href="/contact/" style="color:#cbd5e1;text-decoration:none;">문의 안내</a>' +
          '<span style="color:#334155;">·</span>' +
          '<a href="mailto:' + (cfg.contactEmail || "hayoun3332@gmail.com") + '?subject=%5B%EC%9E%AC%ED%85%8C%ED%81%AC%EB%B2%A0%EC%9D%B4%EB%B9%84%5D%20%EA%B4%91%EA%B3%A0%C2%B7%EC%A0%9C%ED%9C%B4%20%EB%AC%B8%EC%9D%98" style="color:#38bdf8;text-decoration:none;">광고·제휴 문의</a>' +
        '</div>';

      var disc = document.createElement("div");
      disc.id = "ibAffiliateMicroNotice";
      disc.style.cssText = "max-width:740px;margin:4px auto 10px;text-align:center;font-size:10px;color:rgba(148,163,184,0.42);line-height:1.4;";
      disc.textContent = (cfg.coupangBanner && cfg.coupangBanner.notice) || "";

      var footer = document.querySelector("footer");
      if (footer) {
        footer.insertBefore(bar, footer.firstChild);
        footer.appendChild(disc);
        return;
      }
      var footNote = document.querySelector(".foot-note");
      if (footNote && footNote.parentNode) {
        footNote.parentNode.insertBefore(bar, footNote.nextSibling);
        bar.parentNode.insertBefore(disc, bar.nextSibling);
        return;
      }
      var main = document.querySelector("main") || document.querySelector(".wrap") || document.body;
      main.appendChild(bar);
      main.appendChild(disc);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountBrandFooter);
    } else {
      mountBrandFooter();
    }
  } catch (_e) {}
})();

// 5) 무료 텔레그램/북마크 리텐션 슬롯 (retentionBanner.enabled: true 전환 시 즉시 활성화)
(function() {
  try {
    if (window.__ibRetentionBooted) return;
    var cfg = window.IB_MONETIZE || {};
    var rb = cfg.retentionBanner;
    if (!rb || !rb.enabled) return;
    var p = (window.location.pathname || "/").toLowerCase();
    var isHome = (p === "/" || p === "/index.html");
    var isTax = (p.indexOf("/capital-gains-tax") !== -1);
    if (!isHome && !isTax) return;
    window.__ibRetentionBooted = true;

    function mountRetention() {
      if (document.getElementById("ibRetentionBanner")) return;
      var target = document.getElementById("ibCoupangDynamicWrap") || document.querySelector("footer") || document.body;
      var parent = (target === document.body) ? document.body : target.parentNode;
      if (!parent) return;

      var tgUrl = (rb.telegramUrl || "").trim();
      var box = document.createElement("section");
      box.id = "ibRetentionBanner";
      box.setAttribute("aria-label", "무료 알림 및 북마크 안내");
      box.style.cssText = "max-width:740px;margin:24px auto 14px;padding:16px 20px;background:linear-gradient(135deg,#0d172a 0%,#0f2336 100%);border:1px solid rgba(56,189,248,0.28);border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;box-sizing:border-box;text-align:left;";

      var btnHtml = tgUrl
        ? '<a href="' + tgUrl + '" target="_blank" rel="noopener" onclick="if(window.ibTrack)window.ibTrack(\'retention_telegram_click\',{page:location.pathname});" style="display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:11px;background:#38bdf8;color:#061018;font-size:13px;font-weight:800;text-decoration:none;white-space:nowrap;">✈️ 텔레그램 무료 알림 →</a>'
        : '<button type="button" id="ibBookmarkBtn" style="display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:11px;background:#38bdf8;color:#061018;border:0;font-size:13px;font-weight:800;cursor:pointer;white-space:nowrap;">⭐ 북마크 · 주소 복사</button>';

      box.innerHTML =
        '<div style="flex:1 1 280px;min-width:0;">' +
          '<div style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:#38bdf8;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);padding:2px 9px;border-radius:999px;margin-bottom:6px;">무료 리텐션 알림</div>' +
          '<div style="font-size:15px;font-weight:800;color:#f8fafc;line-height:1.35;">' + rb.title + '</div>' +
          '<div style="font-size:12.5px;color:#94a3b8;margin-top:3px;line-height:1.5;">' + rb.subtitle + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;flex-shrink:0;">' +
          btnHtml +
          '<span id="ibBookmarkMsg" style="font-size:11.5px;color:#34d399;display:none;"></span>' +
        '</div>';

      if (target === document.body) {
        parent.appendChild(box);
      } else {
        parent.insertBefore(box, target);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function(){ setTimeout(mountRetention, 40); });
    } else {
      setTimeout(mountRetention, 40);
    }
  } catch (_e) {}
})();

// 6) 메인 홈 '추세·차트' 탭(#tab-chart) 하단 슬림 TradingView 1줄 바
(function() {
  try {
    if (window.__ibHomeTvBarBooted) return;
    var cfg = window.IB_MONETIZE || {};
    var tv = cfg.affiliates && cfg.affiliates.tradingview;
    if (!tv || tv.enabled === false || !tv.url) return;
    var p = (window.location.pathname || "/").toLowerCase();
    if (p !== "/" && p !== "/index.html") return;
    window.__ibHomeTvBarBooted = true;

    function mountSlimTv() {
      var tabChart = document.getElementById("tab-chart");
      if (!tabChart || document.getElementById("ibHomeTvSlimBar")) return;
      var bar = document.createElement("div");
      bar.id = "ibHomeTvSlimBar";
      bar.style.cssText = "margin:14px 0 4px;padding:9px 14px;background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.22);border-radius:11px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;box-sizing:border-box;";
      bar.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 220px;">' +
          '<span style="font-size:10.5px;font-weight:800;color:#38bdf8;background:rgba(56,189,248,0.12);padding:2px 7px;border-radius:999px;white-space:nowrap;">$15 할인</span>' +
          '<span style="font-size:12.5px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">실시간 200일선·매물대·가격 알림은 <b>TradingView</b>에서 바로 설정</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
          '<span style="font-size:10px;color:rgba(148,163,184,0.5);">제휴 링크</span>' +
          '<a href="' + tv.url + '" target="_blank" rel="noopener sponsored nofollow" ' +
             'onclick=\"if(window.ibTrack)window.ibTrack(\'slot_cta_click\',{slot:\'home_chart_tv_slim\',page:\'/\'});\" ' +
             'style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:8px;background:#38bdf8;color:#061018;font-size:12px;font-weight:800;text-decoration:none;white-space:nowrap;">' +
            '할인 받고 열기 →' +
          '</a>' +
        '</div>';
      tabChart.appendChild(bar);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountSlimTv);
    } else {
      mountSlimTv();
    }
  } catch (_e) {}
})();

// 7) 환산주스탯식 하단 와이드 배너 + ✕ 닫기 가능한 바닥 고정 스티키 배너 (애드센스 / 카카오 애드핏 1스위치 연동)
(function() {
  try {
    if (window.__ibDisplayStackBooted) return;
    var cfg = window.IB_MONETIZE || {};
    var p = (window.location.pathname || "").toLowerCase();
    if (p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1 || p.indexOf("/contact") !== -1 || p.indexOf("/terms") !== -1) return;

    var ads = cfg.adsense || {};
    var useAds = Boolean(ads.enabled && ads.client && String(ads.client).indexOf("XXXX") === -1);
    var af = cfg.adfit || {};
    var useAdfit = Boolean(!useAds && af.enabled && (af.unitWide || af.unitMobile));
    if (!useAds && !useAdfit) return;
    window.__ibDisplayStackBooted = true;

    function mountDisplayStack() {
      var footer = document.querySelector("footer") || document.querySelector(".foot-note");
      var parent = (footer && footer.parentNode) ? footer.parentNode : document.body;

      // (A) 푸터 직전 와이드 가로 배너 (970x250 / 728x90)
      if (!document.getElementById("ibWideFooterAd")) {
        var wide = document.createElement("section");
        wide.id = "ibWideFooterAd";
        wide.setAttribute("aria-label", "하단 디스플레이 광고");
        wide.style.cssText = "max-width:970px;margin:24px auto 14px;padding:8px;min-height:106px;background:#0d1424;border:1px solid rgba(148,163,184,0.14);border-radius:14px;text-align:center;box-sizing:border-box;overflow:hidden;";
        if (useAds && ads.slots && ads.slots.wideFooter) {
          wide.innerHTML = '<ins class="adsbygoogle" style="display:block;min-height:90px;" data-ad-client="' + ads.client + '" data-ad-slot="' + ads.slots.wideFooter + '" data-ad-format="horizontal" data-full-width-responsive="true"></ins>';
        } else if (useAdfit) {
          var isMob = (window.innerWidth || 1024) < 768;
          var unit = (isMob && af.unitMobile) ? af.unitMobile : (af.unitWide || af.unitMobile);
          var w = isMob ? "320" : "728";
          var h = isMob ? "100" : "90";
          wide.innerHTML = '<ins class="kakao_ad_area" style="display:none;" data-ad-unit="' + unit + '" data-ad-width="' + w + '" data-ad-height="' + h + '"></ins>';
        }
        if (footer && footer.parentNode) {
          parent.insertBefore(wide, footer);
        } else {
          parent.appendChild(wide);
        }
        if (useAds && window.adsbygoogle) {
          try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_e) {}
        }
        if (useAdfit && !document.getElementById("ibKakaoAdfitJs")) {
          var ks = document.createElement("script");
          ks.id = "ibKakaoAdfitJs";
          ks.async = true;
          ks.src = "https://t1.daumcdn.net/kas/static/ba.min.js";
          document.body.appendChild(ks);
        }
      }

      // (B) 화면 바닥 고정 스티키 배너 (✕ 닫기 버튼 포함, 닫으면 현재 세션 동안 숨김)
      if (useAds && ads.stickyEnabled && ads.slots && ads.slots.stickyBottom) {
        try { if (sessionStorage.getItem("ibStickyClosed") === "1") return; } catch (_e) {}
        if (document.getElementById("ibStickyAnchorBar")) return;
        var st = document.createElement("div");
        st.id = "ibStickyAnchorBar";
        st.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9990;background:rgba(8,13,24,0.95);border-top:1px solid rgba(148,163,184,0.22);padding:6px 40px 6px 10px;display:flex;align-items:center;justify-content:center;min-height:60px;box-sizing:border-box;backdrop-filter:blur(8px);";
        st.innerHTML =
          '<div style="width:100%;max-width:728px;min-height:50px;display:flex;align-items:center;justify-content:center;overflow:hidden;">' +
            '<ins class="adsbygoogle" style="display:inline-block;width:100%;max-width:728px;height:60px;" data-ad-client="' + ads.client + '" data-ad-slot="' + ads.slots.stickyBottom + '"></ins>' +
          '</div>' +
          '<button type="button" id="ibStickyCloseBtn" aria-label="하단 배너 닫기" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:#1e293b;color:#e2e8f0;font-size:14px;cursor:pointer;line-height:1;">✕</button>';
        document.body.appendChild(st);
        document.body.style.paddingBottom = "76px";
        var cbBtn = document.getElementById("ibStickyCloseBtn");
        if (cbBtn) {
          cbBtn.addEventListener("click", function() {
            st.remove();
            document.body.style.paddingBottom = "";
            try { sessionStorage.setItem("ibStickyClosed", "1"); } catch (_e) {}
          });
        }
        if (window.adsbygoogle) {
          try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_e) {}
        }
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountDisplayStack);
    } else {
      mountDisplayStack();
    }
  } catch (_e) {}
})();

// 8) 전 페이지 우측 하단 깔끔한 ^ TOP 맨 위로 플로팅 버튼
(function() {
  try {
    if (window.__ibTopBtnBooted) return;
    if (typeof navigator !== "undefined" && /SamsungBrowser/i.test(navigator.userAgent || "")) return;
    window.__ibTopBtnBooted = true;
    function mountTopBtn() {
      if (document.getElementById("ibScrollTopBtn")) return;
      var btn = document.createElement("button");
      btn.id = "ibScrollTopBtn";
      btn.type = "button";
      btn.setAttribute("aria-label", "맨 위로 이동");
      btn.innerHTML = '<span style="font-size:13px;line-height:1;">▲</span><span style="font-size:9.5px;font-weight:800;letter-spacing:.03em;margin-top:2px;">TOP</span>';
      btn.style.cssText = "position:fixed;right:16px;bottom:22px;z-index:9980;width:44px;height:44px;border-radius:999px;border:1px solid rgba(148,163,184,0.28);background:rgba(15,23,42,0.9);color:#e2e8f0;display:none;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,0.4);backdrop-filter:blur(6px);transition:opacity .2s;";
      btn.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      document.body.appendChild(btn);
      window.addEventListener("scroll", function() {
        btn.style.display = (window.scrollY || document.documentElement.scrollTop || 0) > 260 ? "flex" : "none";
      }, { passive: true });
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountTopBtn);
    } else {
      mountTopBtn();
    }
  } catch (_e) {}
})();

// 7) 애드센스 소유권 확인 및 자동 광고용 스크립트 전 페이지 자동 주입 (ca-pub 실제 ID 등록 시)
(function() {
  try {
    var cfg = window.IB_MONETIZE || {};
    var client = cfg.adsense && cfg.adsense.client;
    if (!client || client.indexOf("XXXX") !== -1) return;
    if (!document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(client);
      s.crossOrigin = "anonymous";
      (document.head || document.documentElement).appendChild(s);
    }
  } catch (_e) {}
})();

// 8) Phase 4 (S14 & S15): 최근 본 도구 3개 (경로·제목·방문일만 로컬 저장, 금융 입력값 일절 저장·전송 금지)
(function() {
  try {
    if (window.__ibRecentToolsBooted) return;
    window.__ibRecentToolsBooted = true;
    var KEY = "ib_recent_tools_v1";
    var path = (window.location.pathname || "/").replace(/index\.html$/i, "");
    if (!path.endsWith("/")) path += "/";
    var isTool = (path !== "/" && path !== "/about/" && path !== "/contact/" && path !== "/terms/" && path !== "/links/" && path !== "/privacy.html/" && path !== "/calculators/");

    function loadList() {
      try {
        var raw = localStorage.getItem(KEY);
        var arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter(function(x){ return x && typeof x.path === "string" && x.path.startsWith("/"); }).slice(0, 3) : [];
      } catch (_e) { return []; }
    }
    function saveList(arr) {
      try { localStorage.setItem(KEY, JSON.stringify(arr.slice(0, 3))); } catch (_e) {}
    }

    if (isTool) {
      var title = (document.querySelector("h1") && document.querySelector("h1").textContent || document.title || path).trim().split("|")[0].trim().slice(0, 40);
      var today = new Date().toISOString().slice(0, 10);
      var cur = loadList().filter(function(x){ return x.path !== path; });
      cur.unshift({ path: path, title: title, date: today });
      saveList(cur);
      // S15: GA4 도구 방문 이벤트 (금융 입력값 전송 금지 — tool_slug만 전송)
      try {
        if (typeof gtag === "function") {
          gtag("event", "tool_view", { tool_slug: path.replace(/^\/|\/$/g, "") });
        }
      } catch (_e) {}
    }

    function renderRecentBar() {
      if (path !== "/" && path !== "/calculators/") return;
      var items = loadList();
      var prev = document.getElementById("ibRecentToolsBar");
      if (prev) prev.remove();
      if (!items.length) return;
      var anchor = document.querySelector("main") || document.body;
      var bar = document.createElement("div");
      bar.id = "ibRecentToolsBar";
      bar.style.cssText = "max-width:1240px;margin:10px auto 0;padding:8px 14px;border-radius:11px;background:rgba(15,23,42,0.55);border:1px solid rgba(148,163,184,0.22);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;color:#cbd5e1;";
      var linksHtml = items.map(function(it) {
        return '<a href="' + it.path + '" style="display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:5px 11px;border-radius:999px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);color:#e0f2fe;text-decoration:none;font-weight:700;min-height:30px;white-space:nowrap;overflow:hidden;">' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + it.title.replace(/[<>&"]/g, "") + '</span>' +
          '<span style="font-size:10.5px;opacity:0.75;white-space:nowrap;flex-shrink:0;">(' + it.date.slice(5) + ')</span></a>';
      }).join("");
      bar.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span style="font-weight:800;color:#94a3b8;">최근 본 도구</span>' + linksHtml +
        '</div>' +
        '<button type="button" id="ibRecentClearBtn" style="background:none;border:1px solid rgba(148,163,184,0.3);color:#94a3b8;border-radius:8px;padding:4px 9px;font-size:11px;cursor:pointer;min-height:28px;">기록 삭제</button>';
      anchor.insertBefore(bar, anchor.firstChild);
      var btn = document.getElementById("ibRecentClearBtn");
      if (btn) btn.addEventListener("click", function() {
        try { localStorage.removeItem(KEY); } catch (_e) {}
        bar.remove();
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", renderRecentBar);
    } else {
      renderRecentBar();
    }
  } catch (_e) {}
})();


// 9) Phase 5 (A & B): GA4 비식별 5종 이벤트 + 결과 하단 다음 추천 계산기 1개 + 일상어 동의어 + 예시 프리셋
(function() {
  try {
    if (window.__ibPhase5Booted) return;
    window.__ibPhase5Booted = true;

    // A. GA4 단일 트래킹은 상단 window.ibTrackEvent / window.ibTrack 화이트리스트 공용 사용

    var rawPath = (window.location.pathname || "/").replace(/index\.html$/i, "");
    if (!rawPath.endsWith("/")) rawPath += "/";
    var slug = rawPath.replace(/^\/|\/$/g, "");

    // B-1. 계산 결과 하단 '다음 추천 계산기 1개' 1:1 매핑
    var NEXT_TOOL_MAP = {
      "portfolio-builder": { slug: "tax-account-order", title: "계좌별 절세 배치 계산기", reason: "만든 자산배분 조합을 연금·ISA·직투 중 어디에 담을지 바로 확인해 보세요." },
      "guru-portfolio": { slug: "portfolio-backtest", title: "포트폴리오 A vs B 백테스트", reason: "거장 모델과 내 조합의 수익률·MDD를 직접 대결시켜 보세요." },
      "crash-test": { slug: "nasdaq-backtest", title: "나스닥 과거 백테스트", reason: "실제 나스닥 하락장 분할매수 성과를 데이터로 검증해 보세요." },
      "dividend-calendar": { slug: "dividend-calc/schd", title: "SCHD 10년 월배당 계산기", reason: "대표 배당성장 ETF의 10년 뒤 복리 월배당 흐름도 확인해 보세요." },
      "net-worth-rank": { slug: "retirement-drawdown", title: "은퇴 후 자산 인출 시뮬레이터", reason: "FIRE 달성 이후 100세까지 자산이 고갈되지 않는지 점검해 보세요." },
      "if-bought-stock": { slug: "subscription-leak", title: "구독료·고정비 누수 진단기", reason: "매달 새는 고정비를 투자로 돌렸을 때 10년 뒤 자산 격차를 확인해 보세요." },
      "capital-gains-tax": { path: "/isa-pension/", title: "ISA · 연금저축 · 해외직투 절세 비교", desc: "양도세 250만 원 공제 이후 절세 계좌 배분까지 바로 점검하세요." },
      "dividend-calc": { path: "/dividend-calc/schd/", title: "SCHD 배당성장 월배당 시뮬레이터", desc: "배당성장률을 반영한 10년 뒤 세후 월배당을 이어서 확인하세요." },
      "dividend-calc/schd": { path: "/financial-income-tax/", title: "금융소득 종합과세 2,000만 원 계산기", desc: "배당이 커질수록 건보료·종합과세 구간을 미리 점검해 두세요." },
      "drip-compound": { path: "/dividend-calc/schd/", title: "SCHD 배당성장 월배당 시뮬레이터", desc: "대표 배당성장 ETF 기준 세후 현금흐름을 바로 비교해 보세요." },
      "portfolio-backtest": { path: "/etf-compare/", title: "QQQ · QQQM · 국내 ETF 총보수 비교", desc: "포트폴리오 구성 후 실제 ETF 보수와 계좌별 세후 차이를 확인하세요." },
      "nasdaq-backtest": { path: "/nasdaq-200ma/", title: "나스닥100 200일선 이격도 가이드", desc: "백테스트 구간과 함께 현재 200일선 추세 위치를 교차 점검하세요." },
      "etf-compare": { path: "/etf-compare/qqq-vs-qqqm/", title: "QQQ vs QQQM 장기 보수 비교", desc: "실제 투자 기간 기준 보수 절감액을 숫자로 확인하세요." },
      "etf-compare/qqq-vs-qqqm": { path: "/us-stock-fx-return/", title: "미국주식 환율·환차손익 계산기", desc: "환율 변동과 환전 비용이 실질 수익률에 미치는 영향을 점검하세요." },
      "isa-pension": { path: "/tax-account-order/", title: "절세계좌 납입 순서 추천기", desc: "연금저축·IRP·ISA 최적 납입 우선순위를 바로 계산하세요." },
      "tax-account-order": { path: "/year-end-tax-2026/", title: "2026 연말정산 절세액 계산기", desc: "연금·카드·월세 공제를 합산한 예상 세금 절감액을 확인하세요." },
      "year-end-tax-2026": { path: "/card-deduction-ratio/", title: "신용·체크카드 황금비율 계산기", desc: "총급여 25% 문턱 이후 체크카드 최적화 금액을 확인하세요." },
      "salary-net-2026": { path: "/budget-health-check/", title: "월급 가계부 재무건강 진단기", desc: "실수령액 기준으로 저축률과 10년 복리 자산을 바로 진단하세요." },
      "budget-health-check": { path: "/emergency-fund-cma/", title: "비상금 CMA·파킹통장 계산기", desc: "월 필수 생활비 기준 적정 비상금과 월 이자를 계산하세요." },
      "mortgage-compare": { path: "/stress-dsr-calc/", title: "스트레스 DSR 3단계 한도 계산기", desc: "내 연봉 기준 실제 대출 가능 한도를 바로 확인해 보세요." },
      "stress-dsr-calc": { path: "/housing-cost-calc/", title: "아파트 매입 부대비용 계산기", desc: "취득세·중개보수 등 별도 필요 현금을 미리 계산하세요." },
      "housing-cost-calc": { path: "/jeonse-vs-wolse/", title: "전세 vs 월세 실질 주거비 비교", desc: "보증금 기회비용까지 반영해 유리한 주거 형태를 비교하세요." },
      "jeonse-vs-wolse": { path: "/mortgage-compare/", title: "주담대 원리금 vs 원금균등 비교", desc: "내 집 마련 시 대출 상환 방식별 이자 차이를 확인하세요." },
      "refinance-breakeven": { path: "/mortgage-compare/", title: "주담대 원리금 vs 원금균등 비교", desc: "갈아타기 후 상환 방식별 총 이자 절감 효과를 비교하세요." },
      "retirement-drawdown": { path: "/national-pension-bep/", title: "국민연금 조기·정상·연기 손익분기", desc: "은퇴 후 국민연금 수령 시기에 따른 누적 수령액을 비교하세요." },
      "national-pension-bep": { path: "/severance-irp/", title: "퇴직금 일시금 vs IRP 연금 비교", desc: "퇴직소득세 30~40% 감면 효과를 함께 점검하세요." },
      "severance-irp": { path: "/dc-vs-db-pension/", title: "퇴직연금 DB형 vs DC형 비교", desc: "임금상승률과 운용수익률 기준 유리한 제도를 확인하세요." },
      "job-switch-offer": { path: "/salary-net-2026/", title: "2027 연봉 실수령액 계산기", desc: "이직 후 세후 월 실수령액 변화를 정확히 계산하세요." },
      "car-buy-compare": { path: "/budget-health-check/", title: "월급 가계부 재무건강 진단기", desc: "차량 월 유지비가 전체 가계 저축률에 미치는 영향을 확인하세요." },
      "subscription-leak": { path: "/lump-vs-dca/", title: "목돈 거치식 vs 분할매수 비교", desc: "아낀 구독료를 ETF에 꾸준히 적립할 때의 성과를 확인하세요." },
      "stock-averaging": { path: "/leverage-decay/", title: "레버리지 ETF 변동성 끌림 계산기", desc: "물타기 전 2배·3배 레버리지의 횡보장 손실 구조를 점검하세요." },
      "leverage-decay": { path: "/us-stock-fx-return/", title: "미국주식 환율·환차손익 계산기", desc: "미국 ETF 투자 시 환율 변동까지 포함한 실질 수익률을 확인하세요." },
      "us-stock-fx-return": { path: "/capital-gains-tax/", title: "미국주식 양도소득세 계산기", desc: "수익 실현 시 예상 양도소득세와 250만 원 공제를 점검하세요." },
      "freelancer-tax": { path: "/side-hustle-tax/", title: "직장인 부업 세금·건보료 계산기", desc: "근로소득과 사업소득이 합산될 때의 추가 세금을 확인하세요." },
      "side-hustle-tax": { path: "/financial-income-tax/", title: "금융소득 종합과세 계산기", desc: "배당·이자 소득까지 합산한 종합소득 구간을 점검하세요." },
      "financial-income-tax": { path: "/isa-pension/", title: "ISA · 연금저축 · 해외직투 절세 비교", desc: "2,000만 원 한도 관리를 위한 비과세 계좌 전략을 확인하세요." },
      "parental-leave": { path: "/child-gift-compound/", title: "자녀 증여 비과세 복리 계산기", desc: "출산·육아 이후 자녀 비과세 증여 플랜을 함께 세워보세요." },
      "child-gift-compound": { path: "/gift-tax-planner/", title: "10년 주기 증여세 분할 계산기", desc: "가족 증여 한도와 분할 증여 절세 효과를 바로 확인하세요." },
      "gift-tax-planner": { path: "/child-gift-compound/", title: "자녀 증여 비과세 복리 계산기", desc: "비과세 한도를 장기 투자했을 때의 예상 자산을 계산하세요." },
      "unemployment-benefit": { path: "/emergency-fund-cma/", title: "비상금 CMA·파킹통장 계산기", desc: "구직 기간 동안 필요한 비상금 규모를 점검하세요." },
      "lump-vs-dca": { path: "/drip-compound/", title: "배당 재투자(DRIP) 복리 계산기", desc: "적립식 투자에 배당 재투자를 결합한 장기 효과를 확인하세요." },
      "card-deduction-ratio": { path: "/year-end-tax-2026/", title: "2026 연말정산 절세액 계산기", desc: "카드 외 연금·월세·자녀 공제까지 통합 절세액을 계산하세요." },
      "emergency-fund-cma": { path: "/tax-account-order/", title: "절세계좌 납입 순서 추천기", desc: "비상금 확보 후 남는 여유자금의 최적 절세 배분을 확인하세요." },
      "dc-vs-db-pension": { path: "/retirement-drawdown/", title: "은퇴자금 인출·소진 계산기", desc: "은퇴 후 매월 필요한 생활비와 자산 유지 기간을 점검하세요." },
      "fear-greed": { path: "/nasdaq-200ma/", title: "나스닥100 200일선 이격도 진단", desc: "심리 지표와 함께 장기 추세 이탈 여부를 바로 확인하세요." },
      "nasdaq-200ma": { path: "/fear-greed/", title: "오늘의 CNN 공포탐욕지수", desc: "추세 지표와 함께 시장 심리 과열·공포 구간을 점검하세요." }
    };

    // B-2. 주요 계산기 예시 프리셋 버튼 (클릭 시 example_preset_click 전송, 금액 미전송)
    var PRESETS_MAP = {
      "mortgage-compare": [
        { id: "mc_350m", label: "예시: 3.5억 · 4.2% · 30년", vals: { inp_loan: 35000, inp_rate: 4.2, inp_yrs: 30, inp_prepay: 0 } },
        { id: "mc_500m", label: "예시: 5억 · 3.8% · 30년", vals: { inp_loan: 50000, inp_rate: 3.8, inp_yrs: 30, inp_prepay: 0 } }
      ],
      "salary-net-2026": [
        { id: "sal_5000", label: "예시: 연봉 5,000만", vals: { inp_sal: 5000 } },
        { id: "sal_8000", label: "예시: 연봉 8,000만", vals: { inp_sal: 8000 } }
      ],
      "dividend-calc/schd": [
        { id: "schd_30m", label: "예시: 3,000만 · 10년", vals: { sInit: 3000, sYield: 3.6, sGrowth: 10, sYears: 10 } },
        { id: "schd_100m", label: "예시: 1억 · 15년", vals: { sInit: 10000, sYield: 3.6, sGrowth: 10, sYears: 15 } }
      ],
      "retirement-drawdown": [
        { id: "ret_500m", label: "예시: 5억 · 월 300만", vals: { inp_asset: 50000, inp_retAge: 60, inp_spendM: 300, inp_npM: 120, inp_retR: 5.0 } },
        { id: "ret_1000m", label: "예시: 10억 · 월 400만", vals: { inp_asset: 100000, inp_retAge: 60, inp_spendM: 400, inp_npM: 150, inp_retR: 5.5 } }
      ],
      "stress-dsr-calc": [
        { id: "dsr_6000", label: "예시: 연봉 6,000만", vals: { inp_inc: 6000, inp_rate: 4.0, inp_yrs: 30, inp_exist: 0 } },
        { id: "dsr_10000", label: "예시: 맞벌이 1억", vals: { inp_inc: 10000, inp_rate: 4.0, inp_yrs: 30, inp_exist: 0 } }
      ]
    };

    // B-3. 일상어 동의어 매핑 (검색창 확장용)
    window.IB_SYNONYMS = {
      "월급": ["연봉", "실수령액", "세후", "가계부"],
      "집살때": ["주담대", "취득세", "DSR", "아파트", "부대비용"],
      "집": ["주담대", "전세", "월세", "DSR", "취득세"],
      "차살때": ["자동차", "할부", "장기렌트", "리스"],
      "차": ["자동차", "할부", "렌트"],
      "배당": ["SCHD", "월배당", "DRIP", "금융소득"],
      "세금": ["양도세", "연말정산", "종소세", "프리랜서", "증여세", "부업"],
      "노후": ["은퇴", "국민연금", "퇴직금", "IRP", "연금저축"],
      "퇴사": ["실업급여", "퇴직금", "이직", "IRP"],
      "아기": ["육아휴직", "자녀", "증여"],
      "물타기": ["평단가", "추가매수", "레버리지"],
      "백테스트": ["나스닥", "포트폴리오", "과거", "MDD", "CAGR"],
      "포트폴리오": ["백테스트", "QQQ", "SCHD", "자산배분", "MDD"]
    };

    function mountPhase5UI() {
      // 1) 계산 시작/완료 이벤트(calc_start / calc_complete) 바인딩 — 지표형 페이지 제외 + 초기 시그니처(initialSig) 변경 시 1회 전송
      var EXCLUDED_INDICATOR_SLUGS = ["fear-greed", "seohak-temp"];
      if (slug && NEXT_TOOL_MAP[slug] && EXCLUDED_INDICATOR_SLUGS.indexOf(slug) === -1) {
        var userModified = false;
        var calcStartSent = false;
        var firstValidCalcSent = false;
        var calcDebounceTimer = null;
        function getInputSig() {
          var vals = [];
          document.querySelectorAll("input, select").forEach(function(el) {
            vals.push((el.id || el.name || "") + "=" + (el.type === "checkbox" || el.type === "radio" ? (el.checked ? "1" : "0") : String(el.value || "")));
          });
          return vals.join("|");
        }
        var initialSig = getInputSig();

        function isResultValid() {
          var box = document.getElementById("verdictOut") || document.getElementById("kpiOut") || document.getElementById("resultArea") || document.getElementById("txOut") || document.getElementById("isOut") || document.getElementById("dvOut") || document.querySelector(".result, .res-box");
          if (!box) return false;
          var txt = (box.textContent || "").trim();
          if (!txt) return false;
          if (/입력해 주세요|입력 필요|0보다 큰|사이의 숫자로|NaN|undefined|Infinity|오류|계산할 수 없/.test(txt)) return false;
          return true;
        }

        function tryFireFirstValidCalc() {
          if (firstValidCalcSent || !userModified) return;
          if (getInputSig() === initialSig) return;
          if (isResultValid()) {
            firstValidCalcSent = true;
            window.ibTrackEvent("calc_complete", { tool_slug: slug });
          }
        }

        document.querySelectorAll("input, select").forEach(function(inp) {
          ["input", "change"].forEach(function(evName) {
            inp.addEventListener(evName, function(ev) {
              if (window.__ibIsRestoring) return;
              if (ev && ev.isTrusted === false && !window.__ibPresetTriggered) return;
              if (!calcStartSent) {
                calcStartSent = true;
                window.ibTrackEvent("calc_start", { tool_slug: slug });
              }
              userModified = true;
              if (calcDebounceTimer) clearTimeout(calcDebounceTimer);
              calcDebounceTimer = setTimeout(tryFireFirstValidCalc, 350);
            });
          });
        });

        var calcBtns = document.querySelectorAll("button");
        calcBtns.forEach(function(b) {
          var t = (b.textContent || "").trim();
          if (/계산|비교|진단|시뮬레이션|확인/.test(t)) {
            b.addEventListener("click", function() {
              if (userModified) setTimeout(tryFireFirstValidCalc, 100);
            });
          }
        });
      }

      // 2) 계산 결과 하단 다음 추천 계산기 1개 주입
      var nextInfo = NEXT_TOOL_MAP[slug];
      if (nextInfo && !document.getElementById("ibNextToolCard")) {
        var anchor = document.getElementById("verdictOut") || document.getElementById("kpiOut") || document.querySelector("main") || document.body;
        var card = document.createElement("div");
        card.id = "ibNextToolCard";
        card.style.cssText = "margin:18px 0 6px;padding:14px 16px;border-radius:14px;background:rgba(15,23,42,0.72);border:1px solid rgba(56,189,248,0.28);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;";
        card.innerHTML =
          '<div style="min-width:200px;flex:1;">' +
            '<div style="font-size:11px;font-weight:800;color:#38bdf8;letter-spacing:.4px;margin-bottom:3px;">다음으로 많이 보는 계산기</div>' +
            '<div style="font-size:14.5px;font-weight:800;color:#f1f5f9;">' + nextInfo.title + '</div>' +
            '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">' + nextInfo.desc + '</div>' +
          '</div>' +
          '<a href="' + nextInfo.path + '" id="ibNextToolLink" style="display:inline-flex;align-items:center;justify-content:center;padding:9px 14px;border-radius:10px;background:#0284c7;color:#fff;font-size:12.5px;font-weight:800;text-decoration:none;white-space:nowrap;min-height:36px;">바로 계산하기 →</a>';
        if (anchor && anchor.parentNode && anchor !== document.body) {
          anchor.parentNode.insertBefore(card, anchor.nextSibling);
        } else {
          document.body.appendChild(card);
        }
        var lnk = document.getElementById("ibNextToolLink");
        if (lnk) lnk.addEventListener("click", function() {
          window.ibTrackEvent("next_tool_click", { tool_slug: slug, target_slug: nextInfo.path.replace(/^\/|\/$/g, "") });
        });
      }

      // 3) 주요 계산기 예시 프리셋 버튼 주입
      var presets = PRESETS_MAP[slug];
      if (presets && !document.getElementById("ibPresetBar")) {
        var firstInput = document.querySelector("input[type='number'], input[id^='inp_'], input[id^='s']");
        var host = firstInput ? (firstInput.closest(".card, section, form") || firstInput.parentNode) : null;
        if (host) {
          var pbar = document.createElement("div");
          pbar.id = "ibPresetBar";
          pbar.style.cssText = "display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 12px;";
          var lbl = document.createElement("span");
          lbl.textContent = "빠른 예시:";
          lbl.style.cssText = "font-size:11.5px;color:#94a3b8;font-weight:700;margin-right:2px;";
          pbar.appendChild(lbl);
          presets.forEach(function(pr) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = pr.label;
            btn.style.cssText = "padding:5px 10px;border-radius:999px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.32);color:#e0f2fe;font-size:11.5px;font-weight:700;cursor:pointer;min-height:30px;";
            btn.addEventListener("click", function() {
              window.__ibPresetTriggered = true;
              try {
                Object.keys(pr.vals).forEach(function(id) {
                  var el = document.getElementById(id);
                  if (el) { el.value = String(pr.vals[id]); el.dispatchEvent(new Event("input", { bubbles: true })); }
                });
                if (typeof window.runCalc === "function") window.runCalc();
                else if (typeof window.runSchd === "function") window.runSchd();
              } finally {
                window.__ibPresetTriggered = false;
              }
              window.ibTrackEvent("example_preset_click", { tool_slug: slug, preset_id: pr.id });
            });
            pbar.appendChild(btn);
          });
          host.insertBefore(pbar, host.firstChild);
        }
      }

      // 4) 일상어 동의어 검색 확장 (메인·계산기 허브 검색창)
      var searchInputs = document.querySelectorAll("input[type='search'], input[id*='search' i], input[id*='Search'], input[placeholder*='검색']");
      searchInputs.forEach(function(si) {
        if (si.dataset.ibSynBound) return;
        si.dataset.ibSynBound = "1";
        si.addEventListener("input", function() {
          var q = (si.value || "").trim();
          var syns = window.IB_SYNONYMS[q];
          if (!syns) return;
          var cards = document.querySelectorAll("[data-tool-card], .tool-card, .calc-card, a[href*='/']");
          cards.forEach(function(c) {
            var txt = (c.textContent || "");
            if (syns.some(function(w) { return txt.indexOf(w) !== -1; })) {
              c.style.display = "";
            }
          });
        });
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountPhase5UI);
    } else {
      mountPhase5UI();
    }
  } catch (_e) {}
})();

// ==============================================================================
// 10) Top 10 UX & Growth Module (inputmode=decimal + KRW hint + URL share + PNG card + 390px compact + 2026 trust badge)
// ==============================================================================
(function() {
  try {
    if (window.__ibTop10UxBooted) return;
    window.__ibTop10UxBooted = true;

    var rawPath = (window.location.pathname || "/").replace(/index\.html$/i, "");
    if (!rawPath.endsWith("/")) rawPath += "/";
    var slug = rawPath.replace(/^\/|\/$/g, "");
    if (!slug || slug === "links" || slug === "about" || slug === "privacy.html" || slug === "calculators") return;

    var PNG_ENABLED_SLUGS = {
      "us-stock-fx-return": 1,
      "capital-gains-tax": 1,
      "isa-pension": 1,
      "dividend-calc/schd": 1,
      "stress-dsr-calc": 1,
      "portfolio-backtest": 1
    };

    function formatKoreanAmount(num, isManUnit) {
      if (!Number.isFinite(num) || num === 0) return "";
      var sign = num < 0 ? "-" : "";
      var abs = Math.abs(num);
      var won = isManUnit ? Math.round(abs * 10000) : Math.round(abs);
      if (won >= 100000000) {
        var eok = Math.floor(won / 100000000);
        var man = Math.round((won % 100000000) / 10000);
        return sign + eok.toLocaleString("ko-KR") + "억" + (man ? " " + man.toLocaleString("ko-KR") + "만 원" : " 원");
      }
      if (won >= 10000) {
        return sign + Math.round(won / 10000).toLocaleString("ko-KR") + "만 원";
      }
      return sign + won.toLocaleString("ko-KR") + "원";
    }

    function showMiniToast(msg) {
      var prev = document.getElementById("ibMiniToast");
      if (prev) prev.remove();
      var t = document.createElement("div");
      t.id = "ibMiniToast";
      t.textContent = msg;
      t.style.cssText = "position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:9999;background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.55);padding:9px 16px;border-radius:999px;font-size:12.5px;font-weight:700;box-shadow:0 10px 28px rgba(0,0,0,0.5);white-space:nowrap;";
      document.body.appendChild(t);
      setTimeout(function() { if (t.parentNode) t.remove(); }, 2200);
    }

    function downloadSummaryPng() {
      try {
        var canvas = document.createElement("canvas");
        canvas.width = 1080;
        canvas.height = 620;
        var ctx = canvas.getContext("2d");
        if (!ctx) { showMiniToast("이 브라우저에서는 PNG 저장을 지원하지 않습니다."); return; }

        // Background
        var grad = ctx.createLinearGradient(0, 0, 1080, 620);
        grad.addColorStop(0, "#070b14");
        grad.addColorStop(1, "#0f1c33");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 620);

        // Border frame
        ctx.strokeStyle = "rgba(56,189,248,0.4)";
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, 1032, 572);

        // Header brand
        ctx.fillStyle = "#38bdf8";
        ctx.font = "700 22px Pretendard, -apple-system, sans-serif";
        ctx.fillText("INVESTINGBABY · 재테크베이비 계산 요약", 56, 78);

        var h1 = (document.querySelector("h1") && document.querySelector("h1").textContent || document.title).trim();
        ctx.fillStyle = "#f8fafc";
        ctx.font = "800 34px Pretendard, -apple-system, sans-serif";
        ctx.fillText(h1.slice(0, 34), 56, 128);

        // Extract up to 4 KPIs
        var kpis = Array.prototype.slice.call(document.querySelectorAll("#kpiOut .kpi, #verdictOut .kpi")).slice(0, 4);
        var yTop = 165;
        kpis.forEach(function(el, i) {
          var col = i % 2, row = Math.floor(i / 2);
          var x = 56 + col * 494, y = yTop + row * 126;
          ctx.fillStyle = "rgba(15,23,42,0.88)";
          ctx.fillRect(x, y, 474, 108);
          ctx.strokeStyle = "rgba(148,163,184,0.28)";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x, y, 474, 108);

          var kl = (el.querySelector(".kl, .k-lbl") && el.querySelector(".kl, .k-lbl").textContent || "").trim();
          var kv = (el.querySelector(".kv, .k-val") && el.querySelector(".kv, .k-val").textContent || "").trim();
          ctx.fillStyle = "#94a3b8";
          ctx.font = "600 18px Pretendard, -apple-system, sans-serif";
          ctx.fillText(kl.slice(0, 26), x + 20, y + 36);
          ctx.fillStyle = "#5eead4";
          ctx.font = "800 32px Pretendard, -apple-system, sans-serif";
          ctx.fillText(kv.slice(0, 22), x + 20, y + 82);
        });

        // Verdict line
        var vEl = document.getElementById("verdictOut");
        var vTxt = (vEl && vEl.textContent || "").replace(/\s+/g, " ").trim();
        if (vTxt) {
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "600 20px Pretendard, -apple-system, sans-serif";
          ctx.fillText(vTxt.slice(0, 52), 56, 468);
          if (vTxt.length > 52) ctx.fillText(vTxt.slice(52, 104) + (vTxt.length > 104 ? "..." : ""), 56, 500);
        }

        // Footer
        ctx.fillStyle = "#64748b";
        ctx.font = "600 17px Pretendard, -apple-system, sans-serif";
        ctx.fillText("investingbaby.com/" + slug + "/  |  정보 제공용 시뮬레이션 (투자·세무 자문 아님)", 56, 566);

        var a = document.createElement("a");
        a.download = "investingbaby_" + slug.replace(/\//g, "_") + ".png";
        a.href = canvas.toDataURL("image/png");
        a.click();
        if (window.ibTrackEvent) {
          window.ibTrackEvent("result_share_click", { tool_slug: slug, cta_slot: "save_png" });
          window.ibTrackEvent("share_success", { tool_slug: slug, share_type: "ibSharePngBtn", cta_slot: "save_png" });
        }
        showMiniToast("결과 요약 카드 PNG를 저장했습니다.");
      } catch (_e) {
        showMiniToast("PNG 저장 중 오류가 발생했습니다.");
      }
    }

    function mountTop10Ux() {
      // 1) Top 6: 390px Above-the-Fold compact CSS & 44px touch targets
      if (!document.getElementById("ib-top10-ux-style")) {
        var st = document.createElement("style");
        st.id = "ib-top10-ux-style";
        st.textContent =
          ".ib-krw-hint{font-size:11px;color:#38bdf8;margin-top:3px;min-height:14px;font-weight:600;}" +
          ".ib-trust-2026{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:#94a3b8;background:rgba(15,23,42,0.7);border:1px solid rgba(56,189,248,0.22);border-radius:10px;padding:6px 11px;margin:0 0 12px;}" +
          "@media(max-width:640px){" +
            ".wrap,main{padding-top:14px !important;}" +
            "h1{font-size:20px !important;margin-bottom:6px !important;}" +
            ".lead{font-size:13px !important;margin-bottom:10px !important;line-height:1.5 !important;}" +
            ".card{padding:14px !important;margin-bottom:12px !important;}" +
            "input[type='number'],input[type='text'],select{min-height:44px !important;font-size:16px !important;}.v9-nav,.top-nav,.sub-nav{scrollbar-width:thin !important;scrollbar-color:rgba(148,163,184,0.45) transparent !important;}.v9-nav::-webkit-scrollbar,.top-nav::-webkit-scrollbar{height:4px !important;display:block !important;}.v9-nav::-webkit-scrollbar-thumb,.top-nav::-webkit-scrollbar-thumb{background:rgba(148,163,184,0.45);border-radius:4px;}.ib-all-tools-sticky{position:sticky;right:0;flex:0 0 auto;background:linear-gradient(90deg,rgba(7,10,15,0.6),#0f172a 24%);padding:6px 10px;border-radius:8px;border:1px solid rgba(56,189,248,0.45);color:#7dd3fc !important;font-weight:800;font-size:12px;text-decoration:none;white-space:nowrap;z-index:5;}" +
          "}";
        (document.head || document.documentElement).appendChild(st);
      }

      // 1b) [S27] Pin '전체 도구' CTA on horizontal nav bars across subpages
      var navBar = document.querySelector(".v9-nav, .top-nav, header nav");
      if (navBar && !document.getElementById("ibAllToolsSticky")) {
        var allLink = document.createElement("a");
        allLink.id = "ibAllToolsSticky";
        allLink.className = "ib-all-tools-sticky";
        allLink.href = "../#all-tools";
        allLink.textContent = "전체 도구 44종 ↗";
        navBar.appendChild(allLink);
      }

      // 2) Top 9: Standardized 2026 trust/source badge under lead
      if (!document.getElementById("ibTrustBadge2026")) {
        var lead = document.querySelector(".lead") || document.querySelector("h1");
        if (lead && lead.parentNode) {
          var tb = document.createElement("div");
          tb.id = "ibTrustBadge2026";
          tb.className = "ib-trust-2026";
          tb.innerHTML = '<span style="color:#34d399;font-weight:800;">✓ 입력값은 저장하지 않아요</span><span>· 참고용 계산</span>';
          lead.parentNode.insertBefore(tb, lead.nextSibling);
        }
      }

      // 3) Top 1: inputmode="decimal" + live Korean monetary hint on all number inputs
      var numInputs = document.querySelectorAll("input[type='number']");
      numInputs.forEach(function(inp) {
        if (!inp.getAttribute("inputmode")) inp.setAttribute("inputmode", "decimal");
        var lblEl = inp.id ? document.querySelector("label[for='" + inp.id + "']") : null;
        if (!lblEl && inp.closest) lblEl = inp.closest("label");
        var lblTxt = lblEl ? (lblEl.textContent || "") : "";
        var isMoney = /만\s*원|원금|연봉|급여|보증금|월세|대출|매매가|소득|지출|생활비|적립|투자금|금액/.test(lblTxt) && !/%|개월|년|세|회|주/.test(lblTxt.replace(/10년|20년|30년|6\+6/g, ""));
        if (isMoney && inp.parentNode && !inp.parentNode.querySelector(".ib-krw-hint")) {
          var isMan = /만\s*원/.test(lblTxt);
          var hint = document.createElement("div");
          hint.className = "ib-krw-hint";
          var updateHint = function() {
            var v = Number(inp.value);
            hint.textContent = (inp.value !== "" && Number.isFinite(v) && v !== 0) ? ("= " + formatKoreanAmount(v, isMan)) : "";
          };
          inp.addEventListener("input", updateHint);
          updateHint();
          inp.parentNode.appendChild(hint);
        }
      });

      // 4) Top 2: Restore calculator inputs from URL query parameters (?inp_krw=2000...)
      try {
        var rawHash = (window.location.hash || "").replace(/^#/, "");
        var qs = new URLSearchParams(rawHash && rawHash.indexOf("=") !== -1 ? rawHash : (window.location.search || ""));
        var restored = false;
        qs.forEach(function(val, key) {
          if (/^utm_/i.test(key)) return;
          var el = document.getElementById(key) || document.getElementById("inp_" + key);
          if (el && (el.tagName === "INPUT" || el.tagName === "SELECT")) {
            if (el.type === "checkbox") {
              el.checked = (val === "1" || val === "true");
            } else if (/^-?\d*\.?\d+$/.test(val) || el.tagName === "SELECT") {
              el.value = val;
            }
            restored = true;
          }
        });
        if (restored) {
          if (typeof window.runCalc === "function") window.runCalc();
          else if (typeof window.runSchd === "function") window.runSchd();
          else if (typeof window.calcTax === "function") window.calcTax();
          else if (typeof window.calcIsa === "function") window.calcIsa();
          else if (typeof window.calcDiv === "function") window.calcDiv();
          else if (typeof window.calcEtf === "function") window.calcEtf();
          else if (typeof window.calc === "function") window.calc();
        }
      } catch (_e) {}

      // 5) Top 2 & Top 7: Share URL + Copy Summary + PNG Card bar right below result
      var anchor = document.getElementById("verdictOut") || document.getElementById("kpiOut") || document.getElementById("txOut") || document.getElementById("isOut") || document.getElementById("dvOut") || document.querySelector(".result, .res-box");
      if (anchor && anchor.parentNode && !document.getElementById("ibShareActionBar")) {
        var sbar = document.createElement("div");
        sbar.id = "ibShareActionBar";
        sbar.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 4px;";

        var btnUrl = document.createElement("button");
        btnUrl.id = "ibShareUrlBtn";
        btnUrl.type = "button";
        btnUrl.textContent = "🔗 결과 링크 복사";
        btnUrl.style.cssText = "padding:8px 13px;border-radius:10px;border:1px solid rgba(56,189,248,0.35);background:rgba(56,189,248,0.12);color:#e0f2fe;font-size:12.5px;font-weight:700;cursor:pointer;min-height:44px;white-space:nowrap;";
        btnUrl.addEventListener("click", function() {
          var baseUrl = window.location.origin + window.location.pathname;
          var includeInputs = window.confirm(
            "현재 입력한 금융 조건(금액·수익률 등)을 링크에 포함할까요?\n\n" +
            "• [확인] 입력값 포함 링크 복사 (직접 공유 동의)\n" +
            "• [취소] 입력값 제외 기본 링크만 복사 (개인정보 보호 권장)"
          );
          var shareUrl = baseUrl;
          if (includeInputs) {
            var p = new URLSearchParams();
            document.querySelectorAll("input[id], select[id]").forEach(function(el) {
              if (el.type === "hidden" || el.type === "file") return;
              var k = el.id.replace(/^inp_/, "");
              if (el.type === "checkbox") p.set(k, el.checked ? "1" : "0");
              else if (el.value !== "") p.set(k, el.value);
            });
            if (p.toString()) shareUrl = baseUrl + "#" + p.toString();
          }
          var toastMsg = includeInputs ? "입력값 포함 링크가 복사되었습니다!" : "입력값 제외 기본 링크가 복사되었습니다! (개인정보 보호)";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).then(function() { showMiniToast(toastMsg); if (window.ibTrackEvent) window.ibTrackEvent("share_success", { tool_slug: slug || "unknown", share_type: "ibShareUrlBtn", cta_slot: includeInputs ? "copy_url_optin" : "copy_url_clean" }); }).catch(function() { window.prompt("링크를 복사하세요", shareUrl); });
          } else {
            window.prompt("링크를 복사하세요", shareUrl);
          }
          if (window.ibTrackEvent) window.ibTrackEvent("result_share_click", { tool_slug: slug || "unknown", cta_slot: includeInputs ? "copy_url_optin" : "copy_url_clean" });
        });
        sbar.appendChild(btnUrl);

        function sanitizePersonalAmounts(raw) {
          var s = String(raw || "").replace(/\s+/g, " ").trim();
          s = s.replace(/[+-]?\d[\d,]*(?:\.\d+)?\s*(?:조|억)\s*(?:\d[\d,]*(?:\.\d+)?\s*만)?\s*원/g, "[금액 비공개]");
          s = s.replace(/[+-]?\d[\d,]*(?:\.\d+)?\s*만\s*원/g, "[금액 비공개]");
          s = s.replace(/[+-]?\d[\d,]*(?:\.\d+)?\s*원/g, "[금액 비공개]");
          s = s.replace(/[+-]?\$\s*\d[\d,]*(?:\.\d+)?/g, "[달러 비공개]");
          s = s.replace(/[+-]?\d[\d,]*(?:\.\d+)?\s*(?:달러|USD)/gi, "[달러 비공개]");
          return s.slice(0, 220);
        }
        var btnTxt = document.createElement("button");
        btnTxt.id = "ibShareSafeTextBtn";
        btnTxt.type = "button";
        btnTxt.textContent = "📋 내 금액 제외 요약 복사";
        btnTxt.style.cssText = "padding:8px 13px;border-radius:10px;border:1px solid rgba(148,163,184,0.32);background:rgba(15,23,42,0.85);color:#cbd5e1;font-size:12.5px;font-weight:700;cursor:pointer;min-height:44px;white-space:nowrap;";
        var SAFE_SHARE_TEXT = {
          "capital-gains-tax": "[해외주식 양도세 점검 완료] 올해 250만 원 공제·손익통산 기준을 확인했어요. 연말 T+1 결제일 전에 내 계좌도 10초 만에 체크해 보세요 👉 https://investingbaby.com/capital-gains-tax/",
          "us-stock-fx-return": "[미국주식 환율 실수령 체크] 달러 수익률과 환율·수수료 반영 원화 실수령률 차이를 확인했어요! 환전 전·후 비교해 보기 👉 https://investingbaby.com/us-stock-fx-return/",
          "salary-net-2026": "[연봉 실수령 체크] 4대보험과 세금을 뺀 월급을 확인했어요 👉 https://investingbaby.com/salary-net-2026/",
          "year-end-tax-2026": "[2027 연말정산(2026 귀속) 사전 점검] 연금·월세·카드 공제 한도 달성 여부를 미리 체크했어요! 로그인 없이 10초 시뮬레이션 👉 https://investingbaby.com/year-end-tax-2026/",
          "dividend-calc/schd": "[SCHD 배당성장 시뮬레이션] 분기 실분배와 미국 15% 원천징수 반영 세후 현금흐름·배당 재투자(DRIP) 효과를 확인했어요 👉 https://investingbaby.com/dividend-calc/schd/",
          "etf-compare/qqq-vs-qqqm": "[QQQ vs QQQM 비교 완료] QQQ 보수 0.18% vs QQQM 0.15%(0.03%p 차이)와 기존 보유자 양도세 갈아타기 손익을 비교해 봤어요 👉 https://investingbaby.com/etf-compare/qqq-vs-qqqm/"
        };
        btnTxt.addEventListener("click", function() {
          var subSlug = (window.location.pathname || "/").replace(/^\/+|\/+$/g, "").replace(/\/index\.html$/i, "");
          var summary = SAFE_SHARE_TEXT[subSlug] || (SAFE_SHARE_TEXT[slug] || ((document.title || '재테크베이비 계산기').split('|')[0].trim() + ' — 로그인 없이 100% 브라우저 로컬 계산'));
          if (!summary) {
            var ttl = (document.querySelector("h1") && document.querySelector("h1").textContent || document.title).trim();
            var rawTxt = (document.getElementById("verdictOut") && document.getElementById("verdictOut").textContent)
              || (anchor && anchor.textContent)
              || "";
            var cleanTxt = sanitizePersonalAmounts(rawTxt);
            summary = "[" + ttl + "]\n" + (cleanTxt || "재테크베이비 2026 기준 시뮬레이션 완료") + "\n👉 " + window.location.origin + window.location.pathname;
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summary).then(function() { showMiniToast("내 금액을 제외한 결과 요약을 복사했습니다!"); if (window.ibTrackEvent) window.ibTrackEvent("share_success", { tool_slug: slug || "unknown", share_type: "ibShareSafeTextBtn", cta_slot: "copy_text_safe" }); }).catch(function() { window.prompt("요약을 복사하세요", summary); });
          } else {
            window.prompt("요약을 복사하세요", summary);
          }
          if (window.ibTrackEvent) window.ibTrackEvent("result_share_click", { tool_slug: slug, cta_slot: "copy_text_safe" });
        });
        sbar.appendChild(btnTxt);

        if (PNG_ENABLED_SLUGS[slug]) {
          var btnPng = document.createElement("button");
          btnPng.id = "ibSharePngBtn";
          btnPng.type = "button";
          btnPng.textContent = "🖼️ 결과 카드 PNG 저장";
          btnPng.style.cssText = "padding:8px 13px;border-radius:10px;border:1px solid rgba(52,211,153,0.38);background:rgba(52,211,153,0.12);color:#a7f3d0;font-size:12.5px;font-weight:700;cursor:pointer;min-height:44px;white-space:nowrap;";
          btnPng.addEventListener("click", downloadSummaryPng);
          sbar.appendChild(btnPng);
        }

        anchor.parentNode.insertBefore(sbar, anchor.nextSibling);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountTop10Ux);
    } else {
      mountTop10Ux();
    }
  } catch (_e) {}
})();


/* === IB UNIFIED SUBPAGE HEADER HARMONIZER (V1) === */
(function() {
  try {
    function mountUnifiedSubHeader() {
      var hdr = document.querySelector("header.v9-hdr");
      if (!hdr) return;

      if (!document.getElementById("ibUnifiedSubHdrStyle")) {
        var st = document.createElement("style");
        st.id = "ibUnifiedSubHdrStyle";
        st.textContent = [
          "header.v9-hdr{position:sticky!important;top:0!important;z-index:60!important;background:rgba(11,17,28,0.92)!important;backdrop-filter:blur(12px)!important;border-bottom:1px solid rgba(148,163,184,0.16)!important;width:100%!important;box-sizing:border-box!important;}",
          "html[data-theme='light'] header.v9-hdr{background:rgba(255,255,255,0.94)!important;border-bottom-color:rgba(15,23,42,0.12)!important;}",
          "header.v9-hdr .v9-hdr-top{max-width:1260px!important;margin:0 auto!important;padding:10px 18px!important;min-height:58px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;box-sizing:border-box!important;}",
          "header.v9-hdr .v9-brand{display:inline-flex!important;align-items:center!important;gap:9px!important;text-decoration:none!important;color:#f8fafc!important;font-weight:800!important;white-space:nowrap!important;flex-shrink:0!important;}",
          "html[data-theme='light'] header.v9-hdr .v9-brand{color:#0f172a!important;}",
          "header.v9-hdr .v9-brand-logo{width:30px!important;height:30px!important;border-radius:9px!important;background:linear-gradient(135deg,#0ea5e9,#10b981)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;flex-shrink:0!important;}",
          "header.v9-hdr .v9-brand-txt{display:inline-flex!important;align-items:center!important;gap:6px!important;font-size:14.5px!important;line-height:1.2!important;}",
          "header.v9-hdr .v9-brand-sep{opacity:0.45!important;}",
          "header.v9-hdr .v9-brand-sub{font-size:13px!important;font-weight:700!important;opacity:0.82!important;}",
          "header.v9-hdr .hdr-links{display:flex!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important;}",
          "header.v9-hdr .v9-home-link,header.v9-hdr .ib-theme-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:36px!important;padding:6px 12px!important;border-radius:10px!important;border:1px solid rgba(148,163,184,0.24)!important;background:rgba(30,41,59,0.72)!important;color:#e2e8f0!important;font-size:12.5px!important;font-weight:700!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer!important;}",
          "html[data-theme='light'] header.v9-hdr .v9-home-link,html[data-theme='light'] header.v9-hdr .ib-theme-btn{background:#f1f5f9!important;color:#0f172a!important;border-color:rgba(15,23,42,0.16)!important;}",
          "header.v9-hdr .v9-nav-bar{max-width:1260px!important;margin:0 auto!important;padding:4px 18px 10px!important;gap:8px!important;}",
          "header.v9-hdr .v9-nav-pill{white-space:nowrap!important;min-height:38px!important;}",
          "html[data-theme='light'] body{background:#f8fafc!important;color:#0f172a!important;}",
          "html[data-theme='light'] .card,html[data-theme='light'] .sec-card,html[data-theme='light'] .box,html[data-theme='light'] .kpi,html[data-theme='light'] .verdict{background:#ffffff!important;color:#0f172a!important;border-color:rgba(15,23,42,0.12)!important;}",
          "html[data-theme='light'] .lead,html[data-theme='light'] .sub,html[data-theme='light'] label,html[data-theme='light'] .muted{color:#475569!important;}",
          "@media(max-width:640px){",
          "header.v9-hdr .v9-hdr-top{padding:8px 12px!important;min-height:52px!important;flex-wrap:wrap!important;gap:8px!important;}",
          "header.v9-hdr .hdr-links{width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;}",
          "header.v9-hdr .hdr-links::-webkit-scrollbar{display:none!important;}",
          "header.v9-hdr .v9-home-link,header.v9-hdr .ib-theme-btn,header.v9-hdr .v9-nav-pill{min-height:44px!important;padding:8px 12px!important;font-size:13px!important;}",
          "header.v9-hdr .v9-nav-bar{padding:4px 12px 8px!important;flex-wrap:nowrap!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;scrollbar-width:none!important;}",
          "header.v9-hdr .v9-nav-bar::-webkit-scrollbar{display:none!important;}",
          "}"
        ].join("\n");
        document.head.appendChild(st);
      }

      // Sync theme state from localStorage
      var savedTheme = "";
      try { savedTheme = localStorage.getItem("ib_theme") || localStorage.getItem("theme") || ""; } catch (_e) {}
      if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light");

      var linksBox = hdr.querySelector(".hdr-links");
      if (linksBox) {
        var hasCalcLink = Array.prototype.some.call(linksBox.querySelectorAll("a"), function(a) {
          return (a.getAttribute("href") || "").indexOf("calculators") !== -1;
        });
        var isCalcHub = window.location.pathname.indexOf("/calculators") !== -1;
        if (!hasCalcLink && !isCalcHub) {
          var aHub = document.createElement("a");
          aHub.className = "v9-home-link";
          aHub.href = "/calculators/";
          aHub.textContent = "전체 계산기";
          linksBox.appendChild(aHub);
        }
        if (!linksBox.querySelector(".ib-theme-btn")) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "ib-theme-btn";
          btn.textContent = document.documentElement.getAttribute("data-theme") === "light" ? "다크" : "라이트";
          btn.addEventListener("click", function() {
            var isLight = document.documentElement.getAttribute("data-theme") === "light";
            if (isLight) {
              document.documentElement.removeAttribute("data-theme");
              btn.textContent = "라이트";
              try { localStorage.setItem("ib_theme", "dark"); } catch (_e) {}
            } else {
              document.documentElement.setAttribute("data-theme", "light");
              btn.textContent = "다크";
              try { localStorage.setItem("ib_theme", "light"); } catch (_e) {}
            }
          });
          linksBox.appendChild(btn);
        }
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountUnifiedSubHeader);
    } else {
      mountUnifiedSubHeader();
    }
  } catch (_e) {}
})();


/* === IB MOBILE RETENTION ENGINE V1 (#1 Bottom Dock, #4 Favorites, #9 Snapshot Compare, #10 Quick Chips) === */
(function(){
  try {
    function mountMobileRetentionEngine() {
      var path = window.location.pathname || "/";
      var slug = path.replace(/^\/|\/$/g, "") || "home";
      if (slug === "links") return;

      // Inject shared CSS for Bottom Dock, Pin Button, Snapshot Compare, Quick Chips
      if (!document.getElementById("ibRetEngineStyle")) {
        var st = document.createElement("style");
        st.id = "ibRetEngineStyle";
        st.textContent = [
          ".ib-fav-pin{display:inline-flex;align-items:center;gap:5px;min-height:38px;padding:6px 12px;border-radius:10px;border:1px solid rgba(250,204,21,0.35);background:rgba(250,204,21,0.1);color:#fde047;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;margin:8px 0 4px;}",
          ".ib-fav-pin.pinned{background:rgba(250,204,21,0.24);border-color:#facc15;}",
          ".ib-qchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px;}",
          ".ib-qchip{min-height:34px;padding:4px 9px;border-radius:8px;border:1px solid rgba(148,163,184,0.26);background:rgba(30,41,59,0.68);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;}",
          ".ib-qchip:active{background:rgba(56,189,248,0.22);border-color:#38bdf8;}",
          ".ib-snap-box{margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;}",
          ".ib-snap-item{background:rgba(15,23,42,0.82);border:1px solid rgba(56,189,248,0.25);border-radius:12px;padding:10px 12px;font-size:12px;color:#cbd5e1;}",
          ".ib-mob-dock{display:none;}",
          ".ib-fav-drawer{display:none;position:fixed;left:12px;right:12px;bottom:76px;z-index:9998;background:#0f172a;border:1px solid rgba(56,189,248,0.35);border-radius:16px;padding:14px;box-shadow:0 12px 32px rgba(0,0,0,0.55);max-height:55vh;overflow-y:auto;}",
          ".ib-fav-drawer.open{display:block;}",
          "@media(max-width:640px){",
          "body{padding-bottom:78px!important;}",
          ".ib-mob-dock{display:flex!important;position:fixed;left:0;right:0;bottom:0;z-index:9997;background:rgba(11,17,28,0.96);backdrop-filter:blur(12px);border-top:1px solid rgba(148,163,184,0.2);padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px));justify-content:space-around;align-items:center;gap:4px;}",
          "html[data-theme='light'] .ib-mob-dock{background:rgba(255,255,255,0.97);border-top-color:rgba(15,23,42,0.12);}",
          ".ib-dock-btn{flex:1;min-height:46px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-decoration:none;color:#94a3b8;font-size:11px;font-weight:700;background:transparent;border:none;cursor:pointer;border-radius:10px;white-space:nowrap;}",
          ".ib-dock-btn.active,.ib-dock-btn:active{color:#38bdf8;background:rgba(56,189,248,0.12);}",
          "}"
        ].join("\n");
        document.head.appendChild(st);
      }

      // #4 Favorites Storage Helper
      var FAV_KEY = "ib_fav_tools_v1";
      function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (_e) { return []; } }
      function saveFavs(list) { try { localStorage.setItem(FAV_KEY, JSON.stringify(list.slice(0,12))); } catch (_e) {} }

      // Mount Pin button on tool subpages (not home / calculators)
      if (slug !== "home" && slug !== "calculators" && slug !== "about") {
        var h1 = document.querySelector("h1");
        if (h1 && h1.parentNode && !document.getElementById("ibFavPinBtn")) {
          var toolTitle = h1.textContent.trim();
          var pinBtn = document.createElement("button");
          pinBtn.id = "ibFavPinBtn";
          pinBtn.type = "button";
          pinBtn.className = "ib-fav-pin";
          function syncPin() {
            var favs = getFavs();
            var isPinned = favs.some(function(x){ return x.slug === slug; });
            pinBtn.classList.toggle("pinned", isPinned);
            pinBtn.textContent = isPinned ? "★ 즐겨찾기 저장됨" : "☆ 이 도구 즐겨찾기";
          }
          pinBtn.addEventListener("click", function(){
            var favs = getFavs();
            var exists = favs.some(function(x){ return x.slug === slug; });
            if (exists) favs = favs.filter(function(x){ return x.slug !== slug; });
            else favs.unshift({ slug: slug, title: toolTitle, url: "/" + slug + "/" });
            saveFavs(favs);
            syncPin();
          });
          syncPin();
          h1.parentNode.insertBefore(pinBtn, h1.nextSibling);
        }
      }

      // #10 Quick Amount Chips (+100만 / +500만 / +1000만) on KRW 만원 inputs
      if (slug !== "home" && slug !== "calculators") {
        document.querySelectorAll('input[type="number"]').forEach(function(inp){
          if (inp.dataset.ibChipsMounted) return;
          var lbl = inp.parentNode && inp.parentNode.querySelector("label");
          var txt = (lbl ? lbl.textContent : "") + " " + (inp.placeholder || "");
          if (txt.indexOf("만 원") === -1 && txt.indexOf("만원") === -1) return;
          inp.dataset.ibChipsMounted = "1";
          var row = document.createElement("div");
          row.className = "ib-qchips";
          [100, 500, 1000].forEach(function(delta){
            var b = document.createElement("button");
            b.type = "button";
            b.className = "ib-qchip";
            b.textContent = "+" + delta.toLocaleString() + "만";
            b.addEventListener("click", function(){
              var cur = parseFloat(inp.value) || 0;
              inp.value = Math.round(cur + delta);
              inp.dispatchEvent(new Event("input", { bubbles: true }));
              inp.dispatchEvent(new Event("change", { bubbles: true }));
            });
            row.appendChild(b);
          });
          inp.parentNode.appendChild(row);
        });
      }

      // #9 Calculator Scenario Snapshot Compare (save up to 3 results)
      var shareBar = document.getElementById("ibShareActionBar");
      if (shareBar && !document.getElementById("ibSnapSaveBtn")) {
        var snaps = [];
        var snapBox = document.createElement("div");
        snapBox.id = "ibSnapCompareBox";
        snapBox.className = "ib-snap-box";
        shareBar.parentNode.insertBefore(snapBox, shareBar.nextSibling);

        var snapBtn = document.createElement("button");
        snapBtn.id = "ibSnapSaveBtn";
        snapBtn.type = "button";
        snapBtn.textContent = "📌 결과 비교 저장";
        snapBtn.style.cssText = "padding:8px 13px;border-radius:10px;border:1px solid rgba(167,139,250,0.4);background:rgba(167,139,250,0.14);color:#ddd6fe;font-size:12.5px;font-weight:700;cursor:pointer;min-height:44px;white-space:nowrap;";
        snapBtn.addEventListener("click", function(){
          var vEl = document.getElementById("verdictOut") || document.getElementById("txOut") || document.getElementById("isOut") || document.getElementById("dvOut") || document.getElementById("kpiOut");
          var txt = vEl ? vEl.textContent.replace(/\s+/g, " ").trim().slice(0, 110) : "결과 저장됨";
          snaps.unshift({ idx: snaps.length + 1, txt: txt });
          if (snaps.length > 3) snaps = snaps.slice(0, 3);
          snapBox.innerHTML = snaps.map(function(s, i){
            return '<div class="ib-snap-item"><strong style="color:#a78bfa;">비교안 #' + (snaps.length - i) + '</strong><div style="margin-top:4px;line-height:1.45;">' + s.txt + '</div></div>';
          }).join("");
        });
        shareBar.appendChild(snapBtn);
      }

      // #1 Mobile Bottom Sticky 5-Tab App Dock + Favorites Drawer
      if (false && !document.getElementById("ibMobileDock")) { /* Disabled per mobile clean chrome policy 261222 */
        var drawer = document.createElement("div");
        drawer.id = "ibFavDrawer";
        drawer.className = "ib-fav-drawer";
        document.body.appendChild(drawer);

        var dock = document.createElement("nav");
        dock.id = "ibMobileDock";
        dock.className = "ib-mob-dock";
        dock.setAttribute("aria-label", "모바일 하단 빠른 메뉴");
        dock.innerHTML =
          '<a class="ib-dock-btn' + (slug === "home" ? " active" : "") + '" href="/"><span>🌡️</span><span>온도</span></a>' +
          '<a class="ib-dock-btn' + (slug === "calculators" ? " active" : "") + '" href="/calculators/"><span>🧮</span><span>계산기</span></a>' +
          '<a class="ib-dock-btn' + (slug === "guru-portfolio" ? " active" : "") + '" href="/guru-portfolio/"><span>🏆</span><span>거장</span></a>' +
          '<a class="ib-dock-btn' + (slug === "crash-test" ? " active" : "") + '" href="/crash-test/"><span>🎮</span><span>생존게임</span></a>' +
          '<button type="button" class="ib-dock-btn" id="ibDockFavBtn"><span>⭐</span><span>즐겨찾기</span></button>';
        document.body.appendChild(dock);

        var favBtn = document.getElementById("ibDockFavBtn");
        favBtn.addEventListener("click", function(){
          var isOpen = drawer.classList.toggle("open");
          if (!isOpen) return;
          var favs = getFavs();
          drawer.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><strong style="font-size:14px;color:#f1f5f9;">⭐ 내 즐겨찾기 도구 (' + favs.length + ')</strong><button type="button" onclick="document.getElementById(\'ibFavDrawer\').classList.remove(\'open\')" style="background:none;border:none;color:#94a3b8;font-size:16px;cursor:pointer;min-height:36px;min-width:36px;">✕</button></div>' +
            (favs.length
              ? favs.map(function(f){ return '<a href="' + f.url + '" style="display:block;padding:10px 12px;margin-bottom:6px;border-radius:10px;background:rgba(30,41,59,0.75);color:#e2e8f0;text-decoration:none;font-size:13px;font-weight:700;">★ ' + f.title + '</a>'; }).join("")
              : '<div style="font-size:13px;color:#94a3b8;line-height:1.5;">아직 저장한 도구가 없습니다.<br/>각 계산기 상단의 <strong>☆ 이 도구 즐겨찾기</strong>를 눌러 추가해 보세요!</div>');
        });
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountMobileRetentionEngine);
    } else {
      mountMobileRetentionEngine();
    }
  } catch (_e) {}
})();

// === IB_UI_POLISH_261221_START ===
(function() {
  if (typeof document === "undefined") return;
  if (document.getElementById("ib-ui-polish-261221")) return;
  var st = document.createElement("style");
  st.id = "ib-ui-polish-261221";
  st.textContent = `
/* === IB_UI_POLISH_261221: 8-Tab Equal Grid + Dropdown No-X-Scroll + Mobile Typography === */
.v9-nav-bar {
  display: grid !important;
  grid-template-columns: repeat(8, minmax(0, 1fr)) !important;
  gap: 8px !important;
  align-items: stretch !important;
  overflow: visible !important;
  box-sizing: border-box !important;
}
.v9-nav-item {
  width: 100% !important;
  min-width: 0 !important;
  display: flex !important;
  position: relative !important;
}
.v9-nav-pill {
  width: 100% !important;
  min-width: 0 !important;
  justify-content: center !important;
  text-align: center !important;
  padding: 8px 6px !important;
  font-size: 12px !important;
  gap: 4px !important;
  box-sizing: border-box !important;
  white-space: nowrap !important;
  text-decoration: none !important;
}
.v9-nav-pill span {
  overflow: hidden;
  text-overflow: ellipsis;
}
.v9-nav-item.has-dd .v9-dd-menu,
.v9-dd-menu {
  min-width: 268px !important;
  max-width: min(320px, 92vw) !important;
  max-height: 70vh !important;
  overflow-y: auto !important;
  overflow-x: hidden !important;
  box-sizing: border-box !important;
}
.v9-dd-menu::before {
  left: 0 !important;
  right: 0 !important;
}
.v9-nav-item:nth-last-child(-n+2) .v9-dd-menu {
  left: auto !important;
  right: 0 !important;
}
.v9-dd-btn {
  text-decoration: none !important;
  box-sizing: border-box !important;
  width: 100% !important;
  min-width: 0 !important;
  gap: 8px !important;
}
.v9-dd-btn > span:first-child {
  min-width: 0;
  word-break: keep-all;
  line-height: 1.35;
}
.v9-dd-sub {
  flex-shrink: 0 !important;
  white-space: nowrap !important;
}
@media (max-width: 1080px) {
  .v9-nav-bar {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 6px !important;
  }
  .v9-nav-item:nth-child(4n) .v9-dd-menu,
  .v9-nav-item:nth-child(4n-1) .v9-dd-menu {
    left: auto !important;
    right: 0 !important;
  }
  .v9-nav-item:nth-child(4n-3) .v9-dd-menu,
  .v9-nav-item:nth-child(4n-2) .v9-dd-menu {
    left: 0 !important;
    right: auto !important;
  }
}
@media (max-width: 640px) {
  body { font-size: 13.5px !important; line-height: 1.55 !important; }
  h1 { font-size: 19px !important; line-height: 1.32 !important; }
  h2 { font-size: 16px !important; line-height: 1.35 !important; }
  h3 { font-size: 14.5px !important; line-height: 1.38 !important; }
  .hero p, .sub, .card p, .ib-editorial-guide p, .ib-editorial-guide div { font-size: 13px !important; line-height: 1.65 !important; }
  .v9-brand-title, .v9-brand span { font-size: 13px !important; }
  .v9-util-btn { font-size: 11.5px !important; padding: 5px 8px !important; min-height: 32px !important; }
  .v9-nav-bar {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 5px !important;
    padding: 4px 10px 8px !important;
    overflow: visible !important;
  }
  .v9-nav-pill {
    min-height: 36px !important;
    padding: 6px 3px !important;
    font-size: 11px !important;
    gap: 3px !important;
    border-radius: 8px !important;
  }
  .v9-nav-pill .ico { width: 12px !important; height: 12px !important; }
  .v9-nav-pill .caret { width: 10px !important; height: 10px !important; }
  .v9-dd-menu { min-width: 230px !important; max-width: 88vw !important; }
  .v9-dd-btn { font-size: 12px !important; padding: 7px 8px !important; }
  .kpi .kv, .kpi .k-val { font-size: 17px !important; }
  .kpi .kl, .kpi .k-lbl, .kpi .ks { font-size: 11px !important; }
  .sec-hd h2, .section-title { font-size: 16px !important; }
  .pg-title, .hero-title { font-size: 19px !important; }
}
@media (max-width: 400px) {
  .v9-nav-pill .ico { display: none !important; }
  .v9-nav-pill { font-size: 10.8px !important; padding: 6px 2px !important; }
}
/* === IB_UI_POLISH_261221_END === */
`;
  (document.head || document.documentElement).appendChild(st);
})();
// === IB_UI_POLISH_261221_END ===


/* === S36: Standardized GA4 Events (v3 — Fail-Closed + indicator exclusion + share_click/success split, 0B PII) === */
(function(){
  var slug = (location.pathname || "/").replace(/^\/|\/$/g, "") || "home";
  var INDICATOR_ONLY_SLUGS = { "fear-greed": 1, "nasdaq-200ma": 1, "home": 1, "calculators": 1 };
  var started = false;
  var inputCount = 0;
  var completeTimer = null;
  var lastCompleteTs = 0;
  function sendGa(evName, params){
    try {
      if (typeof window.ibTrackEvent === "function") {
        window.ibTrackEvent(evName, params || { tool_slug: slug });
      } else if (typeof window.gtag === "function") {
        window.gtag("event", evName, params || { tool_slug: slug });
      }
    } catch (_e) {}
  }
  function isToolResultValid(){
    if (INDICATOR_ONLY_SLUGS[slug]) return false;
    var box = document.getElementById("verdictOut") || document.getElementById("kpiOut") || document.getElementById("resultArea") || document.getElementById("txOut") || document.getElementById("isOut") || document.getElementById("dvOut") || document.querySelector(".result, .res-box");
    if (!box) return false;
    var txt = (box.textContent || "").trim();
    if (!txt) return false;
    if (/입력해 주세요|입력 필요|0보다 큰|사이의 숫자로|NaN|undefined|Infinity|오류|계산할 수 없/.test(txt)) return false;
    return true;
  }
  function fireCompleteOnce(triggerType){
    if (INDICATOR_ONLY_SLUGS[slug]) return;
    if (!isToolResultValid()) return;
    var now = Date.now();
    if (now - lastCompleteTs < 5000) return;
    lastCompleteTs = now;
    sendGa("tool_complete", { tool_slug: slug, trigger: triggerType });
  }
  document.addEventListener("input", function(e){
    if (e && e.isTrusted === false && !window.__ibPresetTriggered) return;
    var t = e.target;
    if (!t || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;
    if (INDICATOR_ONLY_SLUGS[slug]) return;
    inputCount += 1;
    if (!started) {
      started = true;
      sendGa("tool_start", { tool_slug: slug });
      // Do NOT fire tool_complete on the very first input
      return;
    }
    if (completeTimer) clearTimeout(completeTimer);
    completeTimer = setTimeout(function(){
      if (inputCount >= 2) fireCompleteOnce("multi_input_debounced");
    }, 1500);
  }, { passive: true });
  document.addEventListener("change", function(e){
    if (e && e.isTrusted === false && !window.__ibPresetTriggered) return;
    var t = e.target;
    if (!t || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;
    if (INDICATOR_ONLY_SLUGS[slug]) return;
    if (inputCount >= 2) fireCompleteOnce("change_after_edit");
  }, { passive: true });
  document.addEventListener("click", function(e){
    var a = e.target && e.target.closest ? e.target.closest('nav[aria-label="함께 보는 금융 도구"] a, .ib-rel-nav a, .v103-tool-card') : null;
    if (a && a.getAttribute("href")) {
      sendGa("related_tool_click", { tool_slug: slug, target_path: a.getAttribute("href").slice(0, 80) });
      return;
    }
    var btn = e.target && e.target.closest ? e.target.closest('#btnCopyStateUrl, #btnExportPng, #ibShareUrlBtn, #ibSharePngBtn, #ibShareSafeTextBtn') : null;
    if (btn) {
      // Track click intent only; share_success fires strictly after copy/export promise resolves
      sendGa("share_click", { tool_slug: slug, share_type: btn.id });
    }
  }, { passive: true });
})();

// === IB_3CH_BRIDGE_10_START ===
/* 11) 3-Channel 1:1 Reverse-Link Bridge (Site -> Naver Blog + YouTube Shorts + /links/, S34 0B PII) */
(function(){
  try {
    var path = (location.pathname || "/").replace(/index\.html$/i, "");
    var cleanSlug = path.replace(/^\/|\/$/g, "");
    // Exclude home ("") and /links/ itself
    if (!cleanSlug || cleanSlug === "links" || cleanSlug === "about" || cleanSlug === "privacy.html" || cleanSlug === "terms.html") return;

    var cfg = window.IB_MONETIZE || {};
    var map10 = cfg.contentBridge10 || {};
    var ALIAS = {
      "dividend-calc/schd": "dividend-calc",
      "etf-compare/qqq-vs-qqqm": "etf-compare",
      "isa-pension": "tax-account-order"
    };
    var lookupKey = map10[cleanSlug] ? cleanSlug : (ALIAS[cleanSlug] || cleanSlug.split("/")[0]);
    var item = map10[lookupKey];

    if (!item && cleanSlug === "calculators") {
      item = {
        badge: "3채널 연동 · 블로그 & 유튜브",
        title: "계산기 숫자가 궁금할 땐? 주제별 블로그 해설 & 30초 쇼츠 바로 보기",
        blogLabel: "네이버 블로그 해설 모음",
        blogUrl: cfg.blogUrl || "https://blog.naver.com/investingbaby",
        ytLabel: "유튜브 30초 쇼츠 보기",
        ytUrl: cfg.youtubeShortsUrl || "https://www.youtube.com/@Invest_ing_Baby/shorts",
        campaign: "calculators_hub"
      };
    } else if (!item) {
      item = {
        badge: "3채널 심화 해설",
        title: "이 계산기와 함께 보는 재테크베이비 블로그 리포트 · 유튜브 30초 쇼츠",
        blogLabel: "네이버 블로그 해설 보기",
        blogUrl: cfg.blogUrl || "https://blog.naver.com/investingbaby",
        ytLabel: "유튜브 30초 쇼츠 보기",
        ytUrl: cfg.youtubeShortsUrl || "https://www.youtube.com/@Invest_ing_Baby/shorts",
        campaign: cleanSlug.replace(/[^a-z0-9_-]/gi, "_").slice(0, 40) || "calc_bridge"
      };
    }

    // Build S34-safe UTM links (strictly slug + channel only, never financial inputs)
    function withUtm(baseUrl, contentTag) {
      var sep = baseUrl.indexOf("?") === -1 ? "?" : "&";
      return baseUrl + sep + "utm_source=site&utm_medium=calc_bridge&utm_campaign=" + encodeURIComponent(item.campaign) + "&utm_content=" + encodeURIComponent(contentTag);
    }

    var depth = cleanSlug.split("/").length;
    var prefix = "";
    for (var i = 0; i < depth; i++) prefix += "../";
    var linksHref = prefix + "links/?utm_source=site&utm_medium=calc_bridge&utm_campaign=" + encodeURIComponent(item.campaign) + "&utm_content=links_hub";

    function mountBridgeCard() {
      if (document.getElementById("ib3ChBridgeCard")) return;

      if (!document.getElementById("ib3ChBridgeStyle")) {
        var st = document.createElement("style");
        st.id = "ib3ChBridgeStyle";
        st.textContent = [
          "#ib3ChBridgeCard{margin:20px auto 12px;max-width:960px;padding:16px 18px;border-radius:16px;background:linear-gradient(135deg,rgba(15,23,42,.92),rgba(17,24,39,.88));border:1px solid rgba(56,189,248,.32);box-shadow:0 8px 24px rgba(2,6,23,.28);color:#f1f5f9;font-family:'Pretendard',-apple-system,BlinkMacSystemFont,'Malgun Gothic',sans-serif;box-sizing:border-box;width:100%;}",
          "#ib3ChBridgeCard .ib3-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;}",
          "#ib3ChBridgeCard .ib3-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.3px;background:rgba(56,189,248,.16);color:#38bdf8;border:1px solid rgba(56,189,248,.35);}",
          "#ib3ChBridgeCard .ib3-hub{font-size:11.5px;font-weight:700;color:#94a3b8;text-decoration:none;}",
          "#ib3ChBridgeCard .ib3-hub:hover{color:#38bdf8;text-decoration:underline;}",
          "#ib3ChBridgeCard .ib3-title{font-size:14.5px;font-weight:800;line-height:1.45;color:#f8fafc;margin:0 0 12px;}",
          "#ib3ChBridgeCard .ib3-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;}",
          "#ib3ChBridgeCard .ib3-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 14px;border-radius:12px;font-size:13px;font-weight:800;text-decoration:none;min-height:44px;transition:transform .12s,border-color .12s,background .12s;text-align:center;box-sizing:border-box;}",
          "#ib3ChBridgeCard .ib3-btn:hover{transform:translateY(-1px);}",
          "#ib3ChBridgeCard .ib3-blog{background:rgba(16,185,129,.16);border:1px solid rgba(16,185,129,.45);color:#6ee7b7;}",
          "#ib3ChBridgeCard .ib3-blog:hover{background:rgba(16,185,129,.24);border-color:#10b981;}",
          "#ib3ChBridgeCard .ib3-yt{background:rgba(245,158,11,.15);border:1px solid rgba(245,158,11,.45);color:#fcd34d;}",
          "#ib3ChBridgeCard .ib3-yt:hover{background:rgba(245,158,11,.24);border-color:#f59e0b;}",
          "html[data-theme='light'] #ib3ChBridgeCard,body[data-theme='light'] #ib3ChBridgeCard{background:linear-gradient(135deg,#f8fafc,#eff6ff);border:1px solid rgba(2,132,199,.28);box-shadow:0 6px 18px rgba(15,23,42,.06);color:#0f172a;}",
          "html[data-theme='light'] #ib3ChBridgeCard .ib3-title,body[data-theme='light'] #ib3ChBridgeCard .ib3-title{color:#0f172a;}",
          "html[data-theme='light'] #ib3ChBridgeCard .ib3-badge,body[data-theme='light'] #ib3ChBridgeCard .ib3-badge{background:rgba(2,132,199,.10);color:#0369a1;border-color:rgba(2,132,199,.30);}",
          "html[data-theme='light'] #ib3ChBridgeCard .ib3-hub,body[data-theme='light'] #ib3ChBridgeCard .ib3-hub{color:#475569;}",
          "html[data-theme='light'] #ib3ChBridgeCard .ib3-blog,body[data-theme='light'] #ib3ChBridgeCard .ib3-blog{background:#ecfdf5;border-color:#10b981;color:#065f46;}",
          "html[data-theme='light'] #ib3ChBridgeCard .ib3-yt,body[data-theme='light'] #ib3ChBridgeCard .ib3-yt{background:#fffbeb;border-color:#f59e0b;color:#92400e;}",
          "@media (max-width:520px){#ib3ChBridgeCard{padding:14px;}#ib3ChBridgeCard .ib3-actions{grid-template-columns:1fr;}}"
        ].join("\n");
        (document.head || document.documentElement).appendChild(st);
      }

      var card = document.createElement("aside");
      card.id = "ib3ChBridgeCard";
      card.setAttribute("aria-label", "블로그·유튜브 1:1 심화 해설 바로가기");
      card.setAttribute("data-bridge-slug", lookupKey);
      card.innerHTML =
        '<div class="ib3-top">' +
          '<span class="ib3-badge">🔗 ' + item.badge + '</span>' +
          '<a class="ib3-hub" data-ch="links_hub" href="' + linksHref + '">전체 5대 채널 · 링크 허브 →</a>' +
        '</div>' +
        '<div class="ib3-title">' + item.title + '</div>' +
        '<div class="ib3-actions">' +
          '<a class="ib3-btn ib3-blog" data-ch="naver_blog" href="' + withUtm(item.blogUrl, "naver_blog") + '" target="_blank" rel="noopener">📝 ' + item.blogLabel + ' →</a>' +
          '<a class="ib3-btn ib3-yt" data-ch="youtube_shorts" href="' + withUtm(item.ytUrl, "youtube_shorts") + '" target="_blank" rel="noopener">🎬 ' + item.ytLabel + ' →</a>' +
        '</div>';

      card.addEventListener("click", function(e) {
        var a = e.target && e.target.closest ? e.target.closest("a[data-ch]") : null;
        if (!a) return;
        var ch = a.getAttribute("data-ch") || "unknown";
        if (typeof window.ibTrackEvent === "function") {
          window.ibTrackEvent("bridge_3ch_click", { tool_slug: cleanSlug, target_channel: ch });
        } else if (typeof window.gtag === "function") {
          try { window.gtag("event", "bridge_3ch_click", { tool_slug: cleanSlug, target_channel: ch }); } catch (_e) {}
        }
      });

      var shareBar = document.getElementById("ibShareActionBar");
      var nextCard = document.getElementById("ibNextToolCard");
      var verdict = document.getElementById("verdictOut") || document.getElementById("kpiOut");
      var mainEl = document.querySelector("main");
      var footerEl = document.querySelector("footer");

      if (shareBar && shareBar.parentNode) {
        shareBar.parentNode.insertBefore(card, shareBar.nextSibling);
      } else if (nextCard && nextCard.parentNode) {
        nextCard.parentNode.insertBefore(card, nextCard.nextSibling);
      } else if (verdict && verdict.parentNode) {
        verdict.parentNode.insertBefore(card, verdict.nextSibling);
      } else if (mainEl) {
        mainEl.appendChild(card);
      } else if (footerEl && footerEl.parentNode) {
        footerEl.parentNode.insertBefore(card, footerEl);
      } else {
        document.body.appendChild(card);
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function() { setTimeout(mountBridgeCard, 60); });
    } else {
      setTimeout(mountBridgeCard, 60);
    }
  } catch (_e) {}
})();
// === IB_3CH_BRIDGE_10_END ===

// === IB_GLOBAL_DISCLAIMER_START ===
/* 12) Global Legal Disclaimer Auto-Guard (ensures 100% of pages show non-solicitation notice without duplication) */
(function(){
  try {
    function mountGlobalDisclaimer(){
      if (document.querySelector(".ib-legal-disclaimer, #ibGlobalDisclaimer")) return;
      var bodyTxt = (document.body && document.body.textContent) || "";
      if (/투자\s*권유가?\s*아니|모든\s*투자\s*판단의?\s*책임은\s*본인/.test(bodyTxt)) return;
      var p = document.createElement("p");
      p.id = "ibGlobalDisclaimer";
      p.className = "ib-legal-disclaimer";
      p.style.cssText = "max-width:960px;margin:20px auto 16px;padding:10px 14px;border-radius:10px;font-size:11.5px;line-height:1.5;color:#64748b;text-align:center;";
      p.textContent = "※ 본 페이지의 계산 결과·시뮬레이션 및 데이터는 투자 참고용이며 투자 권유가 아닙니다. 모든 투자 판단 및 금융·세무 의사결정의 책임은 본인에게 있습니다.";
      var footer = document.querySelector("footer");
      if (footer) {
        footer.appendChild(p);
      } else if (document.body) {
        document.body.appendChild(p);
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountGlobalDisclaimer);
    } else {
      mountGlobalDisclaimer();
    }
  } catch (_e) {}
})();
// === IB_GLOBAL_DISCLAIMER_END ===


// === IB_TABLE_SCROLL_V32_START ===
/* 13) Global Mobile Table Scroll Auto-Wrapper & Readability Guard (v3.2 / GPT IB-261221-2119 표 1) */
(function(){
  try {
    function ensureTableScrollCss(){
      if (document.getElementById("ibTblScrollCss")) return;
      var style = document.createElement("style");
      style.id = "ibTblScrollCss";
      style.textContent = [
        "html,body{max-width:100%;overflow-x:clip;}",
        ".ib-tbl-scroll{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 0 12px;border-radius:10px;}",
        ".ib-tbl-scroll>table{width:100%;min-width:max-content;border-collapse:collapse;}",
        ".ib-tbl-scroll th,.ib-tbl-scroll td{word-break:keep-all;overflow-wrap:break-word;vertical-align:middle;}",
        ".ib-tbl-scroll th{white-space:nowrap;font-weight:700;line-height:1.4;padding:9px 10px;}",
        "@media (max-width:768px){",
        "  .ib-tbl-scroll{overscroll-behavior-x:contain;}",
        "  .ib-tbl-scroll th,.ib-tbl-scroll td{font-size:12.5px;padding:8px 9px;}",
        "}"
      ].join("\n");
      (document.head || document.documentElement).appendChild(style);
    }

    function hasScrollAncestor(el){
      var p = el.parentElement;
      while (p && p !== document.body && p !== document.documentElement) {
        if (p.classList && (p.classList.contains("ib-tbl-scroll") || p.classList.contains("table-wrap") || p.classList.contains("tbl-wrap") || p.classList.contains("scroll-x"))) {
          return true;
        }
        try {
          var ox = window.getComputedStyle(p).overflowX;
          if (ox === "auto" || ox === "scroll") return true;
        } catch (_e) {}
        p = p.parentElement;
      }
      return false;
    }

    function wrapTables(){
      ensureTableScrollCss();
      var tables = document.querySelectorAll("table");
      for (var i = 0; i < tables.length; i++) {
        var tbl = tables[i];
        if (!tbl || !tbl.parentNode) continue;
        if (tbl.dataset && tbl.dataset.ibTblWrapped === "1") continue;
        if (hasScrollAncestor(tbl)) {
          if (tbl.dataset) tbl.dataset.ibTblWrapped = "1";
          continue;
        }
        var wrap = document.createElement("div");
        wrap.className = "ib-tbl-scroll";
        tbl.parentNode.insertBefore(wrap, tbl);
        wrap.appendChild(tbl);
        if (tbl.dataset) tbl.dataset.ibTblWrapped = "1";
      }
    }

    var rafPending = false;
    function scheduleWrap(){
      if (rafPending) return;
      rafPending = true;
      (window.requestAnimationFrame || function(cb){ return setTimeout(cb, 16); })(function(){
        rafPending = false;
        try { wrapTables(); } catch (_e) {}
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", wrapTables);
    } else {
      wrapTables();
    }
    window.addEventListener("load", wrapTables);
    if (window.MutationObserver) {
      var obs = new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].addedNodes && muts[i].addedNodes.length) {
            scheduleWrap();
            return;
          }
        }
      });
      var startObs = function(){
        if (document.body) obs.observe(document.body, { childList: true, subtree: true });
      };
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startObs);
      } else {
        startObs();
      }
    }
    window.ibWrapTables = wrapTables;
  } catch (_e) {}
})();
// === IB_TABLE_SCROLL_V32_END ===


// === IB_INPUTMODE_AUTO_GUARD_START ===
/* 14) Global Numeric Input inputmode Auto-Enhancer (WO-SITE-02) */
(function(){
  try {
    var DEC_RE = /rate|pct|yld|yield|ret|vol|raise|dgr|priceg|ratio|tax|apr|apy|fee|div|growth|inf|spread|margin|pe|beta/i;
    function applyInputModes(){
      var inputs = document.querySelectorAll('input[type="number"]');
      for (var i = 0; i < inputs.length; i++) {
        var el = inputs[i];
        if (!el || el.getAttribute("inputmode")) continue;
        var step = String(el.getAttribute("step") || "");
        var key = String((el.id || "") + " " + (el.name || ""));
        var isDec = (step.indexOf(".") !== -1) || step === "any" || DEC_RE.test(key);
        el.setAttribute("inputmode", isDec ? "decimal" : "numeric");
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", applyInputModes);
    } else {
      applyInputModes();
    }
    window.addEventListener("load", applyInputModes);
    if (window.MutationObserver) {
      var obs = new MutationObserver(function(muts){
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].addedNodes && muts[i].addedNodes.length) {
            applyInputModes();
            return;
          }
        }
      });
      var startObs = function(){
        if (document.body) obs.observe(document.body, { childList: true, subtree: true });
      };
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startObs);
      } else {
        startObs();
      }
    }
    window.ibApplyInputModes = applyInputModes;
  } catch (_e) {}
})();
// === IB_INPUTMODE_AUTO_GUARD_END ===


// === IB_MOBILE_UI_GUARD_START ===
(function () {
  try {
    // Ensure viewport-fit=cover without forbidden zoom locks
    var vp = document.querySelector('meta[name="viewport"]');
    if (vp) {
      var vc = String(vp.getAttribute("content") || "width=device-width, initial-scale=1");
      if (vc.indexOf("viewport-fit") === -1) {
        vp.setAttribute("content", vc + ", viewport-fit=cover");
      }
    }
    // Inject global mobile UI safety CSS once
    if (!document.getElementById("ibMobileUiGuardStyle")) {
      var st = document.createElement("style");
      st.id = "ibMobileUiGuardStyle";
      st.textContent = [
        "html,body{overflow-x:clip;}",
        "body{word-break:keep-all;overflow-wrap:anywhere;padding-bottom:max(16px,env(safe-area-inset-bottom,0px));}",
        ".ib-table-scroll{width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;margin:0 0 12px;border-radius:10px;}",
        ".ib-table-scroll>table{width:100%;min-width:max-content;border-collapse:collapse;}",
        "table,.kpi,.big,.val{font-variant-numeric:tabular-nums;}",
        "@media (max-width:768px){",
        "  input,select,textarea{font-size:16px !important;}",
        "  button,.btn,a.cta-btn,summary,[role='tab'],[role='button']{min-height:44px;touch-action:manipulation;}",
        "}"
      ].join("\n");
      (document.head || document.documentElement).appendChild(st);
    }
    function wrapTablesForMobile() {
      var tables = document.querySelectorAll("table");
      for (var i = 0; i < tables.length; i++) {
        var t = tables[i];
        var p = t && t.parentElement;
        if (!p || !p.classList) continue;
        if (p.classList.contains("ib-table-scroll") || p.classList.contains("ib-tbl-scroll") || p.classList.contains("table-wrap") || p.classList.contains("tbl-wrap")) continue;
        var w = document.createElement("div");
        w.className = "ib-table-scroll";
        p.insertBefore(w, t);
        w.appendChild(t);
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", wrapTablesForMobile);
    } else {
      wrapTablesForMobile();
    }
    window.addEventListener("load", wrapTablesForMobile);
    window.ibMobileUiGuardWrapTables = wrapTablesForMobile;
  } catch (_e) {}
})();
// === IB_MOBILE_UI_GUARD_END ===


// === IB_OSS_MOBILE_V6_START ===
(function () {
  try {
    var RECENT_KEY = "ib_recent_tools_v1";
    var EXCLUDED_STICKY = ["", "fear-greed", "seohak-temp", "about", "privacy", "terms", "contact", "editorial-policy", "links", "calculators"];

    // Pattern 3 & 4 & 6 CSS (Tabular numbers, flat mobile cards, scroll fade hint, sticky result bar)
    if (!document.getElementById("ibOssMobileV6Style")) {
      var st = document.createElement("style");
      st.id = "ibOssMobileV6Style";
      st.textContent = [
        "table,th,td,.kpi,.kpi-val,.big,.val,.num{font-feature-settings:'tnum' 1,'ss01' 1;font-variant-numeric:tabular-nums;}",
        ".ib-scroll-hint{position:relative;}",
        ".ib-scroll-hint::after{content:'';position:sticky;right:0;top:0;bottom:0;float:right;width:26px;height:100%;pointer-events:none;background:linear-gradient(to left,rgba(15,23,42,0.82),transparent);transition:opacity .2s ease;opacity:1;}",
        "[data-theme='light'] .ib-scroll-hint::after{background:linear-gradient(to left,rgba(255,255,255,0.92),transparent);}",
        ".ib-scroll-hint[data-scroll-end='true']::after{opacity:0 !important;}",
        "#ibStickyResultBar{display:none;}",
        "@media (max-width:768px){",
        "  .card,.box,.panel{box-shadow:none !important;}",
        "  #ibStickyResultBar{display:flex;align-items:center;justify-content:space-between;gap:10px;position:fixed;left:0;right:0;bottom:0;z-index:940;padding:10px 14px max(10px,env(safe-area-inset-bottom,10px));background:rgba(15,23,42,0.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-top:1px solid rgba(56,189,248,0.32);box-shadow:0 -8px 24px rgba(0,0,0,0.38);transform:translateY(110%);transition:transform .22s ease;color:#f8fafc;}",
        "  #ibStickyResultBar.visible{transform:translateY(0);}",
        "  #ibStickyResultBar .ib-sr-txt{flex:1 1 auto;min-width:0;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-feature-settings:'tnum' 1,'ss01' 1;font-variant-numeric:tabular-nums;}",
        "  #ibStickyResultBar .ib-sr-btn{flex:0 0 auto;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:rgba(56,189,248,0.18);color:#e0f2fe;font-size:12.5px;font-weight:800;cursor:pointer;touch-action:manipulation;}",
        "  [data-theme='light'] #ibStickyResultBar{background:rgba(255,255,255,0.97);color:#0f172a;border-top-color:rgba(2,132,199,0.22);box-shadow:0 -8px 22px rgba(15,23,42,0.12);}",
        "  [data-theme='light'] #ibStickyResultBar .ib-sr-btn{background:#e0f2fe;color:#0369a1;border-color:rgba(2,132,199,0.35);}",
        "}"
      ].join("\n");
      (document.head || document.documentElement).appendChild(st);
    }

    // Pattern 2: bfcache ghost-overlay reset (shadcn-ui #7805)
    window.addEventListener("pageshow", function (e) {
      if (e && e.persisted) {
        var bar = document.getElementById("ibStickyResultBar");
        if (bar) bar.classList.remove("visible");
        document.querySelectorAll(".modal.open,.drawer.open,.sheet.open").forEach(function (el) {
          el.classList.remove("open");
        });
      }
    });

    // Pattern 4: Scroll right-fade hint & auto-clear
    function initScrollHints() {
      var els = document.querySelectorAll(".ib-table-scroll, .ib-tbl-scroll, .table-wrap, .tbl-wrap");
      for (var i = 0; i < els.length; i++) {
        (function (el) {
          el.classList.add("ib-scroll-hint");
          function upd() {
            var end = (el.scrollWidth <= el.clientWidth + 4) || (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
            el.setAttribute("data-scroll-end", end ? "true" : "false");
          }
          if (!el.__ibScrollEndBound) {
            el.__ibScrollEndBound = true;
            el.addEventListener("scroll", upd, { passive: true });
            window.addEventListener("resize", upd, { passive: true });
          }
          upd();
        })(els[i]);
      }
    }

    // Pattern 6A: Record recent visited calculator/ticker in localStorage (max 5, zero financial inputs)
    function recordRecentTool() {
      var p = String(window.location && window.location.pathname || "/").replace(/\/index\.html$/i, "/");
      var clean = p.replace(/^\/|\/$/g, "");
      if (!clean || clean === "about" || clean === "privacy" || clean === "terms" || clean === "contact" || clean === "links" || clean === "editorial-policy") return;
      var h1 = document.querySelector("h1");
      var rawTitle = (h1 && h1.textContent ? h1.textContent : document.title || clean).split("|")[0].trim();
      var title = rawTitle.slice(0, 24);
      var path = "/" + clean + "/";
      try {
        var list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
        if (!Array.isArray(list)) list = [];
        list = list.filter(function (x) { return x && x.path !== path; });
        list.unshift({ slug: clean, title: title, path: path });
        localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5)));
      } catch (_e) {}
    }

    // Pattern 6B: Mobile Sticky Result Summary Bar for 54 sub-calculators
    function initStickyResultBar() {
      var clean = String(window.location && window.location.pathname || "/").replace(/\/index\.html$/i, "/").replace(/^\/|\/$/g, "");
      if (!clean || clean.indexOf("ticker/") === 0 || EXCLUDED_STICKY.indexOf(clean) !== -1) return;
      var target = document.getElementById("kpiOut") || document.getElementById("verdictOut") || document.getElementById("resultArea") || document.getElementById("txOut") || document.getElementById("isOut") || document.getElementById("dvOut") || document.querySelector(".result, .res-box");
      if (!target || document.getElementById("ibStickyResultBar")) return;

      var bar = document.createElement("div");
      bar.id = "ibStickyResultBar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "계산 결과 요약");
      bar.innerHTML = '<div class="ib-sr-txt" id="ibStickyResultTxt">계산 결과 확인</div><button type="button" class="ib-sr-btn" id="ibStickyResultBtn">결과 보기 ↑</button>';
      document.body.appendChild(bar);

      var txtEl = document.getElementById("ibStickyResultTxt");
      var btnEl = document.getElementById("ibStickyResultBtn");

      function syncSummary() {
        var src = document.getElementById("verdictOut") || target;
        var s = String(src && src.textContent || "").replace(/\s+/g, " ").trim();
        if (s && !/NaN|undefined|Infinity/.test(s)) {
          txtEl.textContent = s.slice(0, 48);
        }
      }
      syncSummary();
      document.querySelectorAll("input, select").forEach(function (inp) {
        ["input", "change"].forEach(function (ev) {
          inp.addEventListener(ev, function () { setTimeout(syncSummary, 120); });
        });
      });
      if (btnEl) {
        btnEl.addEventListener("click", function () {
          try { target.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (_e) { window.scrollTo(0, 0); }
        });
      }
      if (window.IntersectionObserver) {
        var io = new IntersectionObserver(function (entries) {
          var ent = entries[0];
          if (!ent) return;
          syncSummary();
          bar.classList.toggle("visible", !ent.isIntersecting);
        }, { threshold: 0.1 });
        io.observe(target);
      }
    }

    function bootOssMc() {
      initScrollHints();
      recordRecentTool();
      initStickyResultBar();
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootOssMc);
    } else {
      bootOssMc();
    }
    window.addEventListener("load", initScrollHints);
  } catch (_e) {}
})();
// === IB_OSS_MOBILE_V6_END ===


// === IB_BACK_STATE_GUARD_START ===
(function () {
  try {
    var pathKey = String(window.location && window.location.pathname || "/");
    // Homepage uses ib_home_state_v1 directly
    if (pathKey === "/" || pathKey === "/index.html") return;
    var STORAGE_KEY = "ib_page_state:" + pathKey;
    var saveTimer = null;
    var isRestoring = false;

    function getFieldKey(el, idx) {
      if (el.id) return "id:" + el.id;
      if (el.name) return "name:" + el.name + ":" + idx;
      return "idx:" + idx;
    }

    function savePageStateNow() {
      if (isRestoring) return;
      try {
        var fields = {};
        var controls = document.querySelectorAll("input, select, textarea");
        for (var i = 0; i < controls.length; i++) {
          var el = controls[i];
          if (!el || el.type === "password" || el.type === "file" || el.type === "submit" || el.type === "button") continue;
          var k = getFieldKey(el, i);
          if (el.type === "checkbox" || el.type === "radio") {
            fields[k] = { checked: !!el.checked };
          } else {
            fields[k] = { value: String(el.value != null ? el.value : "") };
          }
        }
        var openDetails = [];
        var dets = document.querySelectorAll("details");
        for (var j = 0; j < dets.length; j++) {
          if (dets[j].open) openDetails.push(j);
        }
        var payload = {
          fields: fields,
          openDetails: openDetails,
          scrollY: Math.round(window.scrollY || window.pageYOffset || 0),
          ts: Date.now()
        };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch (_e) {}
    }

    function scheduleSave() {
      if (isRestoring) return;
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(savePageStateNow, 150);
    }

    function restoreScroll(y) {
      if (!Number.isFinite(y) || y <= 0) return;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          window.scrollTo(0, y);
        });
      });
    }

    function restorePageState() {
      try {
        var raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        var st = JSON.parse(raw);
        if (!st || typeof st !== "object") return;

        isRestoring = true;
        window.__ibIsRestoring = true;

        var fields = st.fields || {};
        var controls = document.querySelectorAll("input, select, textarea");
        var changedEls = [];
        for (var i = 0; i < controls.length; i++) {
          var el = controls[i];
          if (!el || el.type === "password" || el.type === "file" || el.type === "submit" || el.type === "button") continue;
          var k = getFieldKey(el, i);
          if (!Object.prototype.hasOwnProperty.call(fields, k)) continue;
          var saved = fields[k];
          if (el.type === "checkbox" || el.type === "radio") {
            if (typeof saved.checked === "boolean" && el.checked !== saved.checked) {
              el.checked = saved.checked;
              changedEls.push(el);
            }
          } else if (typeof saved.value === "string" && el.value !== saved.value) {
            el.value = saved.value;
            changedEls.push(el);
          }
        }

        // Restore <details> open states
        if (Array.isArray(st.openDetails)) {
          var dets = document.querySelectorAll("details");
          for (var j = 0; j < dets.length; j++) {
            dets[j].open = st.openDetails.indexOf(j) !== -1;
          }
        }

        // Safely trigger recalculation once without firing calc_start GA4 event
        for (var c = 0; c < changedEls.length; c++) {
          try { changedEls[c].dispatchEvent(new Event("input", { bubbles: true })); } catch (_e) {}
          try { changedEls[c].dispatchEvent(new Event("change", { bubbles: true })); } catch (_e) {}
        }

        setTimeout(function () {
          isRestoring = false;
          window.__ibIsRestoring = false;
        }, 60);

        if (Number.isFinite(st.scrollY) && st.scrollY > 0) {
          restoreScroll(st.scrollY);
        }
      } catch (_e) {
        isRestoring = false;
        window.__ibIsRestoring = false;
      }
    }

    function clearPageState() {
      try { sessionStorage.removeItem(STORAGE_KEY); } catch (_e) {}
    }

    function bootBackStateGuard() {
      restorePageState();

      document.addEventListener("input", scheduleSave, true);
      document.addEventListener("change", scheduleSave, true);
      document.addEventListener("toggle", function (ev) {
        if (ev && ev.target && ev.target.tagName === "DETAILS") scheduleSave();
      }, true);
      window.addEventListener("scroll", scheduleSave, { passive: true });
      window.addEventListener("pagehide", savePageStateNow);

      // Explicit reset exception & immediate save on link navigation
      document.addEventListener("click", function (ev) {
        var t = ev.target;
        if (!t || !t.closest) return;
        var rst = t.closest('button[type="reset"], [data-reset="true"]');
        if (rst) { clearPageState(); return; }
        var btn = t.closest("button");
        if (btn && /(초기화|리셋|reset)/i.test((btn.textContent || "").trim()) && !/테마|다크|라이트/.test(btn.textContent || "")) {
          clearPageState();
          return;
        }
        var a = t.closest("a[href]");
        if (a && a.getAttribute("href") && !/^javascript:/i.test(a.getAttribute("href"))) {
          savePageStateNow();
        }
      }, true);
    }

    window.addEventListener("pageshow", function (e) {
      if (e && e.persisted) {
        restorePageState();
      }
    });

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootBackStateGuard);
    } else {
      bootBackStateGuard();
    }
  } catch (_e) {}
})();
// === IB_BACK_STATE_GUARD_END ===

// === IB_VIRAL_SHARE_ENGINE_START (WO-SITE-08-GROWTH) ===
(function () {
  try {
    if (window.__IB_VIRAL_SHARE_ENGINE_INIT__) return;
    window.__IB_VIRAL_SHARE_ENGINE_INIT__ = true;

    var rawPath = (location.pathname || "/").replace(/\/index\.html$/i, "/");
    if (!rawPath.endsWith("/")) rawPath += "/";
    var slug = rawPath.replace(/^\/|\/$/g, "") || "home";

    var EXCLUDED = {
      home: 1, "fear-greed": 1, "seohak-temp": 1,
      calculators: 1, about: 1, links: 1, privacy: 1, "econ-calendar": 1,
      "wall-st-chess": 1, "wall-st-backpack": 1, "wall-st-tactics": 1, "ant-survival": 1, "nasdaq-game": 1, "market-rogue": 1
    };
    if (EXCLUDED[slug]) return;

    function fireShareEvent(evName, shareType, channel) {
      try {
        if (typeof window.ibTrackEvent === "function") {
          window.ibTrackEvent(evName, {
            tool_slug: slug.slice(0, 64),
            share_type: String(shareType || "").slice(0, 64),
            target_channel: String(channel || "").slice(0, 64)
          });
        } else if (typeof window.gtag === "function") {
          window.gtag("event", evName, {
            tool_slug: slug.slice(0, 64),
            share_type: String(shareType || "").slice(0, 64),
            target_channel: String(channel || "").slice(0, 64)
          });
        }
      } catch (_e) {}
    }

    function ensureCleanCanonical() {
      try {
        var baseOrigin = /^https?:\/\/investingbaby\.com$/i.test(location.origin) ? "https://investingbaby.com" : location.origin;
        var cleanPath = (location.pathname || "/").replace(/\/index\.html$/i, "/");
        if (!cleanPath.endsWith("/") && cleanPath.indexOf(".") === -1) cleanPath += "/";
        var cleanUrl = baseOrigin + cleanPath;
        var link = document.querySelector('link[rel="canonical"]');
        if (!link) {
          link = document.createElement("link");
          link.setAttribute("rel", "canonical");
          document.head.appendChild(link);
        }
        if (link.getAttribute("href") !== cleanUrl) {
          link.setAttribute("href", cleanUrl);
        }
        // Ensure 1200x630 OG image dimensions & og:url are always present
        function upsertMeta(attr, key, val) {
          var sel = 'meta[' + attr + '="' + key + '"]';
          var m = document.querySelector(sel);
          if (!m) {
            m = document.createElement("meta");
            m.setAttribute(attr, key);
            m.setAttribute("content", val);
            document.head.appendChild(m);
          } else if (key === "og:url" && m.getAttribute("content") && m.getAttribute("content").indexOf("?") !== -1) {
            m.setAttribute("content", val);
          }
        }
        upsertMeta("property", "og:url", cleanUrl);
        upsertMeta("property", "og:image", "https://investingbaby.com/assets/brand-mark.png");
        upsertMeta("property", "og:image:width", "1200");
        upsertMeta("property", "og:image:height", "630");
        upsertMeta("name", "twitter:card", "summary_large_image");
      } catch (_e) {}
    }

    function collectShareableFields() {
      var list = [];
      var els = document.querySelectorAll("input, select");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (!el || el.disabled) continue;
        var t = (el.type || "").toLowerCase();
        if (t === "hidden" || t === "password" || t === "email" || t === "tel" || t === "file" || t === "submit" || t === "button") continue;
        var key = el.id || el.name;
        if (!key || key.length > 36) continue;
        if (el.closest("#v9SearchPop, #settingsPanel, header, nav, footer")) continue;
        var val = (t === "checkbox" || t === "radio") ? (el.checked ? "1" : "0") : String(el.value || "").trim();
        if (val === "" || val.length > 40) continue;
        list.push([key, val]);
        if (list.length >= 16) break;
      }
      return list;
    }

    function applyPrefillFromUrl() {
      try {
        var sp = new URLSearchParams(location.search || "");
        ensureCleanCanonical();
        if (!location.search || location.search.length < 2) return;
        var hasEligible = false;
        sp.forEach(function (_v, k) {
          if (k === "ibp" || /^utm_/i.test(k) || k === "debug_mode" || k === "fbclid" || k === "gclid") return;
          if (document.getElementById(k) || document.querySelector('[name="' + k.replace(/"/g, "") + '"]')) hasEligible = true;
        });
        if (!hasEligible) return;
        var applied = 0;
        window.__ibIsRestoring = true;
        sp.forEach(function (val, key) {
          if (key === "ibp" || /^utm_/i.test(key) || key === "debug_mode") return;
          var el = document.getElementById(key) || document.querySelector('[name="' + key.replace(/"/g, "") + '"]');
          if (!el || el.disabled) return;
          var t = (el.type || "").toLowerCase();
          if (t === "hidden" || t === "password" || t === "email" || t === "tel" || t === "file") return;
          if (t === "checkbox" || t === "radio") {
            el.checked = (val === "1" || val === "true");
          } else {
            el.value = val;
          }
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
          applied++;
        });
        setTimeout(function () { window.__ibIsRestoring = false; }, 120);
        if (applied > 0) {
          showToast("공유된 시뮬레이션 값이 자동 반영되었습니다.");
        }
      } catch (_e) {
        window.__ibIsRestoring = false;
      }
    }

    function extractTopKpis() {
      var pairs = [];
      var seen = {};
      var selectors = [
        ".kpi", ".res-item", ".res-card", ".metric", ".result-row",
        ".stat-box", ".summary-item", ".out-box", "[data-kpi]"
      ];
      var nodes = document.querySelectorAll(selectors.join(","));
      for (var i = 0; i < nodes.length && pairs.length < 3; i++) {
        var n = nodes[i];
        if (!n || n.offsetParent === null) continue;
        if (n.closest("#ibViralShareBar, header, nav, footer")) continue;
        var lblEl = n.querySelector(".k-lbl, .lbl, .label, .t, .name, small, dt, span");
        var valEl = n.querySelector(".k-val, .val, .v, .kv, .num, strong, b, dd");
        var lbl = lblEl ? (lblEl.textContent || "").trim().replace(/\s+/g, " ") : "";
        var val = valEl ? (valEl.textContent || "").trim().replace(/\s+/g, " ") : "";
        if (!val || val === "-" || val === lbl) continue;
        if (!lbl) lbl = "핵심 결과 " + (pairs.length + 1);
        var sig = lbl + "|" + val;
        if (seen[sig]) continue;
        seen[sig] = 1;
        pairs.push({ label: lbl.slice(0, 28), value: val.slice(0, 28) });
      }
      if (!pairs.length) {
        var resBox = document.querySelector(".res-box, .result-box, #result, #resBox, main");
        if (resBox) {
          var strongs = resBox.querySelectorAll("strong, .k-val, .num");
          for (var j = 0; j < strongs.length && pairs.length < 3; j++) {
            var txt = (strongs[j].textContent || "").trim().replace(/\s+/g, " ");
            if (!txt || !/\d/.test(txt) || txt.length > 28 || seen[txt]) continue;
            seen[txt] = 1;
            pairs.push({ label: "시뮬레이션 결과 " + (pairs.length + 1), value: txt });
          }
        }
      }
      if (!pairs.length) {
        pairs.push({ label: "시뮬레이션 요약", value: "실시간 시뮬레이션 결과" });
      }
      return pairs.slice(0, 3);
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function wrapLines(ctx, text, maxW, maxLines) {
      var chars = String(text || "").split("");
      var lines = [];
      var cur = "";
      for (var i = 0; i < chars.length; i++) {
        var test = cur + chars[i];
        if (ctx.measureText(test).width > maxW && cur) {
          lines.push(cur);
          cur = chars[i];
          if (lines.length >= maxLines - 1) break;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
      return lines.slice(0, maxLines);
    }

    function renderResultPngBlob(cb) {
      var canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1080;
      var ctx = canvas.getContext("2d");

      var bg = ctx.createLinearGradient(0, 0, 1080, 1080);
      bg.addColorStop(0, "#070b14");
      bg.addColorStop(0.55, "#0d1526");
      bg.addColorStop(1, "#09101d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1080);

      var glow = ctx.createRadialGradient(540, 120, 40, 540, 120, 520);
      glow.addColorStop(0, "rgba(56,189,248,0.18)");
      glow.addColorStop(1, "rgba(56,189,248,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1080, 520);

      drawRoundedRect(ctx, 48, 48, 984, 984, 34);
      ctx.strokeStyle = "rgba(148,163,184,0.22)";
      ctx.lineWidth = 2;
      ctx.stroke();

      drawRoundedRect(ctx, 88, 92, 390, 54, 27);
      ctx.fillStyle = "rgba(56,189,248,0.14)";
      ctx.fill();
      ctx.strokeStyle = "rgba(56,189,248,0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#38bdf8";
      ctx.font = '700 24px "Pretendard", -apple-system, BlinkMacSystemFont, "Malgun Gothic", sans-serif';
      ctx.fillStyle = "rgba(148,163,184,0.68)"; ctx.font = "600 22px Pretendard, sans-serif"; ctx.fillText("investingbaby.com", 116, 126);

      var now = new Date();
      var dtStr = now.getFullYear() + "." + String(now.getMonth() + 1).padStart(2, "0") + "." + String(now.getDate()).padStart(2, "0");
      ctx.fillStyle = "#64748b";
      ctx.font = '600 22px "Pretendard", -apple-system, sans-serif';
      ctx.textAlign = "right";
      ctx.fillText(dtStr, 990, 128);
      ctx.textAlign = "left";

      var h1 = document.querySelector("h1");
      var pageTitle = (h1 ? h1.textContent : document.title || "투자·자산 계산기").replace(/\|.*$/, "").trim();
      ctx.fillStyle = "#f8fafc";
      ctx.font = '800 44px "Pretendard", -apple-system, BlinkMacSystemFont, "Malgun Gothic", sans-serif';
      var titleLines = wrapLines(ctx, pageTitle, 900, 2);
      for (var tl = 0; tl < titleLines.length; tl++) {
        ctx.fillText(titleLines[tl], 88, 224 + tl * 58);
      }

      var kpis = extractTopKpis();
      var startY = titleLines.length > 1 ? 336 : 296;
      var cardH = kpis.length === 3 ? 168 : 210;
      var gap = 22;

      for (var k = 0; k < kpis.length; k++) {
        var cy = startY + k * (cardH + gap);
        drawRoundedRect(ctx, 88, cy, 904, cardH, 24);
        ctx.fillStyle = k === 0 ? "rgba(30,58,138,0.28)" : "rgba(15,23,42,0.85)";
        ctx.fill();
        ctx.strokeStyle = k === 0 ? "rgba(56,189,248,0.55)" : "rgba(148,163,184,0.20)";
        ctx.lineWidth = k === 0 ? 2.5 : 1.5;
        ctx.stroke();

        ctx.fillStyle = "#94a3b8";
        ctx.font = '700 26px "Pretendard", -apple-system, sans-serif';
        ctx.fillText(kpis[k].label, 126, cy + 56);

        ctx.fillStyle = k === 0 ? "#38bdf8" : "#f8fafc";
        ctx.font = '800 50px "Pretendard", -apple-system, sans-serif';
        ctx.fillText(kpis[k].value, 126, cy + (kpis.length === 3 ? 128 : 146));
      }

      ctx.strokeStyle = "rgba(148,163,184,0.16)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(88, 922);
      ctx.lineTo(992, 922);
      ctx.stroke();

      ctx.fillStyle = "#cbd5e1";
      ctx.font = '700 24px "Pretendard", -apple-system, sans-serif';
      ctx.fillText("investingbaby.com", 88, 970);

      ctx.fillStyle = "#64748b";
      ctx.font = '600 21px "Pretendard", -apple-system, sans-serif';
      ctx.textAlign = "right";
      ctx.fillText("투자 권유 아님 · 단순 시뮬레이션 참고용", 992, 970);
      ctx.textAlign = "left";

      canvas.toBlob(function (blob) { cb(blob); }, "image/png");
    }

    function showToast(msg) {
      try {
        var id = "ibViralToast";
        var el = document.getElementById(id);
        if (!el) {
          el = document.createElement("div");
          el.id = id;
          el.style.cssText = "position:fixed;left:50%;bottom:calc(74px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:9999;background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,0.5);padding:10px 16px;border-radius:999px;font-size:13px;font-weight:700;box-shadow:0 10px 28px rgba(0,0,0,0.45);transition:opacity .2s;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis;";
          document.body.appendChild(el);
        }
        el.textContent = msg;
        el.style.opacity = "1";
        clearTimeout(el.__t);
        el.__t = setTimeout(function () { el.style.opacity = "0"; }, 2400);
      } catch (_e) {}
    }

    function injectShareBar() {
      if (document.getElementById("ibViralShareBar")) return;
      if (!document.querySelector("input, select")) return;

      var styleId = "ibViralShareStyle";
      if (!document.getElementById(styleId)) {
        var st = document.createElement("style");
        st.id = styleId;
        st.textContent =
          "#ibViralShareBar{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 6px;align-items:center;}" +
          "#ibSharePngBtn,#ibShareUrlBtn{flex:1 1 160px;min-height:44px;padding:10px 14px;border-radius:11px;font-size:13.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:transform .12s,border-color .15s,background .15s;}" +
          "#ibSharePngBtn{background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:1px solid rgba(56,189,248,0.55);}" +
          "#ibShareUrlBtn{background:rgba(15,23,42,0.88);color:#e2e8f0;border:1px solid rgba(148,163,184,0.28);}" +
          "#ibSharePngBtn:active,#ibShareUrlBtn:active{transform:scale(0.98);}";
        document.head.appendChild(st);
      }

      var bar = document.createElement("div");
      bar.id = "ibViralShareBar";
      bar.innerHTML =
        '<button type="button" id="ibSharePngBtn">📸 결과 PNG 카드 저장</button>' +
        '<button type="button" id="ibShareUrlBtn">🔗 결과 링크 복사</button>';

      var anchor = document.querySelector(".res-box, .result-box, .kpi-grid, .res-grid, #result, #resBox");
      if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      } else {
        var card = document.querySelector("main .card, .wrap .card, main");
        if (card) card.appendChild(bar);
        else document.body.appendChild(bar);
      }

      var pngBtn = document.getElementById("ibSharePngBtn");
      var urlBtn = document.getElementById("ibShareUrlBtn");

      if (pngBtn) {
        pngBtn.addEventListener("click", function () {
          fireShareEvent("share_click", "png_card", "canvas_png");
          renderResultPngBlob(function (blob) {
            if (!blob) { showToast("이미지 생성에 실패했습니다."); return; }
            var fname = "investingbaby-" + slug.replace(/[^a-z0-9_-]/gi, "-") + ".png";
            try {
              var file = new File([blob], fname, { type: "image/png" });
              if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({
                  files: [file],
                  title: document.title || "시뮬레이션 계산 결과",
                  text: "시뮬레이션 결과 카드 (investingbaby.com)"
                }).then(function () {
                  fireShareEvent("share_success", "png_card", "native_share");
                  showToast("결과 PNG 카드를 공유했습니다.");
                }).catch(function (err) {
                  if (err && err.name === "AbortError") return;
                  triggerPngDownload(blob, fname);
                });
                return;
              }
            } catch (_e) {}
            triggerPngDownload(blob, fname);
          });
        });
      }

      function triggerPngDownload(blob, fname) {
        try {
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = fname;
          document.body.appendChild(a);
          a.click();
          setTimeout(function () {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }, 500);
          fireShareEvent("share_success", "png_card", "download_png");
          showToast("결과 PNG 카드(1080×1080)가 저장되었습니다.");
        } catch (_e) {
          showToast("이미지 저장에 실패했습니다.");
        }
      }

      if (urlBtn) {
        urlBtn.addEventListener("click", function () {
          fireShareEvent("share_click", "prefill_url", "clipboard");
          ensureCleanCanonical();
          var fields = collectShareableFields();
          var qs = new URLSearchParams();
          qs.set("ibp", "1");
          for (var i = 0; i < fields.length; i++) {
            qs.set(fields[i][0], fields[i][1]);
          }
          var shareUrl = location.origin + location.pathname + "?" + qs.toString();
          function onCopyOk() {
            fireShareEvent("share_success", "prefill_url", "clipboard");
            showToast("입력값이 담긴 결과 링크가 복사되었습니다.");
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).then(onCopyOk).catch(function () {
              fallbackCopy(shareUrl, onCopyOk);
            });
          } else {
            fallbackCopy(shareUrl, onCopyOk);
          }
        });
      }

      function fallbackCopy(text, okCb) {
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          if (ok && okCb) okCb();
          else showToast("링크 복사에 실패했습니다.");
        } catch (_e) {
          showToast("링크 복사에 실패했습니다.");
        }
      }
    }

    function bootViralEngine() {
      ensureCleanCanonical();
      injectShareBar();
      applyPrefillFromUrl();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootViralEngine);
    } else {
      bootViralEngine();
    }
  } catch (_e) {}
})();
// === IB_VIRAL_SHARE_ENGINE_END ===

// === IB_FAVICON_GUARD_START ===
(function(){
  try {
    var head = document.head || document.getElementsByTagName('head')[0];
    if (!head || head.querySelector('link[href="/favicon-48x48.png"]')) return;
    [
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
      { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
    ].forEach(function(a){
      var l = document.createElement('link');
      Object.keys(a).forEach(function(k){ l.setAttribute(k, a[k]); });
      head.appendChild(l);
    });
  } catch(_e) {}
})();
// === IB_FAVICON_GUARD_END ===


// === IB_BRAND_UNIFY_GUARD_START ===
(function () {
  try {
    var BRAND = "투자데이터허브";
    var BRAND_FULL = "투자데이터허브 by InvestingBaby";
    var head = document.head || document.documentElement;
    if (head) {
      function setMeta(attr, name, val) {
        var el = head.querySelector('meta[' + attr + '="' + name + '"]');
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attr, name);
          head.appendChild(el);
        }
        el.setAttribute('content', val);
      }
      setMeta('property', 'og:site_name', BRAND);
      setMeta('name', 'apple-mobile-web-app-title', BRAND);
      setMeta('name', 'application-name', BRAND);
      if (!head.querySelector('link[rel="manifest"]')) {
        var mf = document.createElement('link');
        mf.setAttribute('rel', 'manifest');
        mf.setAttribute('href', '/site.webmanifest');
        head.appendChild(mf);
      }
    }
    // Normalize document.title on subpages if legacy brand suffix remains
    if (document.title && document.title.indexOf(BRAND) === -1) {
      var cleaned = document.title
        .replace(/\s*[|\-—·]\s*(재테크베이비|InvestingBaby|투자·자산 데이터 허브).*$/i, '')
        .replace(/^\[?재테크베이비\]?\s*[|\-—·:]?\s*/i, '')
        .trim();
      if (cleaned) document.title = cleaned + ' | ' + BRAND;
    }
    function unifyDomBrand() {
      try {
        var footers = document.querySelectorAll('footer, .footer, .ib-footer');
        for (var i = 0; i < footers.length; i++) {
          var ft = footers[i];
          if (ft && ft.innerHTML && ft.innerHTML.indexOf(BRAND_FULL) === -1) {
            ft.innerHTML = ft.innerHTML
              .replace(/©\s*2026\s*재테크베이비(?:\s*\(InvestingBaby\))?/g, '© 2026 ' + BRAND_FULL)
              .replace(/투자·자산 데이터 허브/g, BRAND_FULL);
          }
        }
      } catch (_e2) {}
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', unifyDomBrand);
    } else {
      unifyDomBrand();
    }
  } catch (_e) {}
})();
// === IB_BRAND_UNIFY_GUARD_END ===


/* ============================================================================
   IB_S28_STANDALONE_36TOOLS_BOUNDARY_GUARD_261222
   - Runs across all 36+ standalone calculators & simulators (skips game routes)
   - 1) Ensures inputmode="decimal" on all numeric inputs for mobile UX
   - 2) Enforces safe min/max boundary clamping & blocks scientific-notation typos
   - 3) Sanitizes any NaN / Infinity / undefined output strings in result nodes
   - 4) Wraps wide tables for mobile horizontal scroll without layout overflow
   ============================================================================ */
(function initS28StandaloneGuard() {
  try {
    var p = (window.location && window.location.pathname || '').toLowerCase();
    if (/\/(wall-st-dungeon|wall-st-chess|wall-st-backpack|wall-st-tactics|ant-survival|nasdaq-game)(\/|$)/.test(p)) return;

    var NEG_HINTS = /(ret|chg|diff|growth|cagr|yield|gap|spread|profit|gain|loss|rate|delta)/i;
    var PCT_HINTS = /(rate|pct|percent|yield|tax|cagr|infl|fee|ratio|dsr|ltv)/i;
    var YEAR_HINTS = /(year|yr|age|period|term|month|horizon)/i;

    function clampInputs() {
      var inputs = document.querySelectorAll('input[type="number"]');
      inputs.forEach(function (inp) {
        if (!inp.getAttribute('inputmode')) {
          inp.setAttribute('inputmode', 'decimal');
        }
        if (inp.dataset.ibS28Bound) return;
        inp.dataset.ibS28Bound = '1';

        var key = (inp.id || '') + ' ' + (inp.name || '') + ' ' + (inp.getAttribute('aria-label') || '') + ' ' + (inp.placeholder || '');
        var minAttr = inp.getAttribute('min');
        var maxAttr = inp.getAttribute('max');
        var dv = Math.abs(parseFloat(inp.defaultValue || inp.value)) || 0; // 270101: 시급·세액 칸이 120·500에서 잘리던 문제
        var lo = (minAttr !== null && minAttr !== '') ? parseFloat(minAttr) : (NEG_HINTS.test(key) ? -100 : 0);
        var hi = (maxAttr !== null && maxAttr !== '') ? parseFloat(maxAttr)
                 : (PCT_HINTS.test(key) && dv <= 100 ? 500 : (YEAR_HINTS.test(key) && dv <= 120 && !/wage|pay|price|amount/i.test(key) ? 120 : 100000000000));

        if (minAttr === null || minAttr === '') inp.setAttribute('min', String(lo));
        if (maxAttr === null || maxAttr === '') inp.setAttribute('max', String(hi));

        inp.addEventListener('keydown', function (ev) {
          if (ev.key === 'e' || ev.key === 'E' || ev.key === '+') ev.preventDefault();
        });
        inp.addEventListener('blur', function () {
          var raw = String(inp.value || '').trim();
          var v = parseFloat(raw);
          if (!Number.isFinite(v)) {
            inp.value = String(lo >= 0 ? lo : 0);
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
            return;
          }
          if (v < lo) {
            inp.value = String(lo);
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
          } else if (v > hi) {
            inp.value = String(hi);
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
      });
    }

    var BAD_RE = /\b(NaN|Infinity|-Infinity|undefined)\b/;
    function sanitizeOutputs() {
      var nodes = document.querySelectorAll('.kpi, .kpi-val, .result, .res-val, .num, [id*="res"], [id*="out"], [id*="val"], [id*="total"], [id*="tax"], td');
      nodes.forEach(function (el) {
        if (el.children.length > 0) return;
        var txt = el.textContent;
        if (txt && BAD_RE.test(txt)) {
          el.textContent = txt.replace(/-?Infinity|NaN|undefined/g, '0');
        }
      });
    }

    function wrapMobileTables() {
      document.querySelectorAll('table').forEach(function (tbl) {
        var par = tbl.parentElement;
        if (!par || par.classList.contains('ib-s28-tbl-wrap') || getComputedStyle(par).overflowX === 'auto') return;
        var w = document.createElement('div');
        w.className = 'ib-s28-tbl-wrap';
        w.style.cssText = 'width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;';
        par.insertBefore(w, tbl);
        w.appendChild(tbl);
      });
    }

    function runAll() {
      clampInputs();
      sanitizeOutputs();
      wrapMobileTables();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', runAll);
    } else {
      runAll();
    }
    window.addEventListener('load', function () { setTimeout(runAll, 250); });
    document.addEventListener('input', function () { setTimeout(sanitizeOutputs, 40); }, true);
    document.addEventListener('change', function () { setTimeout(sanitizeOutputs, 40); }, true);
  } catch (_e) {}
})();

/* === IB_MOBILE_NO_BOTTOM_DOCK_261222 === */
(function killLegacyMobileDock() {
  try {
    var st = document.createElement('style');
    st.id = 'IB_KILL_MOB_DOCK_261222';
    st.textContent = '#ibMobileDock,.ib-mob-dock,#ibMobTabBar,.ib-mob-tabbar{display:none!important;height:0!important;visibility:hidden!important;}@media(max-width:768px){body{padding-bottom:max(18px,env(safe-area-inset-bottom,0px))!important;}}';
    (document.head || document.documentElement).appendChild(st);
  } catch (_e) {}
})();



/* IB_PILLAR5_MONETIZE_REG_261223 */
(function(){
  try {
    window.IB_PILLAR5_TOOLS = [
      { slug: 'productive-isa', title: '2027 생산적금융 ISA vs 기존 ISA', next: '/monthly-dividend-6etf/', synonyms: ['생산적금융','청년ISA','RIA','소득공제','비과세ISA'] },
      { slug: 'sp500-vs-kospi', title: 'S&P500 vs 코스피 10년 세후 실수령', next: '/productive-isa/', synonyms: ['S&P500','코스피','KOSPI','미장국장','양도세22','혼합포트폴리오'] },
      { slug: 'pension-nhis-cliff', title: '건보료 2,000만 절벽 × 국민연금', next: '/monthly-dividend-6etf/', synonyms: ['건보료절벽','피부양자탈락','국민연금조기수령','76.7세','장기요양'] },
      { slug: 'jeonse-vs-sp500', title: '전세 3억 vs 월세차액 S&P500', next: '/sp500-vs-kospi/', synonyms: ['전세월세','월세세액공제','1400만','S&P500적립','전세대출'] },
      { slug: 'monthly-dividend-6etf', title: '월배당 100만 6종 ETF 역산', next: '/pension-nhis-cliff/', synonyms: ['월배당100만','SCHD','JEPI','JEPQ','QQQI','GPIQ','SPYI'] }
    ];
    window.NEXT_TOOL_MAP = window.NEXT_TOOL_MAP || {};
    window.IB_SYNONYMS = window.IB_SYNONYMS || {};
    window.IB_PILLAR5_TOOLS.forEach(function(t){
      window.NEXT_TOOL_MAP['/' + t.slug + '/'] = t.next;
      window.IB_SYNONYMS[t.slug] = t.synonyms;
    });
  } catch(_e) {}
})();

/* IB_SIM10_EASY_KR_MONETIZE_REG_261223 */
(function(){
  try {
    var S10 = [
      { slug: 'dcf-fair-value', title: '주식 적정주가 계산기', sub: '지금 싸게 사는 건지 확인 · 월가 DCF 모델', cat: '적정주가', next: '/wallst-target-price/', synonyms: ['적정주가','주식적정주가','적정주가계산기','DCF','싸게사는건지','저평가주','엔비디아적정주가','삼성전자적정주가','내재가치','안전마진'] },
      { slug: 'wallst-target-price', title: '내년 목표주가·예상 수익률 계산기', sub: 'PER 적정가 · 월가 애널리스트 모델', cat: '목표주가', next: '/dcf-fair-value/', synonyms: ['목표주가','내년목표주가','목표주가계산기','PER적정가','예상수익률','PEG','피터린치','EPS'] },
      { slug: 'monte-carlo-stock', title: '내 주식 5년 뒤 얼마 될까? 확률 예측 시뮬레이터', sub: '1,000회 주가 확률 · 원금 손실 확률', cat: '주가예측', next: '/goal-asset-roadmap/', synonyms: ['내주식5년뒤','주식확률예측','원금손실확률','몬테카를로','주가시뮬레이터','미래자산예측'] },
      { slug: 'ai-semi-2027', title: '2027 AI 반도체·미국주식 수익률 예측 계산기', sub: '금리·환율·실적 시나리오', cat: 'AI반도체', next: '/sp500-vs-kospi/', synonyms: ['AI반도체','2027반도체','미국주식수익률','SOXX','반도체전망','금리환율예측','연준모델'] },
      { slug: 'rebalancing-backtest', title: '주식·채권 비중 조절(리밸런싱) 수익률 계산기', sub: '60/40 · 올웨더 자산배분 비교', cat: '자산배분', next: '/momentum-ma-backtest/', synonyms: ['리밸런싱','비중조절','자산배분','60/40','올웨더','최대하락폭','MDD','주식채권비중'] },
      { slug: 'momentum-ma-backtest', title: '하락장 대피(이동평균선 매매) 수익률 백테스터', sub: '50일·200일선 · 모멘텀 방어 전략', cat: '하락장대피', next: '/rebalancing-backtest/', synonyms: ['하락장대피','이동평균선매매','200일선','50일선','골든크로스','데드크로스','듀얼모멘텀','백테스터'] },
      { slug: 'dip-buying-backtest', title: '폭락장 물타기 vs 매달 적립식 투자 수익률 비교', sub: '현금 대기 기회비용 백테스트', cat: '물타기vs적립', next: '/rebalancing-backtest/', synonyms: ['물타기','폭락장물타기','적립식투자','매달적립식','DCA','폭락장줍줍','현금대기'] },
      { slug: 'kelly-position-size', title: '1종목 얼마까지 살까? 적정 매수금액·손절 계산기', sub: '월가 켈리 공식 · 2% 손실 방어', cat: '손절·비중', next: '/monte-carlo-stock/', synonyms: ['손절계산기','적정매수금액','1종목비중','얼마까지살까','켈리공식','포지션사이징','손익비'] },
      { slug: 'covered-call-sim', title: '고배당 커버드콜(JEPQ·JEPI) vs 나스닥·S&P500 비교 계산기', sub: '상승·횡보·하락장 원금잠식 검증', cat: '커버드콜', next: '/monthly-dividend-6etf/', synonyms: ['커버드콜','커버드콜원금잠식','JEPQ','JEPI','고배당ETF','QQQI','원금잠식','나스닥비교'] },
      { slug: 'goal-asset-roadmap', title: '1억·5억·10억 모으기 기간 계산기', sub: '매달 얼마 모아야 할까 · 물가 반영', cat: '목표자산', next: '/monte-carlo-stock/', synonyms: ['1억모으기','5억모으기','10억모으기','기간계산기','매달얼마모아야','복리계산기','물가반영'] }
    ];
    window.IB_SIM10_TOOLS = S10;
    window.NEXT_TOOL_MAP = window.NEXT_TOOL_MAP || {};
    window.IB_SYNONYMS = window.IB_SYNONYMS || {};
    S10.forEach(function(t){
      window.NEXT_TOOL_MAP['/' + t.slug + '/'] = t.next;
      window.IB_SYNONYMS[t.slug] = t.synonyms;
    });
    function injectSim10UI(){
      var p = location.pathname || '/';
      if ((p === '/' || p === '/index.html') && !document.getElementById('ibSim10Strip')) {
        var anchor = document.getElementById('ibPillar5Strip');
        var sec = document.createElement('section');
        sec.id = 'ibSim10Strip';
        sec.style.cssText = 'max-width:1280px;margin:12px auto;padding:12px 16px;border-radius:12px;background:#161D26;border:1px solid #2F3C4E;';
        sec.innerHTML = '<div style="font-size:12px;font-weight:800;color:#38BDF8;margin-bottom:8px;">주식·적정주가·백테스터 핵심 계산기 10선 (바로가기)</div><div style="display:flex;flex-wrap:wrap;gap:8px;">'
          + S10.map(function(t){ return '<a href="/' + t.slug + '/" style="padding:7px 12px;border-radius:8px;background:#0F1419;border:1px solid #2F3C4E;color:#F8FAFC;font-size:12.5px;font-weight:700;text-decoration:none;">' + t.title + ' →</a>'; }).join('')
          + '</div>';
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
        else if (document.body) document.body.appendChild(sec);
      }
      if (p.indexOf('/calculators') === 0 && !document.getElementById('ibSim10CalcSec')) {
        var main = document.querySelector('main') || document.body;
        if (main) {
          var wrap = document.createElement('section');
          wrap.id = 'ibSim10CalcSec';
          wrap.style.cssText = 'max-width:1200px;margin:18px auto;padding:0 16px;';
          wrap.innerHTML = '<h2 style="font-size:16px;font-weight:800;color:#38BDF8;margin:0 0 10px;">주식·적정주가·백테스터 신규 계산기 10선</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;">'
            + S10.map(function(t){ return '<a href="/' + t.slug + '/" style="display:block;padding:14px;border-radius:14px;background:linear-gradient(135deg,#161D26,#1E293B);border:1px solid rgba(56,189,248,.35);color:#F8FAFC;text-decoration:none;"><div style="font-size:11px;font-weight:800;color:#38BDF8;margin-bottom:4px;">' + t.cat + ' · NEW</div><div style="font-size:14.5px;font-weight:800;margin-bottom:4px;line-height:1.3;">' + t.title + '</div><div style="font-size:12px;color:#CBD5E1;">' + t.sub + '</div></a>'; }).join('')
            + '</div>';
          main.appendChild(wrap);
        }
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectSim10UI);
    else injectSim10UI();
  } catch(_e) {}
})();


/* ============================================================================
 * IB_HOME_GAUGE_OVERLAY_PATCH_261223
 * 1) 3대 게이지 아크 색상에 맞춰 숫자·배지 색상 100% 동기화 (#gFg, #gDd, #gTemp)
 * 2) 104주 낙폭 게이지 눈금 -35% ~ +35% 대칭 스케일 전환 (-35% / 0% / +35%)
 * 3) 미국 증시 종합 온도 단위 °C 적용 + VIX/풋콜 '(역방향)/(역)' 문구 제거
 * 4) '지금 사도 될까? 오버레이 차트(#v10SignalCard)'를 3대 게이지 바로 아래로 이동
 * 5) 오버레이 차트에서 종합온도 <= 25°C 구간에 'BUY' 배지 마커 표시
 * ========================================================================== */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__IB_HOME_GAUGE_OVERLAY_PATCH_261223__) return;
  window.__IB_HOME_GAUGE_OVERLAY_PATCH_261223__ = true;

  var isHomePath = function () {
    var p = (window.location && window.location.pathname) || '/';
    return p === '/' || p === '/index.html' || p.endsWith('/index.html') || !!document.querySelector('.v9-gauges-3');
  };

  function hexToRgba(hex, alpha) {
    var h = String(hex || '#60a5fa').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) || 96;
    var g = parseInt(h.slice(2, 4), 16) || 165;
    var b = parseInt(h.slice(4, 6), 16) || 250;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function applyColorToReadout(valId, lblId, color) {
    var valEl = document.getElementById(valId);
    if (valEl) {
      valEl.style.setProperty('color', color, 'important');
    }
    var lblEl = document.getElementById(lblId);
    if (lblEl) {
      lblEl.style.setProperty('color', color, 'important');
      lblEl.style.setProperty('border-color', hexToRgba(color, 0.42), 'important');
      lblEl.style.setProperty('background-color', hexToRgba(color, 0.14), 'important');
    }
  }

  function buildTicks() {
    var out = [];
    for (var i = 0; i <= 20; i++) {
      var a = Math.PI * (1 - i / 20);
      var major = i % 5 === 0;
      var r1 = major ? 72 : 76, r2 = 82;
      var x1 = (130 + r1 * Math.cos(a)).toFixed(1), y1 = (116 - r1 * Math.sin(a)).toFixed(1);
      var x2 = (130 + r2 * Math.cos(a)).toFixed(1), y2 = (116 - r2 * Math.sin(a)).toFixed(1);
      out.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="rgba(148,163,184,0.45)" stroke-width="' + (major ? '1.6' : '1') + '" opacity="' + (major ? '0.8' : '0.35') + '"/>');
    }
    return out.join('');
  }

  // Exact 5-segment ratio breakpoints matching the 5 SVG arcs (0-25%, 25-45%, 45-55%, 55-75%, 75-100%)
  function fgZoneByRatio(v) {
    if (v < 25) return { label: '극공포', en: 'EXTREME FEAR', color: '#3b82f6' };
    if (v < 45) return { label: '공포', en: 'FEAR', color: '#60a5fa' };
    if (v < 55) return { label: '중립', en: 'NEUTRAL', color: '#94a3b8' };
    if (v < 75) return { label: '탐욕', en: 'GREED', color: '#f59e0b' };
    return { label: '극탐욕', en: 'EXTREME GREED', color: '#ef4444' };
  }

  // Symmetric -35% ~ +35% scale: ratio = (clamp(v, -35, 35) + 35) / 70
  // Breakpoints: ratio 0.25 -> -17.5%, 0.45 -> -3.5%, 0.55 -> +3.5%, 0.75 -> +17.5%
  function ddZoneByRatio(v) {
    var clamped = Math.max(-35, Math.min(35, v));
    var ratio = (clamped + 35) / 70;
    if (ratio < 0.25) return { color: '#3b82f6', label: '침체 구간', ratio: ratio };
    if (ratio < 0.45) return { color: '#60a5fa', label: '조정·눌림 구간', ratio: ratio };
    if (ratio < 0.55) return { color: '#10b981', label: '전고점 부근', ratio: ratio };
    if (ratio < 0.75) return { color: '#f59e0b', label: '상승 돌파 구간', ratio: ratio };
    return { color: '#ef4444', label: '강세 과열 구간', ratio: ratio };
  }

  function renderGaugeSvg(arcs, labels, deg, needleColor) {
    var isLight = document.documentElement.getAttribute('data-theme') === 'light' || document.documentElement.classList.contains('light');
    var hubFill = isLight ? '#ffffff' : '#0e1526';
    return (
      '<svg viewBox="0 0 260 134" aria-hidden="true">' +
        '<g>' + buildTicks() + '</g>' +
        '<path d="M 38 116 A 92 92 0 0 1 65 51" fill="none" stroke="' + arcs[0] + '" stroke-width="10"/>' +
        '<path d="M 68 48 A 92 92 0 0 1 116 25" fill="none" stroke="' + arcs[1] + '" stroke-width="10"/>' +
        '<path d="M 120 24.5 A 92 92 0 0 1 140 24.5" fill="none" stroke="' + arcs[2] + '" stroke-width="10"/>' +
        '<path d="M 144 25 A 92 92 0 0 1 192 48" fill="none" stroke="' + arcs[3] + '" stroke-width="10"/>' +
        '<path d="M 195 51 A 92 92 0 0 1 222 116" fill="none" stroke="' + arcs[4] + '" stroke-width="10"/>' +
        '<text x="20" y="128" fill="#64748b" font-size="10" font-weight="700" text-anchor="middle">' + labels[0] + '</text>' +
        '<text x="130" y="11" fill="#64748b" font-size="10" font-weight="700" text-anchor="middle">' + labels[1] + '</text>' +
        '<text x="240" y="128" fill="#64748b" font-size="10" font-weight="700" text-anchor="middle">' + labels[2] + '</text>' +
        '<g transform="rotate(' + deg + ' 130 116)">' +
          '<polygon points="127,116 130,36 133,116" fill="' + needleColor + '"/>' +
          '<circle cx="130" cy="116" r="7" fill="' + hubFill + '" stroke="' + needleColor + '" stroke-width="3"/>' +
        '</g>' +
      '</svg>'
    );
  }

  function patchedRenderFgRadarD1(L) {
    if (!L) return;
    var host = document.getElementById('gFg');
    if (!host) return;
    var raw = Number(L.fg);
    var v = Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 50;
    var z = fgZoneByRatio(v);
    var deg = (-90 + (v / 100) * 180).toFixed(1);
    host.innerHTML = renderGaugeSvg(['#3b82f6', '#60a5fa', '#94a3b8', '#f59e0b', '#ef4444'], ['0', '50', '100'], deg, z.color);

    applyColorToReadout('gFgVal', 'gFgLbl', z.color);

    var prev = Number(L.fg_prev);
    var diff = Number.isFinite(Number(L.fg_diff)) ? Number(L.fg_diff) : (Number.isFinite(prev) ? +(v - prev).toFixed(1) : NaN);
    var chEl = document.getElementById('gFgD1Chg');
    var subEl = document.getElementById('gFgD1Sub');
    if (chEl) {
      if (Number.isFinite(diff)) {
        var pctStr = (Number.isFinite(prev) && prev > 0) ? (' (' + (diff >= 0 ? '+' : '') + ((diff / prev) * 100).toFixed(1) + '%)') : '';
        chEl.textContent = (diff >= 0 ? '+' : '') + diff.toFixed(1) + pctStr;
        chEl.style.color = diff >= 0 ? '#10b981' : '#f87171';
      } else {
        chEl.textContent = '-';
      }
    }
    if (subEl) {
      if (Number.isFinite(prev) && Number.isFinite(diff)) {
        subEl.textContent = '전일(' + Math.round(prev) + ') 대비 ' + (diff >= 0 ? '+' : '') + diff.toFixed(1) + 'p';
      } else {
        subEl.textContent = z.label + ' (' + z.en + ')';
      }
    }

    var chipsEl = document.getElementById('gFgChips');
    if (chipsEl) {
      var rows = [
        ['전일 (1D)', L.fg_prev],
        ['1주 전 (1W)', L.fg_1w],
        ['1달 전 (1M)', L.fg_1m],
        ['1년 전 (1Y)', L.fg_1y]
      ];
      chipsEl.innerHTML = '<table class="ib-fg-d1-tbl"><tbody>' + rows.map(function (r) {
        var b = Number(r[1]);
        if (!Number.isFinite(b)) return '<tr><td>' + r[0] + '</td><td>-</td><td style="color:#64748b">-</td></tr>';
        var d = +(v - b).toFixed(1);
        var col = d >= 0 ? '#10b981' : '#f87171';
        var arrow = d >= 0 ? '▲ +' : '▼ ';
        return '<tr><td>' + r[0] + '</td><td>' + Math.round(b) + '</td><td style="color:' + col + '">' + arrow + d.toFixed(1) + '</td></tr>';
      }).join('') + '</tbody></table>';
    }
  }

  function patchedRenderDdRadarD1(D) {
    if (!D) return;
    var host = document.getElementById('gDd');
    if (!host) return;
    var P = D.peak_info || {};
    var L = D.latest || {};
    var raw = Number(P.drawdown_104w_pct);
    var v = Number.isFinite(raw) ? raw : 0;
    var z = ddZoneByRatio(v);
    var deg = (-90 + z.ratio * 180).toFixed(1);

    host.innerHTML = renderGaugeSvg(['#3b82f6', '#60a5fa', '#10b981', '#f59e0b', '#ef4444'], ['-35%', '0%', '+35%'], deg, z.color);

    var valEl = document.getElementById('gDdVal');
    if (valEl) {
      valEl.textContent = Number.isFinite(raw) ? ((raw > 0 ? '+' : '') + raw.toFixed(2) + '%') : '-';
    }
    applyColorToReadout('gDdVal', 'gDdLbl', z.color);

    // Update card footer caption from (0% ~ -35% 하락 전용) to (-35% ~ +35%)
    var ddCard = host.closest ? host.closest('.v9-card, .ib-fg-d1-card, section, article, div.card') : null;
    if (!ddCard && host.parentElement) ddCard = host.parentElement.parentElement;
    if (ddCard) {
      var walkers = ddCard.querySelectorAll('div, p, span, small, footer');
      for (var w = 0; w < walkers.length; w++) {
        var t = walkers[w].textContent || '';
        if (walkers[w].children.length === 0 && t.indexOf('0% ~ -35%') !== -1) {
          walkers[w].textContent = '최근 104주(2년) 기준 (-35% ~ +35%)';
        }
      }
    }

    var chEl = document.getElementById('gDdD1Chg');
    var dd1w = Number(L.dd_1w);
    if (chEl) {
      if (Number.isFinite(dd1w)) {
        chEl.textContent = (dd1w >= 0 ? '+' : '') + dd1w.toFixed(2) + '%p';
        chEl.style.color = dd1w >= 0 ? '#10b981' : '#f87171';
      } else {
        chEl.textContent = '-';
      }
    }
    var subEl = document.getElementById('gDdD1Sub');
    var hiVal = Number(P.high_104w);
    if (subEl) {
      subEl.textContent = Number.isFinite(hiVal)
        ? ('최고가 ' + Math.round(hiVal).toLocaleString() + ' 대비')
        : z.label;
    }
    var chipsEl = document.getElementById('gDdChips');
    if (chipsEl) {
      var chg1m = Number(L.chg_1m);
      var rows = [
        ['104주 최고가', Number.isFinite(hiVal) ? Math.round(hiVal).toLocaleString() : '-', z.label, z.color],
        ['고점 기록일', P.high_104w_date || '-', '2년 기준', '#94a3b8'],
        ['1주 낙폭 변화', Number.isFinite(dd1w) ? ((dd1w >= 0 ? '+' : '') + dd1w.toFixed(2) + '%p') : '-', Number.isFinite(dd1w) ? (dd1w >= 0 ? '▲ 회복' : '▼ 확대') : '-', Number.isFinite(dd1w) ? (dd1w >= 0 ? '#10b981' : '#f87171') : '#64748b'],
        ['1달 지수 변화', Number.isFinite(chg1m) ? ((chg1m >= 0 ? '+' : '') + chg1m.toFixed(2) + '%') : '-', Number.isFinite(chg1m) ? (chg1m >= 0 ? '▲ 상승' : '▼ 하락') : '-', Number.isFinite(chg1m) ? (chg1m >= 0 ? '#10b981' : '#f87171') : '#64748b']
      ];
      chipsEl.innerHTML = '<table class="ib-fg-d1-tbl"><tbody>' + rows.map(function (r) {
        return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td style="color:' + r[3] + '">' + r[2] + '</td></tr>';
      }).join('') + '</tbody></table>';
    }
  }

  function patchedRenderTempRadarD1(D) {
    if (!D) return;
    var host = document.getElementById('gTemp');
    if (!host) return;
    var T = D.temperature || D.temperature_v10 || D.v10_temperature || {};
    var L = D.latest || {};
    var raw = Number(T.score);
    var v = Number.isFinite(raw) ? Math.max(0, Math.min(100, raw)) : 50;
    var z = fgZoneByRatio(v);
    var deg = (-90 + (v / 100) * 180).toFixed(1);

    host.innerHTML = renderGaugeSvg(['#3b82f6', '#60a5fa', '#94a3b8', '#f59e0b', '#ef4444'], ['0', '50', '100'], deg, z.color);

    var closeDate = (D.meta && D.meta.latest_date) || L.date || '-';
    var dEl = document.getElementById('gTempD1Date');
    if (dEl) {
      dEl.textContent = closeDate;
      dEl.style.color = '#94a3b8';
    }
    var valEl = document.getElementById('gTempVal');
    if (valEl) {
      valEl.textContent = Number.isFinite(raw) ? (raw.toFixed(1) + '°C') : '-';
    }
    var lblEl = document.getElementById('gTempLbl');
    if (lblEl) {
      lblEl.textContent = T.label || z.label;
    }
    applyColorToReadout('gTempVal', 'gTempLbl', z.color);

    var subEl = document.getElementById('gTempD1Sub');
    if (subEl) {
      subEl.textContent = closeDate + ' 종가 기준';
    }
    var descEl = document.getElementById('gTempDesc');
    if (descEl) descEl.style.display = 'none';

    var chipsEl = document.getElementById('gTempChips');
    var comp = T.components || {};
    if (chipsEl) {
      var rows = [
        ['RSI(14)', comp.rsi],
        ['200일 이격도', comp.disp200],
        ['공포탐욕지수', comp.fg],
        ['VIX', comp.vix],
        ['풋/콜 비율', comp.pcr]
      ];
      chipsEl.innerHTML = '<table class="ib-fg-d1-tbl"><tbody>' + rows.map(function (r) {
        var c = r[1];
        if (!c || !Number.isFinite(Number(c.heat))) return '<tr><td>' + r[0] + '</td><td>-</td><td style="color:#64748b">-</td></tr>';
        var h = Math.round(Number(c.heat));
        var col = h <= 35 ? '#60a5fa' : (h >= 65 ? '#f59e0b' : '#94a3b8');
        var st = h <= 35 ? '냉각' : (h >= 65 ? '과열' : '중립');
        return '<tr><td>' + r[0] + '</td><td>' + h + '°C</td><td style="color:' + col + '">' + st + '</td></tr>';
      }).join('') + '</tbody></table>';
    }
  }

  function cleanTempTextAndUnits() {
    var valEl = document.getElementById('gTempVal');
    if (valEl && valEl.textContent && valEl.textContent.indexOf('점') !== -1) {
      valEl.textContent = valEl.textContent.replace(/점/g, '°C');
    }
    var chipsEl = document.getElementById('gTempChips');
    if (chipsEl) {
      var tds = chipsEl.querySelectorAll('td');
      for (var i = 0; i < tds.length; i++) {
        var txt = tds[i].textContent || '';
        if (txt.indexOf('(역방향)') !== -1 || txt.indexOf('(역)') !== -1) {
          tds[i].textContent = txt.replace(/\s*\(역방향\)/g, '').replace(/\s*\(역\)/g, '');
        }
        if (/^\d+(\.\d+)?점$/.test(txt.trim())) {
          tds[i].textContent = txt.replace(/점/g, '°C');
        }
      }
    }
  }

  // Move #v10SignalCard directly underneath .v9-gauges-3
  function moveSignalCardBelowGauges() {
    var gauges = document.querySelector('.v9-gauges-3');
    var sigCard = document.getElementById('v10SignalCard');
    if (!gauges || !sigCard) return false;
    if (gauges.nextElementSibling !== sigCard) {
      gauges.insertAdjacentElement('afterend', sigCard);
      sigCard.style.marginTop = '16px';
      sigCard.style.marginBottom = '18px';
      var chartEl = document.getElementById('v10SignalOverlayChart');
      if (chartEl && typeof window.echarts !== 'undefined') {
        var ins = window.echarts.getInstanceByDom(chartEl);
        if (ins) {
          setTimeout(function () { try { ins.resize(); } catch (_e) {} }, 60);
        }
      }
    }
    return true;
  }

  // Compute 252D rolling percentile helper (matches live_index.html)
  function calcPctSeries(arr, invert) {
    var out = new Array(arr.length);
    for (var i = 0; i < arr.length; i++) {
      var cur = arr[i];
      if (cur == null || !isFinite(Number(cur))) { out[i] = null; continue; }
      var cNum = Number(cur);
      var s = Math.max(0, i - 251);
      var cnt = 0, le = 0;
      for (var j = s; j <= i; j++) {
        var v = arr[j];
        if (v != null && isFinite(Number(v))) {
          cnt++;
          if (Number(v) <= cNum) le++;
        }
      }
      if (cnt < 10) { out[i] = null; continue; }
      var pct = (le / cnt) * 100;
      out[i] = invert ? (100 - pct) : pct;
    }
    return out;
  }

  function buildTempMapFromData(D) {
    var map = {};
    var ndxAll = (D && Array.isArray(D.series)) ? D.series : [];
    if (!ndxAll.length) return map;
    var rsiP = calcPctSeries(ndxAll.map(function (r) { return r.rsi; }), false);
    var d200P = calcPctSeries(ndxAll.map(function (r) { return r.d200; }), false);
    var fgP = calcPctSeries(ndxAll.map(function (r) { return r.fg; }), false);
    var vixP = calcPctSeries(ndxAll.map(function (r) { return r.vix; }), true);
    var pcrP = calcPctSeries(ndxAll.map(function (r) { return r.pcr; }), true);
    for (var i = 0; i < ndxAll.length; i++) {
      var parts = [rsiP[i], d200P[i], fgP[i], vixP[i], pcrP[i]].filter(function (v) { return v != null; });
      if (parts.length) {
        var sum = 0;
        for (var k = 0; k < parts.length; k++) sum += parts[k];
        map[ndxAll[i].d] = Number((sum / parts.length).toFixed(1));
      }
    }
    return map;
  }

  // Enhance overlay chart: add BUY badge markers whenever 종합온도 <= 25°C + °C unit sync
  function enhanceOverlayChart() {
    var el = document.getElementById('v10SignalOverlayChart');
    if (!el || typeof window.echarts === 'undefined') return;
    var ins = window.echarts.getInstanceByDom(el);
    if (!ins) return;

    // 1) Update #sigMetricPills: 종합온도 점 -> °C
    var mp = document.getElementById('sigMetricPills');
    if (mp && mp.innerHTML && mp.innerHTML.indexOf('점') !== -1) {
      mp.innerHTML = mp.innerHTML.replace(/(\d+(?:\.\d+)?)점/g, '$1°C');
    }

    // 2) Update legend footer to mention BUY <= 25°C
    var sigCard = document.getElementById('v10SignalCard');
    if (sigCard) {
      var footNodes = sigCard.querySelectorAll('.v10-sig-foot, .v10-sig-legend, small, div');
      for (var f = 0; f < footNodes.length; f++) {
        var fn = footNodes[f];
        if (fn.innerHTML && fn.innerHTML.indexOf('공포탐욕 ≤ 25') !== -1 && fn.innerHTML.indexOf('종합온도 ≤ 25°C') === -1 && fn.children.length <= 4) {
          fn.innerHTML = fn.innerHTML.replace(
            '차트를 터치·드래그하면 해당일 3대 지표 동시 표시',
            '<span style="color:#10b981;font-weight:800;">BUY 배지: 종합온도 ≤ 25°C</span> · 차트를 터치·드래그하면 해당일 3대 지표 동시 표시'
          );
          break;
        }
      }
    }

    var opt = ins.getOption();
    if (!opt || !opt.xAxis || !opt.xAxis[0] || !Array.isArray(opt.xAxis[0].data) || !opt.series || !opt.series.length) return;

    var dates = opt.xAxis[0].data;
    var priceSeries = opt.series[0];
    var prices = Array.isArray(priceSeries.data) ? priceSeries.data : [];
    if (!dates.length || !prices.length) return;

    // Get temps from existing '종합온도(0~100)' series or compute from window.__ibLastData
    var temps = null;
    for (var s = 0; s < opt.series.length; s++) {
      if (opt.series[s].name && opt.series[s].name.indexOf('종합온도') !== -1 && Array.isArray(opt.series[s].data)) {
        temps = opt.series[s].data;
        break;
      }
    }
    if (!temps) {
      var D = window.__ibLastData || (window.state && window.state.data);
      var tMap = buildTempMapFromData(D);
      temps = dates.map(function (d) { return tMap[d] != null ? tMap[d] : null; });
    }

    // Build BUY markers for every contiguous/clustered stretch where temp <= 25°C
    // Pick the lowest-price day in each cluster (spaced >= minGap) so labels never collide
    var isMob = window.innerWidth <= 768;
    var minGap = isMob ? Math.max(22, Math.round(dates.length / 8)) : Math.max(15, Math.round(dates.length / 13));
    var clusters = [];
    var curCluster = null;
    for (var i = 0; i < dates.length; i++) {
      var tv = temps[i];
      var pv = Number(prices[i]);
      if (tv != null && Number(tv) <= 25 && isFinite(pv)) {
        if (!curCluster || (i - curCluster.endIdx) > 8) {
          curCluster = { startIdx: i, endIdx: i, bestIdx: i, minPrice: pv, bestTemp: Number(tv) };
          clusters.push(curCluster);
        } else {
          curCluster.endIdx = i;
          if (pv < curCluster.minPrice) {
            curCluster.minPrice = pv;
            curCluster.bestIdx = i;
            curCluster.bestTemp = Number(tv);
          }
        }
      }
    }

    var buyTempPts = [];
    var lastPlaced = -999;
    for (var c = 0; c < clusters.length; c++) {
      var idx = clusters[c].bestIdx;
      if ((idx - lastPlaced) >= minGap) {
        buyTempPts.push({
          value: [dates[idx], Number(prices[idx])],
          temp: clusters[c].bestTemp
        });
        lastPlaced = idx;
      }
    }

    // Replace or append '종합온도 BUY (≤25°C)' series
    var newSeries = opt.series.filter(function (sr) {
      return sr.name !== '종합온도 BUY (≤25°C)';
    });

    if (buyTempPts.length) {
      newSeries.push({
        name: '종합온도 BUY (≤25°C)',
        type: 'scatter',
        xAxisIndex: 0,
        yAxisIndex: 0,
        data: buyTempPts,
        symbol: 'circle',
        symbolSize: isMob ? 7 : 8,
        itemStyle: {
          color: '#10b981',
          borderColor: '#ecfdf5',
          borderWidth: 1.5,
          shadowBlur: 6,
          shadowColor: 'rgba(16,185,129,0.55)'
        },
        label: {
          show: true,
          formatter: 'BUY',
          position: 'top',
          distance: 6,
          backgroundColor: '#10b981',
          color: '#042f2e',
          fontWeight: 900,
          fontSize: isMob ? 9 : 10,
          fontFamily: 'Pretendard, -apple-system, sans-serif',
          padding: [2, 6],
          borderRadius: 4,
          borderColor: '#6ee7b7',
          borderWidth: 1
        },
        z: 12
      });
    }

    // Patch tooltip formatter so 종합온도 shows °C and [BUY] tag when <= 25°C
    var origTooltip = (opt.tooltip && opt.tooltip[0]) ? opt.tooltip[0] : (opt.tooltip || {});
    var origFmt = origTooltip.formatter;
    if (typeof origFmt === 'function' && !origFmt.__ibTempBuyWrapped) {
      var wrappedFmt = function (params) {
        var html = origFmt.call(this, params);
        if (typeof html === 'string') {
          html = html.replace(/(\d+(?:\.\d+)?)점/g, '$1°C');
          if (params && params.length && params[0].dataIndex != null) {
            var tv = temps[params[0].dataIndex];
            if (tv != null && Number(tv) <= 25 && html.indexOf('BUY') === -1) {
              html = html.replace('종합온도:', '<b style="color:#10b981">[BUY]</b> 종합온도:');
            }
          }
        }
        return html;
      };
      wrappedFmt.__ibTempBuyWrapped = true;
      ins.setOption({ series: newSeries, tooltip: { formatter: wrappedFmt } }, false);
    } else {
      ins.setOption({ series: newSeries }, false);
    }
  }

  function installOverrides() {
    if (!isHomePath()) return;
    moveSignalCardBelowGauges();

    window.renderFgRadarD1 = patchedRenderFgRadarD1;
    window.renderDdRadarD1 = patchedRenderDdRadarD1;
    window.renderTempRadarD1 = patchedRenderTempRadarD1;

    if (typeof window.renderV10SignalOverlay === 'function' && !window.renderV10SignalOverlay.__ibBuyPatched) {
      var origOverlay = window.renderV10SignalOverlay;
      var wrappedOverlay = function () {
        var res = origOverlay.apply(this, arguments);
        try { enhanceOverlayChart(); } catch (_e) {}
        return res;
      };
      wrappedOverlay.__ibBuyPatched = true;
      window.renderV10SignalOverlay = wrappedOverlay;
    }

    try {
      var D = window.__ibLastData || (window.state && window.state.data);
      if (D) {
        if (D.latest) patchedRenderFgRadarD1(D.latest);
        patchedRenderDdRadarD1(D);
        patchedRenderTempRadarD1(D);
      }
      cleanTempTextAndUnits();
      enhanceOverlayChart();
    } catch (_e) {}
  }

  // Guard #gTempVal against late timers (e.g., ibTempVerdictScript 1200ms) reverting °C -> 점
  function watchTempVal() {
    var valEl = document.getElementById('gTempVal');
    if (!valEl || valEl.__ibTempWatched || typeof MutationObserver === 'undefined') return;
    valEl.__ibTempWatched = true;
    var obs = new MutationObserver(function () {
      if (valEl.textContent && valEl.textContent.indexOf('점') !== -1) {
        valEl.textContent = valEl.textContent.replace(/점/g, '°C');
        var num = parseFloat(valEl.textContent);
        if (Number.isFinite(num)) {
          applyColorToReadout('gTempVal', 'gTempLbl', fgZoneByRatio(num).color);
        }
      }
    });
    obs.observe(valEl, { childList: true, characterData: true, subtree: true });
  }

  function bindUiRehooks() {
    var ids = ['sigIdx', 'sigRange', 'sigToggles', 'btnTheme'];
    ids.forEach(function (id) {
      var node = document.getElementById(id);
      if (!node || node.__ibPatchBound) return;
      node.__ibPatchBound = true;
      node.addEventListener('click', function () {
        setTimeout(installOverrides, 80);
        setTimeout(enhanceOverlayChart, 220);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    moveSignalCardBelowGauges();
    watchTempVal();
    bindUiRehooks();
    setTimeout(installOverrides, 120);
  });

  window.addEventListener('load', function () {
    moveSignalCardBelowGauges();
    watchTempVal();
    bindUiRehooks();
    [80, 350, 1000, 1450, 2200].forEach(function (ms) {
      setTimeout(installOverrides, ms);
    });
  });
})();


/* ============================================================================
   IB_TAB8_MUTED_GAME_DASHBOARD_261223
   1) Muted 8-Tab Per-Tab Color Palette (Dark + Light)
   2) Merge 월급·퇴직 + 세금·연금 -> Tab 5 월급·세금 & Add Tab 7 투자 게임
   3) Distribute ALL Simulators Across Matching Home Tabs (Zero Duplicates)
   4) Populate #tab-hub-budget With Full Interactive Dashboard + Popular TOP 8
   ============================================================================ */
(function () {
  if (window.__IB_TAB8_MUTED_DASH_INSTALLED) return;
  window.__IB_TAB8_MUTED_DASH_INSTALLED = true;

  var isHome = (location.pathname === '/' || location.pathname === '/index.html');
  if (!isHome) return;

  var PALETTE = {
    c1: { dark: '#5FA8D3', light: '#2B7CB0', rgb: '95, 168, 211' },   // 시장 온도
    c2: { dark: '#8B93D6', light: '#5862B5', rgb: '139, 147, 214' },  // 추세·밸류
    c3: { dark: '#45B08C', light: '#1F8A67', rgb: '69, 176, 140' },   // 전략·ETF
    c4: { dark: '#D46A7E', light: '#B84359', rgb: '212, 106, 126' },  // 미국주식·배당
    c5: { dark: '#D4A04A', light: '#B07D26', rgb: '212, 160, 74' },   // 월급·세금
    c6: { dark: '#D48655', light: '#B86532', rgb: '212, 134, 85' },   // 대출·부동산
    c7: { dark: '#4BB5A8', light: '#1E8A7D', rgb: '75, 181, 168' },   // 투자 게임
    c8: { dark: '#9D7CD8', light: '#704BB5', rgb: '157, 124, 216' }   // 가계·전체
  };

  function injectPaletteStyles() {
    if (document.getElementById('ibTab8MutedPaletteStyle')) return;
    var css = [
      '/* === IB 8-Tab Muted Color Palette (Dark + Light) === */',
      'html.dark body .v9-nav-pill { color: #9FB0C4 !important; background: transparent !important; border: 1px solid transparent !important; transition: all .18s ease !important; }',
      'html.light body .v9-nav-pill { color: #475569 !important; background: transparent !important; border: 1px solid transparent !important; transition: all .18s ease !important; }'
    ];

    var keys = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'];
    keys.forEach(function (k) {
      var p = PALETTE[k];
      css.push('html.dark body .v9-nav-pill.' + k + ':hover { color: ' + p.dark + ' !important; background: rgba(' + p.rgb + ', 0.10) !important; border-color: rgba(' + p.rgb + ', 0.30) !important; }');
      css.push('html.dark body .v9-nav-pill.' + k + '.active { color: ' + p.dark + ' !important; background: rgba(' + p.rgb + ', 0.16) !important; border-color: rgba(' + p.rgb + ', 0.50) !important; box-shadow: 0 0 0 1px rgba(' + p.rgb + ', 0.18) inset !important; }');
      css.push('html.light body .v9-nav-pill.' + k + ':hover { color: ' + p.light + ' !important; background: rgba(' + p.rgb + ', 0.10) !important; border-color: rgba(' + p.rgb + ', 0.34) !important; }');
      css.push('html.light body .v9-nav-pill.' + k + '.active { color: ' + p.light + ' !important; background: rgba(' + p.rgb + ', 0.16) !important; border-color: rgba(' + p.rgb + ', 0.48) !important; }');
    });

    var paneMap = [
      { sel: '#tab-temp', key: 'c1' },
      { sel: '#tab-macro, #tab-chart', key: 'c2' },
      { sel: '#tab-strategy, #tab-bt, #tab-etf, #tab-pf', key: 'c3' },
      { sel: '#tab-hub-us, #tab-tax, #tab-div', key: 'c4' },
      { sel: '#tab-hub-tax, #tab-hub-salary, #tab-worker', key: 'c5' },
      { sel: '#tab-hub-loan', key: 'c6' },
      { sel: '#tab-hub-game', key: 'c7' },
      { sel: '#tab-hub-budget, #tab-events', key: 'c8' }
    ];

    paneMap.forEach(function (m) {
      var p = PALETTE[m.key];
      var sels = m.sel.split(',').map(function (s) { return s.trim(); });
      sels.forEach(function (s) {
        css.push('html.dark body ' + s + ' .v103-hub-hero { border-top: 3px solid ' + p.dark + ' !important; border-color: rgba(' + p.rgb + ', 0.28) !important; border-top-color: ' + p.dark + ' !important; }');
        css.push('html.dark body ' + s + ' .v103-hub-badge { color: ' + p.dark + ' !important; background: rgba(' + p.rgb + ', 0.14) !important; border-color: rgba(' + p.rgb + ', 0.38) !important; }');
        css.push('html.dark body ' + s + ' .v103-hub-h2 { border-left: 3px solid ' + p.dark + ' !important; padding-left: 10px !important; }');
        css.push('html.dark body ' + s + ' .v103-quick-btn:hover { border-color: ' + p.dark + ' !important; color: ' + p.dark + ' !important; }');
        css.push('html.dark body ' + s + ' .v103-tool-card:hover { border-color: rgba(' + p.rgb + ', 0.58) !important; }');
        css.push('html.dark body ' + s + ' .v103-tool-ico { border-color: rgba(' + p.rgb + ', 0.36) !important; background: rgba(' + p.rgb + ', 0.12) !important; }');
        css.push('html.dark body ' + s + ' .v103-tool-tag { color: ' + p.dark + ' !important; background: rgba(' + p.rgb + ', 0.13) !important; border-color: rgba(' + p.rgb + ', 0.34) !important; }');
        css.push('html.dark body ' + s + ' .v103-tool-cta { color: ' + p.dark + ' !important; }');
        css.push('html.light body ' + s + ' .v103-hub-hero { border-top: 3px solid ' + p.light + ' !important; }');
        css.push('html.light body ' + s + ' .v103-hub-badge { color: ' + p.light + ' !important; background: rgba(' + p.rgb + ', 0.12) !important; border-color: rgba(' + p.rgb + ', 0.35) !important; }');
        css.push('html.light body ' + s + ' .v103-tool-tag, html.light body ' + s + ' .v103-tool-cta { color: ' + p.light + ' !important; }');
      });
    });

    // Hot badge + Popular Spotlight + All-in-one Dashboard styles
    css.push([
      '/* === Popular Spotlight & Full Dashboard Styles === */',
      '.ib-hot-card { position: relative; border-color: rgba(212, 160, 74, 0.38) !important; }',
      'html.dark body .ib-hot-tag { color: #E8B86D !important; background: rgba(212, 160, 74, 0.18) !important; border-color: rgba(212, 160, 74, 0.45) !important; font-weight: 800 !important; }',
      'html.light body .ib-hot-tag { color: #9A6700 !important; background: rgba(212, 160, 74, 0.16) !important; border-color: rgba(212, 160, 74, 0.42) !important; font-weight: 800 !important; }',
      '.ib-hot-spotlight { margin: 18px 0 22px; padding: 18px 20px; border-radius: 16px; background: linear-gradient(135deg, rgba(212, 160, 74, 0.08) 0%, rgba(157, 124, 216, 0.07) 100%); border: 1px solid rgba(212, 160, 74, 0.34); }',
      'html.light .ib-hot-spotlight { background: linear-gradient(135deg, rgba(212, 160, 74, 0.09) 0%, rgba(157, 124, 216, 0.06) 100%); border-color: rgba(176, 125, 38, 0.32); }',
      '.ib-hot-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }',
      '.ib-hot-title { display: flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 800; color: #F1F5F9; margin: 0; }',
      'html.light .ib-hot-title { color: #0F172A; }',
      '.ib-hot-sub { font-size: 12.5px; color: #94A3B8; }',
      '.ib-hot-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }',
      '@media (max-width: 1024px) { .ib-hot-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }',
      '@media (max-width: 600px) { .ib-hot-grid { grid-template-columns: 1fr; } }',
      '.ib-hot-item { display: flex; flex-direction: column; justify-content: space-between; gap: 6px; padding: 13px 14px; border-radius: 13px; background: #161D26; border: 1px solid #2F3C4E; text-decoration: none; transition: transform .15s ease, border-color .15s ease; }',
      'html.light .ib-hot-item { background: #FFFFFF; border-color: #CBD5E1; }',
      '.ib-hot-item:hover { transform: translateY(-2px); border-color: #D4A04A; }',
      '.ib-hot-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.ib-hot-rank { display: inline-flex; align-items: center; justify-content: center; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 800; background: rgba(212, 160, 74, 0.18); color: #E8B86D; border: 1px solid rgba(212, 160, 74, 0.40); }',
      'html.light .ib-hot-rank { color: #9A6700; }',
      '.ib-hot-cat { font-size: 11px; font-weight: 700; color: #94A3B8; }',
      '.ib-hot-name { font-size: 14px; font-weight: 800; color: #F1F5F9; line-height: 1.35; margin: 2px 0 0; }',
      'html.light .ib-hot-name { color: #0F172A; }',
      '.ib-hot-desc { font-size: 12px; color: #94A3B8; line-height: 1.45; margin: 0; }',
      '.ib-dash-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin: 16px 0 14px; padding: 12px 14px; border-radius: 14px; background: #161D26; border: 1px solid #2F3C4E; }',
      'html.light .ib-dash-bar { background: #FFFFFF; border-color: #CBD5E1; }',
      '.ib-dash-filters { display: flex; flex-wrap: wrap; gap: 6px; }',
      '.ib-dash-fbtn { padding: 6px 11px; border-radius: 999px; font-size: 12px; font-weight: 700; border: 1px solid #2F3C4E; background: #1E2733; color: #CBD5E1; cursor: pointer; transition: all .15s ease; }',
      'html.light .ib-dash-fbtn { background: #F1F5F9; border-color: #CBD5E1; color: #334155; }',
      '.ib-dash-fbtn.active { background: rgba(157, 124, 216, 0.20); border-color: #9D7CD8; color: #C4B5FD; }',
      'html.light .ib-dash-fbtn.active { background: rgba(112, 75, 181, 0.14); border-color: #704BB5; color: #704BB5; }',
      '.ib-dash-search { min-width: 220px; flex: 1 1 220px; max-width: 320px; padding: 8px 12px; border-radius: 10px; border: 1px solid #2F3C4E; background: #0F172A; color: #F1F5F9; font-size: 13px; }',
      'html.light .ib-dash-search { background: #F8FAFC; border-color: #CBD5E1; color: #0F172A; }',
      '.ib-dash-count { font-size: 12px; color: #94A3B8; font-weight: 700; }',
      '.ib-game-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }',
      '@media (max-width: 900px) { .ib-game-grid { grid-template-columns: 1fr; } }',
      '.ib-game-card { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; padding: 20px; border-radius: 16px; background: linear-gradient(155deg, #161D26 0%, #182729 100%); border: 1px solid rgba(75, 181, 168, 0.36); text-decoration: none; transition: transform .16s ease, border-color .16s ease, box-shadow .16s ease; }',
      'html.light .ib-game-card { background: #FFFFFF; border-color: rgba(30, 138, 125, 0.32); }',
      '.ib-game-card:hover { transform: translateY(-3px); border-color: #4BB5A8; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.32); }',
      '.ib-game-cta { display: inline-flex; align-items: center; justify-content: center; padding: 10px 14px; border-radius: 10px; font-size: 13.5px; font-weight: 800; background: rgba(75, 181, 168, 0.18); border: 1px solid rgba(75, 181, 168, 0.45); color: #6EE7D8; }',
      'html.light .ib-game-cta { background: rgba(30, 138, 125, 0.12); color: #1E8A7D; }'
    ].join('\n'));

    var style = document.createElement('style');
    style.id = 'ibTab8MutedPaletteStyle';
    style.textContent = css.join('\n');
    document.head.appendChild(style);
  }

  function normHref(href) {
    return String(href || '').replace(/^\.\//, '/').replace(/\/+$/, '') || '/';
  }

  function makeToolCard(item) {
    var a = document.createElement('a');
    a.className = 'v103-tool-card' + (item.hot ? ' ib-hot-card' : '');
    a.href = item.href;
    a.setAttribute('data-ib-cat', item.cat || 'all');
    a.setAttribute('data-ib-hot', item.hot ? '1' : '0');
    a.setAttribute('data-ib-q', (item.title + ' ' + item.desc + ' ' + (item.tag || '') + ' ' + (item.catLabel || '')).toLowerCase());
    var tagCls = item.hot ? 'v103-tool-tag ib-hot-tag' : 'v103-tool-tag';
    a.innerHTML =
      '<div class="v103-tool-top">' +
        '<span class="v103-tool-ico">' + (item.ico || '🧮') + '</span>' +
        '<span class="' + tagCls + '">' + (item.tag || '시뮬레이터') + '</span>' +
      '</div>' +
      '<h3 class="v103-tool-title">' + item.title + '</h3>' +
      '<p class="v103-tool-desc">' + item.desc + '</p>' +
      '<div class="v103-tool-cta">' + (item.cta || '시뮬레이터 열기 →') + '</div>';
    return a;
  }

  function appendUniqueCards(grid, items) {
    if (!grid || !items || !items.length) return;
    var existing = {};
    var links = grid.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      existing[normHref(links[i].getAttribute('href'))] = true;
    }
    items.forEach(function (it) {
      var key = normHref(it.href);
      if (existing[key]) return;
      existing[key] = true;
      grid.appendChild(makeToolCard(it));
    });
  }

  // Master catalog of new / distributed simulators
  var EXTRA_US = [
    { href: './dcf-fair-value/', ico: '💎', tag: '🔥 인기 · 월가 DCF', title: '주식 적정주가 계산기', desc: '지금 싸게 사는 건지 확인 · 월가 2단계 DCF 적정가 & 민감도', hot: true, cat: 'us', catLabel: '미국주식·배당' },
    { href: './wallst-target-price/', ico: '🎯', tag: '🔥 인기 · 월가 PER', title: '내년 목표주가·예상 수익률 계산기', desc: '예상 EPS × Bear·Base·Bull PER 밴드 & 피터 린치 PEG', hot: true, cat: 'us', catLabel: '미국주식·배당' },
    { href: './ai-semi-2027/', ico: '🤖', tag: '🔥 인기 · 2027', title: '2027 AI 반도체·미국주식 수익률 예측 계산기', desc: '금리·환율·실적 시나리오별 엔비디아·SOXX 수익률 시뮬레이션', hot: true, cat: 'us', catLabel: '미국주식·배당' },
    { href: './sp500-vs-kospi/', ico: '🇺🇸', tag: '🔥 인기 · 핵심 비교', title: 'S&P500 vs 코스피 10년 세후 실수령 비교', desc: '양도세 22%·ISA·환율까지 반영한 10년 통장 격차 & 혼합 비중', hot: true, cat: 'us', catLabel: '미국주식·배당' },
    { href: './monthly-dividend-6etf/', ico: '💸', tag: '🔥 인기 · 월배당', title: '월배당 100만 6종 ETF 조합 계산기', desc: 'SCHD·JEPI·JEPQ·O·SGOV·국내월배당 조합으로 세후 현금흐름 설계', hot: true, cat: 'us', catLabel: '미국주식·배당' },
    { href: './covered-call-sim/', ico: '🔄', tag: '고배당 점검', title: '고배당 커버드콜(JEPI·JEPQ) 원금·배당 시뮬레이터', desc: '상승장 상단 제한 vs 횡보장 배당 누적 원금 방어력 비교', hot: false, cat: 'us', catLabel: '미국주식·배당' },
    { href: './sim-us-tax-isa/', ico: '🧾', tag: '절세 통합', title: '미국주식 양도세·ISA 통합 시뮬레이터', desc: '직투 22% 양도세 vs ISA·연금저축 국내상장 ETF 세후 격차', hot: false, cat: 'us', catLabel: '미국주식·배당' }
  ];

  var EXTRA_STRAT = [
    { href: './monte-carlo-stock/', ico: '🎲', tag: '🔥 인기 · 확률 예측', title: '내 주식 5년 뒤 얼마 될까? 확률 예측 시뮬레이터', desc: '1,000회 주가 확률 시뮬레이션 · 상위/하위 구간 & 원금 손실 확률', hot: true, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './dip-buying-backtest/', ico: '📉', tag: '🔥 인기 · 백테스트', title: '폭락장 물타기 vs 매달 적립식 투자 수익률 비교', desc: '-10%·-20%·-30% 하락장 추가매수 vs 꾸준한 적립식 성과 비교', hot: true, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './rebalancing-backtest/', ico: '⚖️', tag: '자산배분', title: '주식·채권 비중 조절(리밸런싱) 수익률 계산기', desc: '60/40 · 올웨더 · 정기 리밸런싱 vs 방치 수익률·MDD 비교', hot: false, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './momentum-ma-backtest/', ico: '🛡️', tag: '하락장 방어', title: '하락장 대피(이동평균선 매매) 수익률 백테스터', desc: '50일·200일선 이탈 시 현금 대피 모멘텀 방어 전략 검증', hot: false, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './kelly-position-size/', ico: '📐', tag: '비중 관리', title: '1종목 얼마까지 사도 될까? 적정 비중 계산기', desc: '승률·손익비 기반 켈리 공식 적정 투자 비중 & 파산 위험 방지', hot: false, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './nasdaq-backtest/', ico: '🕰️', tag: '과거 검증', title: '나스닥100 과거 국면 백테스트', desc: '현재와 유사한 공포탐욕·200일선 구간 진입 시 1년·3년 성과', hot: false, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './portfolio-backtest/', ico: '📊', tag: '포트폴리오', title: '미국 ETF 포트폴리오 백테스트 비교기', desc: 'QQQ·VOO·SCHD·TLT 비중 조합별 CAGR·최대낙폭 비교', hot: false, cat: 'strategy', catLabel: '전략·백테스트' },
    { href: './etf-compare/', ico: '🔍', tag: 'ETF 비교', title: 'QQQ vs QQQM vs 국내 ETF 보수·세금 비교', desc: '10년 장기 보유 시 총보수·과세이연 실질 수익률 격차', hot: false, cat: 'strategy', catLabel: '전략·백테스트' }
  ];

  var EXTRA_TAX = [
    { href: './productive-isa/', ico: '🏛️', tag: '🔥 인기 · 2027 ISA', title: '2027 생산적금융 ISA vs 기존 ISA 절세 계산기', desc: '청년 소득공제·RIA 차감 경고·일반계좌 대비 세후 절세액 비교', hot: true, cat: 'tax', catLabel: '월급·세금·연금' },
    { href: './pension-nhis-cliff/', ico: '⚠️', tag: '🔥 인기 · 건보료', title: '건보료 2,000만 × 국민연금 절벽 계산기', desc: '피부양자 탈락 기준·지역가입 건보료 폭탄 회피 시뮬레이션', hot: true, cat: 'tax', catLabel: '월급·세금·연금' },
    { href: './sim-fire-retirement/', ico: '🏖️', tag: 'FIRE 은퇴', title: '파이어·은퇴 초정밀 시뮬레이터', desc: '목표 은퇴 시점·인플레이션·연금 인출까지 한 번에 시뮬레이션', hot: false, cat: 'tax', catLabel: '월급·세금·연금' }
  ];

  var EXTRA_LOAN = [
    { href: './jeonse-vs-sp500/', ico: '🏠', tag: '🔥 인기 · 자산 비교', title: '전세 3억 vs 월세+S&P500 10년 자산 비교', desc: '전세자금대출 이자 vs 월세 세액공제(1,400만)+S&P500 복리 격차', hot: true, cat: 'loan', catLabel: '대출·부동산' },
    { href: './sim-home-buy/', ico: '🔑', tag: '내집마련', title: '내집마련 · DSR 3단계 초정밀 시뮬레이터', desc: '보유 현금·연봉·DSR 한도·취득세 포함 매수 가능 아파트가 진단', hot: false, cat: 'loan', catLabel: '대출·부동산' }
  ];

  var EXTRA_BUDGET = [
    { href: './goal-asset-roadmap/', ico: '🗺️', tag: '🔥 인기 · 로드맵', title: '목표 자산(1억·5억·10억) 달성 로드맵 계산기', desc: '월 저축액·수익률별 목표 달성 연도 & 복리 가속 구간 시각화', hot: true, cat: 'budget', catLabel: '가계·목표자산' }
  ];

  var GAMES = [
    { href: './wall-st-chess/', ico: '♟️', tag: '🔥 대표작 · v19 AAA', title: '월가 체스 (WALL ST. CHESS v19)', desc: '엔비디아·애플·버크셔를 모아 ★★/★★★ 진화시키고 금융위기 보스를 격파하는 미국주식 오토배틀러 (76종 AAA 일러스트)', cta: '▶ 월가 체스 바로 플레이 →', hot: true, cat: 'game', catLabel: '투자 게임' },
    { href: './wall-st-dungeon/', ico: '⚔️', tag: '🔥 신작 · v5.0 AAA', title: '월가 던전 (WALL ST. DUNGEON v5.0)', desc: '포트폴리오 덱빌딩·유물·장비로 하락장 던전을 돌파하는 하이브리드 AAA 그래픽 로그라이크 투자 RPG', cta: '▶ 월가 던전 바로 플레이 →', hot: true, cat: 'game', catLabel: '투자 게임' },
    { href: './wall-st-backpack/', ico: '🎒', tag: '🔥 신작 · v3.0 AAA', title: '월가 백팩 배틀 (WALL ST. BACKPACK v3.0)', desc: '종목·ETF·자산 아이템을 가방에 배치하고 인접 시너지·조합으로 승부하는 인벤토리 배틀러', cta: '▶ 백팩 배틀 바로 플레이 →', hot: true, cat: 'game', catLabel: '투자 게임' },
    { href: './wall-st-tactics/', ico: '🛡️', tag: '🔥 신작 · v3.0 AAA', title: '월가 택틱스 (WALL ST. TACTICS v3.0)', desc: '예고된 시장 위기를 읽고 넉백·지형·협동으로 막아내는 턴제 전술 SRPG', cta: '▶ 월가 택틱스 바로 플레이 →', hot: true, cat: 'game', catLabel: '투자 게임' },
    { href: './nasdaq-game/', ico: '🎮', tag: '미니게임 · 적중률', title: '나스닥 상승·하락 예측 게임 & 투자 멘탈 진단', desc: '오늘의 나스닥 방향 예측 투표, 내 적중률 뱃지, 60초 투자 성향·멘탈 강도 테스트', cta: '▶ 미니게임 바로 시작 →', hot: false, cat: 'game', catLabel: '투자 게임' }
  ];

  var HOT_TOP8 = [
    { rank: 'TOP 1', cat: '미국주식·밸류', href: './dcf-fair-value/', title: '주식 적정주가 계산기', desc: '월가 DCF 모델로 지금 싸게 사는 건지 10초 확인' },
    { rank: 'TOP 2', cat: '미국주식·밸류', href: './wallst-target-price/', title: '내년 목표주가·예상 수익률 계산기', desc: '애널리스트 PER 밴드 · Bear/Base/Bull 목표가' },
    { rank: 'TOP 3', cat: '월급·세금·ISA', href: './productive-isa/', title: '2027 생산적금융 ISA 절세 계산기', desc: '기존 ISA·일반계좌 대비 세후 절세액 & 청년 공제' },
    { rank: 'TOP 4', cat: '미국주식·비교', href: './sp500-vs-kospi/', title: 'S&P500 vs 코스피 10년 세후 비교', desc: '양도세·배당세·환율까지 반영한 10년 통장 격차' },
    { rank: 'TOP 5', cat: '월배당·ETF', href: './monthly-dividend-6etf/', title: '월배당 100만 6종 ETF 조합 계산기', desc: 'SCHD·JEPI·JEPQ·O 조합으로 세후 월배당 설계' },
    { rank: 'TOP 6', cat: '전략·확률', href: './monte-carlo-stock/', title: '내 주식 5년 뒤 얼마 될까? 확률 시뮬레이터', desc: '1,000회 확률 분포 · 원금 손실 확률 한눈에 확인' },
    { rank: 'TOP 7', cat: '2027 전망', href: './ai-semi-2027/', title: '2027 AI 반도체·미국주식 수익률 예측', desc: '금리·환율·실적 시나리오별 기대 수익률 계산' },
    { rank: 'TOP 8', cat: '전략·백테스트', href: './dip-buying-backtest/', title: '폭락장 물타기 vs 매달 적립식 비교', desc: '하락장 추가매수 vs 꾸준한 적립식 실전 수익률' }
  ];

  function createGameTabPane() {
    if (document.getElementById('tab-hub-game')) return;
    var main = document.getElementById('main');
    var budgetPane = document.getElementById('tab-hub-budget');
    if (!main) return;
    var sec = document.createElement('section');
    sec.className = 'tab-pane v103-hub-pane';
    sec.id = 'tab-hub-game';
    var cardsHtml = GAMES.map(function (g) {
      return (
        '<a class="ib-game-card" href="' + g.href + '">' +
          '<div>' +
            '<div class="v103-tool-top" style="margin-bottom:10px;">' +
              '<span class="v103-tool-ico">' + g.ico + '</span>' +
              '<span class="v103-tool-tag' + (g.hot ? ' ib-hot-tag' : '') + '">' + g.tag + '</span>' +
            '</div>' +
            '<h3 class="v103-tool-title" style="font-size:18px;margin-bottom:8px;">' + g.title + '</h3>' +
            '<p class="v103-tool-desc" style="font-size:13.5px;line-height:1.55;">' + g.desc + '</p>' +
          '</div>' +
          '<div class="ib-game-cta">' + g.cta + '</div>' +
        '</a>'
      );
    }).join('');
    sec.innerHTML =
      '<div class="v103-hub-hero">' +
        '<div class="v103-hub-badge">투자 게임 · 아케이드 · 3종</div>' +
        '<h2 class="v103-hub-h2">월가 투자 게임 아케이드</h2>' +
        '<p class="v103-hub-sub">로그인·설치·결제 없이 PC와 모바일 브라우저에서 바로 즐기는 미국주식 오토배틀러·로그라이크 RPG·예측 미니게임입니다.</p>' +
      '</div>' +
      '<div class="ib-game-grid">' + cardsHtml + '</div>';
    if (budgetPane && budgetPane.parentNode === main) {
      main.insertBefore(sec, budgetPane);
    } else {
      main.appendChild(sec);
    }
  }

  function mergeSalaryIntoTaxAndDistribute() {
    // 1) Merge #tab-hub-salary cards into #tab-hub-tax
    var salGrid = document.querySelector('#tab-hub-salary .v103-tool-grid');
    var taxGrid = document.querySelector('#tab-hub-tax .v103-tool-grid');
    if (salGrid && taxGrid && !taxGrid.getAttribute('data-ib-merged-sal')) {
      taxGrid.setAttribute('data-ib-merged-sal', '1');
      var salCards = Array.prototype.slice.call(salGrid.querySelectorAll('a.v103-tool-card'));
      var existingTax = {};
      Array.prototype.slice.call(taxGrid.querySelectorAll('a[href]')).forEach(function (a) {
        existingTax[normHref(a.getAttribute('href'))] = true;
      });
      salCards.forEach(function (card) {
        var k = normHref(card.getAttribute('href'));
        if (!existingTax[k]) {
          existingTax[k] = true;
          taxGrid.appendChild(card.cloneNode(true));
        }
      });
    }
    // Append new tax/ISA/pension/FIRE simulators
    appendUniqueCards(taxGrid, EXTRA_TAX);
    var taxPane = document.getElementById('tab-hub-tax');
    if (taxPane) {
      var taxCount = taxPane.querySelectorAll('.v103-tool-grid .v103-tool-card').length;
      var tBadge = taxPane.querySelector('.v103-hub-badge');
      var tH2 = taxPane.querySelector('.v103-hub-h2');
      var tSub = taxPane.querySelector('.v103-hub-sub');
      if (tBadge) tBadge.textContent = '월급 · 퇴직 · 세금 · 연금 · ' + taxCount + '종';
      if (tH2) tH2.textContent = '월급 · 세금 · ISA · 연금 통합 대시보드';
      if (tSub) tSub.textContent = '2026 연봉 실수령·퇴직금·이직 계산기부터 2027 생산적금융 ISA, 연말정산, 건보료 2,000만 절벽, 국민연금·은퇴 시뮬레이터까지 한곳에 모았습니다.';
    }

    // 2) Distribute into #tab-hub-us
    var usGrid = document.querySelector('#tab-hub-us .v103-tool-grid');
    appendUniqueCards(usGrid, EXTRA_US);
    var usPane = document.getElementById('tab-hub-us');
    if (usPane) {
      var usCount = usPane.querySelectorAll('.v103-tool-grid .v103-tool-card').length;
      var uBadge = usPane.querySelector('.v103-hub-badge');
      if (uBadge) uBadge.textContent = '미국주식 · 배당 · 밸류 · ' + usCount + '종';
    }

    // 3) Distribute into #tab-strategy
    var stratGrid = document.querySelector('#tab-strategy .v103-tool-grid');
    appendUniqueCards(stratGrid, EXTRA_STRAT);
    var stratPane = document.getElementById('tab-strategy');
    if (stratPane) {
      var sCount = stratPane.querySelectorAll('.v103-tool-grid .v103-tool-card').length;
      var sBadge = stratPane.querySelector('.v103-hub-badge');
      if (sBadge) sBadge.textContent = '전략 · ETF · 백테스트 · ' + sCount + '종';
    }

    // 4) Distribute into #tab-hub-loan
    var loanGrid = document.querySelector('#tab-hub-loan .v103-tool-grid');
    appendUniqueCards(loanGrid, EXTRA_LOAN);
    var loanPane = document.getElementById('tab-hub-loan');
    if (loanPane) {
      var lCount = loanPane.querySelectorAll('.v103-tool-grid .v103-tool-card').length;
      var lBadge = loanPane.querySelector('.v103-hub-badge');
      if (lBadge) lBadge.textContent = '대출 · 부동산 · DSR · ' + lCount + '종';
    }
  }

  function rebuildNavBar() {
    var nav = document.querySelector('nav.v9-nav-bar');
    if (!nav || nav.getAttribute('data-ib-nav8-done') === '1') return;
    nav.setAttribute('data-ib-nav8-done', '1');

    var items = Array.prototype.slice.call(nav.querySelectorAll(':scope > .v9-nav-item'));
    if (items.length < 8) return;

    // Item 4 (index 4, was 월급·퇴직 c5) -> 월급·세금 (tab-hub-tax)
    var item5 = items[4];
    var btn5 = item5.querySelector('.v9-nav-pill');
    if (btn5) {
      btn5.className = 'v9-nav-pill c5';
      btn5.setAttribute('data-v9tab', 'tab-hub-tax');
      var sp5 = btn5.querySelector('span');
      if (sp5) sp5.textContent = '월급·세금';
    }
    var dd5 = item5.querySelector('.v9-dd-menu');
    if (dd5) {
      dd5.innerHTML =
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-hub-tax\')"><span>📊 월급·세금·연금 통합 대시보드</span><span class="v9-dd-sub">전체 보기</span></button>' +
        '<a class="v9-dd-btn" href="./productive-isa/"><span>🔥 2027 생산적금융 ISA 절세 계산기</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./pension-nhis-cliff/"><span>🔥 건보료 2,000만 × 국민연금 절벽</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./salary-net-2026/"><span>2027 연봉 실수령액 계산기</span><span class="v9-dd-sub">월급</span></a>' +
        '<a class="v9-dd-btn" href="./year-end-tax-2026/"><span>2026 연말정산 환급액 시뮬레이터</span><span class="v9-dd-sub">세금</span></a>' +
        '<a class="v9-dd-btn" href="./severance-irp/"><span>퇴직금 · IRP 퇴직소득세 절세</span><span class="v9-dd-sub">퇴직</span></a>' +
        '<a class="v9-dd-btn" href="./isa-pension/"><span>ISA · 연금저축 절세 비교</span><span class="v9-dd-sub">절세</span></a>';
    }

    // Item 5 (index 5, was 세금·연금 c6) -> 대출·부동산 (tab-hub-loan)
    var item6 = items[5];
    var btn6 = item6.querySelector('.v9-nav-pill');
    if (btn6) {
      btn6.className = 'v9-nav-pill c6';
      btn6.setAttribute('data-v9tab', 'tab-hub-loan');
      btn6.innerHTML =
        '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="M9 22V12h6v10"/></svg>' +
        '<span>대출·부동산</span>' +
        '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    }
    var dd6 = item6.querySelector('.v9-dd-menu');
    if (dd6) {
      dd6.innerHTML =
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-hub-loan\')"><span>📊 대출·부동산 5종 대시보드</span><span class="v9-dd-sub">한눈에 보기</span></button>' +
        '<a class="v9-dd-btn" href="./jeonse-vs-sp500/"><span>🔥 전세 3억 vs 월세+S&P500 10년 비교</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./stress-dsr-calc/"><span>스트레스 DSR 3단계 대출 한도</span><span class="v9-dd-sub">3단계</span></a>' +
        '<a class="v9-dd-btn" href="./mortgage-compare/"><span>주담대 원리금 vs 원금균등 vs 체증식</span><span class="v9-dd-sub">이자 절감</span></a>' +
        '<a class="v9-dd-btn" href="./jeonse-vs-wolse/"><span>전세 vs 월세 기회비용 비교</span><span class="v9-dd-sub">주거</span></a>' +
        '<a class="v9-dd-btn" href="./sim-home-buy/"><span>내집마련 · DSR 초정밀 시뮬레이터</span><span class="v9-dd-sub">내집마련</span></a>';
    }

    // Item 6 (index 6, was 대출·부동산 c7) -> 투자 게임 (tab-hub-game)
    var item7 = items[6];
    var btn7 = item7.querySelector('.v9-nav-pill');
    if (btn7) {
      btn7.className = 'v9-nav-pill c7';
      btn7.setAttribute('data-v9tab', 'tab-hub-game');
      btn7.innerHTML =
        '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>' +
        '<span>투자 게임</span>' +
        '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    }
    var dd7 = item7.querySelector('.v9-dd-menu');
    if (dd7) {
      dd7.innerHTML =
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-hub-game\')"><span>🎮 투자 게임 아케이드 보기</span><span class="v9-dd-sub">5종 전체</span></button>' +
        '<a class="v9-dd-btn" href="./wall-st-chess/"><span>♟️ 월가 체스 v19 (오토배틀러)</span><span class="v9-dd-sub">대표작</span></a>' +
        '<a class="v9-dd-btn" href="./wall-st-dungeon/"><span>⚔️ 월가 던전 v5.0 (로그라이크)</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./wall-st-backpack/"><span>🎒 월가 백팩 배틀 v3.0 (인벤토리)</span><span class="v9-dd-sub">신작</span></a>' +
        '<a class="v9-dd-btn" href="./wall-st-tactics/"><span>🛡️ 월가 택틱스 v3.0 (턴제 SRPG)</span><span class="v9-dd-sub">신작</span></a>' +
        '<a class="v9-dd-btn" href="./nasdaq-game/"><span>📈 나스닥 예측 미니게임</span><span class="v9-dd-sub">적중률</span></a>';
    }

    // Item 7 (index 7, c8) -> 가계·전체
    var item8 = items[7];
    var btn8 = item8.querySelector('.v9-nav-pill');
    if (btn8) {
      btn8.className = 'v9-nav-pill c8';
      btn8.setAttribute('data-v9tab', 'tab-hub-budget');
      var sp8 = btn8.querySelector('span');
      if (sp8) sp8.textContent = '가계·전체';
    }
    var dd8 = item8.querySelector('.v9-dd-menu');
    if (dd8) {
      dd8.innerHTML =
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-hub-budget\')"><span>📊 전체 시뮬레이터 대시보드</span><span class="v9-dd-sub">인기·검색</span></button>' +
        '<a class="v9-dd-btn" href="./goal-asset-roadmap/"><span>🗺️ 목표 자산(1억·5억·10억) 로드맵</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./calculators/"><span>🧭 전체 계산기 디렉터리 페이지</span><span class="v9-dd-sub">전용 허브</span></a>';
    }

    // Also update 미국주식·배당 (index 3) dropdown to surface new Wall St. / Pillar simulators
    var dd4 = items[3] && items[3].querySelector('.v9-dd-menu');
    if (dd4) {
      dd4.innerHTML =
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-hub-us\')"><span>📊 미국주식·배당 전체 대시보드</span><span class="v9-dd-sub">14종 보기</span></button>' +
        '<a class="v9-dd-btn" href="./dcf-fair-value/"><span>🔥 주식 적정주가 계산기 (DCF)</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./wallst-target-price/"><span>🔥 내년 목표주가·예상 수익률</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./sp500-vs-kospi/"><span>🔥 S&P500 vs 코스피 10년 비교</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./monthly-dividend-6etf/"><span>🔥 월배당 100만 6종 ETF 조합</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./ai-semi-2027/"><span>2027 AI 반도체·미국주식 예측</span><span class="v9-dd-sub">2027</span></a>' +
        '<a class="v9-dd-btn" href="./capital-gains-tax/"><span>미국주식 양도소득세 계산기</span><span class="v9-dd-sub">250만 공제</span></a>' +
        '<a class="v9-dd-btn" href="./dividend-calc/"><span>미국 고배당 · 월배당 계산기</span><span class="v9-dd-sub">배당</span></a>';
    }

    // Update 전략·ETF (index 2) dropdown
    var dd3 = items[2] && items[2].querySelector('.v9-dd-menu');
    if (dd3) {
      dd3.innerHTML =
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-strategy\')"><span>📊 전략·백테스트 대시보드</span><span class="v9-dd-sub">전체 보기</span></button>' +
        '<a class="v9-dd-btn" href="./monte-carlo-stock/"><span>🔥 내 주식 5년 뒤 확률 시뮬레이터</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./dip-buying-backtest/"><span>🔥 폭락장 물타기 vs 적립식 비교</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="./rebalancing-backtest/"><span>주식·채권 비중 조절(리밸런싱)</span><span class="v9-dd-sub">자산배분</span></a>' +
        '<a class="v9-dd-btn" href="./momentum-ma-backtest/"><span>하락장 대피(이동평균선) 백테스터</span><span class="v9-dd-sub">방어전략</span></a>' +
        '<a class="v9-dd-btn" href="./kelly-position-size/"><span>1종목 적정 비중 계산기</span><span class="v9-dd-sub">비중관리</span></a>' +
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-bt\')"><span>과거 백테스트 (지금 샀다면?)</span><span class="v9-dd-sub">내장 도구</span></button>' +
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-etf\')"><span>한·미 ETF 심층 비교</span><span class="v9-dd-sub">내장 도구</span></button>';
    }
  }

  function buildFullBudgetDashboard() {
    var pane = document.getElementById('tab-hub-budget');
    if (!pane || pane.getAttribute('data-ib-dash-built') === '1') return;
    pane.setAttribute('data-ib-dash-built', '1');

    // Collect every unique tool card across all hub tabs + EXTRA_BUDGET + GAMES
    var allItems = [];
    var seen = {};
    var sources = [
      { sel: '#tab-hub-us .v103-tool-grid a.v103-tool-card', cat: 'us', catLabel: '미국주식·배당' },
      { sel: '#tab-strategy .v103-tool-grid a.v103-tool-card', cat: 'strategy', catLabel: '전략·백테스트' },
      { sel: '#tab-hub-tax .v103-tool-grid a.v103-tool-card', cat: 'tax', catLabel: '월급·세금·연금' },
      { sel: '#tab-hub-loan .v103-tool-grid a.v103-tool-card', cat: 'loan', catLabel: '대출·부동산' }
    ];

    var hotLookup = {};
    HOT_TOP8.forEach(function (h) { hotLookup[normHref(h.href)] = true; });
    ['./dividend-calc/', './capital-gains-tax/', './salary-net-2026/', './year-end-tax-2026/', './goal-asset-roadmap/', './wall-st-chess/', './wall-st-dungeon/', './wall-st-backpack/', './wall-st-tactics/'].forEach(function (u) {
      hotLookup[normHref(u)] = true;
    });

    sources.forEach(function (src) {
      var cards = document.querySelectorAll(src.sel);
      for (var i = 0; i < cards.length; i++) {
        var el = cards[i];
        var href = el.getAttribute('href');
        if (!href || href.charAt(0) === '#') continue;
        var k = normHref(href);
        if (seen[k]) continue;
        seen[k] = true;
        var ico = (el.querySelector('.v103-tool-ico') || {}).textContent || '🧮';
        var tag = (el.querySelector('.v103-tool-tag') || {}).textContent || src.catLabel;
        var title = (el.querySelector('.v103-tool-title') || {}).textContent || '';
        var desc = (el.querySelector('.v103-tool-desc') || {}).textContent || '';
        var isHot = !!hotLookup[k] || tag.indexOf('인기') !== -1;
        allItems.push({
          href: href,
          ico: ico.trim(),
          tag: isHot && tag.indexOf('🔥') === -1 ? '🔥 인기 · ' + tag.trim() : tag.trim(),
          title: title.trim(),
          desc: desc.trim(),
          hot: isHot,
          cat: src.cat,
          catLabel: src.catLabel,
          cta: '도구 열기 →'
        });
      }
    });

    EXTRA_BUDGET.concat(GAMES).forEach(function (it) {
      var k = normHref(it.href);
      if (seen[k]) return;
      seen[k] = true;
      allItems.push(it);
    });

    // Update hero header
    var badge = pane.querySelector('.v103-hub-badge');
    var h2 = pane.querySelector('.v103-hub-h2');
    var sub = pane.querySelector('.v103-hub-sub');
    if (badge) badge.textContent = '가계 · 전체 시뮬레이터 대시보드 · ' + allItems.length + '종';
    if (h2) h2.textContent = '인기 시뮬레이터 & 전체 ' + allItems.length + '종 대시보드';
    if (sub) sub.textContent = '가장 많이 찾는 인기 시뮬레이터 TOP 8부터 미국주식·백테스트·월급·세금·부동산·투자 게임까지 카테고리 필터와 검색으로 바로 실행하세요.';

    var grid = pane.querySelector('.v103-tool-grid');
    if (!grid) return;

    // 1) Inject Popular TOP 8 Spotlight right above the filter bar
    var spot = document.createElement('div');
    spot.className = 'ib-hot-spotlight';
    spot.id = 'ibHotSimSpotlight';
    spot.innerHTML =
      '<div class="ib-hot-head">' +
        '<h3 class="ib-hot-title">🔥 지금 가장 많이 쓰는 인기 시뮬레이터 TOP 8</h3>' +
        '<span class="ib-hot-sub">검색·유입 최상위 핵심 계산기 바로가기</span>' +
      '</div>' +
      '<div class="ib-hot-grid">' +
        HOT_TOP8.map(function (h) {
          return (
            '<a class="ib-hot-item" href="' + h.href + '">' +
              '<div class="ib-hot-top"><span class="ib-hot-rank">' + h.rank + '</span><span class="ib-hot-cat">' + h.cat + '</span></div>' +
              '<div class="ib-hot-name">' + h.title + '</div>' +
              '<p class="ib-hot-desc">' + h.desc + '</p>' +
            '</a>'
          );
        }).join('') +
      '</div>';
    grid.parentNode.insertBefore(spot, grid);

    // 2) Inject Interactive Category Filter + Instant Search Bar
    var bar = document.createElement('div');
    bar.className = 'ib-dash-bar';
    bar.id = 'ibAllSimDashBar';
    var cats = [
      { id: 'all', label: '전체 (' + allItems.length + ')' },
      { id: 'hot', label: '🔥 인기 시뮬레이터' },
      { id: 'us', label: '미국주식·배당' },
      { id: 'strategy', label: '전략·백테스트' },
      { id: 'tax', label: '월급·세금·연금' },
      { id: 'loan', label: '대출·부동산' },
      { id: 'game', label: '투자 게임' },
      { id: 'budget', label: '가계·목표자산' }
    ];
    bar.innerHTML =
      '<div class="ib-dash-filters" role="group" aria-label="시뮬레이터 카테고리 필터">' +
        cats.map(function (c, idx) {
          return '<button type="button" class="ib-dash-fbtn' + (idx === 0 ? ' active' : '') + '" data-cat="' + c.id + '">' + c.label + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:10px;flex:1 1 240px;justify-content:flex-end;">' +
        '<span class="ib-dash-count" id="ibDashCount">' + allItems.length + '종 표시 중</span>' +
        '<input type="search" id="ibDashSearch" class="ib-dash-search" placeholder="시뮬레이터 검색 (예: 적정주가, ISA, 배당)" aria-label="전체 시뮬레이터 검색" />' +
      '</div>';
    grid.parentNode.insertBefore(bar, grid);

    // 3) Render all cards into #tab-hub-budget .v103-tool-grid (Popular first!)
    allItems.sort(function (a, b) { return (b.hot ? 1 : 0) - (a.hot ? 1 : 0); });
    grid.innerHTML = '';
    allItems.forEach(function (it) {
      grid.appendChild(makeToolCard(it));
    });

    // Update bottom banner text
    var banner = pane.querySelector('.v103-all-banner');
    if (banner) {
      banner.innerHTML = banner.innerHTML.replace(/44종/g, allItems.length + '종');
    }

    // Wire filter + search
    var activeCat = 'all';
    var searchInp = document.getElementById('ibDashSearch');
    var countEl = document.getElementById('ibDashCount');
    function applyFilter() {
      var q = (searchInp && searchInp.value ? searchInp.value.trim().toLowerCase() : '');
      var cards = grid.querySelectorAll('.v103-tool-card');
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var cCat = c.getAttribute('data-ib-cat') || '';
        var cHot = c.getAttribute('data-ib-hot') === '1';
        var cQ = c.getAttribute('data-ib-q') || '';
        var matchCat = (activeCat === 'all') || (activeCat === 'hot' ? cHot : cCat === activeCat);
        var matchQ = !q || cQ.indexOf(q) !== -1;
        var vis = matchCat && matchQ;
        c.style.display = vis ? '' : 'none';
        if (vis) shown++;
      }
      if (countEl) countEl.textContent = shown + '종 표시 중';
    }

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.ib-dash-fbtn');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat') || 'all';
      var allBtns = bar.querySelectorAll('.ib-dash-fbtn');
      for (var i = 0; i < allBtns.length; i++) {
        allBtns[i].classList.toggle('active', allBtns[i] === btn);
      }
      applyFilter();
    });
    if (searchInp) {
      searchInp.addEventListener('input', applyFilter);
    }
  }

  function syncActiveNavPill(tabId) {
    var target = tabId === 'tab-hub-salary' ? 'tab-hub-tax' : tabId;
    var map = {
      'tab-temp': 'tab-temp',
      'tab-macro': 'tab-macro',
      'tab-chart': 'tab-macro',
      'tab-strategy': 'tab-strategy',
      'tab-bt': 'tab-strategy',
      'tab-etf': 'tab-strategy',
      'tab-pf': 'tab-strategy',
      'tab-hub-us': 'tab-hub-us',
      'tab-tax': 'tab-hub-us',
      'tab-div': 'tab-hub-us',
      'tab-hub-tax': 'tab-hub-tax',
      'tab-hub-salary': 'tab-hub-tax',
      'tab-worker': 'tab-hub-tax',
      'tab-hub-loan': 'tab-hub-loan',
      'tab-hub-game': 'tab-hub-game',
      'tab-hub-budget': 'tab-hub-budget',
      'tab-events': 'tab-hub-budget'
    };
    var navKey = map[target] || target;
    var pills = document.querySelectorAll('.v9-nav-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('active', pills[i].getAttribute('data-v9tab') === navKey);
    }
  }

  function patchTabSwitching() {
    if (window.__IB_TAB8_SWITCH_PATCHED) return;
    window.__IB_TAB8_SWITCH_PATCHED = true;

    function activateCustomTab(tabId) {
      var resolved = tabId === 'tab-hub-salary' ? 'tab-hub-tax' : tabId;
      var panes = document.querySelectorAll('.tab-pane');
      var found = false;
      for (var i = 0; i < panes.length; i++) {
        var on = panes[i].id === resolved;
        panes[i].classList.toggle('active', on);
        if (on) found = true;
      }
      if (found) {
        syncActiveNavPill(resolved);
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_e) { window.scrollTo(0, 0); }
      }
      return found;
    }

    var origV9Jump = window.v9Jump;
    if (typeof origV9Jump === 'function') {
      window.v9Jump = function (tabId) {
        var resolved = tabId === 'tab-hub-salary' ? 'tab-hub-tax' : tabId;
        if (resolved === 'tab-hub-game') {
          activateCustomTab(resolved);
          return;
        }
        try { origV9Jump.apply(this, [resolved]); } catch (_e) { activateCustomTab(resolved); }
        syncActiveNavPill(resolved);
      };
    }

    var origSwitchTab = window.switchTab;
    if (typeof origSwitchTab === 'function') {
      window.switchTab = function (tabId) {
        var resolved = tabId === 'tab-hub-salary' ? 'tab-hub-tax' : tabId;
        if (resolved === 'tab-hub-game') {
          activateCustomTab(resolved);
          return;
        }
        try { origSwitchTab.apply(this, [resolved]); } catch (_e) { activateCustomTab(resolved); }
        syncActiveNavPill(resolved);
      };
    }

    // Ensure direct clicks on newly wired pills work cleanly
    var nav = document.querySelector('nav.v9-nav-bar');
    if (nav) {
      nav.addEventListener('click', function (e) {
        var pill = e.target.closest('.v9-nav-pill[data-v9tab]');
        if (!pill) return;
        var tid = pill.getAttribute('data-v9tab');
        if (tid === 'tab-hub-game' || tid === 'tab-hub-tax' || tid === 'tab-hub-loan') {
          e.preventDefault();
          e.stopPropagation();
          if (typeof window.v9Jump === 'function') {
            window.v9Jump(tid);
          } else {
            activateCustomTab(tid);
          }
        }
      }, true);
    }
  }

  function bootAll() {
    injectPaletteStyles();
    createGameTabPane();
    mergeSalaryIntoTaxAndDistribute();
    rebuildNavBar();
    buildFullBudgetDashboard();
    patchTabSwitching();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAll);
  } else {
    bootAll();
  }
  window.addEventListener('load', function () {
    setTimeout(bootAll, 150);
  });
})();

/* === IB_UNIVERSAL_CALC_UX_V1 (2026-12-23): Editable Input Highlight + 3-Preset Quick Bar + Muted 8-Tab Subpage Sync === */
(function () {
  if (window.__IB_UNIVERSAL_CALC_UX_V1) return;
  window.__IB_UNIVERSAL_CALC_UX_V1 = true;

  function getSlug() {
    var p = (window.location && window.location.pathname) ? window.location.pathname : '/';
    var parts = p.replace(/\/index\.html$/i, '').split('/').filter(Boolean);
    return parts.length ? parts[parts.length - 1].toLowerCase() : '';
  }

  var SKIP_CALC_SLUGS = {
    '': true, 'index.html': true, 'calculators': true, 'links': true, 'about': true,
    'privacy.html': true, 'privacy': true, 'terms': true, 'disclaimer': true,
    'wall-st-chess': true, 'wall-st-dungeon': true, 'wall-st-backpack': true, 'wall-st-tactics': true, 'nasdaq-game': true,
    'nasdaq-200ma': true, 'fear-greed': true, 'guru-portfolio': true, 'glossary': true
  };

  function injectSubpageMutedNavAndUxCss() {
    if (document.getElementById('ib-universal-calc-ux-css')) return;
    var st = document.createElement('style');
    st.id = 'ib-universal-calc-ux-css';
    st.textContent = [
      /* 1) Muted 8-Tab Palette on Subpages (.v9-nav-bar) */
      '.v9-nav-pill.c1.active,.v9-nav-pill.c1:hover{border-color:rgba(95,168,211,.65)!important;background:rgba(95,168,211,.15)!important;color:#EBF6FC!important;}',
      '.v9-nav-pill.c1.active .ico{color:#5FA8D3!important;}',
      '.v9-nav-pill.c2.active,.v9-nav-pill.c2:hover{border-color:rgba(139,147,214,.65)!important;background:rgba(139,147,214,.15)!important;color:#EEF0FA!important;}',
      '.v9-nav-pill.c2.active .ico{color:#8B93D6!important;}',
      '.v9-nav-pill.c3.active,.v9-nav-pill.c3:hover{border-color:rgba(69,176,140,.65)!important;background:rgba(69,176,140,.15)!important;color:#E7F7F1!important;}',
      '.v9-nav-pill.c3.active .ico{color:#45B08C!important;}',
      '.v9-nav-pill.c4.active,.v9-nav-pill.c4:hover{border-color:rgba(212,106,126,.65)!important;background:rgba(212,106,126,.15)!important;color:#FCECEF!important;}',
      '.v9-nav-pill.c4.active .ico{color:#D46A7E!important;}',
      '.v9-nav-pill.c5.active,.v9-nav-pill.c5:hover{border-color:rgba(212,160,74,.65)!important;background:rgba(212,160,74,.15)!important;color:#FCF5E8!important;}',
      '.v9-nav-pill.c5.active .ico{color:#D4A04A!important;}',
      '.v9-nav-pill.c6.active,.v9-nav-pill.c6:hover{border-color:rgba(212,134,85,.65)!important;background:rgba(212,134,85,.15)!important;color:#FCF1EA!important;}',
      '.v9-nav-pill.c6.active .ico{color:#D48655!important;}',
      '.v9-nav-pill.c7.active,.v9-nav-pill.c7:hover{border-color:rgba(75,181,168,.65)!important;background:rgba(75,181,168,.15)!important;color:#E8F8F6!important;}',
      '.v9-nav-pill.c7.active .ico{color:#4BB5A8!important;}',
      '.v9-nav-pill.c8.active,.v9-nav-pill.c8:hover{border-color:rgba(157,124,216,.65)!important;background:rgba(157,124,216,.15)!important;color:#F2ECFA!important;}',
      '.v9-nav-pill.c8.active .ico{color:#9D7CD8!important;}',

      /* 2) Unmistakable Editable Input Area Highlight */
      '.ib-ux-calc-card{border-left:3px solid #5FA8D3!important;box-shadow:0 8px 28px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.04);position:relative;}',
      '.ib-ux-calc-card label.ib-ux-lbl{color:#E2E8F0!important;font-weight:700!important;display:flex!important;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px!important;}',
      '.ib-ux-edit-pill{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:800;padding:1px 7px;border-radius:999px;background:rgba(95,168,211,.15);color:#7CC4EE;border:1px solid rgba(95,168,211,.36);letter-spacing:-.1px;white-space:nowrap;flex-shrink:0;}',
      '.ib-ux-calc-card input[type="number"],.ib-ux-calc-card input[type="text"],.ib-ux-calc-card select{background:#0E1B2E!important;border:1.5px solid rgba(95,168,211,.55)!important;color:#F8FAFC!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.35), 0 0 0 1px rgba(95,168,211,.10);transition:border-color .15s, box-shadow .15s, background .15s;}',
      '.ib-ux-calc-card input[type="number"]:hover,.ib-ux-calc-card input[type="text"]:hover,.ib-ux-calc-card select:hover{border-color:rgba(124,196,238,.85)!important;background:#12223A!important;}',
      '.ib-ux-calc-card input[type="number"]:focus,.ib-ux-calc-card input[type="text"]:focus,.ib-ux-calc-card select:focus{outline:none!important;border-color:#7CC4EE!important;background:#142844!important;box-shadow:0 0 0 3px rgba(95,168,211,.28)!important;}',
      '.ib-ux-calc-card input[type="range"]{accent-color:#5FA8D3!important;cursor:pointer;}',

      /* 3) Step-1 Guide + 3-Preset Quick Bar */
      '.ib-ux-quickbar{margin:0 0 16px;padding:12px 14px;border-radius:12px;background:linear-gradient(135deg,rgba(95,168,211,.11),rgba(15,23,42,.72));border:1px solid rgba(95,168,211,.30);}',
      '.ib-ux-qb-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;}',
      '.ib-ux-qb-title{font-size:12.5px;font-weight:800;color:#EBF6FC;display:flex;align-items:center;gap:6px;line-height:1.4;}',
      '.ib-ux-qb-step{display:inline-block;padding:2px 7px;border-radius:6px;background:#5FA8D3;color:#06121E;font-size:10.5px;font-weight:900;letter-spacing:.2px;}',
      '.ib-ux-qb-status{font-size:11px;font-weight:700;color:#7CC4EE;background:rgba(95,168,211,.14);border:1px solid rgba(95,168,211,.3);padding:2px 8px;border-radius:999px;}',
      '.ib-ux-qb-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}',
      '@media(max-width:640px){.ib-ux-qb-grid{grid-template-columns:1fr;}}',
      '.ib-ux-pbtn{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;padding:9px 11px;border-radius:10px;border:1px solid rgba(148,163,184,.26);background:rgba(13,18,26,.88);color:#E2E8F0;cursor:pointer;text-align:left;font-family:inherit;transition:all .15s;}',
      '.ib-ux-pbtn:hover{border-color:#7CC4EE;background:rgba(95,168,211,.16);transform:translateY(-1px);}',
      '.ib-ux-pbtn.active{border-color:#5FA8D3;background:rgba(95,168,211,.22);box-shadow:0 0 0 2px rgba(95,168,211,.22);}',
      '.ib-ux-pbtn-main{font-size:12.5px;font-weight:800;color:#F8FAFC;line-height:1.3;}',
      '.ib-ux-pbtn-sub{font-size:11px;font-weight:600;color:#94A3B8;line-height:1.3;}',
      '.ib-ux-pbtn.active .ib-ux-pbtn-sub{color:#BAE6FD;}',

      /* 4) Result Box Live Flash Animation */
      '@keyframes ibResFlash{0%{box-shadow:0 0 0 0 rgba(95,168,211,.55);border-color:#7CC4EE;}60%{box-shadow:0 0 0 6px rgba(95,168,211,.18);border-color:#5FA8D3;}100%{box-shadow:none;}}',
      '.ib-res-flash{animation:ibResFlash .65s ease-out;}',

      /* Light theme compatibility */
      'body.light .ib-ux-calc-card input[type="number"],body.light .ib-ux-calc-card input[type="text"],body.light .ib-ux-calc-card select,html.light .ib-ux-calc-card input[type="number"],html.light .ib-ux-calc-card input[type="text"],html.light .ib-ux-calc-card select{background:#F0F7FC!important;border:1.5px solid #2B7CB0!important;color:#0F172A!important;}',
      'body.light .ib-ux-quickbar,html.light .ib-ux-quickbar{background:#EFF6FB;border-color:rgba(43,124,176,.35);}',
      'body.light .ib-ux-qb-title,html.light .ib-ux-qb-title{color:#0F172A;}',
      'body.light .ib-ux-pbtn,html.light .ib-ux-pbtn{background:#FFFFFF;color:#1E293B;border-color:#CBD5E1;}',
      'body.light .ib-ux-pbtn-main,html.light .ib-ux-pbtn-main{color:#0F172A;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* Sync subpage 8-tab header (.v9-nav-bar) to approved Muted 8-Tab layout (월급·세금 merged + 투자 게임 added) */
  function syncSubpageNavBar() {
    var nav = document.querySelector('nav.v9-nav-bar');
    if (!nav) return;
    // Homepage uses <button data-v9tab>, subpages use <a href="../...">
    if (nav.querySelector('button.v9-nav-pill[data-v9tab]')) return;
    if (nav.getAttribute('data-ib-subnav-synced') === '1') return;
    nav.setAttribute('data-ib-subnav-synced', '1');

    var slug = getSlug();
    var items = nav.querySelectorAll(':scope > .v9-nav-item');
    if (items.length < 8) return;

    var taxSlugs = {
      'salary-net-2026': 1, 'severance-irp': 1, 'job-switch-offer': 1, 'unemployment-benefit': 1,
      'parental-leave': 1, 'year-end-tax-2026': 1, 'isa-pension': 1, 'financial-income-tax': 1,
      'freelancer-tax': 1, 'side-hustle-tax': 1, 'gift-tax-planner': 1, 'tax-account-order': 1,
      'national-pension-bep': 1, 'retirement-drawdown': 1, 'child-gift-compound': 1,
      'dc-vs-db-pension': 1, 'sim-us-tax-isa': 1, 'productive-isa': 1, 'pension-nhis-cliff': 1
    };
    var loanSlugs = {
      'stress-dsr-calc': 1, 'mortgage-compare': 1, 'refinance-breakeven': 1,
      'jeonse-vs-wolse': 1, 'housing-cost-calc': 1, 'sim-home-buy': 1, 'jeonse-vs-sp500': 1
    };
    var gameSlugs = { 'wall-st-chess': 1, 'wall-st-dungeon': 1, 'wall-st-backpack': 1, 'wall-st-tactics': 1, 'nasdaq-game': 1 };

    // Slot 5 (index 4, c5): 월급·세금 (merged)
    var p5 = items[4].querySelector('.v9-nav-pill');
    if (p5) {
      p5.className = 'v9-nav-pill c5' + (taxSlugs[slug] ? ' active' : '');
      p5.setAttribute('href', '../?tab=tab-hub-tax');
      var s5 = p5.querySelector('span');
      if (s5) s5.textContent = '월급·세금';
    }
    var dd5 = items[4].querySelector('.v9-dd-menu');
    if (dd5) {
      dd5.innerHTML =
        '<a class="v9-dd-btn" href="../?tab=tab-hub-tax"><span>📊 월급·세금·연금 전체 대시보드</span><span class="v9-dd-sub">통합 허브</span></a>' +
        '<a class="v9-dd-btn" href="../salary-net-2026/"><span>2027 연봉 실수령액 계산기</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="../year-end-tax-2026/"><span>2026 연말정산 환급액 시뮬레이터</span><span class="v9-dd-sub">2026 개정</span></a>' +
        '<a class="v9-dd-btn" href="../productive-isa/"><span>🔥 생산적금융 ISA 절세 계산기</span><span class="v9-dd-sub">신규</span></a>' +
        '<a class="v9-dd-btn" href="../pension-nhis-cliff/"><span>연금·배당 건보료 절벽 진단기</span><span class="v9-dd-sub">절벽 진단</span></a>' +
        '<a class="v9-dd-btn" href="../severance-irp/"><span>퇴직금 · IRP 절세 계산기</span><span class="v9-dd-sub">퇴직·연금</span></a>' +
        '<a class="v9-dd-btn" href="../isa-pension/"><span>ISA · 연금저축 절세 비교</span><span class="v9-dd-sub">절세 핵심</span></a>';
    }

    // Slot 6 (index 5, c6): 대출·부동산
    var p6 = items[5].querySelector('.v9-nav-pill');
    if (p6) {
      p6.className = 'v9-nav-pill c6' + (loanSlugs[slug] ? ' active' : '');
      p6.setAttribute('href', '../?tab=tab-hub-loan');
      p6.innerHTML =
        '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="M9 22V12h6v10"/></svg>' +
        '<span>대출·부동산</span>' +
        '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    }
    var dd6 = items[5].querySelector('.v9-dd-menu');
    if (dd6) {
      dd6.innerHTML =
        '<a class="v9-dd-btn" href="../?tab=tab-hub-loan"><span>📊 대출·부동산 전체 대시보드</span><span class="v9-dd-sub">한눈에 보기</span></a>' +
        '<a class="v9-dd-btn" href="../jeonse-vs-sp500/"><span>🔥 전세 3억 vs S&amp;P500 월세 투자</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="../stress-dsr-calc/"><span>스트레스 DSR 3단계 대출 한도</span><span class="v9-dd-sub">3단계 반영</span></a>' +
        '<a class="v9-dd-btn" href="../mortgage-compare/"><span>주담대 원리금 vs 원금균등 vs 체증식</span><span class="v9-dd-sub">이자 절감</span></a>' +
        '<a class="v9-dd-btn" href="../jeonse-vs-wolse/"><span>전세 vs 월세 기회비용 비교</span><span class="v9-dd-sub">주거</span></a>' +
        '<a class="v9-dd-btn" href="../housing-cost-calc/"><span>내집마련 취득세 · 중개보수</span><span class="v9-dd-sub">매수 필수</span></a>';
    }

    // Slot 7 (index 6, c7): 투자 게임 (NEW)
    var p7 = items[6].querySelector('.v9-nav-pill');
    if (p7) {
      p7.className = 'v9-nav-pill c7' + (gameSlugs[slug] ? ' active' : '');
      p7.setAttribute('href', '../?tab=tab-hub-game');
      p7.innerHTML =
        '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>' +
        '<span>투자 게임</span>' +
        '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    }
    var dd7 = items[6].querySelector('.v9-dd-menu');
    if (dd7) {
      dd7.innerHTML =
        '<a class="v9-dd-btn" href="../?tab=tab-hub-game"><span>🎮 투자 게임 아케이드 보기</span><span class="v9-dd-sub">5종 전체</span></a>' +
        '<a class="v9-dd-btn" href="../wall-st-chess/"><span>♟️ 월가 체스 v19 (오토배틀러)</span><span class="v9-dd-sub">대표작</span></a>' +
        '<a class="v9-dd-btn" href="../wall-st-dungeon/"><span>⚔️ 월가 던전 v5.0 (로그라이크)</span><span class="v9-dd-sub">인기</span></a>' +
        '<a class="v9-dd-btn" href="../wall-st-backpack/"><span>🎒 월가 백팩 배틀 v3.0 (인벤토리)</span><span class="v9-dd-sub">신작</span></a>' +
        '<a class="v9-dd-btn" href="../wall-st-tactics/"><span>🛡️ 월가 택틱스 v3.0 (턴제 SRPG)</span><span class="v9-dd-sub">신작</span></a>' +
        '<a class="v9-dd-btn" href="../nasdaq-game/"><span>📈 나스닥 예측 미니게임</span><span class="v9-dd-sub">적중률</span></a>';
    }

    // Slot 8 (index 7, c8): 가계·전체
    var p8 = items[7].querySelector('.v9-nav-pill');
    if (p8) {
      var s8 = p8.querySelector('span');
      if (s8) s8.textContent = '가계·전체';
    }
  }

  /* Tailored 3-Preset Definitions per Calculator Slug (label + sub + optional explicit numeric values array) */
  var CUSTOM_PRESETS = {
    'capital-gains-tax': [
      { label: '🟢 소액 투자자', sub: '수익 500만 · 손실 100만', values: [500, 100] },
      { label: '🔵 직장인 평균', sub: '수익 1,200만 · 손실 250만', values: [1200, 250] },
      { label: '🟣 고액 실현', sub: '수익 3,500만 · 손실 600만', values: [3500, 600] }
    ],
    'dividend-calc': [
      { label: '🟢 월 30만 입문', sub: '초기 소액 · 안정 배당주', mode: 'low' },
      { label: '🔵 월 100만 목표', sub: '직장인 표준 세팅', mode: 'mid' },
      { label: '🟣 월 300만 은퇴', sub: '고액 배당 포트폴리오', mode: 'high' }
    ],
    'stock-averaging': [
      { label: '🟢 가벼운 조정 (-15%)', sub: '소액 1차 물타기', mode: 'low' },
      { label: '🔵 표준 분할 물타기', sub: '직장인 평균 세팅', mode: 'mid' },
      { label: '🟣 폭락장 비중 확대', sub: '대규모 추가 매수', mode: 'high' }
    ],
    'leverage-decay': [
      { label: '🟢 횡보장 (변동성 낮음)', sub: '2배·3배 완만 시나리오', mode: 'low' },
      { label: '🔵 표준 변동성 장세', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 고변동 폭락·반등장', sub: '음의복리 극대화 점검', mode: 'high' }
    ],
    'drip-compound': [
      { label: '🟢 사회초년생 (월 소액)', sub: '장기 배당 재투자 시작', mode: 'low' },
      { label: '🔵 직장인 표준 복리', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 고액 장기 스노우볼', sub: '적극 적립·배당 재투자', mode: 'high' }
    ],
    'lump-vs-dca': [
      { label: '🟢 소액 종잣돈 비교', sub: '부담 없는 입문 금액', mode: 'low' },
      { label: '🔵 직장인 표준 비교', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 목돈 거치 vs 적립', sub: '대규모 자금 시나리오', mode: 'high' }
    ],
    'us-stock-fx-return': [
      { label: '🟢 원화 강세 (환율 하락)', sub: '보수적 환율 시나리오', mode: 'low' },
      { label: '🔵 현재 환율 표준', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 원화 약세 (환율 상승)', sub: '고액·환차익 시나리오', mode: 'high' }
    ],
    'salary-net-2026': [
      { label: '🟢 신입·주니어', sub: '연봉 3,800~4,500만 대', mode: 'low' },
      { label: '🔵 직장인 평균', sub: '기본 표준 연봉 세팅', mode: 'mid' },
      { label: '🟣 억대 연봉·시니어', sub: '고연봉 실수령 구간', mode: 'high' }
    ],
    'severance-irp': [
      { label: '🟢 3~5년 근속 이직', sub: '단기 근속 퇴직금', mode: 'low' },
      { label: '🔵 10년 근속 표준', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 20년+ 장기 근속', sub: '고액 퇴직금 IRP 절세', mode: 'high' }
    ],
    'job-switch-offer': [
      { label: '🟢 연봉 +10% 이직', sub: '안정적 점프 시나리오', mode: 'low' },
      { label: '🔵 표준 오퍼 비교', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 빅테크·고연봉 점프', sub: '큰 폭 인상 실수령 체감', mode: 'high' }
    ],
    'year-end-tax-2026': [
      { label: '🟢 1인 가구·초년생', sub: '소액 공제 시나리오', mode: 'low' },
      { label: '🔵 직장인 표준 공제', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 맞벌이·고소득 절세', sub: '최대 환급 점검 세팅', mode: 'high' }
    ],
    'isa-pension': [
      { label: '🟢 월 30만 입문 절세', sub: '부담 없는 절세 시작', mode: 'low' },
      { label: '🔵 직장인 표준 납입', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 연 한도 풀납입', sub: '최대 세액공제·비과세', mode: 'high' }
    ],
    'stress-dsr-calc': [
      { label: '🟢 신혼·생애최초', sub: '보수적 소득·한도 점검', mode: 'low' },
      { label: '🔵 직장인 표준 한도', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 맞벌이 고소득 한도', sub: '스트레스 3단계 최대치', mode: 'high' }
    ],
    'mortgage-compare': [
      { label: '🟢 2억~3억 소형 주담대', sub: '부담 적은 원리금 점검', mode: 'low' },
      { label: '🔵 표준 아파트 주담대', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 6억+ 수도권 주담대', sub: '고액 이자 절감 비교', mode: 'high' }
    ],
    'jeonse-vs-wolse': [
      { label: '🟢 1인·소형 원룸/오피', sub: '소액 보증금·월세 비교', mode: 'low' },
      { label: '🔵 수도권 표준 전월세', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 고액 전세 vs 반전세', sub: '대규모 기회비용 비교', mode: 'high' }
    ],
    'financial-income-tax': [
      { label: '🟢 2,000만 경계선', sub: '종합과세 직전 점검', mode: 'low' },
      { label: '🔵 표준 초과 구간', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 고액 배당·이자 자산가', sub: '누진세·건보료 점검', mode: 'high' }
    ],
    'gift-tax-planner': [
      { label: '🟢 미성년 자녀 (2천만)', sub: '비과세 한도 활용', mode: 'low' },
      { label: '🔵 성인 자녀 (5천만)', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 배우자·고액 증여', sub: '대규모 자산 이전', mode: 'high' }
    ],
    'retirement-drawdown': [
      { label: '🟢 소박한 은퇴 (월 200만)', sub: '보수적 인출 시나리오', mode: 'low' },
      { label: '🔵 표준 은퇴 (월 350만)', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 여유 은퇴 (월 600만)', sub: '고액 자산 인출 계획', mode: 'high' }
    ],
    'car-buy-compare': [
      { label: '🟢 준중형 실속 (2,500만)', sub: '부담 적은 입문 차량', mode: 'low' },
      { label: '🔵 패밀리카 표준', sub: '기본 추천 세팅', mode: 'mid' },
      { label: '🟣 프리미엄 수입차', sub: '고액 할부·리스 비교', mode: 'high' }
    ]
  };

  function getLabelText(inp) {
    if (inp.id) {
      var lbl = document.querySelector('label[for="' + inp.id.replace(/"/g, '') + '"]');
      if (lbl) return (lbl.textContent || '').trim();
    }
    var p = inp.parentElement;
    if (p) {
      var l2 = p.querySelector('label');
      if (l2) return (l2.textContent || '').trim();
    }
    return '';
  }

  function smartScaleValue(meta, mode) {
    if (mode === 'mid') return meta.orig;
    var v = meta.orig;
    if (isNaN(v)) return meta.orig;
    var lbl = meta.label || '';
    var isRateOrSmall =
      /[%|률|금리|세율|수익|인상|비율|배수|년|개월|세|연령|명|회|건]/.test(lbl) ||
      (meta.max !== null && meta.max <= 100 && Math.abs(v) <= 50);

    var next = v;
    if (isRateOrSmall) {
      if (/[%|률|금리|세율|수익|인상|비율]/.test(lbl)) {
        next = mode === 'low' ? v * 0.8 : v * 1.25;
        next = Math.round(next * 10) / 10;
      } else {
        next = mode === 'low' ? Math.max(1, Math.round(v * 0.7)) : Math.round(v * 1.4);
      }
    } else {
      // Monetary / share count amount
      next = mode === 'low' ? v * 0.5 : v * 2.2;
      if (Math.abs(next) >= 1000000) next = Math.round(next / 100000) * 100000;
      else if (Math.abs(next) >= 10000) next = Math.round(next / 1000) * 1000;
      else if (Math.abs(next) >= 100) next = Math.round(next / 10) * 10;
      else if (Math.abs(next) >= 10) next = Math.round(next / 5) * 5;
      else next = Math.round(next * 10) / 10;
    }

    if (meta.step && meta.step > 0 && meta.step < 1000000) {
      next = Math.round(next / meta.step) * meta.step;
      next = Math.round(next * 1000) / 1000;
    }
    if (meta.min !== null && next < meta.min) next = meta.min;
    if (meta.max !== null && next > meta.max) next = meta.max;
    return next;
  }

  function enhanceCalculatorPage() {
    var slug = getSlug();
    if (SKIP_CALC_SLUGS[slug]) return;

    var mainEl = document.querySelector('main') || document.body;
    if (!mainEl) return;

    // Locate the first card/container that holds calculator inputs
    var candidates = mainEl.querySelectorAll('.card, .panel, .calc-box, .calc-card, form');
    var calcCard = null;
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      if (c.closest('footer') || c.closest('.ib-newsletter') || c.id === 'ibNewsletter') continue;
      var inps = c.querySelectorAll('input[type="number"], input[type="range"], select');
      if (inps.length >= 1) {
        calcCard = c;
        break;
      }
    }
    if (!calcCard || calcCard.getAttribute('data-ib-ux-done') === '1') return;
    calcCard.setAttribute('data-ib-ux-done', '1');
    calcCard.classList.add('ib-ux-calc-card');

    // Collect all editable inputs in this calculator card
    var allInputs = Array.prototype.slice.call(
      calcCard.querySelectorAll('input[type="number"], input[type="range"], input[type="text"], select')
    ).filter(function (el) {
      if (el.disabled || el.readOnly) return false;
      if (el.type === 'email' || el.type === 'search' || el.type === 'hidden') return false;
      if (el.closest('.ib-ux-quickbar')) return false;
      return true;
    });

    if (allInputs.length === 0) return;

    // 1) Highlight every label with an inline "✏️ 입력" pill
    allInputs.forEach(function (inp) {
      var lbl = null;
      if (inp.id) {
        lbl = calcCard.querySelector('label[for="' + inp.id.replace(/"/g, '') + '"]');
      }
      if (!lbl && inp.parentElement) {
        lbl = inp.parentElement.querySelector('label');
      }
      if (lbl && !lbl.querySelector('.ib-ux-edit-pill')) {
        lbl.classList.add('ib-ux-lbl');
        var pill = document.createElement('span');
        pill.className = 'ib-ux-edit-pill';
        pill.textContent = inp.tagName === 'SELECT' ? '▼ 선택' : '✏️ 입력';
        lbl.appendChild(pill);
      }
    });

    // 2) Skip injecting quickbar if page ALREADY has built-in preset buttons (>=2)
    var existingPresets = document.querySelectorAll('.preset-btn, #presetBar button, .presets button');
    if (existingPresets.length >= 2) return;

    // Snapshot numeric/range inputs for smart 3-preset scaling
    var numInputs = allInputs.filter(function (el) {
      return el.tagName === 'INPUT' && (el.type === 'number' || el.type === 'range');
    });
    if (numInputs.length === 0) return;

    var metas = numInputs.map(function (el) {
      var v = parseFloat(el.value);
      var mn = el.min !== '' && el.min !== undefined ? parseFloat(el.min) : null;
      var mx = el.max !== '' && el.max !== undefined ? parseFloat(el.max) : null;
      var stp = el.step && el.step !== 'any' ? parseFloat(el.step) : null;
      return {
        el: el,
        orig: isNaN(v) ? 0 : v,
        min: isNaN(mn) ? null : mn,
        max: isNaN(mx) ? null : mx,
        step: isNaN(stp) ? null : stp,
        label: getLabelText(el)
      };
    });

    var presets = CUSTOM_PRESETS[slug] || [
      { label: '🟢 입문 · 보수형', sub: '부담 적은 소액 기준 자동 입력', mode: 'low' },
      { label: '🔵 직장인 표준형', sub: '가장 많이 쓰는 평균값 세팅', mode: 'mid' },
      { label: '🟣 적극 · 고액형', sub: '큰 금액·적극 조건 시뮬레이션', mode: 'high' }
    ];

    var qb = document.createElement('div');
    qb.className = 'ib-ux-quickbar';
    qb.setAttribute('role', 'region');
    qb.setAttribute('aria-label', '1초 빠른 세팅');
    qb.innerHTML =
      '<div class="ib-ux-qb-head">' +
        '<div class="ib-ux-qb-title"><span class="ib-ux-qb-step">STEP 1</span><span>파란 테두리 칸에 내 숫자를 넣거나, <b>빠른 세팅 3종</b>을 눌러 바로 계산하세요</span></div>' +
        '<span class="ib-ux-qb-status" id="ibUxQbStatus">⚡ 1초 자동 계산</span>' +
      '</div>' +
      '<div class="ib-ux-qb-grid">' +
        presets.map(function (pr, idx) {
          return (
            '<button type="button" class="ib-ux-pbtn' + (idx === 1 ? ' active' : '') + '" data-pidx="' + idx + '">' +
              '<span class="ib-ux-pbtn-main">' + pr.label + '</span>' +
              '<span class="ib-ux-pbtn-sub">' + pr.sub + '</span>' +
            '</button>'
          );
        }).join('') +
      '</div>';

    calcCard.insertBefore(qb, calcCard.firstChild);

    qb.addEventListener('click', function (e) {
      var btn = e.target.closest('.ib-ux-pbtn');
      if (!btn) return;
      var idx = parseInt(btn.getAttribute('data-pidx'), 10);
      var pr = presets[idx];
      if (!pr) return;

      var allBtns = qb.querySelectorAll('.ib-ux-pbtn');
      for (var k = 0; k < allBtns.length; k++) {
        allBtns[k].classList.toggle('active', k === idx);
      }

      metas.forEach(function (m, mIdx) {
        var newVal;
        if (pr.values && typeof pr.values[mIdx] === 'number') {
          newVal = pr.values[mIdx];
          if (m.min !== null && newVal < m.min) newVal = m.min;
          if (m.max !== null && newVal > m.max) newVal = m.max;
        } else {
          newVal = smartScaleValue(m, pr.mode || (idx === 0 ? 'low' : idx === 2 ? 'high' : 'mid'));
        }
        m.el.value = String(newVal);
        try {
          m.el.dispatchEvent(new Event('input', { bubbles: true }));
          m.el.dispatchEvent(new Event('change', { bubbles: true }));
        } catch (_e) {}
      });

      // Trigger explicit calculate button if calculator uses manual submit
      var calcBtn = calcCard.querySelector('button[type="submit"], button.calc-btn, button#calcBtn, button[onclick*="calc"]');
      if (calcBtn && !calcBtn.classList.contains('ib-ux-pbtn')) {
        try { calcBtn.click(); } catch (_e) {}
      }

      // Flash result box so user sees live update immediately
      var resBox = calcCard.querySelector('.res-box, .result, .out-box, .kpi-grid') || document.querySelector('.res-box');
      if (resBox) {
        resBox.classList.remove('ib-res-flash');
        void resBox.offsetWidth;
        resBox.classList.add('ib-res-flash');
      }

      var stEl = qb.querySelector('#ibUxQbStatus');
      if (stEl) {
        stEl.textContent = '✓ ' + pr.label.replace(/^[^\s]+\s*/, '') + ' 적용 완료!';
      }
    });
  }

  function bootCalcUx() {
    injectSubpageMutedNavAndUxCss();
    syncSubpageNavBar();
    enhanceCalculatorPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCalcUx);
  } else {
    bootCalcUx();
  }
  window.addEventListener('load', function () {
    setTimeout(bootCalcUx, 180);
  });
})();

/* === IB_PHASE1_FRESHNESS_AND_YEAREND_LINKS_261223 ([1-1 UI] 기준일·2영업일 지연배지 + [2-3] 연말 양도세 내부링크) === */
(function () {
  if (window.__IB_PHASE1_FRESHNESS_261223) return;
  window.__IB_PHASE1_FRESHNESS_261223 = true;

  function calcBusinessDaysSince(isoDateStr) {
    if (!isoDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(isoDateStr)) return null;
    var parts = isoDateStr.split('-');
    var start = new Date(Date.UTC(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10)));
    // Current KST date (UTC+9)
    var nowKst = new Date(Date.now() + 9 * 3600 * 1000);
    var end = new Date(Date.UTC(nowKst.getUTCFullYear(), nowKst.getUTCMonth(), nowKst.getUTCDate()));
    if (start >= end) return 0;
    var days = 0;
    var cur = new Date(start.getTime());
    while (cur < end) {
      cur.setUTCDate(cur.getUTCDate() + 1);
      var dow = cur.getUTCDay();
      if (dow !== 0 && dow !== 6) days++;
    }
    return days;
  }

  function injectFreshnessBadge() {
    var path = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
    var isHome = path === '/' || path === '/index.html';
    var isFearGreed = path.indexOf('/fear-greed') === 0;
    var isTicker = path.indexOf('/ticker/') === 0;
    if (!isHome && !isFearGreed && !isTicker) return;

    if (!document.getElementById('ib-freshness-css')) {
      var st = document.createElement('style');
      st.id = 'ib-freshness-css';
      st.textContent = [
        '.ib-fresh-bar{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(15,23,42,.88);border:1px solid rgba(148,163,184,.28);color:#e2e8f0;white-space:nowrap;}',
        '.ib-fresh-dot{width:7px;height:7px;border-radius:50%;background:#34d399;flex-shrink:0;}',
        '.ib-fresh-bar.is-stale{border-color:rgba(244,63,94,.55);background:rgba(244,63,94,.12);color:#fecdd3;}',
        '.ib-fresh-bar.is-stale .ib-fresh-dot{background:#f43f5e;}',
        '.ib-stale-pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;background:#e11d48;color:#fff;font-size:11px;font-weight:800;letter-spacing:-.2px;}',
        '.ib-fresh-ok-pill{display:inline-flex;align-items:center;padding:1px 6px;border-radius:999px;background:rgba(52,211,153,.16);color:#34d399;font-size:11px;font-weight:800;}'
      ].join('\n');
      document.head.appendChild(st);
    }

    var jsonUrl = isHome ? './data/market_data.json' : (isTicker ? '../../data/market_data.json' : '../data/market_data.json');
    fetch(jsonUrl, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (D) {
        if (!D) return;
        var latestDate = (D.meta && D.meta.latest_date) || (D.latest && D.latest.date) || '';
        var updatedKst = (D.meta && D.meta.updated_at_kst) || '';
        if (!latestDate) return;

        var bizDays = calcBusinessDaysSince(latestDate);
        var isStale = bizDays !== null && bizDays > 2;

        var badge = document.getElementById('ibMarketFreshnessBadge');
        if (!badge) {
          badge = document.createElement('div');
          badge.id = 'ibMarketFreshnessBadge';
          badge.className = 'ib-fresh-bar';
          var hdrTop = document.querySelector('.v9-hdr-top, .ib-hdr, header');
          if (hdrTop) {
            var brand = hdrTop.querySelector('.v9-brand, .ib-brand');
            if (brand && brand.parentNode === hdrTop) {
              brand.insertAdjacentElement('afterend', badge);
            } else {
              hdrTop.appendChild(badge);
            }
          } else {
            var mainEl = document.querySelector('main') || document.body;
            mainEl.insertBefore(badge, mainEl.firstChild);
          }
        }

        badge.className = 'ib-fresh-bar' + (isStale ? ' is-stale' : '');
        badge.setAttribute('data-as-of', latestDate);
        badge.setAttribute('data-biz-days', String(bizDays));
        badge.title = updatedKst ? ('최종 갱신: ' + updatedKst) : ('시장 데이터 기준일: ' + latestDate);
        badge.innerHTML =
          '<span class="ib-fresh-dot" aria-hidden="true"></span>' +
          '<span>기준일 ' + latestDate + '</span>' +
          (isStale
            ? '<span class="ib-stale-pill">지연 (' + bizDays + '영업일)</span>'
            : '<span class="ib-fresh-ok-pill">최신</span>');
      })
      .catch(function () {});
  }

  function injectYearEndSellDateLinks() {
    var path = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
    var isHome = path === '/' || path === '/index.html';
    var href = isHome ? './overseas-stock-tax-year-end-sell-date/' : '../overseas-stock-tax-year-end-sell-date/';

    // 1) Add to Homepage #tab-hub-us tool grid if not present
    var usGrid = document.querySelector('#tab-hub-us .v103-tool-grid');
    if (usGrid && !usGrid.querySelector('a[href*="overseas-stock-tax-year-end-sell-date"]')) {
      var a = document.createElement('a');
      a.className = 'v103-tool-card';
      a.href = href;
      a.setAttribute('data-ib-cat', 'us');
      a.setAttribute('data-ib-hot', '1');
      a.setAttribute('data-ib-q', '해외주식 양도세 연말 매도 마지막 날 t+1 결제 250만원 공제 손익통산');
      a.innerHTML =
        '<div class="v103-tool-top"><span class="v103-tool-ico">📅</span><span class="v103-tool-tag">🔥 연말 필독 · T+1 마감</span></div>' +
        '<div class="v103-tool-title">해외주식 양도세 연말 매도 마지막 날 · 250만 원 공제 계산</div>' +
        '<p class="v103-tool-desc">2026년 귀속 미국주식 최종 매도일(12/29 장·한국 12/30 09:50)과 손익통산 절세액을 즉시 계산합니다.</p>' +
        '<span class="v103-tool-cta">마감일·세금 계산 →</span>';
      usGrid.insertBefore(a, usGrid.firstChild);
    }

    // 2) Add to 미국주식·배당 dropdown menu
    var navItems = document.querySelectorAll('nav.v9-nav-bar > .v9-nav-item');
    if (navItems.length >= 4) {
      var ddUs = navItems[3].querySelector('.v9-dd-menu');
      if (ddUs && !ddUs.querySelector('a[href*="overseas-stock-tax-year-end-sell-date"]')) {
        var link = document.createElement('a');
        link.className = 'v9-dd-btn';
        link.href = href;
        link.innerHTML = '<span>📅 해외주식 양도세 연말 매도 마감일</span><span class="v9-dd-sub">12/29 T+1</span>';
        ddUs.insertBefore(link, ddUs.children[1] || ddUs.firstChild);
      }
    }
  }

  function bootPhase1() {
    injectFreshnessBadge();
    injectYearEndSellDateLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPhase1);
  } else {
    bootPhase1();
  }
  window.addEventListener('load', function () {
    setTimeout(bootPhase1, 220);
  });
})();

/* === IB_YEAR_END_TAX_1_2_FIX_261223 ([1-2] /year-end-tax-2026/ 무공제 기본값 + 한부모·배우자 동시선택 차단 안내) === */
(function () {
  if (window.__IB_YET_1_2_FIX_261223) return;
  window.__IB_YET_1_2_FIX_261223 = true;

  var path = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
  if (path.indexOf('/year-end-tax-2026') === -1) return;

  function fire(el, evtName) {
    if (!el) return;
    try { el.dispatchEvent(new Event(evtName, { bubbles: true })); } catch (_e) {}
  }

  function applyZeroDeductionDefaults() {
    // 1) Ensure spouse / singleParent / woman / marriage unchecked
    ['chk_spouse', 'chk_singleParent', 'chk_woman', 'chk_marriage'].forEach(function (id) {
      var cb = document.getElementById(id);
      if (cb && cb.checked) {
        cb.checked = false;
        fire(cb, 'change');
      }
    });
    // 2) Ensure dependents / senior / disabled / children = 0
    ['sl_dependents', 'sl_senior', 'sl_disabled', 'sl_children'].forEach(function (id) {
      var sl = document.getElementById(id);
      if (sl && Number(sl.value) !== 0) {
        sl.value = '0';
        fire(sl, 'input');
      }
    });
    // 3) Reset pre-filled optional deductions to 0 so initial load reflects 무공제 기준
    var zeroKeys = [
      'creditCard', 'debitCard', 'cultureCard', 'marketCard', 'transitCard',
      'housingSub', 'jeonseLoan', 'mortgage', 'otherIncomeDed',
      'pensionSave', 'irpSave', 'genIns', 'disIns',
      'medGen', 'medSpec', 'medInfert', 'donHometown', 'donGeneral', 'rent'
    ];
    zeroKeys.forEach(function (k) {
      var inp = document.getElementById('in_' + k);
      var sl = document.getElementById('sl_' + k);
      if (inp && Number(inp.value) !== 0) {
        inp.value = '0';
        fire(inp, 'input');
      } else if (sl && Number(sl.value) !== 0) {
        sl.value = '0';
        fire(sl, 'input');
      }
    });
  }

  function wireMutualExclusion() {
    var cbSpouse = document.getElementById('chk_spouse');
    var cbSingle = document.getElementById('chk_singleParent');
    var cbWoman = document.getElementById('chk_woman');
    if (!cbSpouse || !cbSingle) return;
    if (cbSingle.getAttribute('data-ib-excl-wired') === '1') return;
    cbSingle.setAttribute('data-ib-excl-wired', '1');

    // Inject conflict notice banner right below singleParent/woman row
    var notice = document.getElementById('ibPersonalConflictNotice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'ibPersonalConflictNotice';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'margin-top:8px;padding:9px 12px;border-radius:10px;font-size:12px;font-weight:600;background:#eff6ff;color:#1e40af;border:1px solid #bfdbfe;line-height:1.5;';
      notice.textContent = 'ℹ️ 기본값은 무공제 기준(배우자·한부모·부녀자 미체크, 부양가족 0명)입니다. 세법상 배우자 공제와 한부모 공제는 동시에 선택할 수 없습니다.';
      var row = cbSingle.closest('div');
      if (row && row.parentNode) {
        row.parentNode.insertBefore(notice, row.nextSibling);
      }
    }

    function showWarn(msg) {
      notice.style.background = '#fef2f2';
      notice.style.color = '#991b1b';
      notice.style.borderColor = '#fecaca';
      notice.textContent = msg;
    }

    cbSingle.addEventListener('change', function () {
      if (cbSingle.checked && cbSpouse.checked) {
        cbSpouse.checked = false;
        fire(cbSpouse, 'change');
        showWarn('⚠️ 한부모 공제는 배우자가 없는 경우에만 적용됩니다. 배우자 공제와 동시 선택이 불가하여 배우자 공제가 자동 해제되었습니다.');
      }
    }, true);

    cbSpouse.addEventListener('change', function () {
      if (cbSpouse.checked && cbSingle.checked) {
        cbSingle.checked = false;
        fire(cbSingle, 'change');
        showWarn('⚠️ 배우자 공제와 한부모 공제는 세법상 동시에 적용할 수 없습니다. 한부모 공제가 자동 해제되었습니다.');
      }
    }, true);

    if (cbWoman) {
      cbWoman.addEventListener('change', function () {
        if (cbWoman.checked && cbSingle.checked) {
          showWarn('⚠️ 한부모 공제와 부녀자 공제는 중복 적용이 불가합니다. 한부모 공제가 자동 해제되었습니다.');
        }
      }, true);
    }

    var btnReset = document.getElementById('btnReset');
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        setTimeout(applyZeroDeductionDefaults, 20);
      });
    }
  }

  function initFix() {
    wireMutualExclusion();
    applyZeroDeductionDefaults();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(initFix, 30); });
  } else {
    setTimeout(initFix, 30);
  }
})();

/* === IB_MASTER_AUDIT_261223 (GA4 Spec 1 + Items 8/9 + 1-1/2-1/2-2/2-4/4-1~4-4/5-2 + 7 New Internal Links) === */
(function () {
  if (window.__IB_MASTER_AUDIT_261223) return;
  window.__IB_MASTER_AUDIT_261223 = true;

  var pathname = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
  var slug = pathname.replace(/^\/+|\/+$/g, '') || 'home';

  /* 0. [5-2] CTA Slot default disabled unless explicitly enabled */
  if (typeof window.IB_MONETIZE_CTA_ENABLED === 'undefined') {
    window.IB_MONETIZE_CTA_ENABLED = false;
  }

  /* 1. [GA4 Spec 1] Safe window.ibTrackEvent() — strictly blocks financial input values */
  var SAFE_KEYS = {
    tool_slug: 1, trigger: 1, partner: 1, cta_slot: 1,
    source_page: 1, method: 1, label: 1, action: 1, category: 1
  };
  function sanitizeParams(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (k) {
      if (SAFE_KEYS[k] && raw[k] !== undefined && raw[k] !== null) {
        out[k] = String(raw[k]).slice(0, 120);
      }
    });
    return out;
  }
  window.ibTrackEvent = function (eventName, params) {
    if (!eventName || typeof eventName !== 'string') return;
    var clean = sanitizeParams(params);
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, clean);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push(['event', eventName, clean]);
      }
    } catch (_e) {}
  };

  /* 1a. tool_calc_done right after tool_complete (via dataLayer hook + fallback input listener) */
  var calcDoneFired = false;
  function fireToolCalcDone(triggerType) {
    if (calcDoneFired) return;
    calcDoneFired = true;
    window.ibTrackEvent('tool_calc_done', {
      tool_slug: slug,
      trigger: triggerType || 'interaction'
    });
  }
  if (Array.isArray(window.dataLayer) && !window.dataLayer.__ibHooked261223) {
    var origPush = window.dataLayer.push.bind(window.dataLayer);
    window.dataLayer.push = function () {
      var res = origPush.apply(window.dataLayer, arguments);
      try {
        for (var i = 0; i < arguments.length; i++) {
          var item = arguments[i];
          if (item && (item[0] === 'event' && item[1] === 'tool_complete')) {
            var trig = (item[2] && item[2].trigger) ? item[2].trigger : 'tool_complete';
            setTimeout(function () { fireToolCalcDone(trig); }, 0);
          }
        }
      } catch (_e) {}
      return res;
    };
    window.dataLayer.__ibHooked261223 = true;
  }

  /* 1b. outbound_affiliate (sponsored cards & TradingView slim bar) + share_click dedup */
  var lastShareTs = {};
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!target) return;

    // Deduplicate #ibSharePngBtn / #ibShareUrlBtn rapid double-firing
    if (target.id === 'ibSharePngBtn' || target.id === 'ibShareUrlBtn') {
      var now = Date.now();
      if (lastShareTs[target.id] && (now - lastShareTs[target.id]) < 800) {
        e.stopImmediatePropagation();
        return;
      }
      lastShareTs[target.id] = now;
    }

    // Track outbound_affiliate only for sponsored affiliate cards or TradingView affiliate links
    if (target.tagName === 'A' && target.href) {
      var href = target.href.toLowerCase();
      var isTv = href.indexOf('tradingview.com') !== -1;
      var card = target.closest('[data-sponsored="true"], .ib-card--sponsored, .ib-aff-card, [data-partner]');
      var isSponsored = !!(card && (card.getAttribute('data-sponsored') === 'true' || card.classList.contains('ib-card--sponsored') || card.classList.contains('ib-aff-card')));
      if (isTv || isSponsored) {
        var partner = isTv ? 'tradingview' : (target.getAttribute('data-partner') || (card && card.getAttribute('data-partner')) || 'affiliate');
        var slot = isTv ? 'slim_tv_bar' : (target.getAttribute('data-cta-slot') || (card && card.getAttribute('data-cta-slot')) || 'affiliate_card');
        window.ibTrackEvent('outbound_affiliate', {
          tool_slug: slug,
          partner: partner,
          cta_slot: slot,
          source_page: pathname
        });
      }
    }
  }, true);

  /* 2. [Item 9 + 4-1~4-4 + 5-2] Mobile 360px above-the-fold, STEP 1 nowrap, 44px touch targets, 16px inputs */
  function injectGlobalStyles() {
    if (document.getElementById('ibMasterAuditCss261223')) return;
    var st = document.createElement('style');
    st.id = 'ibMasterAuditCss261223';
    st.textContent = [
      '.step-badge,.step-tag,[class*="step-pill"],[class*="stepBadge"]{white-space:nowrap!important}',
      'input[type="number"],input[type="text"],select{font-size:16px}',
      'button,.b-link,.g-btn,.p-btn,.preset-btn{min-height:44px;display:inline-flex;align-items:center;justify-content:center}',
      '@media(max-width:480px){',
      '  .wrap,main{padding-top:12px!important}',
      '  h1{font-size:21px!important;line-height:1.25!important}',
      '  .sub,.hero-sub{font-size:13px!important;margin-bottom:8px!important}',
      '  .verdict{padding:12px!important;margin:10px 0!important}',
      '  p,li,td,th,.hint,.foot,.ib-note-line{font-size:max(12px,1em)}',
      '}',
      '.ib-date-pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#f1f5f9;color:#334155;border:1px solid #cbd5e1;margin:6px 0}',
      '.ib-date-pill.is-delayed{background:#fef2f2;color:#991b1b;border-color:#fecaca}',
      '.ib-delay-tag{background:#dc2626;color:#fff;font-size:11px;padding:1px 6px;border-radius:999px;margin-left:2px}',
      '.ib-hero-3btns{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}',
      '.ib-hero-3btns a{flex:1 1 160px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:12px;font-size:13px;font-weight:800;text-decoration:none;background:#0f172a;color:#fff;border:1px solid #1e293b}',
      '.ib-hero-3btns a:hover{background:#2563eb;border-color:#2563eb}',
      '.ib-seo-faq{margin-top:18px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 16px}',
      '.ib-seo-faq h2{margin:0 0 10px;font-size:15px;color:#0f172a}',
      '.ib-seo-faq details{border-top:1px solid #f1f5f9;padding:8px 0}',
      '.ib-seo-faq summary{cursor:pointer;font-size:13px;font-weight:700;color:#1e293b;min-height:36px;display:flex;align-items:center}',
      '.ib-seo-faq p{margin:6px 0 2px;font-size:13px;color:#475569;line-height:1.6}',
      '.ib-calc-hub-bar{margin:12px 0 16px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px}',
      '.ib-calc-hub-bar h2{margin:0 0 8px;font-size:14px;color:#0f172a}',
      '.ib-calc-hub-links{display:flex;flex-wrap:wrap;gap:6px}',
      '.ib-calc-hub-links a{padding:7px 11px;min-height:40px;display:inline-flex;align-items:center;border-radius:10px;background:#fff;border:1px solid #cbd5e1;color:#0f172a;font-size:12.5px;font-weight:700;text-decoration:none}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* 3. [Item 8] Unify tool count label across Home, /calculators/, and subpages */
  function unifyToolCounts() {
    var TARGET_LABEL = '전체 도구 94종';
    var links = document.querySelectorAll('a[href="/calculators/"], a[href="/calculators"]');
    links.forEach(function (a) {
      var txt = (a.textContent || '').trim();
      if (/도구\s*\d+\+?종|계산기\s*\d+\+?종/.test(txt)) {
        a.textContent = txt.replace(/(도구|계산기)\s*\d+\+?종/g, TARGET_LABEL);
      }
    });
  }

  /* 4. [1-1 잔여] Sync Home static 2026-12-16 snapshot + /ticker/* & /fear-greed/ delay badge */
  function businessDaysBetween(ymdStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ymdStr)) return 0;
    var p = ymdStr.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    var now = new Date();
    var cur = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var count = 0;
    var iter = new Date(d.getTime());
    while (iter < cur) {
      iter.setDate(iter.getDate() + 1);
      var day = iter.getDay();
      if (day !== 0 && day !== 6) count++;
    }
    return count;
  }

  function syncMarketDateAndBadge() {
    var needDate = (pathname === '/' || pathname === '/index.html' || pathname.indexOf('/fear-greed') === 0 || pathname.indexOf('/ticker/') === 0);
    if (!needDate) return;

    fetch('/market_data.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var asOf = (data && (data.as_of || data.date || data.updated_at)) ? String(data.as_of || data.date || data.updated_at).slice(0, 10) : '2026-12-22';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf)) asOf = '2026-12-22';

        // Replace stale 2026-12-16 snapshot strings on Home
        if (pathname === '/' || pathname === '/index.html') {
          var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
          var node;
          while ((node = walker.nextNode())) {
            if (node.nodeValue && node.nodeValue.indexOf('2026-12-16') !== -1) {
              node.nodeValue = node.nodeValue.replace(/2026-12-16/g, asOf);
            }
          }
        }

        // Inject or update top date + delay badge if not already present
        if (!document.getElementById('ibGlobalAsOfPill')) {
          var bdays = businessDaysBetween(asOf);
          var delayed = bdays > 2;
          var pill = document.createElement('div');
          pill.id = 'ibGlobalAsOfPill';
          pill.className = 'ib-date-pill' + (delayed ? ' is-delayed' : '');
          pill.innerHTML = '기준일 ' + asOf + (delayed ? ' <span class="ib-delay-tag">지연</span>' : '');
          var main = document.querySelector('main, .wrap, .container') || document.body;
          if (main && main.firstChild) {
            main.insertBefore(pill, main.firstChild);
          }
        }
      })
      .catch(function () {});
  }

  /* 5. [2-1] Home H1, 3 Hero Tool Buttons, Collapse '최근 본 도구' */
  function enhanceHome() {
    if (pathname !== '/' && pathname !== '/index.html') return;
    var main = document.querySelector('main, .wrap, .container');
    if (main && !document.getElementById('ibHero3Btns')) {
      if (!document.querySelector('h1')) {
        var h1 = document.createElement('h1');
        h1.textContent = '미국주식·세금·월급 실전 투자 계산기 허브';
        h1.style.cssText = 'margin:8px 0 6px;font-size:24px;font-weight:800;letter-spacing:-0.02em;';
        main.insertBefore(h1, main.firstChild);
      }
      var hero = document.createElement('div');
      hero.id = 'ibHero3Btns';
      hero.className = 'ib-hero-3btns';
      hero.innerHTML =
        '<a href="/capital-gains-tax/">해외주식 양도세 계산기 →</a>' +
        '<a href="/salary-net-2026/">2027 연봉 실수령액 →</a>' +
        '<a href="/leverage-decay/">TQQQ 음의 복리 계산기 →</a>';
      var h1El = document.querySelector('h1');
      if (h1El && h1El.parentNode) {
        h1El.parentNode.insertBefore(hero, h1El.nextSibling);
      } else {
        main.insertBefore(hero, main.firstChild);
      }
    }

    // Collapse '최근 본 도구' section into <details>
    var headings = document.querySelectorAll('h2, h3, .section-title, div');
    for (var i = 0; i < headings.length; i++) {
      var el = headings[i];
      if (el.children.length === 0 && (el.textContent || '').trim() === '최근 본 도구') {
        var sec = el.closest('section, .card, .recent-box');
        if (sec && !sec.querySelector('details.ib-recent-collapse')) {
          var det = document.createElement('details');
          det.className = 'ib-recent-collapse';
          var sum = document.createElement('summary');
          sum.textContent = '최근 본 도구 펼쳐보기 ▾';
          sum.style.cssText = 'cursor:pointer;font-weight:700;font-size:13px;padding:6px 0;';
          det.appendChild(sum);
          while (sec.firstChild) det.appendChild(sec.firstChild);
          sec.appendChild(det);
        }
        break;
      }
    }
  }

  /* 6. [2-2] 6 Core Tool Pages Expanded SEO/FAQ + New Long-Tail Internal Links */
  var CORE_FAQ = {
    '/capital-gains-tax/': {
      title: '해외주식 양도소득세 자주 묻는 질문',
      links: [
        { href: '/overseas-stock-tax-year-end-sell-date/', txt: '연말 매도 마지막 날(T+1) 계산 →' },
        { href: '/sim-us-tax-isa/', txt: '미국주식 절세 계좌 비교 →' }
      ],
      faqs: [
        ['해외주식 양도세 250만 원 공제는 어떻게 적용되나요?', '매년 1월 1일부터 12월 31일까지 결제 완료된 해외주식 순수익(이익-손실) 합계에서 연 250만 원을 기본공제한 뒤 초과분에 22%(지방소득세 포함)를 과세합니다.'],
        ['2026년 귀속 마지막 매도일은 언제인가요?', '미국 T+1 결제 기준으로 미국 현지 2026-12-29(화) 장(한국시간 12-30 오전 애프터마켓 종료 전)까지 체결되어야 2026년 귀속으로 반영됩니다.']
      ]
    },
    '/salary-net-2026/': {
      title: '2027 연봉 실수령액 자주 묻는 질문',
      links: [
        { href: '/stress-dsr-income-limit/', txt: '연봉별 스트레스 DSR 대출한도 →' },
        { href: '/year-end-tax-2026/', txt: '2026 연말정산 환급 계산기 →' }
      ],
      faqs: [
        ['실수령액에서 공제되는 4대보험 항목은 무엇인가요?', '국민연금, 건강보험, 장기요양보험, 고용보험 및 근로소득세·지방소득세가 월 급여에서 원천징수됩니다.'],
        ['비과세 식대 월 20만 원을 반영하면 얼마나 달라지나요?', '비과세 식대는 과세표준에서 제외되어 소득세와 4대보험 산정 기준이 낮아지므로 월 실수령액이 소폭 늘어납니다.']
      ]
    },
    '/stress-dsr-calc/': {
      title: '스트레스 DSR 3단계 자주 묻는 질문',
      links: [
        { href: '/stress-dsr-income-limit/', txt: '연봉별 주담대 한도표 바로보기 →' },
        { href: '/mortgage-compare/', txt: '주담대 금리·상환방식 비교 →' }
      ],
      faqs: [
        ['스트레스 DSR 가산금리는 왜 적용되나요?', '향후 금리 상승 위험을 대출 한도 산정에 미리 반영하기 위해 실제 대출금리에 일정 가산금리를 더해 DSR 40%(은행권)를 계산합니다.'],
        ['혼합형·주기형·변동형 중 어떤 상품이 한도가 큰가요?', '고정금리 유지 기간이 길수록 스트레스 가산금리 반영 비율이 낮아져 주기형·혼합형이 순수 변동형보다 한도가 유리합니다.']
      ]
    },
    '/leverage-decay/': {
      title: '3배 레버리지(TQQQ) 음의 복리 자주 묻는 질문',
      links: [
        { href: '/tqqq-sideways-decay/', txt: 'TQQQ 횡보장 녹는 비율 시뮬레이터 →' },
        { href: '/etf-compare/tqqq-vs-qld/', txt: 'TQQQ vs QLD 비교 →' }
      ],
      faqs: [
        ['지수가 제자리인데 TQQQ는 왜 손실이 나나요?', '일간 수익률의 3배를 추종하므로 등락이 반복되는 횡보장에서는 변동성 끌림(Volatility Drag) 때문에 원금이 점진적으로 감소합니다.'],
        ['장기 보유 시 리스크를 줄이는 방법은?', '200일 이동평균선 대피 규칙이나 현금·채권 정기 리밸런싱을 병행하면 극단적 낙폭(MDD)을 완화할 수 있습니다.']
      ]
    },
    '/dividend-calc/schd/': {
      title: 'SCHD 배당금 계산 자주 묻는 질문',
      links: [
        { href: '/schd-1eok-monthly-dividend/', txt: 'SCHD 1억 투자 월 배당금 계산 →' },
        { href: '/etf-compare/schd-vs-jepi/', txt: 'SCHD vs JEPI 비교 →' }
      ],
      faqs: [
        ['미국 배당주 세금은 얼마나 빠지나요?', '미국 현지 배당소득세 15%가 원천징수되며, 연간 금융소득이 2,000만 원을 초과하면 금융소득종합과세 대상이 됩니다.'],
        ['SCHD 배당은 언제 지급되나요?', '매년 3·6·9·12월 분기 배당으로 지급되며, 배당성장률과 재투자(DRIP) 여부에 따라 장기 현금흐름이 크게 달라집니다.']
      ]
    },
    '/etf-compare/qqq-vs-qqqm/': {
      title: 'QQQ vs QQQM 비교 자주 묻는 질문',
      links: [
        { href: '/ticker/qqq/', txt: 'QQQ 상세 분석 →' },
        { href: '/ticker/qqqm/', txt: 'QQQM 상세 분석 →' }
      ],
      faqs: [
        ['QQQ와 QQQM의 가장 큰 차이는 무엇인가요?', '둘 다 나스닥100 지수를 추종하지만 QQQM의 총보수(0.15%)가 QQQ(0.18%)보다 연 0.03%p 낮아 장기 적립식 투자에 유리합니다.'],
        ['단기 매매나 옵션 거래에는 어떤 ETF가 맞나요?', '거래량과 호가 스프레드 유동성이 압도적인 QQQ가 단기 트레이딩과 옵션 활용에 적합합니다.']
      ]
    }
  };

  function injectCoreSeoFaq() {
    var norm = pathname.endsWith('/') ? pathname : pathname + '/';
    var cfg = CORE_FAQ[norm];
    if (!cfg || document.getElementById('ibCoreSeoFaq261223')) return;
    var main = document.querySelector('main, .wrap, .container');
    if (!main) return;
    var box = document.createElement('section');
    box.id = 'ibCoreSeoFaq261223';
    box.className = 'ib-seo-faq';
    var linkHtml = cfg.links.map(function (l) {
      return '<a href="' + l.href + '" style="display:inline-flex;align-items:center;padding:7px 11px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:12.5px;font-weight:700;text-decoration:none;margin-right:6px;margin-bottom:6px">' + l.txt + '</a>';
    }).join('');
    var faqHtml = cfg.faqs.map(function (f) {
      return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
    }).join('');
    box.innerHTML = '<h2>' + cfg.title + '</h2><div style="margin-bottom:8px">' + linkHtml + '</div>' + faqHtml;
    main.appendChild(box);
  }

  /* 7. [2-4] /calculators/ 4 Topic Sections & Internal Links to 7 Newly Published Pages */
  function enhanceCalculatorsHub() {
    if (pathname.indexOf('/calculators') !== 0) return;
    if (document.getElementById('ibCalcHubNewLinks261223')) return;
    var main = document.querySelector('main, .wrap, .container');
    if (!main) return;
    var bar = document.createElement('section');
    bar.id = 'ibCalcHubNewLinks261223';
    bar.className = 'ib-calc-hub-bar';
    bar.innerHTML =
      '<h2>핵심 주제별 바로가기 · 신규 인기 도구</h2>' +
      '<div class="ib-calc-hub-links">' +
      '<a href="/overseas-stock-tax-year-end-sell-date/">연말 양도세 매도 마감일</a>' +
      '<a href="/tqqq-sideways-decay/">TQQQ 횡보장 음의 복리</a>' +
      '<a href="/schd-1eok-monthly-dividend/">SCHD 1억 월 배당금</a>' +
      '<a href="/stress-dsr-income-limit/">연봉별 스트레스 DSR 한도</a>' +
      '<a href="/ticker/app/">APP 티커 분석</a>' +
      '<a href="/ticker/sndk/">SNDK 티커 분석</a>' +
      '<a href="/ticker/rklb/">RKLB 티커 분석</a>' +
      '<a href="/ticker/wmg/">WMG 티커 분석</a>' +
      '</div>';
    var h1 = main.querySelector('h1');
    if (h1 && h1.parentNode) {
      h1.parentNode.insertBefore(bar, h1.nextSibling);
    } else {
      main.insertBefore(bar, main.firstChild);
    }
  }

  function boot() {
    injectGlobalStyles();
    unifyToolCounts();
    syncMarketDateAndBadge();
    enhanceHome();
    injectCoreSeoFaq();
    enhanceCalculatorsHub();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* === IB_HOME_POLISH_261224 (기준일 1회·갱신 배지 앞 배치 + 최근 본 도구 제거 + H1 '재테크 시뮬레이터' + 3버튼 미니 다이어그램) === */
(function () {
  if (window.__IB_HOME_POLISH_261224) return;
  window.__IB_HOME_POLISH_261224 = true;

  var pathname = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
  var isHome = (pathname === '/' || pathname === '/index.html');

  function injectHomePolishCss() {
    if (document.getElementById('ibHomePolishCss261224')) return;
    var st = document.createElement('style');
    st.id = 'ibHomePolishCss261224';
    st.textContent = [
      '#ibGlobalAsOfPill{display:none!important}',
      '#ibRecentToolsBar,.ib-recent-bar,.recent-tools,.v9-recent-bar,.ib-recent-collapse{display:none!important}',
      '#ibMarketFreshnessBadge{margin-right:8px!important;vertical-align:middle!important}',
      '#ibHero3Btns{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;margin:8px 0 16px!important}',
      '#ibHero3Btns a{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;min-height:48px!important;padding:10px 16px!important;border-radius:12px!important;background:rgba(15,23,42,.9)!important;border:1px solid rgba(148,163,184,.24)!important;color:#f8fafc!important;font-size:13.5px!important;font-weight:800!important;text-decoration:none!important;transition:border-color .15s,background .15s,transform .15s!important}',
      '#ibHero3Btns a:hover{border-color:#38bdf8!important;background:rgba(30,41,59,.96)!important;transform:translateY(-1px)}',
      '#ibHero3Btns .ib-mini-diag{width:34px;height:24px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;border-radius:7px;background:rgba(30,41,59,.85);border:1px solid rgba(148,163,184,.18);padding:2px}',
      '#ibHero3Btns .ib-hero-lbl{flex:1;text-align:center;padding-right:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '@media(max-width:768px){#ibHero3Btns{grid-template-columns:1fr!important}#ibHero3Btns .ib-hero-lbl{text-align:left;padding-right:0}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function placeFreshnessBeforeUpdatePill() {
    var dup = document.getElementById('ibGlobalAsOfPill');
    if (dup && dup.parentNode) dup.parentNode.removeChild(dup);

    var badge = document.getElementById('ibMarketFreshnessBadge');
    if (!badge) return false;

    // Find the 'KST 갱신' pill in the header
    var header = document.querySelector('header, .v9-hdr, .v9-hdr-top') || document.body;
    var candidates = header.querySelectorAll('span, div, button, a');
    var updatePill = null;
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.id === 'ibMarketFreshnessBadge' || el.contains(badge)) continue;
      var txt = (el.textContent || '').trim();
      if (txt.indexOf('KST 갱신') !== -1 && txt.length < 32) {
        updatePill = el;
      }
    }
    if (updatePill && updatePill.parentNode) {
      // Walk up one level if updatePill is an inner text span inside the pill container
      var target = updatePill;
      if (target.parentNode && target.parentNode.children.length <= 2 && (target.parentNode.textContent || '').trim().length < 32) {
        target = target.parentNode;
      }
      if (badge.nextSibling !== target) {
        target.parentNode.insertBefore(badge, target);
      }
      return true;
    }
    return false;
  }

  function removeRecentToolsBar() {
    if (!isHome) return;
    var nodes = document.querySelectorAll('span, div, p, h2, h3, label, summary');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length === 0 && (el.textContent || '').trim() === '최근 본 도구') {
        var cur = el.parentElement;
        var target = el;
        while (cur && cur !== document.body && cur.tagName !== 'MAIN') {
          if (cur.querySelector('h1, #ibHero3Btns, canvas, svg.gauge')) break;
          target = cur;
          if (cur.tagName === 'SECTION' || /recent/i.test(cur.className || '') || /recent/i.test(cur.id || '')) break;
          cur = cur.parentElement;
        }
        target.style.display = 'none';
      }
    }
  }

  function polishHomeHero() {
    if (!isHome) return;

    // 1) Shorten H1 to '재테크 시뮬레이터'
    var h1 = document.querySelector('h1');
    if (h1) {
      h1.textContent = '재테크 시뮬레이터';
      h1.style.margin = '8px 0 8px';
      h1.style.fontSize = '21px';
      h1.style.fontWeight = '800';
      h1.style.letterSpacing = '-0.02em';
    }

    // 2) Add crisp mini SVG diagrams to the 3 hero buttons
    var hero = document.getElementById('ibHero3Btns');
    if (hero && hero.getAttribute('data-ib-diag-v1') !== '1') {
      hero.setAttribute('data-ib-diag-v1', '1');
      var svgTax =
        '<span class="ib-mini-diag" aria-hidden="true">' +
        '<svg viewBox="0 0 32 20" width="30" height="18" fill="none">' +
        '<rect x="3" y="11" width="5" height="7" rx="1.2" fill="#38bdf8"/>' +
        '<rect x="11" y="7" width="5" height="11" rx="1.2" fill="#34d399"/>' +
        '<rect x="19" y="4" width="5" height="14" rx="1.2" fill="#fbbf24"/>' +
        '<line x1="1" y1="9.5" x2="31" y2="9.5" stroke="#f87171" stroke-width="1.3" stroke-dasharray="2.5 2"/>' +
        '</svg></span>';
      var svgSalary =
        '<span class="ib-mini-diag" aria-hidden="true">' +
        '<svg viewBox="0 0 32 20" width="30" height="18" fill="none">' +
        '<circle cx="10" cy="10" r="6.5" stroke="#334155" stroke-width="3.2"/>' +
        '<circle cx="10" cy="10" r="6.5" stroke="#34d399" stroke-width="3.2" stroke-dasharray="28 14" stroke-dashoffset="6"/>' +
        '<rect x="20" y="10" width="3.5" height="7" rx="1" fill="#818cf8"/>' +
        '<rect x="25.5" y="5" width="3.5" height="12" rx="1" fill="#34d399"/>' +
        '</svg></span>';
      var svgDecay =
        '<span class="ib-mini-diag" aria-hidden="true">' +
        '<svg viewBox="0 0 32 20" width="30" height="18" fill="none">' +
        '<path d="M2 8 L8 5 L14 8 L20 5 L26 8 L30 7" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="2 2"/>' +
        '<path d="M2 8 L8 4 L14 11 L20 9 L26 15 L30 16.5" stroke="#fb7185" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg></span>';

      hero.innerHTML =
        '<a href="/capital-gains-tax/">' + svgTax + '<span class="ib-hero-lbl">해외주식 양도세 계산기 →</span></a>' +
        '<a href="/salary-net-2026/">' + svgSalary + '<span class="ib-hero-lbl">2027 연봉 실수령액 →</span></a>' +
        '<a href="/leverage-decay/">' + svgDecay + '<span class="ib-hero-lbl">TQQQ 음의 복리 계산기 →</span></a>';
    }
  }

  function runHomePolish() {
    injectHomePolishCss();
    placeFreshnessBeforeUpdatePill();
    removeRecentToolsBar();
    polishHomeHero();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runHomePolish);
  } else {
    runHomePolish();
  }
  window.addEventListener('load', function () {
    setTimeout(runHomePolish, 120);
    setTimeout(runHomePolish, 450);
    setTimeout(runHomePolish, 1200);
  });
})();

/* === IB_GAUGE_CARDS_POLISH_261224 (104주→2년 + -2단계 구간 제거 + 하단 안내 줄바꿈 방지 + 온도 5단계 차가움~뜨거움) === */
(function () {
  if (window.__IB_GAUGE_CARDS_POLISH_261224) return;
  window.__IB_GAUGE_CARDS_POLISH_261224 = true;

  var pathname = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
  if (pathname !== '/' && pathname !== '/index.html' && pathname.indexOf('/fear-greed') !== 0) return;

  function injectGaugePolishCss() {
    if (document.getElementById('ibGaugePolishCss261224')) return;
    var st = document.createElement('style');
    st.id = 'ibGaugePolishCss261224';
    st.textContent = [
      '.ib-tip-oneline{word-break:keep-all!important;overflow-wrap:normal!important;text-wrap:balance!important;font-size:11.5px!important;line-height:1.45!important;letter-spacing:-0.02em!important}',
      '.ib-nowrap-cell{white-space:nowrap!important;word-break:keep-all!important}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function tempTo5Step(val) {
    if (isNaN(val)) return null;
    if (val < 25) return '매우 차가움';
    if (val < 45) return '차가움';
    if (val <= 55) return '보통';
    if (val <= 75) return '뜨거움';
    return '매우 뜨거움';
  }

  function replace104wTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var v = node.nodeValue;
      if (!v) continue;
      if (v.indexOf('104주') !== -1 || v.indexOf('104W') !== -1) {
        node.nodeValue = v
          .replace(/104주\s*\(\s*2년\s*\)/g, '2년')
          .replace(/104주/g, '2년')
          .replace(/104W/g, '2Y');
      }
    }
  }

  function polishGaugeCards() {
    injectGaugePolishCss();
    replace104wTextNodes(document.body);

    // 1) Remove '-2단계 구간' / '고점 대비 ... 구간' badge pill inside drawdown card
    var allEls = document.querySelectorAll('span, div, p');
    for (var i = 0; i < allEls.length; i++) {
      var el = allEls[i];
      if (el.children.length > 1) continue;
      var txt = (el.textContent || '').trim();
      if (!txt) continue;

      // Remove the '-2단계 구간' pill (and similar step pills like -1단계 구간, -3단계 구간)
      if (/고점\s*대비\s*-?\d+단계\s*구간/.test(txt) || /^-?\d+단계\s*구간$/.test(txt)) {
        el.style.display = 'none';
        continue;
      }

      // Prevent 2-line wrap on '조정·눌림 구간'
      if (txt === '조정·눌림 구간' || txt === '조정·눌림구간') {
        el.textContent = '조정·눌림';
        el.classList.add('ib-nowrap-cell');
        continue;
      }

      // Fix orphan-word line wraps in bottom green hint boxes
      if (txt.indexOf('가까울수록 투매') !== -1 && txt.indexOf('과열') !== -1) {
        el.textContent = '공포(0)일수록 저평가 기회 · 탐욕(100)일수록 과열 경계';
        el.classList.add('ib-tip-oneline');
        continue;
      }
      if (txt.indexOf('2년 최고가 대비 할인율') !== -1) {
        el.textContent = '2년 최고가 대비 할인율 · 낙폭이 클수록 분할매수 유리';
        el.classList.add('ib-tip-oneline');
        continue;
      }
      if (txt.indexOf('5대 지표 종합') !== -1 && (txt.indexOf('매수') !== -1 || txt.indexOf('과열') !== -1)) {
        el.textContent = '5대 지표 종합 온도 · 45°C 미만 차가움, 55°C 초과 뜨거움';
        el.classList.add('ib-tip-oneline');
        continue;
      }
    }

    // 2) Card 3 ('미국 증시 종합 온도'): convert status pills & sub-row labels to 5-step temperature scale (매우 차가움 ~ 매우 뜨거움)
    var cards = document.querySelectorAll('section, article, .card, .v9-card, .gauge-card, div');
    var tempCard = null;
    for (var c = 0; c < cards.length; c++) {
      var cand = cards[c];
      var t = cand.textContent || '';
      if (t.indexOf('미국 증시 종합 온도') !== -1 && t.indexOf('5-FACTOR COMPOSITE') !== -1 && t.indexOf('CNN FEAR & GREED') === -1) {
        tempCard = cand;
      }
    }
    if (tempCard) {
      // Find main temperature reading (e.g. '33.0°C')
      var mainTempMatch = (tempCard.textContent || '').match(/(\d+(?:\.\d+)?)\s*°C/);
      var mainTempVal = mainTempMatch ? parseFloat(mainTempMatch[1]) : NaN;
      var mainLabel = tempTo5Step(mainTempVal);

      // Update main status badge (currently '공포', '극단공포', '중립', '탐욕', '극단탐욕')
      var moodWords = /^(극단\s*공포|극단공포|공포|중립|탐욕|극단\s*탐욕|극단탐욕|냉각|과열|침체|안정)$/;
      var innerEls = tempCard.querySelectorAll('span, div, td');
      for (var j = 0; j < innerEls.length; j++) {
        var nodeEl = innerEls[j];
        if (nodeEl.children.length > 0) continue;
        var stxt = (nodeEl.textContent || '').trim();
        if (!moodWords.test(stxt)) continue;

        // Check if this element is inside a sub-factor row with its own °C value
        var row = nodeEl.closest('tr, .row, .metric-row, div');
        var rowText = row ? (row.textContent || '') : '';
        var rowMatch = rowText.match(/(\d+(?:\.\d+)?)\s*°C/);
        if (rowMatch && rowText.indexOf('종가 기준') === -1 && rowText.length < 60) {
          var subLabel = tempTo5Step(parseFloat(rowMatch[1]));
          if (subLabel) {
            nodeEl.textContent = subLabel;
            nodeEl.classList.add('ib-nowrap-cell');
          }
        } else if (mainLabel) {
          nodeEl.textContent = mainLabel;
          nodeEl.classList.add('ib-nowrap-cell');
        }
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', polishGaugeCards);
  } else {
    polishGaugeCards();
  }
  window.addEventListener('load', function () {
    setTimeout(polishGaugeCards, 150);
    setTimeout(polishGaugeCards, 500);
    setTimeout(polishGaugeCards, 1300);
  });
})();

/* === IB_PRO_INVESTOR_UX_261224 (벤치마크 기반 프로 투자자 UX: 오늘의 대응 브리핑 + 차트 가시성/확대 + A/B 시나리오 비교 + 투자 루틴 동선) === */
(function () {
  if (window.__IB_PRO_INVESTOR_UX_261224) return;
  window.__IB_PRO_INVESTOR_UX_261224 = true;

  var pathname = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
  var isHome = (pathname === '/' || pathname === '/index.html');
  var isGame = pathname.indexOf('/wall-st-') !== -1 || pathname.indexOf('/nasdaq-game') !== -1 || pathname.indexOf('/ant-survival') !== -1;
  if (isGame) return;

  function injectProInvestorCss() {
    if (document.getElementById('ibProInvestorCss261224')) return;
    var st = document.createElement('style');
    st.id = 'ibProInvestorCss261224';
    st.textContent = [
      /* 1. Bloomberg/Toss-style tabular numbers across all KPIs & tables */
      '.v-val,.kpi-val,.res-val,.ctrl-val,td,th,[id^="v"],[id^="o"]{font-variant-numeric:tabular-nums}',
      /* 2. Crisp table readability & hover cue */
      'table tbody tr{transition:background .12s ease}',
      'table tbody tr:hover{background:rgba(56,189,248,.07)}',
      /* 3. Chart frame visibility & fullscreen-width toggle */
      '.ib-chart-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 8px;flex-wrap:wrap}',
      '.ib-chart-pill{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(56,189,248,.12);color:#0284c7;border:1px solid rgba(56,189,248,.28)}',
      '.ib-chart-zoom-btn{min-height:30px!important;padding:4px 10px!important;border-radius:8px;border:1px solid rgba(148,163,184,.35);background:rgba(15,23,42,.06);color:inherit;font-size:11.5px;font-weight:700;cursor:pointer}',
      '.ib-chart-zoom-btn:hover{border-color:#38bdf8;color:#0284c7}',
      '.ib-chart-expanded{position:fixed!important;inset:16px!important;z-index:9999!important;background:#0f172a!important;color:#f8fafc!important;padding:18px!important;border-radius:16px!important;box-shadow:0 24px 64px rgba(0,0,0,.65)!important;overflow:auto!important;display:flex!important;flex-direction:column!important;justify-content:center!important}',
      '.ib-chart-expanded svg,.ib-chart-expanded canvas{max-height:76vh!important;width:100%!important;height:auto!important}',
      /* 4. Home Today's Actionable Signal Briefing Card */
      '.ib-signal-brief{margin:14px 0 18px;padding:14px 18px;border-radius:14px;background:linear-gradient(135deg,rgba(15,23,42,.95) 0%,rgba(17,34,64,.95) 100%);border:1px solid rgba(56,189,248,.28);color:#f8fafc;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}',
      '.ib-signal-left{flex:1 1 320px;min-width:0}',
      '.ib-signal-eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:#38bdf8;letter-spacing:.02em;margin-bottom:4px}',
      '.ib-signal-badge{padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(56,189,248,.16);color:#7dd3fc;border:1px solid rgba(56,189,248,.3)}',
      '.ib-signal-badge.hot{background:rgba(244,63,94,.16);color:#fda4af;border-color:rgba(244,63,94,.35)}',
      '.ib-signal-badge.warm{background:rgba(245,158,11,.16);color:#fcd34d;border-color:rgba(245,158,11,.35)}',
      '.ib-signal-badge.cool{background:rgba(16,185,129,.16);color:#6ee7b7;border-color:rgba(16,185,129,.35)}',
      '.ib-signal-msg{margin:0;font-size:13.5px;font-weight:700;color:#e2e8f0;line-height:1.45;word-break:keep-all}',
      '.ib-signal-actions{display:flex;flex-wrap:wrap;gap:7px}',
      '.ib-signal-btn{min-height:38px!important;padding:7px 12px!important;border-radius:10px;background:rgba(30,41,59,.92);border:1px solid rgba(148,163,184,.28);color:#f1f5f9!important;font-size:12px;font-weight:700;text-decoration:none!important;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}',
      '.ib-signal-btn:hover{border-color:#38bdf8;background:rgba(56,189,248,.18)}',
      /* 5. Simulator A/B Snapshot Compare Bar */
      '.ib-ab-bar{margin:10px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(15,23,42,.04);border:1px dashed rgba(100,116,139,.35);font-size:12.5px}',
      '.ib-ab-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}',
      '.ib-ab-title{font-weight:800;font-size:12.5px;display:inline-flex;align-items:center;gap:6px}',
      '.ib-ab-btns{display:flex;gap:6px;flex-wrap:wrap}',
      '.ib-ab-btn{min-height:32px!important;padding:4px 11px!important;border-radius:8px;border:1px solid #0284c7;background:#0284c7;color:#fff;font-size:12px;font-weight:700;cursor:pointer}',
      '.ib-ab-btn.sec{background:transparent;color:#475569;border-color:#cbd5e1}',
      '.ib-ab-diff{margin-top:8px;display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '.ib-ab-col{padding:8px 10px;border-radius:9px;background:rgba(255,255,255,.78);border:1px solid rgba(148,163,184,.28);font-size:12px;line-height:1.5}',
      '.ib-ab-col strong{display:block;font-size:11.5px;color:#0284c7;margin-bottom:2px}',
      /* 6. 3-Step Pro Investor Routine Strip */
      '.ib-routine-strip{margin-top:14px;padding:11px 14px;border-radius:12px;background:rgba(15,23,42,.04);border:1px solid rgba(148,163,184,.25);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px}',
      '.ib-routine-steps{display:flex;flex-wrap:wrap;align-items:center;gap:6px}',
      '.ib-r-step{padding:4px 9px;border-radius:999px;font-weight:700;text-decoration:none!important;color:#475569;background:#f1f5f9;border:1px solid #e2e8f0;white-space:nowrap}',
      '.ib-r-step.cur{background:#0f172a;color:#fff!important;border-color:#0f172a}',
      '.ib-r-step.next{background:#ecfdf5;color:#047857!important;border-color:#a7f3d0}',
      '@media(max-width:640px){.ib-ab-diff{grid-template-columns:1fr}.ib-signal-brief{padding:12px 14px}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* A. Home: Today's Actionable Market Signal Briefing */
  function mountHomeSignalBrief() {
    if (!isHome || document.getElementById('ibHomeSignalBrief')) return;

    fetch('./data/market_data.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (D) {
        if (!D || document.getElementById('ibHomeSignalBrief')) return;
        var latest = D.latest || {};
        var temp = Number(latest.composite_temp || latest.temp || latest.market_temp || 33);
        var dd = Number(latest.dd_104w || latest.drawdown_104w || latest.dd || -12.2);
        var asOf = (D.meta && D.meta.latest_date) || latest.date || '2026-12-22';

        var tierLabel = '차가움';
        var tierCls = 'cool';
        var actionMsg = '고점 대비 할인 + 차가움 구간 — 추격 매수보다 분할 적립·우량주 리밸런싱 점검에 유리한 구간입니다.';
        if (temp < 25) {
          tierLabel = '매우 차가움';
          tierCls = 'cool';
          actionMsg = '극단적 냉각 구간 — 공포에 투매하기보다 현금 비중·장기 분할매수 계획을 점검할 시점입니다.';
        } else if (temp <= 45) {
          tierLabel = '차가움';
          tierCls = 'cool';
          actionMsg = '고점 대비 ' + Math.abs(dd).toFixed(1) + '% 조정 + 차가움 구간 — 무리한 몰빵보다 분할 적립·손절 한도 점검이 유리합니다.';
        } else if (temp <= 55) {
          tierLabel = '보통';
          tierCls = '';
          actionMsg = '과열·냉각 없는 중립 구간 — 정해진 적립식(DCA) 비율을 유지하고 세금·계좌 효율을 점검하세요.';
        } else if (temp <= 75) {
          tierLabel = '뜨거움';
          tierCls = 'warm';
          actionMsg = '상승 열기 구간 — 레버리지 추격 매수를 자제하고 목표 비중 리밸런싱·익절 기준을 점검하세요.';
        } else {
          tierLabel = '매우 뜨거움';
          tierCls = 'hot';
          actionMsg = '단기 과열 구간 — 신규 진입 비중을 줄이고 현금 방어막·양도세 절세 매도를 우선 점검하세요.';
        }

        var brief = document.createElement('section');
        brief.id = 'ibHomeSignalBrief';
        brief.className = 'ib-signal-brief';
        brief.setAttribute('aria-label', '오늘의 시장 시그널 실전 대응');
        brief.innerHTML =
          '<div class="ib-signal-left">' +
            '<div class="ib-signal-eyebrow">⚡ 오늘의 실전 투자 브리핑 (' + asOf + ') <span class="ib-signal-badge ' + tierCls + '">' + temp.toFixed(1) + '°C · ' + tierLabel + '</span></div>' +
            '<p class="ib-signal-msg">' + actionMsg + '</p>' +
          '</div>' +
          '<div class="ib-signal-actions">' +
            '<a class="ib-signal-btn" href="/lump-vs-dca/">① 분할 vs 거치 점검 →</a>' +
            '<a class="ib-signal-btn" href="/nasdaq-200ma/">② 200일선 이격도 →</a>' +
            '<a class="ib-signal-btn" href="/kelly-position-size/">③ 1종목 안전 한도 →</a>' +
          '</div>';

        // Place right after the 3-gauge container on Home
        var hero = document.getElementById('ibHero3Btns');
        if (hero && hero.nextElementSibling && hero.nextElementSibling.parentNode) {
          hero.nextElementSibling.parentNode.insertBefore(brief, hero.nextElementSibling.nextSibling);
        } else if (hero && hero.parentNode) {
          hero.parentNode.insertBefore(brief, hero.nextSibling);
        }
      })
      .catch(function () {});
  }

  /* B. Charts: Add Clean Toolbar + Expand-to-Wide Toggle on All Simulator/Backtest Charts */
  function enhanceCharts() {
    if (isHome) return;
    var charts = document.querySelectorAll('svg.chart, canvas[id*="chart"], canvas[id*="Chart"]');
    charts.forEach(function (el, idx) {
      var wrap = el.parentElement;
      if (!wrap || wrap.getAttribute('data-ib-chart-enh') === '1') return;
      wrap.setAttribute('data-ib-chart-enh', '1');

      var bar = document.createElement('div');
      bar.className = 'ib-chart-toolbar';
      bar.innerHTML =
        '<span class="ib-chart-pill">📊 실시간 시뮬레이션 차트</span>' +
        '<button type="button" class="ib-chart-zoom-btn" data-zoom-idx="' + idx + '">⤢ 크게 보기</button>';
      wrap.insertBefore(bar, wrap.firstChild);

      var btn = bar.querySelector('.ib-chart-zoom-btn');
      btn.addEventListener('click', function () {
        var expanded = wrap.classList.toggle('ib-chart-expanded');
        btn.textContent = expanded ? '✕ 원래 크기로' : '⤢ 크게 보기';
      });
    });
  }

  /* C. Simulators: 1-Click A/B Scenario Snapshot Compare Bar (100% Local, Zero Data Sent) */
  function mountScenarioCompare() {
    if (isHome || document.getElementById('ibScenarioAbBar')) return;
    var verdict = document.querySelector('.verdict, .res-box, .result-card, .kpi-grid');
    if (!verdict) return;
    // Only on interactive pages with range or number inputs
    var hasInputs = document.querySelectorAll('input[type="range"], input[type="number"]').length >= 2;
    if (!hasInputs) return;

    function captureSnapshot() {
      var items = [];
      var vItems = verdict.querySelectorAll('.v-item, .kpi, .stat-box');
      if (vItems.length > 0) {
        for (var i = 0; i < Math.min(3, vItems.length); i++) {
          var lbl = (vItems[i].querySelector('.v-lbl, .kpi-lbl, .label, small') || {}).textContent || ('지표 ' + (i + 1));
          var val = (vItems[i].querySelector('.v-val, .kpi-val, .val, strong') || {}).textContent || '';
          if (val.trim()) items.push(lbl.trim() + ': <b>' + val.trim() + '</b>');
        }
      } else {
        var txt = (verdict.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90);
        if (txt) items.push(txt);
      }
      return items.join(' · ');
    }

    var bar = document.createElement('div');
    bar.id = 'ibScenarioAbBar';
    bar.className = 'ib-ab-bar';
    bar.innerHTML =
      '<div class="ib-ab-head">' +
        '<span class="ib-ab-title">⚖️ 조건 바꿔 A vs B 비교하기</span>' +
        '<div class="ib-ab-btns">' +
          '<button type="button" class="ib-ab-btn" id="ibAbSaveBtn">📌 현재 결과 A안 고정</button>' +
          '<button type="button" class="ib-ab-btn sec" id="ibAbResetBtn" style="display:none">초기화</button>' +
        '</div>' +
      '</div>' +
      '<div class="ib-ab-diff" id="ibAbDiff" style="display:none"></div>';

    if (verdict.parentNode) {
      verdict.parentNode.insertBefore(bar, verdict.nextSibling);
    }

    var savedSnap = null;
    var saveBtn = document.getElementById('ibAbSaveBtn');
    var resetBtn = document.getElementById('ibAbResetBtn');
    var diffBox = document.getElementById('ibAbDiff');

    function renderDiff() {
      if (!savedSnap) return;
      var curSnap = captureSnapshot();
      diffBox.style.display = 'grid';
      diffBox.innerHTML =
        '<div class="ib-ab-col"><strong>📌 고정한 A안</strong>' + savedSnap + '</div>' +
        '<div class="ib-ab-col"><strong>🔄 현재 변경 중 (B안)</strong>' + curSnap + '</div>';
    }

    saveBtn.addEventListener('click', function () {
      savedSnap = captureSnapshot();
      saveBtn.textContent = '📌 A안 다시 고정';
      resetBtn.style.display = 'inline-flex';
      renderDiff();
    });
    resetBtn.addEventListener('click', function () {
      savedSnap = null;
      diffBox.style.display = 'none';
      resetBtn.style.display = 'none';
      saveBtn.textContent = '📌 현재 결과 A안 고정';
    });

    document.addEventListener('input', function () {
      if (savedSnap) setTimeout(renderDiff, 30);
    }, true);
    document.addEventListener('change', function () {
      if (savedSnap) setTimeout(renderDiff, 30);
    }, true);
  }

  /* D. Pro Investor 3-Step Routine Strip on Subpage Simulators */
  function mountRoutineStrip() {
    if (isHome || document.getElementById('ibRoutineStrip')) return;
    var main = document.querySelector('main, .wrap');
    if (!main) return;
    if (document.querySelectorAll('input[type="range"], input[type="number"]').length < 2) return;

    var steps = [
      { key: 'market', href: '/nasdaq-200ma/', label: '① 시장 위치(200일선)' },
      { key: 'risk', href: '/kelly-position-size/', label: '② 비중·손절 한도' },
      { key: 'tax', href: '/capital-gains-tax/', label: '③ 세금·절세 최적화' }
    ];
    var curIdx = 0;
    if (/kelly|backtest|decay|dca|rebal|dip|momentum|monte|dcf|covered|roadmap/.test(pathname)) curIdx = 1;
    if (/tax|isa|pension|salary|severance|unemployment|dsr|dividend|schd/.test(pathname)) curIdx = 2;

    var strip = document.createElement('nav');
    strip.id = 'ibRoutineStrip';
    strip.className = 'ib-routine-strip';
    strip.setAttribute('aria-label', '실전 투자 3단계 루틴');
    var html = '<strong style="font-size:12px;color:#0f172a">🧭 실전 투자 3단계 점검</strong><div class="ib-routine-steps">';
    steps.forEach(function (s, i) {
      var cls = i === curIdx ? 'cur' : (i === (curIdx + 1) % 3 ? 'next' : '');
      html += '<a class="ib-r-step ' + cls + '" href="' + s.href + '">' + s.label + (cls === 'next' ? ' →' : '') + '</a>';
    });
    html += '</div>';
    strip.innerHTML = html;

    var foot = main.querySelector('.foot, footer');
    if (foot && foot.parentNode) {
      foot.parentNode.insertBefore(strip, foot);
    } else {
      main.appendChild(strip);
    }
  }

  function bootProUx() {
    injectProInvestorCss();
    mountHomeSignalBrief();
    enhanceCharts();
    mountScenarioCompare();
    mountRoutineStrip();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootProUx);
  } else {
    bootProUx();
  }
  window.addEventListener('load', function () {
    setTimeout(bootProUx, 250);
  });
})();

/* === IB_HOME_4TIER_SIGNBOARD_261224 (4단 메인 간판 개편: 1단 3대게이지+상태배너 → 2단 200MA 6구간·120MA·슈퍼트렌드 오버레이 → 3단 4전략 5년 실측 킬러차트 → 4단 내 돈 대입 미니 시뮬레이터) === */
(function () {
  if (window.__IB_HOME_4TIER_SIGNBOARD_261224) return;
  window.__IB_HOME_4TIER_SIGNBOARD_261224 = true;

  var pathname = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '/';
  if (pathname !== '/' && pathname !== '/index.html') return;

  var STATE = {
    idx: 'ndx', // NDX default per directive (S&P500 toggle supported)
    range: 252,
    selectedBucket: null,
    ov: { zone: true, markers: true, ma200: true, ma120: false, supertrend: true, temp: true, fg: false, dd: false },
    data: null,
    extStrat: null,
    computed: null,
    mounted: false
  };

  var BUCKETS = [
    { id: 'b0', label: '-20%↓', min: -999, max: -20 },
    { id: 'b1', label: '-20~-10%', min: -20, max: -10 },
    { id: 'b2', label: '-10~0%', min: -10, max: 0 },
    { id: 'b3', label: '0~+10%', min: 0, max: 10 },
    { id: 'b4', label: '+10~+20%', min: 10, max: 20 },
    { id: 'b5', label: '+20%↑', min: 20, max: 999 }
  ];

  function bucketOf(d200) {
    if (d200 == null || !isFinite(d200)) return null;
    for (var i = 0; i < BUCKETS.length; i++) {
      var b = BUCKETS[i];
      if (i === 0 && d200 < b.max) return b.id;
      if (i === BUCKETS.length - 1 && d200 >= b.min) return b.id;
      if (d200 >= b.min && d200 < b.max) return b.id;
    }
    return 'b2';
  }

  function inject4TierCss() {
    if (document.getElementById('ibHome4TierCss261224')) return;
    var st = document.createElement('style');
    st.id = 'ibHome4TierCss261224';
    st.textContent = [
      '#ibHomeSignalBrief{display:none!important}',
      /* Tier 1 Top Status Banner */
      '.ib-t1-bar{margin:10px 0 10px;padding:10px 14px;border-radius:14px;background:linear-gradient(135deg,#131d2c 0%,#162336 100%);border:1px solid #334863;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-variant-numeric:tabular-nums}',
      'html.light .ib-t1-bar{background:#fff;border-color:#cbd5e1;color:#0f172a}',
      '.ib-t1-left{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;flex:1 1 260px}',
      '.ib-t1-seg{display:inline-flex;background:rgba(15,23,42,.7);border:1px solid #334863;border-radius:9px;padding:2px;gap:2px;flex-shrink:0}',
      'html.light .ib-t1-seg{background:#f1f5f9;border-color:#cbd5e1}',
      '.ib-t1-seg button{border:0;background:transparent;color:#94a3b8;font-size:11.5px;font-weight:800;padding:5px 10px;border-radius:7px;cursor:pointer;white-space:nowrap;font-family:inherit}',
      '.ib-t1-seg button.on{background:#10b981;color:#04130d}',
      'html.light .ib-t1-seg button{color:#475569}',
      'html.light .ib-t1-seg button.on{background:#059669;color:#fff}',
      '.ib-t1-msg{font-size:12.5px;font-weight:700;color:#e2e8f0;line-height:1.45;word-break:keep-all}',
      'html.light .ib-t1-msg{color:#1e293b}',
      '.ib-t1-msg b{color:#34d399}',
      'html.light .ib-t1-msg b{color:#047857}',
      '.ib-t1-tag{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(56,189,248,.16);color:#7dd3fc;border:1px solid rgba(56,189,248,.32);margin-right:4px}',
      'html.light .ib-t1-tag{background:#e0f2fe;color:#0369a1;border-color:#bae6fd}',

      /* Tier 2: 200MA 6-Bucket Selector & Probability Strip */
      '.ib-d6-wrap{margin:10px 0 8px;padding:10px 12px;border-radius:12px;background:rgba(15,23,42,.55);border:1px solid rgba(148,163,184,.2)}',
      'html.light .ib-d6-wrap{background:#f8fafc;border-color:#cbd5e1}',
      '.ib-d6-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:7px}',
      '.ib-d6-ttl{font-size:12px;font-weight:800;color:#cbd5e1}',
      'html.light .ib-d6-ttl{color:#334155}',
      '.ib-d6-chips{display:flex;gap:6px;flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px}',
      '.ib-d6-chips::-webkit-scrollbar{display:none}',
      '.ib-d6-chip{flex:0 0 auto;border:1px solid #334863;background:#161d26;color:#cbd5e1;border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;font-family:inherit;display:inline-flex;align-items:center;gap:4px}',
      '.ib-d6-chip.on{background:rgba(56,189,248,.2);border-color:#38bdf8;color:#e0f2fe}',
      '.ib-d6-chip.cur::before{content:"";width:6px;height:6px;border-radius:50%;background:#34d399;display:inline-block}',
      'html.light .ib-d6-chip{background:#fff;border-color:#cbd5e1;color:#334155}',
      'html.light .ib-d6-chip.on{background:#0284c7;border-color:#0284c7;color:#fff}',
      '.ib-d6-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px;font-variant-numeric:tabular-nums}',
      '.ib-d6-cell{padding:7px 9px;border-radius:9px;background:rgba(30,41,59,.65);border:1px solid rgba(148,163,184,.16)}',
      'html.light .ib-d6-cell{background:#fff;border-color:#e2e8f0}',
      '.ib-d6-k{font-size:10.5px;color:#94a3b8;font-weight:700}',
      '.ib-d6-v{font-size:13.5px;font-weight:800;color:#f8fafc;margin-top:2px}',
      'html.light .ib-d6-v{color:#0f172a}',
      '.ib-d6-s{font-size:10.5px;color:#94a3b8;margin-top:1px}',

      /* Tier 3: Killer 4-Strategy Backtest Card */
      '.ib-t3-card,.ib-t4-card{margin:14px 0;padding:16px;border-radius:18px;background:#161d26;border:1px solid #334863;color:#f1f5f9;font-variant-numeric:tabular-nums}',
      'html.light .ib-t3-card,html.light .ib-t4-card{background:#fff;border-color:#cbd5e1;color:#0f172a}',
      '.ib-t3-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px}',
      '.ib-t3-badge{display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(16,185,129,.16);color:#34d399;border:1px solid rgba(52,211,153,.35);margin-bottom:5px}',
      'html.light .ib-t3-badge{background:#ecfdf5;color:#047857;border-color:#a7f3d0}',
      '.ib-t3-title{margin:0;font-size:clamp(16px,2.4vw,19px);font-weight:800;letter-spacing:-0.02em;line-height:1.35}',
      '.ib-t3-sub{margin:3px 0 0;font-size:12.5px;color:#94a3b8}',
      '.ib-t3-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:10px}',
      '.ib-t3-kpi{padding:10px 11px;border-radius:12px;background:#1e2733;border:1px solid #2f3c4e;border-top:3px solid #64748b}',
      'html.light .ib-t3-kpi{background:#f8fafc;border-color:#e2e8f0}',
      '.ib-t3-kpi.best{border-top-color:#10b981;background:linear-gradient(180deg,rgba(16,185,129,.10),#1e2733)}',
      'html.light .ib-t3-kpi.best{background:linear-gradient(180deg,#ecfdf5,#f8fafc)}',
      '.ib-t3-kpi.def{border-top-color:#38bdf8}',
      '.ib-t3-kpi.ma{border-top-color:#f59e0b}',
      '.ib-t3-k-nm{font-size:11.5px;font-weight:800;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      'html.light .ib-t3-k-nm{color:#334155}',
      '.ib-t3-k-ret{font-size:18px;font-weight:900;margin-top:3px;line-height:1.15}',
      '.ib-t3-k-sub{font-size:11px;color:#94a3b8;margin-top:3px}',
      '#ibKillerEquityChart{width:100%;height:320px}',
      '.ib-one-assume{margin:8px 0 0;font-size:11.5px;color:#94a3b8;line-height:1.45}',
      '.ib-calc-det{margin-top:6px;border-radius:10px;background:rgba(15,23,42,.45);border:1px solid rgba(148,163,184,.18);padding:7px 10px;font-size:11.5px;color:#94a3b8}',
      'html.light .ib-calc-det{background:#f8fafc;border-color:#e2e8f0;color:#475569}',
      '.ib-calc-det summary{cursor:pointer;font-weight:700;color:#cbd5e1;list-style:none}',
      'html.light .ib-calc-det summary{color:#334155}',
      '.ib-calc-det p{margin:6px 0 0;line-height:1.6}',

      /* Tier 4: Inline Mini Simulator */
      '.ib-t4-inputs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}',
      '.ib-t4-field label{display:block;font-size:11.5px;font-weight:700;color:#94a3b8;margin-bottom:4px}',
      '.ib-t4-field input{width:100%;min-height:42px;padding:8px 11px;border-radius:10px;border:1px solid #44556C;background:#1e2733;color:#f8fafc;font-size:16px;font-weight:800;font-variant-numeric:tabular-nums}',
      'html.light .ib-t4-field input{background:#f8fafc;border-color:#cbd5e1;color:#0f172a}',
      '.ib-t4-presets{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}',
      '.ib-t4-preset{border:1px solid #334863;background:#1e2733;color:#cbd5e1;border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;font-family:inherit}',
      '.ib-t4-preset:hover,.ib-t4-preset.on{border-color:#34d399;color:#34d399;background:rgba(16,185,129,.14)}',
      'html.light .ib-t4-preset{background:#f1f5f9;border-color:#cbd5e1;color:#334155}',
      '.ib-t4-res{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}',
      '.ib-t4-box{padding:11px 12px;border-radius:12px;background:#1e2733;border:1px solid #2f3c4e}',
      'html.light .ib-t4-box{background:#f8fafc;border-color:#e2e8f0}',
      '.ib-t4-box.win{border-color:#10b981;background:linear-gradient(135deg,rgba(16,185,129,.12),#1e2733)}',
      'html.light .ib-t4-box.win{background:#ecfdf5;border-color:#10b981}',
      '.ib-t4-bk{font-size:11px;font-weight:700;color:#94a3b8}',
      '.ib-t4-bv{font-size:18px;font-weight:900;margin-top:3px;color:#f8fafc}',
      'html.light .ib-t4-bv{color:#0f172a}',
      '.ib-t4-bs{font-size:11px;color:#94a3b8;margin-top:3px}',
      '.ib-t4-ctas{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
      '.ib-t4-cta{flex:1 1 180px;min-height:42px;padding:9px 14px;border-radius:10px;text-decoration:none!important;font-size:13px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#10b981;color:#04130d!important}',
      '.ib-t4-cta.sec{background:#1e2733;color:#f1f5f9!important;border:1px solid #44556C}',
      'html.light .ib-t4-cta.sec{background:#f1f5f9;color:#0f172a!important;border-color:#cbd5e1}',

      /* Mobile 360px flow */
      '@media(max-width:768px){',
        '.ib-t1-bar{padding:9px 11px;gap:7px}',
        '.ib-t1-msg{font-size:11.5px}',
        '.ib-d6-stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}',
        '.ib-d6-cell{padding:6px 6px}',
        '.ib-d6-v{font-size:12px}',
        '.ib-t3-card,.ib-t4-card{padding:12px 11px;border-radius:14px}',
        '.ib-t3-kpis{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}',
        '.ib-t3-k-ret{font-size:15.5px}',
        '#ibKillerEquityChart{height:270px}',
        '.ib-t4-res{grid-template-columns:1fr;gap:7px}',
      '}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function calcSMA(arr, n) {
    var out = new Array(arr.length);
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
      sum += arr[i];
      if (i >= n) sum -= arr[i - n];
      out[i] = i >= n - 1 ? Number((sum / n).toFixed(2)) : null;
    }
    return out;
  }

  /* Signal-close Pivot Point SuperTrend (prd=2, factor=3, atrPd=10) */
  function calcPivotSuperTrend(series, prd, factor, atrPd) {
    prd = prd || 2;
    factor = factor || 3;
    atrPd = atrPd || 10;
    var n = series.length;
    var tr = new Array(n);
    var atr = new Array(n);
    var trend = new Array(n);
    var line = new Array(n);
    var buyIdx = [];
    var sellIdx = [];

    for (var i = 0; i < n; i++) {
      var h = Number(series[i].h != null ? series[i].h : series[i].c);
      var l = Number(series[i].l != null ? series[i].l : series[i].c);
      var pc = i > 0 ? Number(series[i - 1].c) : Number(series[i].c);
      tr[i] = Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc));
      if (i < atrPd - 1) {
        atr[i] = null;
      } else if (i === atrPd - 1) {
        var s = 0;
        for (var k = 0; k < atrPd; k++) s += tr[k];
        atr[i] = s / atrPd;
      } else {
        atr[i] = (atr[i - 1] * (atrPd - 1) + tr[i]) / atrPd;
      }
    }

    var center = null;
    var tUp = null;
    var tDn = null;
    var curTrend = 1;

    for (var t = 0; t < n; t++) {
      // Confirm pivot at bar (t - prd) using ONLY bars [t - 2*prd .. t] (confirmed pivot bar)
      if (t >= 2 * prd) {
        var pIdx = t - prd;
        var pH = Number(series[pIdx].h != null ? series[pIdx].h : series[pIdx].c);
        var pL = Number(series[pIdx].l != null ? series[pIdx].l : series[pIdx].c);
        var isPH = true, isPL = true;
        for (var j = t - 2 * prd; j <= t; j++) {
          if (j === pIdx) continue;
          var jh = Number(series[j].h != null ? series[j].h : series[j].c);
          var jl = Number(series[j].l != null ? series[j].l : series[j].c);
          if (jh > pH) isPH = false;
          if (jl < pL) isPL = false;
        }
        var lastpp = isPH ? pH : (isPL ? pL : null);
        if (lastpp != null) {
          center = center == null ? lastpp : (center * 2 + lastpp) / 3;
        }
      }

      if (center == null || atr[t] == null) {
        trend[t] = 1;
        line[t] = null;
        continue;
      }

      var up = center - factor * atr[t];
      var dn = center + factor * atr[t];
      var prevC = t > 0 ? Number(series[t - 1].c) : Number(series[t].c);
      var c = Number(series[t].c);

      var prevTUp = tUp != null ? tUp : up;
      var prevTDn = tDn != null ? tDn : dn;
      tUp = prevC > prevTUp ? Math.max(up, prevTUp) : up;
      tDn = prevC < prevTDn ? Math.min(dn, prevTDn) : dn;

      var prevTrend = curTrend;
      if (c > prevTDn) curTrend = 1;
      else if (c < prevTUp) curTrend = -1;

      trend[t] = curTrend;
      line[t] = Number((curTrend === 1 ? tUp : tDn).toFixed(2));
      if (t > 20) {
        if (curTrend === 1 && prevTrend === -1) buyIdx.push(t);
        else if (curTrend === -1 && prevTrend === 1) sellIdx.push(t);
      }
    }
    return { trend: trend, line: line, buyIdx: buyIdx, sellIdx: sellIdx };
  }

  /* Expanding composite temperature (0~100) */
  function calcExpandingTemp(ndxAll) {
    var n = ndxAll.length;
    var out = new Array(n);
    var keys = [
      { k: 'rsi', inv: false },
      { k: 'd200', inv: false },
      { k: 'fg', inv: false },
      { k: 'vix', inv: true },
      { k: 'pcr', inv: true }
    ];
    var hist = { rsi: [], d200: [], fg: [], vix: [], pcr: [] };

    for (var i = 0; i < n; i++) {
      var r = ndxAll[i];
      var sum = 0, cnt = 0;
      for (var m = 0; m < keys.length; m++) {
        var ko = keys[m];
        var v = r[ko.k];
        if (v != null && isFinite(Number(v))) {
          var nv = Number(v);
          hist[ko.k].push(nv);
          var arr = hist[ko.k];
          var le = 0;
          for (var j = 0; j < arr.length; j++) {
            if (arr[j] <= nv) le++;
          }
          var pct = (le / arr.length) * 100;
          sum += ko.inv ? (100 - pct) : pct;
          cnt++;
        }
      }
      out[i] = cnt > 0 ? Number((sum / cnt).toFixed(1)) : 50;
    }
    return out;
  }

  function calcBucketStats(series) {
    var n = series.length;
    var closes = series.map(function (r) { return Number(r.c); });
    var ma200 = calcSMA(closes, 200);
    var map = {};
    BUCKETS.forEach(function (b) { map[b.id] = { r3: [], r6: [], r12: [], count: 0 }; });

    for (var i = 0; i < n; i++) {
      var m2 = series[i].m200 != null ? Number(series[i].m200) : ma200[i];
      var d2 = series[i].d200 != null ? Number(series[i].d200) : (m2 ? ((closes[i] / m2 - 1) * 100) : null);
      if (d2 == null || !isFinite(d2)) continue;
      var bid = bucketOf(d2);
      if (!bid || !map[bid]) continue;
      map[bid].count++;
      if (i + 63 < n) map[bid].r3.push((closes[i + 63] / closes[i] - 1) * 100);
      if (i + 126 < n) map[bid].r6.push((closes[i + 126] / closes[i] - 1) * 100);
      if (i + 252 < n) map[bid].r12.push((closes[i + 252] / closes[i] - 1) * 100);
    }

    function summarize(arr) {
      if (!arr.length) return { n: 0, win: null, avg: null, med: null };
      var sorted = arr.slice().sort(function (a, b) { return a - b; });
      var wins = 0, sum = 0;
      for (var i = 0; i < arr.length; i++) {
        if (arr[i] > 0) wins++;
        sum += arr[i];
      }
      var mid = Math.floor(sorted.length / 2);
      var med = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      return {
        n: arr.length,
        win: Number(((wins / arr.length) * 100).toFixed(1)),
        avg: Number((sum / arr.length).toFixed(1)),
        med: Number(med.toFixed(1))
      };
    }

    var res = {};
    BUCKETS.forEach(function (b) {
      res[b.id] = {
        id: b.id,
        label: b.label,
        totalDays: map[b.id].count,
        h3: summarize(map[b.id].r3),
        h6: summarize(map[b.id].r6),
        h12: summarize(map[b.id].r12)
      };
    });
    return res;
  }

  /* 4-Strategy 5-Year Backtest on NDX (signal-day close execution assumption) */
  function run4StrategyBacktest(ndxSeries, initMan, monthlyMan) {
    var n = ndxSeries.length;
    var closes = ndxSeries.map(function (r) { return Number(r.c); });
    var ma200Calc = calcSMA(closes, 200);
    var temps = calcExpandingTemp(ndxSeries);
    var st = calcPivotSuperTrend(ndxSeries, 2, 3, 10);
    var dailyCash = 0.03 / 252;

    var init = Math.max(0, Number(initMan) || 0);
    var mon = Math.max(0, Number(monthlyMan) || 0);

    var strats = {
      bh: { name: '존버 (Buy & Hold)', color: '#94a3b8', val: init, peak: init, mdd: 0, curve: [] },
      ma200: { name: '200일선 단독', color: '#f59e0b', val: init, peak: init, mdd: 0, curve: [] },
      gauge: { name: '게이지 + 200일선 조합', color: '#10b981', val: init, peak: init, mdd: 0, curve: [] },
      stdef: { name: '슈퍼트렌드 + 200일선 방어형', color: '#38bdf8', val: init, peak: init, mdd: 0, curve: [] }
    };

    var dates = [];
    var totalPrincipal = init;
    var prevYm = n > 0 ? String(ndxSeries[0].d || '').slice(0, 7) : '';

    for (var i = 0; i < n; i++) {
      var d = String(ndxSeries[i].d || '');
      dates.push(d);
      var ym = d.slice(0, 7);
      var addCash = 0;
      if (i > 0 && mon > 0 && ym && ym !== prevYm) {
        addCash = mon;
        totalPrincipal += mon;
        prevYm = ym;
      }

      if (i === 0) {
        ['bh', 'ma200', 'gauge', 'stdef'].forEach(function (k) {
          strats[k].curve.push(Math.round(strats[k].val));
        });
        continue;
      }

      var ret = (closes[i] / closes[i - 1]) - 1;
      var prevRow = ndxSeries[i - 1];
      var prevM2 = prevRow.m200 != null ? Number(prevRow.m200) : ma200Calc[i - 1];
      var above200 = prevM2 != null ? (closes[i - 1] >= prevM2) : true;
      var prevTemp = temps[i - 1] != null ? temps[i - 1] : 50;
      var prevStUp = st.trend[i - 1] === 1;

      var wBh = 1.0;
      var wMa = above200 ? 1.0 : 0.0;
      var wGauge = above200 ? (prevTemp > 80 ? 0.70 : 1.00) : (prevTemp < 25 ? 1.00 : 0.35);
      var wSt = (above200 && prevStUp) ? 1.0 : 0.0;

      var weights = { bh: wBh, ma200: wMa, gauge: wGauge, stdef: wSt };
      ['bh', 'ma200', 'gauge', 'stdef'].forEach(function (k) {
        var s = strats[k];
        var w = weights[k];
        var dayR = w * ret + (1 - w) * dailyCash;
        s.val = (s.val + addCash) * (1 + dayR);
        if (s.val > s.peak) s.peak = s.val;
        if (s.peak > 0) {
          var dd = ((s.val / s.peak) - 1) * 100;
          if (dd < s.mdd) s.mdd = dd;
        }
        s.curve.push(Math.round(s.val));
      });
    }

    ['bh', 'ma200', 'gauge', 'stdef'].forEach(function (k) {
      var s = strats[k];
      s.finalVal = Math.round(s.val);
      s.retPct = totalPrincipal > 0 ? Number((((s.val / totalPrincipal) - 1) * 100).toFixed(1)) : 0;
      s.mddPct = Number(s.mdd.toFixed(1));
    });

    return { dates: dates, principal: totalPrincipal, strats: strats, st: st, temps: temps };
  }

  function getActiveSeries(D, idx) {
    if (!D) return [];
    if (idx === 'spx' && Array.isArray(D.spx_series) && D.spx_series.length >= 20) return D.spx_series;
    return Array.isArray(D.series) ? D.series : [];
  }

  function fmtPct(v) {
    if (v == null || !isFinite(v)) return '-';
    return (v >= 0 ? '+' : '') + Number(v).toFixed(1) + '%';
  }
  function fmtMan(v) {
    if (v == null || !isFinite(v)) return '-';
    return Math.round(v).toLocaleString('ko-KR') + '만 원';
  }

  function renderTier1Banner() {
    var bar = document.getElementById('ibTier1StatusBar');
    if (!bar || !STATE.data) return;
    var D = STATE.data;
    var series = getActiveSeries(D, STATE.idx);
    if (!series.length) return;

    var stats = calcBucketStats(series);
    var last = series[series.length - 1];
    var closes = series.map(function (r) { return Number(r.c); });
    var ma200All = calcSMA(closes, 200);
    var lastM2 = last.m200 != null ? Number(last.m200) : ma200All[ma200All.length - 1];
    var curD200 = last.d200 != null ? Number(last.d200) : (lastM2 ? Number((((last.c / lastM2) - 1) * 100).toFixed(2)) : 0);
    var curBid = bucketOf(curD200);
    var bInfo = stats[curBid] || stats.b2;
    var idxName = STATE.idx === 'spx' ? 'S&P 500' : '나스닥100';

    var h6Win = bInfo && bInfo.h6.win != null ? (bInfo.h6.win.toFixed(0) + '%') : '-';
    var h6Avg = bInfo && bInfo.h6.avg != null ? fmtPct(bInfo.h6.avg) : '-';
    var h12Win = bInfo && bInfo.h12.win != null ? (bInfo.h12.win.toFixed(0) + '%') : '-';
    var h12Avg = bInfo && bInfo.h12.avg != null ? fmtPct(bInfo.h12.avg) : '-';

    var msgEl = document.getElementById('ibT1Msg');
    if (msgEl) {
      msgEl.innerHTML =
        '<span class="ib-t1-tag">' + idxName + ' ' + (bInfo ? bInfo.label : '') + '</span>' +
        '200일선 ' + fmtPct(curD200) + ' · 과거 6M 승률 <b>' + h6Win + '</b>(평균 ' + h6Avg + ') · 12M 승률 <b>' + h12Win + '</b>(평균 ' + h12Avg + ')';
    }
    bar.querySelectorAll('.ib-t1-seg button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-t1idx') === STATE.idx);
    });
  }

  function renderTier2OverlayUpgraded() {
    var el = document.getElementById('v10SignalOverlayChart');
    if (!el || typeof echarts === 'undefined' || !STATE.data) return;
    var D = STATE.data;
    var base = getActiveSeries(D, STATE.idx);
    if (!base.length) return;

    // Sync #sigIdx buttons
    document.querySelectorAll('#sigIdx button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-sidx') === STATE.idx);
    });

    var ndxAll = Array.isArray(D.series) ? D.series : [];
    var tempsAll = calcExpandingTemp(ndxAll);
    var macroByDate = new Map();
    for (var i = 0; i < ndxAll.length; i++) {
      macroByDate.set(ndxAll[i].d, {
        fg: ndxAll[i].fg != null ? Number(ndxAll[i].fg) : null,
        temp: tempsAll[i]
      });
    }

    var closesAll = base.map(function (r) { return Number(r.c); });
    var highsAll = base.map(function (r) { return Number(r.h != null ? r.h : r.c); });
    var ma120All = base.map(function (r, idx) { return r.m120 != null ? Number(r.m120) : null; });
    var ma120Calc = calcSMA(closesAll, 120);
    var ma200Calc = calcSMA(closesAll, 200);
    for (var k = 0; k < base.length; k++) {
      if (ma120All[k] == null) ma120All[k] = ma120Calc[k];
    }
    var ma200All = base.map(function (r, idx) { return r.m200 != null ? Number(r.m200) : ma200Calc[idx]; });
    var d200All = base.map(function (r, idx) {
      if (r.d200 != null && isFinite(Number(r.d200))) return Number(r.d200);
      return ma200All[idx] ? Number((((closesAll[idx] / ma200All[idx]) - 1) * 100).toFixed(2)) : null;
    });

    var dd2yAll = base.map(function (r, idx) {
      if (r.dd != null && isFinite(Number(r.dd))) return Number(Number(r.dd).toFixed(2));
      var stI = Math.max(0, idx - 503);
      var pk = 0;
      for (var j = stI; j <= idx; j++) if (highsAll[j] > pk) pk = highsAll[j];
      return pk > 0 ? Number((((closesAll[idx] / pk) - 1) * 100).toFixed(2)) : 0;
    });

    var stObj = calcPivotSuperTrend(base, 2, 3, 10);

    // 200MA 6-bucket stats & current bucket default
    var bucketStats = calcBucketStats(base);
    var curD200 = d200All[d200All.length - 1];
    var curBid = bucketOf(curD200) || 'b2';
    if (!STATE.selectedBucket) STATE.selectedBucket = curBid;

    // Render 6-bucket chips & probability stats
    var chipBox = document.getElementById('ibDisp6Chips');
    if (chipBox) {
      chipBox.innerHTML = BUCKETS.map(function (b) {
        var stB = bucketStats[b.id];
        var cls = 'ib-d6-chip' + (STATE.selectedBucket === b.id ? ' on' : '') + (curBid === b.id ? ' cur' : '');
        return '<button type="button" class="' + cls + '" data-bid="' + b.id + '">' + b.label + ' <span style="opacity:.65;font-size:10px">(' + (stB ? stB.totalDays : 0) + '일)</span></button>';
      }).join('');
      chipBox.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          STATE.selectedBucket = btn.getAttribute('data-bid');
          renderTier2OverlayUpgraded();
        });
      });
    }

    var statBox = document.getElementById('ibDisp6Stats');
    var selStat = bucketStats[STATE.selectedBucket] || bucketStats[curBid];
    if (statBox && selStat) {
      var cols = [
        { lbl: '3개월 후 (' + selStat.h3.n + '일)', o: selStat.h3 },
        { lbl: '6개월 후 (' + selStat.h6.n + '일)', o: selStat.h6 },
        { lbl: '12개월 후 (' + selStat.h12.n + '일)', o: selStat.h12 }
      ];
      statBox.innerHTML = cols.map(function (c) {
        var winTxt = c.o.win != null ? ('승률 ' + c.o.win.toFixed(1) + '%') : '표본 없음';
        var avgTxt = c.o.avg != null ? ('평균 ' + fmtPct(c.o.avg) + ' · 중앙 ' + fmtPct(c.o.med)) : '-';
        var col = c.o.avg != null ? (c.o.avg >= 0 ? '#34d399' : '#fb7185') : '#94a3b8';
        return '<div class="ib-d6-cell"><div class="ib-d6-k">' + c.lbl + '</div><div class="ib-d6-v" style="color:' + col + '">' + winTxt + '</div><div class="ib-d6-s">' + avgTxt + '</div></div>';
      }).join('');
    }

    // Slice to selected range
    var total = base.length;
    var startIdx = Math.max(0, total - STATE.range);
    var slice = base.slice(startIdx);
    var dates = slice.map(function (r) { return r.d; });
    var prices = closesAll.slice(startIdx);
    var ma120 = ma120All.slice(startIdx);
    var ma200 = ma200All.slice(startIdx);
    var d200 = d200All.slice(startIdx);
    var dd2y = dd2yAll.slice(startIdx);
    var fgs = slice.map(function (r) { var m = macroByDate.get(r.d); return m ? m.fg : null; });
    var temps = slice.map(function (r) { var m = macroByDate.get(r.d); return m ? m.temp : null; });

    var stUpLine = [], stDnLine = [], stBuyPts = [], stSellPts = [];
    for (var si = 0; si < slice.length; si++) {
      var gIdx = startIdx + si;
      var tr = stObj.trend[gIdx];
      var lv = stObj.line[gIdx];
      stUpLine.push(tr === 1 ? lv : null);
      stDnLine.push(tr === -1 ? lv : null);
      if (stObj.buyIdx.indexOf(gIdx) !== -1) stBuyPts.push({ value: [dates[si], prices[si]] });
      if (stObj.sellIdx.indexOf(gIdx) !== -1) stSellPts.push({ value: [dates[si], prices[si]] });
    }

    // Update top verdict pills in #v10SignalCard
    var lastIdx = slice.length - 1;
    var curPrice = prices[lastIdx];
    var curFg = (D.latest && D.latest.fg != null) ? Number(D.latest.fg) : fgs[lastIdx];
    var curDd = dd2y[lastIdx];
    var curTemp = (D.temperature && D.temperature.score != null) ? Number(D.temperature.score) : temps[lastIdx];
    var idxTitle = STATE.idx === 'spx' ? 'S&P 500' : '나스닥100';

    var mp = document.getElementById('sigMetricPills');
    if (mp) {
      mp.innerHTML =
        '<span class="v10-sig-pill">' + idxTitle + ' <b>' + (curPrice != null ? curPrice.toLocaleString('en-US', { maximumFractionDigits: 2 }) : '-') + '</b></span>' +
        '<span class="v10-sig-pill">200일선 <b>' + fmtPct(curD200) + '</b></span>' +
        '<span class="v10-sig-pill">공탐 <b>' + (curFg != null ? curFg.toFixed(1) : '-') + '</b></span>' +
        '<span class="v10-sig-pill">2년 낙폭 <b>' + (curDd != null ? curDd.toFixed(1) + '%' : '-') + '</b></span>' +
        '<span class="v10-sig-pill">종합온도 <b style="color:#a78bfa">' + (curTemp != null ? curTemp.toFixed(1) + '°C' : '-') + '</b></span>';
    }

    // Build markArea: F&G zones + selected 200MA disparity bucket highlight
    var zoneAreas = [];
    if (STATE.ov.zone) {
      var curType = null, segStart = 0;
      for (var zi = 0; zi < slice.length; zi++) {
        var fv = fgs[zi];
        var t = (fv != null && fv <= 25) ? 'fear' : ((fv != null && fv >= 75) ? 'greed' : null);
        if (t !== curType) {
          if (curType) zoneAreas.push([{ xAxis: dates[segStart], itemStyle: { color: curType === 'fear' ? 'rgba(16,185,129,0.11)' : 'rgba(244,63,94,0.09)' } }, { xAxis: dates[zi - 1] }]);
          curType = t; segStart = zi;
        }
      }
      if (curType) zoneAreas.push([{ xAxis: dates[segStart], itemStyle: { color: curType === 'fear' ? 'rgba(16,185,129,0.11)' : 'rgba(244,63,94,0.09)' } }, { xAxis: dates[slice.length - 1] }]);
    }

    // Add selected 200MA disparity bucket vertical band
    if (STATE.selectedBucket) {
      var inB = false, bStart = 0;
      for (var bi = 0; bi < slice.length; bi++) {
        var matchB = bucketOf(d200[bi]) === STATE.selectedBucket;
        if (matchB && !inB) { inB = true; bStart = bi; }
        else if (!matchB && inB) {
          zoneAreas.push([{ xAxis: dates[bStart], itemStyle: { color: 'rgba(56,189,248,0.12)' } }, { xAxis: dates[bi - 1] }]);
          inB = false;
        }
      }
      if (inB) zoneAreas.push([{ xAxis: dates[bStart], itemStyle: { color: 'rgba(56,189,248,0.12)' } }, { xAxis: dates[slice.length - 1] }]);
    }

    // Low/Overheat dots
    var isMobSig = window.innerWidth <= 768;
    var minGap = isMobSig ? Math.max(26, Math.round(slice.length / 8)) : Math.max(18, Math.round(slice.length / 12));
    var buyPts = [], hotPts = [];
    if (STATE.ov.markers) {
      var lastB = -999, lastH = -999;
      for (var mi = 0; mi < slice.length; mi++) {
        if (fgs[mi] != null && (fgs[mi] <= 25 || (fgs[mi] <= 33 && dd2y[mi] <= -10)) && (mi - lastB) >= minGap) {
          buyPts.push({ value: [dates[mi], prices[mi]] }); lastB = mi;
        } else if (fgs[mi] != null && fgs[mi] >= 75 && (temps[mi] == null || temps[mi] >= 68) && (mi - lastH) >= minGap) {
          hotPts.push({ value: [dates[mi], prices[mi]] }); lastH = mi;
        }
      }
    }

    var isLight = document.documentElement.classList.contains('light');
    var txtColor = isLight ? '#475569' : '#94a3b8';
    var gridColor = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(148,163,184,0.12)';
    var ins = echarts.getInstanceByDom(el) || echarts.init(el);

    var seriesList = [{
      name: idxTitle, type: 'line', xAxisIndex: 0, yAxisIndex: 0, data: prices, showSymbol: false, smooth: 0.12,
      lineStyle: { width: 2.2, color: isLight ? '#0284c7' : '#38bdf8' },
      areaStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(56,189,248,0.16)' }, { offset: 1, color: 'rgba(56,189,248,0.01)' }]) },
      markArea: zoneAreas.length ? { silent: true, data: zoneAreas } : undefined,
      z: 4
    }];

    if (STATE.ov.ma200) {
      seriesList.push({ name: '200일선', type: 'line', xAxisIndex: 0, yAxisIndex: 0, data: ma200, showSymbol: false, lineStyle: { width: 1.6, type: 'dashed', color: '#f59e0b' }, z: 3 });
    }
    if (STATE.ov.ma120) {
      seriesList.push({ name: '120일선', type: 'line', xAxisIndex: 0, yAxisIndex: 0, data: ma120, showSymbol: false, lineStyle: { width: 1.4, color: '#eab308' }, z: 3 });
    }
    if (STATE.ov.supertrend) {
      seriesList.push({ name: '슈퍼트렌드 상승', type: 'line', xAxisIndex: 0, yAxisIndex: 0, data: stUpLine, showSymbol: false, connectNulls: false, lineStyle: { width: 1.8, color: '#10b981' }, z: 5 });
      seriesList.push({ name: '슈퍼트렌드 하락', type: 'line', xAxisIndex: 0, yAxisIndex: 0, data: stDnLine, showSymbol: false, connectNulls: false, lineStyle: { width: 1.8, color: '#fb7185' }, z: 5 });
      if (stBuyPts.length) {
        seriesList.push({ name: 'ST Buy', type: 'scatter', xAxisIndex: 0, yAxisIndex: 0, data: stBuyPts, symbol: 'triangle', symbolSize: 9, itemStyle: { color: '#10b981', borderColor: '#ecfdf5', borderWidth: 1 }, z: 7 });
      }
      if (stSellPts.length) {
        seriesList.push({ name: 'ST Sell', type: 'scatter', xAxisIndex: 0, yAxisIndex: 0, data: stSellPts, symbol: 'triangle', symbolRotate: 180, symbolSize: 9, itemStyle: { color: '#fb7185', borderColor: '#fff1f2', borderWidth: 1 }, z: 7 });
      }
    }
    if (STATE.ov.markers && buyPts.length) {
      seriesList.push({ name: '저점 시그널', type: 'scatter', xAxisIndex: 0, yAxisIndex: 0, data: buyPts, symbol: 'circle', symbolSize: 6, itemStyle: { color: '#10b981', borderColor: '#ecfdf5', borderWidth: 1 }, z: 6 });
    }
    if (STATE.ov.markers && hotPts.length) {
      seriesList.push({ name: '과열 시그널', type: 'scatter', xAxisIndex: 0, yAxisIndex: 0, data: hotPts, symbol: 'diamond', symbolSize: 6, itemStyle: { color: '#f43f5e', borderColor: '#fff1f2', borderWidth: 1 }, z: 6 });
    }

    var hasSubScore = Boolean(STATE.ov.temp || STATE.ov.fg);
    var hasSubAny = Boolean(hasSubScore || STATE.ov.dd);
    if (STATE.ov.temp) {
      seriesList.push({ name: '종합온도', type: 'line', xAxisIndex: 1, yAxisIndex: 1, data: temps, showSymbol: false, smooth: 0.2, lineStyle: { width: 1.8, color: '#a78bfa' }, z: 5 });
    }
    if (STATE.ov.fg) {
      seriesList.push({ name: '공포탐욕', type: 'line', xAxisIndex: 1, yAxisIndex: 1, data: fgs, showSymbol: false, smooth: 0.2, lineStyle: { width: 1.5, color: '#38bdf8' }, z: 4 });
    }
    if (STATE.ov.dd) {
      seriesList.push({ name: '2년 낙폭(%)', type: 'line', xAxisIndex: 1, yAxisIndex: 2, data: dd2y, showSymbol: false, lineStyle: { width: 1.4, color: '#f43f5e' }, areaStyle: { color: 'rgba(244,63,94,0.14)' }, z: 2 });
    }

    var gridLeft = isMobSig ? 44 : 54;
    var gridRight = STATE.ov.dd ? (isMobSig ? 38 : 48) : (isMobSig ? 12 : 18);
    ins.setOption({
      animationDuration: 220,
      axisPointer: { link: [{ xAxisIndex: 'all' }] },
      tooltip: {
        trigger: 'axis', confine: true,
        backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.96)',
        borderColor: isLight ? '#cbd5e1' : '#334155',
        textStyle: { color: isLight ? '#0f172a' : '#f1f5f9', fontSize: 12 },
        formatter: function (params) {
          if (!params || !params.length) return '';
          var idx = params[0].dataIndex;
          var gI = startIdx + idx;
          var stLbl = stObj.trend[gI] === 1 ? '<b style="color:#34d399">상승(Buy)</b>' : '<b style="color:#fb7185">하락(Sell)</b>';
          return '<div style="min-width:175px;line-height:1.6;">' +
            '<div style="font-weight:800;margin-bottom:3px;border-bottom:1px solid rgba(148,163,184,.2);padding-bottom:2px">' + dates[idx] + '</div>' +
            '<div>' + idxTitle + ': <b>' + (prices[idx] != null ? prices[idx].toLocaleString('en-US', { maximumFractionDigits: 2 }) : '-') + '</b> (200MA ' + fmtPct(d200[idx]) + ')</div>' +
            '<div>120일선: <b>' + (ma120[idx] != null ? Math.round(ma120[idx]).toLocaleString('en-US') : '-') + '</b> · ST(2,3,10): ' + stLbl + '</div>' +
            '<div>공탐: <b style="color:#38bdf8">' + (fgs[idx] != null ? fgs[idx].toFixed(1) : '-') + '</b> · 종합온도: <b style="color:#a78bfa">' + (temps[idx] != null ? temps[idx].toFixed(1) + '°C' : '-') + '</b> · 2년낙폭: <b style="color:#fb7185">' + (dd2y[idx] != null ? dd2y[idx].toFixed(1) + '%' : '-') + '</b></div>' +
            '</div>';
        }
      },
      grid: [
        { left: gridLeft, right: gridRight, top: 12, height: hasSubAny ? '52%' : '82%' },
        { left: gridLeft, right: gridRight, top: '69%', height: hasSubAny ? '23%' : '0%', show: false }
      ],
      xAxis: [
        { type: 'category', data: dates, gridIndex: 0, boundaryGap: false, axisLine: { lineStyle: { color: gridColor } }, axisLabel: { show: !hasSubAny, color: txtColor, fontSize: 10 }, axisTick: { show: false } },
        { type: 'category', data: dates, gridIndex: 1, boundaryGap: false, show: hasSubAny, axisLine: { lineStyle: { color: gridColor } }, axisLabel: { color: txtColor, fontSize: 10, hideOverlap: true } }
      ],
      yAxis: [
        { type: 'value', gridIndex: 0, scale: true, splitNumber: isMobSig ? 4 : 5, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: txtColor, fontSize: 10 } },
        { type: 'value', gridIndex: 1, min: 0, max: 100, interval: 50, show: hasSubScore, splitLine: { lineStyle: { color: gridColor } }, axisLabel: { color: txtColor, fontSize: 10 } },
        { type: 'value', gridIndex: 1, max: 0, min: function (v) { return Math.min(-15, Math.floor(v.min / 5) * 5); }, show: Boolean(STATE.ov.dd), splitLine: { show: !hasSubScore, lineStyle: { color: gridColor } }, axisLabel: { color: '#fb7185', fontSize: 10, formatter: '{value}%' } }
      ],
      series: seriesList
    }, true);
  }

  function renderTier3KillerChart() {
    var D = STATE.data;
    if (!D || !Array.isArray(D.series) || !D.series.length) return;

    // Auto-bind external JSON from !자동화 if present, otherwise compute immediately from D.series
    var bt = run4StrategyBacktest(D.series, 1000, 0);
    STATE.computed = bt;

    var ext = STATE.extStrat || D.strategy_backtest || D.backtest_4strat || null;
    var s = bt.strats;
    if (ext && ext.strategies) {
      // Optional auto-bind if extended JSON is deployed later
      ['bh', 'ma200', 'gauge', 'stdef'].forEach(function (k) {
        if (ext.strategies[k] && Array.isArray(ext.strategies[k].curve) && ext.strategies[k].curve.length === bt.dates.length) {
          s[k].curve = ext.strategies[k].curve;
          if (ext.strategies[k].retPct != null) s[k].retPct = Number(ext.strategies[k].retPct);
          if (ext.strategies[k].mddPct != null) s[k].mddPct = Number(ext.strategies[k].mddPct);
          if (ext.strategies[k].finalVal != null) s[k].finalVal = Number(ext.strategies[k].finalVal);
        }
      });
    }

    var kpiWrap = document.getElementById('ibT3Kpis');
    if (kpiWrap) {
      var order = [
        { k: 'bh', cls: '' },
        { k: 'ma200', cls: 'ma' },
        { k: 'gauge', cls: 'best' },
        { k: 'stdef', cls: 'def' }
      ];
      kpiWrap.innerHTML = order.map(function (item) {
        var o = s[item.k];
        var retCol = o.retPct >= 0 ? '#34d399' : '#fb7185';
        return '<div class="ib-t3-kpi ' + item.cls + '">' +
          '<div class="ib-t3-k-nm">' + o.name + '</div>' +
          '<div class="ib-t3-k-ret" style="color:' + retCol + '">' + fmtPct(o.retPct) + '</div>' +
          '<div class="ib-t3-k-sub">' + fmtMan(o.finalVal) + ' · MDD <b style="color:#fb7185">' + o.mddPct.toFixed(1) + '%</b></div>' +
          '</div>';
      }).join('');
    }

    var cEl = document.getElementById('ibKillerEquityChart');
    if (!cEl || typeof echarts === 'undefined') return;
    var isLight = document.documentElement.classList.contains('light');
    var txtColor = isLight ? '#475569' : '#94a3b8';
    var gridColor = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(148,163,184,0.12)';
    var ins = echarts.getInstanceByDom(cEl) || echarts.init(cEl);

    ins.setOption({
      animationDuration: 260,
      tooltip: {
        trigger: 'axis', confine: true,
        backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.96)',
        borderColor: isLight ? '#cbd5e1' : '#334155',
        textStyle: { color: isLight ? '#0f172a' : '#f1f5f9', fontSize: 12 },
        formatter: function (params) {
          if (!params || !params.length) return '';
          var html = '<div style="font-weight:800;margin-bottom:4px">' + params[0].axisValue + ' (초기 1,000만 원)</div>';
          params.forEach(function (p) {
            var pct = ((Number(p.value) / 1000) - 1) * 100;
            html += '<div style="display:flex;justify-content:space-between;gap:12px"><span>' + p.marker + p.seriesName + '</span><b>' + Math.round(p.value).toLocaleString('ko-KR') + '만 (' + fmtPct(pct) + ')</b></div>';
          });
          return html;
        }
      },
      legend: { top: 0, left: 0, textStyle: { color: txtColor, fontSize: 11 }, itemWidth: 14, itemHeight: 8 },
      grid: { left: 48, right: 14, top: 38, bottom: 24 },
      xAxis: { type: 'category', data: bt.dates, boundaryGap: false, axisLabel: { color: txtColor, fontSize: 10, formatter: function (v) { return v ? v.slice(2, 7).replace('-', '.') : ''; } } },
      yAxis: { type: 'value', scale: true, axisLabel: { color: txtColor, fontSize: 10, formatter: '{value}만' }, splitLine: { lineStyle: { color: gridColor } } },
      series: [
        { name: '게이지+200일선', type: 'line', data: s.gauge.curve, showSymbol: false, lineStyle: { width: 2.6, color: '#10b981' }, z: 5 },
        { name: '존버(B&H)', type: 'line', data: s.bh.curve, showSymbol: false, lineStyle: { width: 1.8, type: 'dashed', color: '#94a3b8' }, z: 3 },
        { name: '200일선 단독', type: 'line', data: s.ma200.curve, showSymbol: false, lineStyle: { width: 1.8, color: '#f59e0b' }, z: 4 },
        { name: '슈퍼트렌드 방어형', type: 'line', data: s.stdef.curve, showSymbol: false, lineStyle: { width: 2.0, color: '#38bdf8' }, z: 4 }
      ]
    }, true);
  }

  function renderTier4MiniSim() {
    var D = STATE.data;
    if (!D || !Array.isArray(D.series) || !D.series.length) return;
    var initInp = document.getElementById('ibT4Init');
    var monInp = document.getElementById('ibT4Mon');
    var outBox = document.getElementById('ibT4Res');
    if (!initInp || !monInp || !outBox) return;

    var initVal = Math.max(0, Number(initInp.value) || 0);
    var monVal = Math.max(0, Number(monInp.value) || 0);
    if (initVal === 0 && monVal === 0) {
      outBox.innerHTML = '<div class="ib-t4-box" style="grid-column:1/-1">초기 투자금 또는 월 적립금을 1만 원 이상 입력해 주세요.</div>';
      return;
    }

    var sim = run4StrategyBacktest(D.series, initVal, monVal);
    var bh = sim.strats.bh;
    var gg = sim.strats.gauge;
    var diffMan = gg.finalVal - bh.finalVal;
    var mddSaved = Math.abs(bh.mddPct) - Math.abs(gg.mddPct);

    outBox.innerHTML =
      '<div class="ib-t4-box">' +
        '<div class="ib-t4-bk">존버 (Buy &amp; Hold) · 원금 ' + fmtMan(sim.principal) + '</div>' +
        '<div class="ib-t4-bv">' + fmtMan(bh.finalVal) + '</div>' +
        '<div class="ib-t4-bs">수익률 ' + fmtPct(bh.retPct) + ' · MDD <b style="color:#fb7185">' + bh.mddPct.toFixed(1) + '%</b></div>' +
      '</div>' +
      '<div class="ib-t4-box win">' +
        '<div class="ib-t4-bk" style="color:#34d399">게이지 + 200일선 전략 (5년 실측)</div>' +
        '<div class="ib-t4-bv" style="color:#34d399">' + fmtMan(gg.finalVal) + '</div>' +
        '<div class="ib-t4-bs">수익률 <b>' + fmtPct(gg.retPct) + '</b> · MDD <b style="color:#38bdf8">' + gg.mddPct.toFixed(1) + '%</b></div>' +
      '</div>' +
      '<div class="ib-t4-box">' +
        '<div class="ib-t4-bk">존버 대비 실전 차이</div>' +
        '<div class="ib-t4-bv" style="color:' + (diffMan >= 0 ? '#34d399' : '#fbbf24') + '">' + (diffMan >= 0 ? '+' : '') + fmtMan(diffMan) + '</div>' +
        '<div class="ib-t4-bs">최대낙폭 방어 <b style="color:#38bdf8">' + (mddSaved >= 0 ? '+' : '') + mddSaved.toFixed(1) + '%p</b></div>' +
      '</div>';
  }

  function mount4TierArchitecture(D) {
    if (!D || !Array.isArray(D.series) || !D.series.length) return;
    STATE.data = D;
    inject4TierCss();

    var gauges = document.querySelector('.v9-gauges-3');
    var sigCard = document.getElementById('v10SignalCard');
    if (!gauges || !sigCard || !gauges.parentNode) return;

    if (!STATE.mounted) {
      STATE.mounted = true;

      // 1) Mount Tier 1 Status Bar directly above 3 gauges
      var t1 = document.createElement('div');
      t1.id = 'ibTier1StatusBar';
      t1.className = 'ib-t1-bar';
      t1.innerHTML =
        '<div class="ib-t1-left">' +
          '<div class="ib-t1-seg" role="group" aria-label="기준 지수 선택">' +
            '<button type="button" class="on" data-t1idx="ndx">나스닥100</button>' +
            '<button type="button" data-t1idx="spx">S&amp;P 500</button>' +
          '</div>' +
          '<div class="ib-t1-msg" id="ibT1Msg">최근 5년 실측 구간 승률 계산 중…</div>' +
        '</div>';
      gauges.parentNode.insertBefore(t1, gauges);

      t1.querySelectorAll('.ib-t1-seg button').forEach(function (b) {
        b.addEventListener('click', function () {
          STATE.idx = b.getAttribute('data-t1idx');
          STATE.selectedBucket = null;
          renderTier1Banner();
          renderTier2OverlayUpgraded();
        });
      });

      // 2) Move Tier 2 (#v10SignalCard) right below .v9-gauges-3 for seamless 4-tier flow
      gauges.parentNode.insertBefore(sigCard, gauges.nextSibling);

      // Inject 200MA 6-bucket selector inside #v10SignalCard right before #sigToggles
      var sigToggles = document.getElementById('sigToggles');
      if (sigToggles && !document.getElementById('ibDisp6Wrap')) {
        var d6 = document.createElement('div');
        d6.id = 'ibDisp6Wrap';
        d6.className = 'ib-d6-wrap';
        d6.innerHTML =
          '<div class="ib-d6-head">' +
            '<span class="ib-d6-ttl">200일선 이격도 6구간 실측 확률 (구간 클릭 시 차트 음영 표시)</span>' +
          '</div>' +
          '<div class="ib-d6-chips" id="ibDisp6Chips"></div>' +
          '<div class="ib-d6-stats" id="ibDisp6Stats"></div>';
        sigToggles.parentNode.insertBefore(d6, sigToggles);
      }

      // Upgrade #sigToggles: rename 104주 낙폭 -> 2년 낙폭 + add 120일선 & 슈퍼트렌드 피벗(2,3,10)
      if (sigToggles) {
        var ddBtn = sigToggles.querySelector('[data-ov="dd"]');
        if (ddBtn) ddBtn.innerHTML = '<span class="v10-sig-dot" style="background:#f43f5e"></span>2년 낙폭';
        if (!sigToggles.querySelector('[data-ov="ma120"]')) {
          var b120 = document.createElement('button');
          b120.type = 'button';
          b120.className = 'v10-sig-chip';
          b120.setAttribute('data-ov', 'ma120');
          b120.innerHTML = '<span class="v10-sig-dot" style="background:#eab308"></span>120일선';
          sigToggles.appendChild(b120);
        }
        if (!sigToggles.querySelector('[data-ov="supertrend"]')) {
          var bSt = document.createElement('button');
          bSt.type = 'button';
          bSt.className = 'v10-sig-chip on';
          bSt.setAttribute('data-ov', 'supertrend');
          bSt.innerHTML = '<span class="v10-sig-dot" style="background:#10b981"></span>슈퍼트렌드 피벗';
          sigToggles.appendChild(bSt);
        }

        // Rebind #sigIdx, #sigRange, #sigToggles cleanly so our upgraded renderer owns them
        ['sigIdx', 'sigRange', 'sigToggles'].forEach(function (cid) {
          var oldEl = document.getElementById(cid);
          if (!oldEl || !oldEl.parentNode) return;
          var clone = oldEl.cloneNode(true);
          oldEl.parentNode.replaceChild(clone, oldEl);
        });

        document.querySelectorAll('#sigIdx button').forEach(function (b) {
          b.classList.toggle('on', b.getAttribute('data-sidx') === STATE.idx);
          b.addEventListener('click', function () {
            STATE.idx = b.getAttribute('data-sidx');
            STATE.selectedBucket = null;
            renderTier1Banner();
            renderTier2OverlayUpgraded();
          });
        });
        document.querySelectorAll('#sigRange button').forEach(function (b) {
          b.classList.toggle('on', Number(b.getAttribute('data-srg')) === STATE.range);
          b.addEventListener('click', function () {
            document.querySelectorAll('#sigRange button').forEach(function (x) { x.classList.remove('on'); });
            b.classList.add('on');
            STATE.range = Number(b.getAttribute('data-srg'));
            renderTier2OverlayUpgraded();
          });
        });
        document.querySelectorAll('#sigToggles button').forEach(function (b) {
          var k = b.getAttribute('data-ov');
          b.classList.toggle('on', Boolean(STATE.ov[k]));
          b.addEventListener('click', function () {
            STATE.ov[k] = !STATE.ov[k];
            b.classList.toggle('on', STATE.ov[k]);
            renderTier2OverlayUpgraded();
          });
        });

        // Apply readability-first footer to #v10SignalCard
        var sigFoot = sigCard.querySelector('.v10-sig-foot');
        if (sigFoot) {
          sigFoot.innerHTML =
            '<span>최근 5년 일봉 실측 · 피벗 슈퍼트렌드(2,3,10) · 과거 성과로 미래 미보장</span>' +
            '<details class="ib-calc-det" style="margin-top:4px;width:100%"><summary>계산 기준 보기 ▾</summary>' +
            '<p>200일선 이격도 6구간은 각 거래일 종가 대비 200일 단순이동평균(SMA) 괴리율로 분류하며, 3·6·12개월(63·126·252거래일) 후 수익률의 승률·평균·중앙값을 산출합니다. 슈퍼트렌드 피벗은 Pivot(2)·ATR(10)·Factor(3) 기준 신호 확정 시점 기준 일봉 시그널입니다.</p>' +
            '</details>';
        }
      }

      // 3) Mount Tier 3 Killer Chart directly after #v10SignalCard
      var t3 = document.createElement('section');
      t3.id = 'ibTier3KillerCard';
      t3.className = 'ib-t3-card';
      t3.setAttribute('aria-label', '우리 게이지에 맞춰 나스닥을 매매했다면 4종 전략 비교');
      t3.innerHTML =
        '<div class="ib-t3-head">' +
          '<div>' +
            '<span class="ib-t3-badge">5년 일봉 규칙 백테스트 (참고용)</span>' +
            '<h2 class="ib-t3-title">우리 게이지에 맞춰 나스닥을 매매했다면?</h2>' +
            '<p class="ib-t3-sub">최근 5년 나스닥100 일봉(1,260일 · 1,000만 원 투자) 4종 전략 누적 수익곡선 비교</p>' +
          '</div>' +
        '</div>' +
        '<div class="ib-t3-kpis" id="ibT3Kpis"></div>' +
        '<div id="ibKillerEquityChart"></div>' +
        '<p class="ib-one-assume">최근 5년 일봉 기준 · 신호일 종가 체결 가정(익일 체결 시 성과 차이 가능) · 현금대기 연 3% · 과거 성과로 미래 미보장</p>' +
        '<details class="ib-calc-det"><summary>계산 기준 보기 ▾</summary>' +
          '<p><b>① 존버(Buy &amp; Hold)</b>: 나스닥100 100% 상시 보유. <b>② 200일선 단독</b>: 전일 종가 200일선 위 100%, 아래 현금대기(연 3%). <b>③ 게이지+200일선 조합</b>: 200일선 위 100%(종합온도 &gt;80°C 시 70%), 아래 35%(극공포 &lt;25°C 시 100%), 잔여 현금 연 3%. <b>④ 슈퍼트렌드+200일선 방어형</b>: 200일선 위이면서 피벗 슈퍼트렌드(2,3,10) 상승 추세일 때만 100%, 그 외 현금대기(연 3%). 신호일 종가 체결 가정(익일 시가·종가 체결 시 성과 차이 가능)이며 세금·수수료는 미반영입니다.</p>' +
        '</details>';
      sigCard.parentNode.insertBefore(t3, sigCard.nextSibling);

      // 4) Mount Tier 4 Inline Mini Simulator directly after Tier 3
      var t4 = document.createElement('section');
      t4.id = 'ibTier4MiniSimCard';
      t4.className = 'ib-t4-card';
      t4.setAttribute('aria-label', '내 돈 대입 5년 실측 미니 시뮬레이터');
      t4.innerHTML =
        '<div class="ib-t3-head" style="margin-bottom:6px">' +
          '<div>' +
            '<span class="ib-t3-badge">내 투자금 바로 대입</span>' +
            '<h2 class="ib-t3-title">내 돈으로 5년간 게이지 전략을 썼다면?</h2>' +
            '<p class="ib-t3-sub">초기 투자금과 월 적립금을 입력하면 최근 5년 실측 데이터로 즉시 계산합니다.</p>' +
          '</div>' +
        '</div>' +
        '<div class="ib-t4-presets">' +
          '<button type="button" class="ib-t4-preset on" data-init="1000" data-mon="0">목돈 1,000만</button>' +
          '<button type="button" class="ib-t4-preset" data-init="0" data-mon="50">월 50만 적립</button>' +
          '<button type="button" class="ib-t4-preset" data-init="3000" data-mon="100">목돈 3,000만 + 월 100만</button>' +
        '</div>' +
        '<div class="ib-t4-inputs">' +
          '<div class="ib-t4-field"><label for="ibT4Init">초기 투자금 (만 원)</label><input id="ibT4Init" type="number" min="0" step="100" value="1000" inputmode="decimal" /></div>' +
          '<div class="ib-t4-field"><label for="ibT4Mon">월 적립금 (만 원)</label><input id="ibT4Mon" type="number" min="0" step="10" value="0" inputmode="decimal" /></div>' +
        '</div>' +
        '<div class="ib-t4-res" id="ibT4Res"></div>' +
        '<p class="ib-one-assume">최근 5년 나스닥100 일봉 실측 · 매월 첫 거래일 적립 · 현금대기 연 3% 가정 · 세금·수수료 미반영</p>' +
        '<div class="ib-t4-ctas">' +
          '<a class="ib-t4-cta" href="/lump-vs-dca/">거치식 vs 적립식 상세 시뮬레이터 →</a>' +
          '<a class="ib-t4-cta sec" href="/nasdaq-backtest/">나스닥 과거 낙폭 백테스트 →</a>' +
        '</div>';
      t3.parentNode.insertBefore(t4, t3.nextSibling);

      var iEl = document.getElementById('ibT4Init');
      var mEl = document.getElementById('ibT4Mon');
      if (iEl) iEl.addEventListener('input', renderTier4MiniSim);
      if (mEl) mEl.addEventListener('input', renderTier4MiniSim);
      t4.querySelectorAll('.ib-t4-preset').forEach(function (btn) {
        btn.addEventListener('click', function () {
          t4.querySelectorAll('.ib-t4-preset').forEach(function (x) { x.classList.remove('on'); });
          btn.classList.add('on');
          if (iEl) iEl.value = btn.getAttribute('data-init');
          if (mEl) mEl.value = btn.getAttribute('data-mon');
          renderTier4MiniSim();
        });
      });

      // Override global renderV10SignalOverlay so legacy timer never reverts our upgraded chart
      window.renderV10SignalOverlay = renderTier2OverlayUpgraded;

      // Resize handler for killer chart
      window.addEventListener('resize', function () {
        if (typeof echarts === 'undefined') return;
        var kEl = document.getElementById('ibKillerEquityChart');
        if (kEl) {
          var ki = echarts.getInstanceByDom(kEl);
          if (ki) ki.resize();
        }
      });
    }

    renderTier1Banner();
    renderTier2OverlayUpgraded();
    renderTier3KillerChart();
    renderTier4MiniSim();
  }

  function boot4Tier() {
    var cached = window.liveMarket || window.__ibLastData;
    if (cached && Array.isArray(cached.series) && cached.series.length >= 60) {
      mount4TierArchitecture(cached);
    } else {
      fetch('./data/market_data.json', { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (D) {
          if (D && Array.isArray(D.series)) {
            window.liveMarket = D;
            mount4TierArchitecture(D);
          }
        })
        .catch(function () {});
    }

    // Optional non-blocking check for !자동화 extended strategy JSON
    fetch('./data/strategy_backtest.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (ext) {
        if (ext && ext.strategies) {
          STATE.extStrat = ext;
          renderTier3KillerChart();
        }
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot4Tier, 260); });
  } else {
    setTimeout(boot4Tier, 260);
  }
  window.addEventListener('load', function () {
    setTimeout(boot4Tier, 480);
    setTimeout(boot4Tier, 1450);
  });
})();


/* === IB_20BENCH_UPGRADE_261224: 20-Case Benchmark 4-Pillar Global Upgrade + GA4 Missing Events (0B PII) === */
(function () {
  try {
    if (window.__ib20BenchUpgraded) return;
    window.__ib20BenchUpgraded = true;

    var rawPath = (location.pathname || "/").toLowerCase();
    var slug = rawPath.replace(/^\/|\/$/g, "") || "home";

    // ------------------------------------------------------------------
    // 1. GA4 Missing Events 2종 (tool_calc_done, outbound_affiliate)
    //    + share_click 이중 발화 방지 (800ms dedupe) · 0B PII 화이트리스트 유지
    // ------------------------------------------------------------------
    if (typeof window.ibTrackEvent === "function" && !window.__ibTrackEvent20Wrapped) {
      window.__ibTrackEvent20Wrapped = true;
      var origTrack = window.ibTrackEvent;
      var lastShareMap = {};

      window.ibTrackEvent = function (eventName, payload) {
        var p = (payload && typeof payload === "object") ? payload : {};
        if (eventName === "share_click") {
          var key = String(p.share_type || p.label || "default");
          var now = Date.now();
          if (lastShareMap[key] && (now - lastShareMap[key]) < 800) {
            return;
          }
          lastShareMap[key] = now;
        }

        origTrack(eventName, p);

        if (eventName === "tool_complete") {
          origTrack("tool_calc_done", {
            tool_slug: String(p.tool_slug || slug),
            trigger: String(p.trigger || "auto")
          });
        }

        if (eventName === "slot_cta_click") {
          var slotVal = String(p.slot || "");
          if (slotVal === "tradingview_result_cta" || slotVal === "home_chart_tv_slim") {
            origTrack("outbound_affiliate", {
              tool_slug: slug,
              partner: "tradingview",
              cta_slot: slotVal,
              source_page: String(p.page || location.pathname || "/")
            });
          }
        }
      };
      window.ibTrack = function (eventName, params) {
        return window.ibTrackEvent(eventName, params);
      };
    }

    // Internal hub link in #ibResultPromoWrap should not carry sponsored rel
    function fixNonSponsoredLinks() {
      var promo = document.getElementById("ibResultPromoWrap");
      if (!promo) return;
      promo.querySelectorAll('a[href="/calculators/"]').forEach(function (a) {
        a.setAttribute("rel", "noopener");
      });
    }

    // Exclude non-calculator landing/game/static pages from calculator-specific UI rules
    var EXCLUDED = {
      "home": 1, "index.html": 1, "en": 1, "calculators": 1, "links": 1,
      "about": 1, "privacy": 1, "privacy.html": 1,
      "wall-st-chess": 1, "wall-st-dungeon": 1, "wall-st-backpack": 1, "wall-st-tactics": 1, "crash-test": 1,
      "ant-survival": 1, "nasdaq-game": 1, "daily-predict": 1, "mental-test": 1
    };
    if (EXCLUDED[slug] || rawPath.indexOf("/guide/") === 0 || rawPath.indexOf("/ticker/") === 0) {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", fixNonSponsoredLinks);
      } else {
        fixNonSponsoredLinks();
      }
      return;
    }

    // ------------------------------------------------------------------
    // 2. Mobile 360x600 Above-the-Fold Compression + High-Conversion KPI CSS
    // ------------------------------------------------------------------
    function inject20BenchStyles() {
      if (document.getElementById("ib20BenchStyle")) return;
      var st = document.createElement("style");
      st.id = "ib20BenchStyle";
      st.textContent =
        /* High-conversion KPI tabular-nums standard (Omni / SmartAsset) */
        ".kpi-val, .res-main, .big-num, .result-value, #verdictOut strong, .ib-kpi-num {" +
          "font-variant-numeric: tabular-nums !important;" +
        "}" +
        /* Quick 1-tap preset chips */
        ".ib20-chip-row {" +
          "display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px;align-items:center;" +
        "}" +
        ".ib20-chip {" +
          "appearance:none;border:1px solid rgba(56,189,248,0.34);background:rgba(15,23,42,0.78);" +
          "color:#e2e8f0;font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;" +
          "cursor:pointer;line-height:1.2;transition:background .15s,border-color .15s;white-space:nowrap;" +
        "}" +
        ".ib20-chip:hover, .ib20-chip:active { background:rgba(56,189,248,0.2); border-color:#38bdf8; color:#fff; }" +
        /* Readability-first 1-line assumption + collapsible criteria */
        ".ib20-assume-line {" +
          "font-size:12px;color:#94a3b8;line-height:1.45;margin:8px 0 6px;" +
        "}" +
        "details.ib20-criteria {" +
          "margin:8px 0 12px;border:1px solid rgba(148,163,184,0.22);border-radius:10px;" +
          "padding:8px 12px;background:rgba(15,23,42,0.45);font-size:12.5px;color:#cbd5e1;" +
        "}" +
        "details.ib20-criteria > summary {" +
          "cursor:pointer;font-weight:700;color:#94a3b8;list-style:none;display:flex;align-items:center;justify-content:space-between;" +
        "}" +
        "details.ib20-criteria > summary::-webkit-details-marker { display:none; }" +
        /* Action & Retention Strip (Share + Next 2 Tools + Recent 3) */
        "#ib20BenchActionStrip {" +
          "margin:14px 0 18px;padding:12px 14px;border-radius:14px;" +
          "background:rgba(15,23,42,0.82);border:1px solid rgba(56,189,248,0.22);" +
          "display:flex;flex-direction:column;gap:10px;box-sizing:border-box;" +
        "}" +
        ".ib20-share-row { display:flex;gap:8px;flex-wrap:wrap; }" +
        ".ib20-btn {" +
          "flex:1 1 140px;display:inline-flex;align-items:center;justify-content:center;gap:5px;" +
          "padding:9px 12px;border-radius:10px;font-size:12.5px;font-weight:800;cursor:pointer;" +
          "border:1px solid rgba(56,189,248,0.35);background:rgba(56,189,248,0.12);color:#e0f2fe;" +
          "text-decoration:none;white-space:nowrap;box-sizing:border-box;" +
        "}" +
        ".ib20-btn.sec { border-color:rgba(148,163,184,0.3); background:rgba(30,41,59,0.72); color:#e2e8f0; }" +
        ".ib20-next-row { display:grid;grid-template-columns:1fr 1fr;gap:8px; }" +
        ".ib20-next-card {" +
          "display:flex;flex-direction:column;gap:2px;padding:9px 11px;border-radius:10px;" +
          "background:rgba(30,41,59,0.68);border:1px solid rgba(148,163,184,0.22);" +
          "text-decoration:none;color:#f8fafc;min-width:0;" +
        "}" +
        ".ib20-next-tag { font-size:10.5px;font-weight:700;color:#38bdf8; }" +
        ".ib20-next-title { font-size:12.5px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis; }" +
        ".ib20-recent-row { display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;color:#94a3b8; }" +
        ".ib20-recent-chip {" +
          "display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;" +
          "background:rgba(148,163,184,0.12);border:1px solid rgba(148,163,184,0.22);" +
          "color:#cbd5e1;font-size:11px;font-weight:600;text-decoration:none;max-width:140px;" +
          "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" +
        "}" +
        ".ib20-toast {" +
          "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:99999;" +
          "background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:999px;" +
          "padding:8px 16px;font-size:12.5px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,0.45);" +
        "}" +
        /* Mobile 360x600px Above-the-Fold Budget (<= 120px top, inputs in first screen) */
        "@media (max-width: 520px) {" +
          "body.ib20-calc-mobile header, body.ib20-calc-mobile .top-nav, body.ib20-calc-mobile .site-header {" +
            "min-height:42px !important;max-height:48px !important;padding:6px 10px !important;overflow:hidden !important;" +
          "}" +
          "body.ib20-calc-mobile .ib20-hide-fold {" +
            "display:none !important;" +
          "}" +
          "body.ib20-calc-mobile h1 {" +
            "font-size:17px !important;line-height:1.25 !important;max-height:36px !important;" +
            "margin:6px 0 6px !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" +
          "}" +
          "body.ib20-calc-mobile .hero, body.ib20-calc-mobile .page-head, body.ib20-calc-mobile .tool-hero {" +
            "padding:8px 12px 4px !important;margin:0 0 6px !important;" +
          "}" +
          "body.ib20-calc-mobile .card, body.ib20-calc-mobile .panel, body.ib20-calc-mobile .calc-card {" +
            "padding:10px 12px !important;margin-bottom:10px !important;" +
          "}" +
          "body.ib20-calc-mobile input[type='number'], body.ib20-calc-mobile input[type='text'], body.ib20-calc-mobile select {" +
            "height:40px !important;padding:6px 10px !important;font-size:15px !important;" +
          "}" +
          "body.ib20-calc-mobile .kpi-val, body.ib20-calc-mobile .res-main, body.ib20-calc-mobile .big-num {" +
            "font-size:28px !important;line-height:1.15 !important;" +
          "}" +
          "body.ib20-calc-mobile .ib20-next-row { grid-template-columns:1fr; }" +
        "}";
      (document.head || document.documentElement).appendChild(st);
    }

    function showToast(msg) {
      var old = document.querySelector(".ib20-toast");
      if (old) old.remove();
      var d = document.createElement("div");
      d.className = "ib20-toast";
      d.textContent = msg;
      document.body.appendChild(d);
      setTimeout(function () { if (d && d.parentNode) d.remove(); }, 2200);
    }

    // ------------------------------------------------------------------
    // 3. Intent-Matched Next 2 Tools Map
    // ------------------------------------------------------------------
    var NEXT_TOOLS_MAP = {
      "capital-gains-tax": [
        { slug: "us-stock-fx-return", title: "미국주식 환율 수익률", tag: "환차익 반영" },
        { slug: "isa-pension", title: "ISA·연금저축 절세 비교", tag: "절세 계좌" }
      ],
      "salary-net-2026": [
        { slug: "year-end-tax-2026", title: "2026 연말정산 환급액", tag: "세금 환급" },
        { slug: "severance-irp", title: "퇴직금·IRP 절세 계산기", tag: "이직·퇴사" }
      ],
      "year-end-tax-2026": [
        { slug: "salary-net-2026", title: "2027 연봉 실수령액", tag: "월급 확인" },
        { slug: "tax-account-order", title: "ISA·연금 납입 우선순위", tag: "세액공제" }
      ],
      "stress-dsr-calc": [
        { slug: "mortgage-compare", title: "주담대 상환방식 비교", tag: "월 상환액" },
        { slug: "jeonse-vs-wolse", title: "전세 vs 월세 손익분기", tag: "주거비 비교" }
      ],
      "mortgage-compare": [
        { slug: "stress-dsr-calc", title: "스트레스 DSR 한도 계산", tag: "대출 한도" },
        { slug: "jeonse-vs-wolse", title: "전세 vs 월세 손익분기", tag: "주거 선택" }
      ],
      "jeonse-vs-wolse": [
        { slug: "stress-dsr-calc", title: "스트레스 DSR 한도 계산", tag: "대출 한도" },
        { slug: "jeonse-vs-sp500", title: "전세자금 vs S&P500 투자", tag: "기회비용" }
      ],
      "lump-vs-dca": [
        { slug: "nasdaq-backtest", title: "나스닥 과거 낙폭 백테스트", tag: "실측 검증" },
        { slug: "leverage-decay", title: "TQQQ 음의 복리 시뮬레이터", tag: "변동성 리스크" }
      ],
      "leverage-decay": [
        { slug: "lump-vs-dca", title: "거치식 vs 적립식 비교", tag: "분할 매수" },
        { slug: "nasdaq-backtest", title: "나스닥 2년 낙폭 백테스트", tag: "하락장 대응" }
      ],
      "nasdaq-backtest": [
        { slug: "lump-vs-dca", title: "거치식 vs 적립식 시뮬레이터", tag: "내 돈 대입" },
        { slug: "fear-greed", title: "공포·탐욕 지수 대시보드", tag: "실시간 심리" }
      ],
      "dividend-calc": [
        { slug: "drip-compound", title: "배당 재투자(DRIP) 복리", tag: "장기 복리" },
        { slug: "tax-account-order", title: "절세계좌 납입 우선순위", tag: "배당 절세" }
      ],
      "isa-pension": [
        { slug: "tax-account-order", title: "ISA·연금·IRP 납입 순서", tag: "최적 배분" },
        { slug: "capital-gains-tax", title: "해외주식 양도세 계산기", tag: "직투 세금" }
      ],
      "us-stock-fx-return": [
        { slug: "capital-gains-tax", title: "해외주식 양도세 계산기", tag: "세후 수익" },
        { slug: "etf-compare", title: "QQQ vs QQQM 보수 비교", tag: "ETF 선택" }
      ]
    };

    function getNextTools(currentSlug) {
      if (NEXT_TOOLS_MAP[currentSlug]) return NEXT_TOOLS_MAP[currentSlug];
      return [
        { slug: "capital-gains-tax", title: "미국주식 양도세 계산기", tag: "인기 도구" },
        { slug: "lump-vs-dca", title: "거치식 vs 적립식 시뮬레이터", tag: "실측 비교" }
      ];
    }

    // ------------------------------------------------------------------
    // 4. localStorage Recent 3 Calculations (Zero PII, slug+title only)
    // ------------------------------------------------------------------
    var RECENT_KEY = "ib_recent_calcs_v1";
    function recordAndReadRecent(pageTitle) {
      var list = [];
      try {
        var raw = localStorage.getItem(RECENT_KEY);
        if (raw) list = JSON.parse(raw);
        if (!Array.isArray(list)) list = [];
      } catch (_e) { list = []; }

      var cleanTitle = (pageTitle || slug).replace(/\s*[\|·—\-].*$/, "").trim().slice(0, 22) || slug;
      list = list.filter(function (x) { return x && x.slug && x.slug !== slug; });
      list.unshift({ slug: slug, title: cleanTitle, path: location.pathname || ("/" + slug + "/"), ts: Date.now() });
      list = list.slice(0, 4);
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (_e) {}
      return list.filter(function (x) { return x.slug !== slug; }).slice(0, 3);
    }

    // ------------------------------------------------------------------
    // 5. URL Query Parameter State Restore & Copy (Client-side Only)
    // ------------------------------------------------------------------
    function restoreParamsFromUrl() {
      try {
        if (!location.search || location.search.length < 3) return;
        var sp = new URLSearchParams(location.search);
        var restored = 0;
        sp.forEach(function (val, key) {
          if (!/^[a-zA-Z0-9_\-]{1,40}$/.test(key)) return;
          if (key.indexOf("utm_") === 0 || key === "fbclid" || key === "gclid") return;
          var el = document.getElementById(key) || document.querySelector('[name="' + key + '"]');
          if (!el || !/^(INPUT|SELECT)$/.test(el.tagName)) return;
          if (el.type === "checkbox" || el.type === "radio") {
            el.checked = (val === "1" || val === "true");
          } else {
            el.value = val;
          }
          restored++;
          try {
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          } catch (_e) {}
        });
        if (restored > 0) {
          window.__ibPresetTriggered = true;
        }
      } catch (_e) {}
    }

    function buildStateUrl() {
      var u = new URL(location.href);
      var sp = new URLSearchParams();
      var inputs = document.querySelectorAll("input, select");
      var count = 0;
      inputs.forEach(function (el) {
        if (count >= 12) return;
        var k = el.id || el.name;
        if (!k || !/^[a-zA-Z0-9_\-]{1,40}$/.test(k)) return;
        if (el.type === "hidden" || el.type === "submit" || el.type === "button" || el.type === "search") return;
        if (el.closest && el.closest("header, nav, footer")) return;
        var v = (el.type === "checkbox" || el.type === "radio") ? (el.checked ? "1" : "0") : String(el.value || "").trim();
        if (v !== "") {
          sp.set(k, v);
          count++;
        }
      });
      u.search = sp.toString();
      return u.toString();
    }

    function copyTextSafe(text, shareType) {
      if (window.ibTrackEvent) {
        window.ibTrackEvent("share_click", { tool_slug: slug, share_type: shareType });
      }
      function onOk() {
        if (window.ibTrackEvent) {
          window.ibTrackEvent("share_success", { tool_slug: slug, share_type: shareType });
        }
        showToast(shareType === "param_url" ? "계산 조건 URL을 복사했습니다" : "결과 1줄 요약을 복사했습니다");
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onOk).catch(function () {
          fallbackCopy(text, onOk);
        });
      } else {
        fallbackCopy(text, onOk);
      }
    }

    function fallbackCopy(text, cb) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;left:-9999px;top:0;";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        if (cb) cb();
      } catch (_e) {}
    }

    // ------------------------------------------------------------------
    // 6. Main DOM Enhancer (Runs Once Safely on DOMContentLoaded)
    // ------------------------------------------------------------------
    function apply20BenchUpgrade() {
      fixNonSponsoredLinks();
      inject20BenchStyles();

      var allInputs = Array.prototype.slice.call(document.querySelectorAll("input[type='number'], input[type='text'], input[type='range'], select"))
        .filter(function (el) { return !(el.closest && el.closest("header, nav, footer")); });
      if (allInputs.length === 0) return;

      document.body.classList.add("ib20-calc-mobile");

      // A. Mark decorative top banners & 2-3 line hero subtitles for mobile above-the-fold hiding
      var h1 = document.querySelector("h1");
      if (h1) {
        var nextP = h1.nextElementSibling;
        if (nextP && nextP.tagName === "P" && (nextP.textContent || "").trim().length > 24) {
          nextP.classList.add("ib20-hide-fold");
        }
        // Hide top local-calc/trust/disclaimer banner above h1 on mobile 360px
        var prev = h1.previousElementSibling;
        var guard = 0;
        while (prev && guard < 4) {
          var t = (prev.textContent || "").trim();
          if (t && (t.indexOf("로컬 계산") !== -1 || t.indexOf("참고용") !== -1 || t.indexOf("투자 권유") !== -1 || prev.classList.contains("badge") || prev.classList.contains("trust-bar"))) {
            prev.classList.add("ib20-hide-fold");
          }
          prev = prev.previousElementSibling;
          guard++;
        }
      }

      // B. Auto-inject 1-tap quick chips (+100만/+1000만 or period) if page lacks preset chips
      var hasPresets = Boolean(document.querySelector(".preset-btn, .ib-preset, .quick-chip, .ib20-chip-row"));
      if (!hasPresets && allInputs.length > 0) {
        var numInputs = allInputs.filter(function (el) { return el.type === "number" || el.inputMode === "decimal" || el.inputMode === "numeric"; });
        var firstMoney = numInputs[0];
        if (firstMoney && firstMoney.parentNode) {
          var lblTxt = "";
          var lbl = firstMoney.id ? document.querySelector('label[for="' + firstMoney.id + '"]') : firstMoney.previousElementSibling;
          if (lbl) lblTxt = (lbl.textContent || "").trim();
          var isManWon = lblTxt.indexOf("만") !== -1;
          var isWon = !isManWon && lblTxt.indexOf("원") !== -1;
          var isUsd = lblTxt.indexOf("$") !== -1 || lblTxt.indexOf("달러") !== -1;

          var chips = [];
          if (isManWon) {
            chips = [
              { label: "+100만", delta: 100 },
              { label: "+500만", delta: 500 },
              { label: "+1,000만", delta: 1000 },
              { label: "+5,000만", delta: 5000 }
            ];
          } else if (isWon) {
            chips = [
              { label: "+100만", delta: 1000000 },
              { label: "+1,000만", delta: 10000000 },
              { label: "+5,000만", delta: 50000000 }
            ];
          } else if (isUsd) {
            chips = [
              { label: "+$1,000", delta: 1000 },
              { label: "+$5,000", delta: 5000 },
              { label: "+$10,000", delta: 10000 }
            ];
          }

          if (chips.length > 0) {
            var chipRow = document.createElement("div");
            chipRow.className = "ib20-chip-row";
            chips.forEach(function (c) {
              var b = document.createElement("button");
              b.type = "button";
              b.className = "ib20-chip";
              b.textContent = c.label;
              b.addEventListener("click", function () {
                var cur = parseFloat(String(firstMoney.value || "0").replace(/,/g, "")) || 0;
                firstMoney.value = String(cur + c.delta);
                window.__ibPresetTriggered = true;
                firstMoney.dispatchEvent(new Event("input", { bubbles: true }));
                firstMoney.dispatchEvent(new Event("change", { bubbles: true }));
              });
              chipRow.appendChild(b);
            });
            firstMoney.parentNode.insertBefore(chipRow, firstMoney.nextSibling);
          }
        }
      }

      // C. Locate primary result box & mount 1-line assumption + Action & Retention Strip
      var resBox = document.getElementById("verdictOut") ||
        document.getElementById("kpiOut") ||
        document.getElementById("resultArea") ||
        document.getElementById("resultCard") ||
        document.querySelector(".result-card, .res-box, .result");
      var anchor = resBox ? (resBox.closest ? (resBox.closest("section, .card") || resBox) : resBox) : null;

      if (anchor && anchor.parentNode && !document.getElementById("ib20BenchActionStrip")) {
        // 1-line assumption if not already present
        if (!document.querySelector(".ib-one-assume, .ib20-assume-line")) {
          var assumeP = document.createElement("p");
          assumeP.className = "ib20-assume-line";
          assumeP.textContent = "2026년 기준 · 입력 조건 및 현행 기준 가정 (실제 세액·수익률과 다를 수 있음)";
          anchor.parentNode.insertBefore(assumeP, anchor.nextSibling);
        }

        // Action & Retention Strip
        var strip = document.createElement("section");
        strip.id = "ib20BenchActionStrip";
        strip.setAttribute("aria-label", "결과 공유 및 다음 도구");

        var nextTools = getNextTools(slug);
        var recents = recordAndReadRecent(h1 ? h1.textContent : document.title);

        var nextHtml = nextTools.map(function (nt) {
          return '<a class="ib20-next-card" href="/' + nt.slug + '/" data-next-slug="' + nt.slug + '">' +
            '<span class="ib20-next-tag">' + nt.tag + ' →</span>' +
            '<span class="ib20-next-title">' + nt.title + '</span>' +
          '</a>';
        }).join("");

        var recentHtml = recents.length > 0
          ? '<div class="ib20-recent-row"><span>최근 계산:</span>' +
              recents.map(function (r) {
                return '<a class="ib20-recent-chip" href="' + r.path + '">' + r.title + '</a>';
              }).join("") +
            '</div>'
          : "";

        strip.innerHTML =
          '<div class="ib20-share-row">' +
            '<button type="button" id="ib20ShareUrlBtn" class="ib20-btn">🔗 조건 포함 URL 복사</button>' +
            '<button type="button" id="ib20ShareLineBtn" class="ib20-btn sec">📋 결과 1줄 복사</button>' +
          '</div>' +
          '<div class="ib20-next-row">' + nextHtml + '</div>' +
          recentHtml;

        var insertAfter = anchor.nextSibling && anchor.nextSibling.classList && anchor.nextSibling.classList.contains("ib20-assume-line")
          ? anchor.nextSibling
          : anchor;
        anchor.parentNode.insertBefore(strip, insertAfter.nextSibling);

        var urlBtn = document.getElementById("ib20ShareUrlBtn");
        if (urlBtn) {
          urlBtn.addEventListener("click", function () {
            copyTextSafe(buildStateUrl(), "param_url");
          });
        }
        var lineBtn = document.getElementById("ib20ShareLineBtn");
        if (lineBtn) {
          lineBtn.addEventListener("click", function () {
            var titleTxt = (h1 ? h1.textContent : document.title || "").trim();
            var valTxt = (resBox ? resBox.textContent : "").replace(/\s+/g, " ").trim().slice(0, 90);
            var summary = "[" + titleTxt + "] " + valTxt + " — " + buildStateUrl();
            copyTextSafe(summary, "summary_1line");
          });
        }
        strip.querySelectorAll(".ib20-next-card").forEach(function (a) {
          a.addEventListener("click", function () {
            var targetSlug = a.getAttribute("data-next-slug") || "";
            if (window.ibTrackEvent) {
              window.ibTrackEvent("next_tool_click", {
                tool_slug: slug,
                target_slug: targetSlug,
                source_page: location.pathname || "/"
              });
            }
          });
        });
      }

      // D. Restore URL query parameters on load (if present)
      restoreParamsFromUrl();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { setTimeout(apply20BenchUpgrade, 120); });
    } else {
      setTimeout(apply20BenchUpgrade, 120);
    }
  } catch (_e) {}
})();


/* === IB_VALUATION_3TAB_261224: #tab-macro 3-Subtab Overhaul + Nav Links + Runtime SEO Guard === */
(function () {
  try {
    if (window.__ibVal3TabBooted) return;
    window.__ibVal3TabBooted = true;

    var path = (location.pathname || "/").toLowerCase();

    // Runtime SEO guard for JS-rendering crawlers (Home h1 & wall-st-dungeon canonical/h1)
    function applyRuntimeSeoGuard() {
      if ((path === "/" || path === "/index.html") && !document.querySelector("h1")) {
        var h1 = document.createElement("h1");
        h1.textContent = "미국증시 투자 데이터 허브 · 공포탐욕지수 · 나스닥 200일선 · PER 멀티플 밴드 | 재테크베이비";
        h1.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;";
        if (document.body) document.body.insertBefore(h1, document.body.firstChild);
      }
      if (path.indexOf("/wall-st-dungeon") === 0) {
        var can = document.querySelector('link[rel="canonical"]');
        if (!can) {
          can = document.createElement("link");
          can.rel = "canonical";
          (document.head || document.documentElement).appendChild(can);
        }
        can.href = "https://investingbaby.com/wall-st-dungeon/";
        if (!document.querySelector("h1")) {
          var dh1 = document.createElement("h1");
          dh1.textContent = "월가 던전 — S&P 500 덱빌딩 투자 생존 게임";
          dh1.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;";
          if (document.body) document.body.insertBefore(dh1, document.body.firstChild);
        }
      }
    }

    if (path !== "/" && path !== "/index.html") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyRuntimeSeoGuard);
      } else {
        applyRuntimeSeoGuard();
      }
      return;
    }

    var VSTATE = { subtab: "band", idx: "spx", tf: "5Y", showMa200: true, vbData: null, mktData: null };
    var BANDS = { spx: [15, 17, 19, 21, 23], ndx: [18, 21, 24, 27, 30] };

    function injectValStyles() {
      if (document.getElementById("ibVal3TabStyle")) return;
      var st = document.createElement("style");
      st.id = "ibVal3TabStyle";
      st.textContent =
        "#ibVal3Root { margin: 8px 0 18px; display: flex; flex-direction: column; gap: 12px; }" +
        ".ibv-tabs { display: flex; gap: 6px; flex-wrap: wrap; background: rgba(15,23,42,0.9); border: 1px solid rgba(148,163,184,0.2); border-radius: 12px; padding: 4px; }" +
        ".ibv-tab { flex: 1 1 140px; appearance: none; border: 0; background: transparent; color: #94a3b8; font-size: 13px; font-weight: 800; padding: 9px 10px; border-radius: 9px; cursor: pointer; text-align: center; }" +
        ".ibv-tab.on { background: #38bdf8; color: #061018; }" +
        ".ibv-panel { display: none; }" +
        ".ibv-panel.on { display: block; }" +
        ".ibv-ctrl { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }" +
        ".ibv-seg { display: inline-flex; background: #0f172a; border: 1px solid rgba(148,163,184,0.22); border-radius: 9px; padding: 3px; gap: 3px; }" +
        ".ibv-seg button { appearance: none; border: 0; background: transparent; color: #94a3b8; font-size: 12px; font-weight: 800; padding: 5px 10px; border-radius: 6px; cursor: pointer; }" +
        ".ibv-seg button.on { background: #38bdf8; color: #061018; }" +
        ".ibv-tbtn { appearance: none; border: 1px solid rgba(148,163,184,0.25); background: #0f172a; color: #cbd5e1; font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 8px; cursor: pointer; }" +
        ".ibv-tbtn.on { border-color: #f59e0b; color: #f59e0b; background: rgba(245,158,11,0.12); }" +
        ".ibv-verdict { background: linear-gradient(135deg,#0f172a,#111c33); border: 1px solid rgba(56,189,248,0.28); border-radius: 12px; padding: 11px 14px; margin-bottom: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }" +
        ".ibv-verdict b { font-size: 13.5px; color: #f8fafc; }" +
        ".ibv-vbadge { font-size: 11.5px; font-weight: 800; padding: 3px 9px; border-radius: 999px; background: rgba(56,189,248,0.15); color: #38bdf8; border: 1px solid rgba(56,189,248,0.35); white-space: nowrap; }" +
        ".ibv-card { background: #0f172a; border: 1px solid rgba(148,163,184,0.18); border-radius: 14px; padding: 12px 14px; margin-bottom: 12px; }" +
        ".ibv-chart { width: 100%; height: 320px; }" +
        ".ibv-subchart { width: 100%; height: 145px; margin-top: 8px; border-top: 1px solid rgba(148,163,184,0.12); padding-top: 6px; }" +
        ".ibv-kpis { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 10px; }" +
        ".ibv-kpi { background: #111c33; border: 1px solid rgba(148,163,184,0.18); border-radius: 11px; padding: 10px; display: flex; flex-direction: column; gap: 3px; }" +
        ".ibv-kpi-l { font-size: 11px; color: #94a3b8; font-weight: 700; }" +
        ".ibv-kpi-v { font-size: 20px; font-weight: 900; color: #fff; font-variant-numeric: tabular-nums; }" +
        ".ibv-kpi-s { font-size: 11px; color: #cbd5e1; line-height: 1.35; }" +
        ".ibv-grid2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }" +
        ".ibv-gcard { background: #111c33; border: 1px solid rgba(148,163,184,0.18); border-radius: 12px; padding: 12px; }" +
        ".ibv-gcard h4 { margin: 0 0 5px; font-size: 14.5px; font-weight: 800; color: #f8fafc; }" +
        ".ibv-gcard p { margin: 3px 0; font-size: 12.5px; color: #cbd5e1; line-height: 1.5; }" +
        ".ibv-f { font-family: ui-monospace, Menlo, monospace; font-size: 11.5px; color: #7dd3fc; background: rgba(2,6,23,0.7); padding: 5px 8px; border-radius: 7px; margin: 5px 0; }" +
        "details.ibv-acc { background: #111c33; border: 1px solid rgba(148,163,184,0.18); border-radius: 11px; padding: 10px 12px; }" +
        "details.ibv-acc summary { cursor: pointer; font-weight: 800; font-size: 13.5px; color: #f8fafc; }" +
        "details.ibv-acc p { margin: 6px 0 2px; font-size: 12.5px; color: #cbd5e1; line-height: 1.5; }" +
        ".ibv-one { font-size: 11.5px; color: #94a3b8; margin: 6px 0 0; }" +
        ".ibv-seo-links { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }" +
        ".ibv-seo-links a { font-size: 12px; font-weight: 800; color: #38bdf8; background: rgba(56,189,248,0.1); border: 1px solid rgba(56,189,248,0.28); padding: 5px 10px; border-radius: 8px; text-decoration: none; }" +
        /* Hide legacy bloated #tab-macro top hub banners & single CSS #vbar when upgraded */
        "#tab-macro.ibv-upgraded #s1 > .vbar-legacy, #tab-macro.ibv-upgraded #vbar { display: none !important; }" +
        "@media (max-width: 900px) { .ibv-kpis { grid-template-columns: repeat(2, 1fr); } .ibv-grid2 { grid-template-columns: 1fr; } }" +
        "@media (max-width: 520px) { .ibv-tab { font-size: 12px; padding: 8px 6px; } .ibv-chart { height: 250px; } .ibv-subchart { height: 130px; } }";
      (document.head || document.documentElement).appendChild(st);
    }

    function buildPack(idx) {
      var vb = VSTATE.vbData;
      var mkt = VSTATE.mktData;
      if (vb) {
        var node = idx === "spx" ? (vb.sp500 || vb.spx) : (vb.nasdaq100 || vb.ndx);
        if (node && Array.isArray(node.series) && node.series.length) {
          var rows = node.series.map(function (r) {
            var c = Number(r.close != null ? r.close : r.c);
            var eps = Number(r.eps != null ? r.eps : (r.fwd_eps != null ? r.fwd_eps : (r.pe ? c / r.pe : 0)));
            var pe = Number(r.pe != null ? r.pe : (r.fpe != null ? r.fpe : (eps > 0 ? c / eps : 0)));
            return { d: r.d || r.date, c: c, m200: Number(r.m200 || r.ma200) || null, eps: eps, pe: pe };
          });
          var m = node.metrics || vb.metrics || {};
          var curPe = Number(m.fpe || rows[rows.length - 1].pe) || 20;
          var t10 = Number(m.t10 != null ? m.t10 : (vb.macro && vb.macro.t10)) || 4.25;
          var cape = Number(m.cape != null ? m.cape : (vb.macro && vb.macro.shiller_cape)) || 34.8;
          var tips = Number(m.tips10y != null ? m.tips10y : (vb.macro && vb.macro.tips10y)) || 1.95;
          var cpi = Number(m.cpi != null ? m.cpi : (vb.macro && vb.macro.cpi_yoy)) || 2.7;
          return {
            asOf: vb.as_of || vb.updated_at || rows[rows.length - 1].d,
            src: "valuation_bands.json",
            rows: rows,
            m: {
              fpe: curPe, avg5y: Number(m.avg5y) || (idx === "spx" ? 19.6 : 25.1), avg10y: Number(m.avg10y) || (idx === "spx" ? 18.4 : 23.4),
              erp: m.erp != null ? Number(m.erp) : ((100 / curPe) - t10),
              ecy: m.ecy != null ? Number(m.ecy) : ((100 / cape) - tips),
              t10: t10, cape: cape, capeAll: Number(m.cape_all_avg) || 17.8, cape20y: Number(m.cape_20y_avg) || 27.2, capePct: Number(m.cape_pct) || 88,
              buffett: Number(m.buffett != null ? m.buffett : (vb.macro && vb.macro.buffett_indicator_pct)) || 188,
              buffettTrend: Number(m.buffett_trend) || 150,
              rule20: Number(m.rule20) || (curPe + cpi), cpi: cpi,
              peg: Number(m.peg) || (curPe / (idx === "spx" ? 12.8 : 17.5))
            }
          };
        }
      }
      var arr = idx === "spx"
        ? (mkt && Array.isArray(mkt.spx_series) && mkt.spx_series.length ? mkt.spx_series : [])
        : (mkt && Array.isArray(mkt.series) && mkt.series.length ? mkt.series : []);
      if (!arr.length) return null;
      var t10f = (mkt && mkt.latest && isFinite(Number(mkt.latest.t10))) ? Number(mkt.latest.t10) : 4.25;
      var asOf = (mkt && mkt.latest && mkt.latest.date) ? mkt.latest.date : "2026-12-22";
      var baseFpe = idx === "spx" ? 21.4 : 26.8;
      var lastC = Number(arr[arr.length - 1].c) || 1;
      var lastEps = lastC / baseFpe;
      var n = arr.length;
      var g = idx === "spx" ? 0.085 : 0.13;
      var rowsF = arr.map(function (pt, i) {
        var c = Number(pt.c);
        var eps = lastEps / Math.pow(1 + g, (n - 1 - i) / 252);
        return { d: pt.d, c: c, m200: Number(pt.m200) || null, eps: eps, pe: eps > 0 ? c / eps : baseFpe };
      });
      var curPeF = rowsF[rowsF.length - 1].pe;
      var capeF = 34.8;
      var cpiF = 2.7;
      return {
        asOf: asOf,
        src: "market_data.json 폴백",
        rows: rowsF,
        m: {
          fpe: curPeF, avg5y: idx === "spx" ? 19.6 : 25.1, avg10y: idx === "spx" ? 18.4 : 23.4,
          erp: (100 / curPeF) - t10f, ecy: (100 / capeF) - 1.95, t10: t10f,
          cape: capeF, capeAll: 17.8, cape20y: 27.2, capePct: 88,
          buffett: 188, buffettTrend: 150, rule20: curPeF + cpiF, cpi: cpiF,
          peg: curPeF / (idx === "spx" ? 12.8 : 17.5)
        }
      };
    }

    function renderValCharts() {
      var pack = buildPack(VSTATE.idx);
      if (!pack) return;
      var days = VSTATE.tf === "1Y" ? 252 : VSTATE.tf === "3Y" ? 756 : VSTATE.tf === "10Y" ? 2520 : 1260;
      var rows = pack.rows.length > days ? pack.rows.slice(pack.rows.length - days) : pack.rows;
      var m = pack.m;
      var bands = BANDS[VSTATE.idx];
      var idxName = VSTATE.idx === "spx" ? "S&P 500" : "나스닥100";
      var diff10 = ((m.fpe - m.avg10y) / m.avg10y) * 100;
      var zoneTxt = m.fpe >= bands[4] ? "과거보다 많이 높음" : m.fpe >= bands[3] ? "과거보다 높음" : m.fpe <= bands[1] ? "과거보다 낮음" : "평균 근처";

      var vTxt = document.getElementById("ibvVerdictTxt");
      var vBdg = document.getElementById("ibvVerdictBdg");
      if (vTxt) vTxt.textContent = idxName + " Forward P/E " + m.fpe.toFixed(1) + "x (10Y 평균 대비 " + (diff10 >= 0 ? "+" : "") + diff10.toFixed(1) + "%) · 명목 ERP " + (m.erp >= 0 ? "+" : "") + m.erp.toFixed(2) + "%p";
      if (vBdg) vBdg.textContent = idxName + " · " + zoneTxt;

      // Sync legacy #a1 and #erpBadge if present so zero index mismatch exists anywhere
      var a1 = document.getElementById("ibHome") ? null : document.getElementById("a1"); // 홈 v3: index.html이 쓴 값을 그대로 둔다
      if (a1) a1.textContent = idxName + " 기준 " + zoneTxt + " (FPE " + m.fpe.toFixed(1) + "x · ERP " + (m.erp >= 0 ? "+" : "") + m.erp.toFixed(2) + "%p)";
      var erpB = document.getElementById("erpBadge");
      if (erpB) erpB.textContent = idxName + " ERP " + (m.erp >= 0 ? "+" : "") + m.erp.toFixed(2) + "%p";

      var kpiWrap = document.getElementById("ibvKpis");
      if (kpiWrap) {
        var bGap = ((m.buffett - m.buffettTrend) / m.buffettTrend) * 100;
        kpiWrap.innerHTML =
          '<div class="ibv-kpi"><span class="ibv-kpi-l">1. Forward P/E</span><span class="ibv-kpi-v">' + m.fpe.toFixed(1) + 'x</span><span class="ibv-kpi-s">5Y ' + m.avg5y.toFixed(1) + 'x · 10Y ' + m.avg10y.toFixed(1) + 'x (' + (diff10 >= 0 ? '+' : '') + diff10.toFixed(1) + '%)</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">2. 명목 ERP · 실질 ECY</span><span class="ibv-kpi-v">' + (m.erp >= 0 ? '+' : '') + m.erp.toFixed(2) + '%p</span><span class="ibv-kpi-s">실질 ECY ' + (m.ecy >= 0 ? '+' : '') + m.ecy.toFixed(2) + '%p (10Y ' + m.t10.toFixed(2) + '%)</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">3. Shiller CAPE</span><span class="ibv-kpi-v">' + m.cape.toFixed(1) + 'x</span><span class="ibv-kpi-s">전구간 ' + m.capeAll.toFixed(1) + 'x · 최근20년 ' + m.cape20y.toFixed(1) + 'x (상위 ' + m.capePct + '%)</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">4. 버핏지수</span><span class="ibv-kpi-v">' + m.buffett.toFixed(0) + '%</span><span class="ibv-kpi-s">추세선(~' + m.buffettTrend + '%) 대비 ' + (bGap >= 0 ? '+' : '') + bGap.toFixed(0) + '%</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">5. Rule of 20 · F-PEG</span><span class="ibv-kpi-v">' + m.rule20.toFixed(1) + '</span><span class="ibv-kpi-s">FPE+CPI(' + m.cpi.toFixed(1) + '%) · F-PEG ' + m.peg.toFixed(2) + '</span></div>';
      }

      var srcLine = document.getElementById("ibvSrcLine");
      if (srcLine) srcLine.textContent = "출처: FRED · Yahoo Finance · Shiller Data (" + pack.asOf + ") · " + pack.src;

      if (typeof echarts === "undefined") return;
      var mainEl = document.getElementById("ibvMainChart");
      var subEl = document.getElementById("ibvSubChart");
      if (!mainEl || !subEl || mainEl.offsetWidth === 0) return;

      var dates = rows.map(function (r) { return r.d; });
      var bandColors = ["#34d399", "#38bdf8", "#a78bfa", "#f59e0b", "#f87171"];
      var series = bands.map(function (mult, bi) {
        return {
          name: mult + "x", type: "line", showSymbol: false,
          lineStyle: { width: 1.2, type: bi === 2 ? "solid" : "dashed", color: bandColors[bi], opacity: 0.78 },
          itemStyle: { color: bandColors[bi] },
          data: rows.map(function (r) { return +(r.eps * mult).toFixed(2); })
        };
      });
      series.push({
        name: idxName, type: "line", showSymbol: false, z: 10,
        lineStyle: { width: 2.3, color: "#f8fafc" }, itemStyle: { color: "#f8fafc" },
        data: rows.map(function (r) { return +r.c.toFixed(2); })
      });
      if (VSTATE.showMa200) {
        series.push({
          name: "200일선", type: "line", showSymbol: false, z: 9,
          lineStyle: { width: 1.4, color: "#fbbf24", type: "dotted" }, itemStyle: { color: "#fbbf24" },
          data: rows.map(function (r) { return r.m200 ? +r.m200.toFixed(2) : null; })
        });
      }

      var mc = echarts.getInstanceByDom(mainEl) || echarts.init(mainEl);
      mc.setOption({
        backgroundColor: "transparent",
        tooltip: {
          trigger: "axis", backgroundColor: "#0f172a", borderColor: "rgba(56,189,248,0.4)", textStyle: { color: "#f1f5f9", fontSize: 12 },
          formatter: function (ps) {
            if (!ps || !ps.length) return "";
            var r = rows[ps[0].dataIndex];
            var g10 = ((r.pe - m.avg10y) / m.avg10y) * 100;
            return "<b>" + r.d + "</b><br/>" + idxName + ": <b>" + r.c.toLocaleString("en-US", { maximumFractionDigits: 1 }) + "</b><br/>추정 EPS: <b>$" + r.eps.toFixed(1) + "</b><br/>당시 PER: <b>" + r.pe.toFixed(1) + "x</b> (10Y 평균 대비 " + (g10 >= 0 ? "+" : "") + g10.toFixed(1) + "%)";
          }
        },
        legend: { top: 0, textStyle: { color: "#94a3b8", fontSize: 11 }, itemWidth: 13, itemHeight: 8 },
        grid: { left: 48, right: 14, top: 32, bottom: 24 },
        xAxis: { type: "category", data: dates, axisLine: { lineStyle: { color: "#334155" } }, axisLabel: { color: "#94a3b8", fontSize: 10.5 } },
        yAxis: { type: "value", scale: true, splitLine: { lineStyle: { color: "rgba(148,163,184,0.1)" } }, axisLabel: { color: "#94a3b8", fontSize: 10.5 } },
        series: series
      }, true);

      var sc = echarts.getInstanceByDom(subEl) || echarts.init(subEl);
      sc.setOption({
        backgroundColor: "transparent",
        tooltip: { trigger: "axis", backgroundColor: "#0f172a", borderColor: "rgba(56,189,248,0.4)", textStyle: { color: "#f1f5f9", fontSize: 12 } },
        legend: { top: 0, textStyle: { color: "#94a3b8", fontSize: 10.5 } },
        grid: { left: 48, right: 14, top: 24, bottom: 20 },
        xAxis: { type: "category", data: dates, axisLine: { lineStyle: { color: "#334155" } }, axisLabel: { color: "#94a3b8", fontSize: 10 } },
        yAxis: { type: "value", scale: true, splitLine: { lineStyle: { color: "rgba(148,163,184,0.1)" } }, axisLabel: { color: "#94a3b8", fontSize: 10, formatter: "{value}x" } },
        series: [
          { name: "Forward P/E", type: "line", showSymbol: false, lineStyle: { width: 2, color: "#38bdf8" }, areaStyle: { color: "rgba(56,189,248,0.1)" }, data: rows.map(function (r) { return +r.pe.toFixed(2); }) },
          { name: "5Y 평균(" + m.avg5y.toFixed(1) + "x)", type: "line", showSymbol: false, lineStyle: { width: 1.2, type: "dashed", color: "#f59e0b" }, data: dates.map(function () { return m.avg5y; }) },
          { name: "10Y 평균(" + m.avg10y.toFixed(1) + "x)", type: "line", showSymbol: false, lineStyle: { width: 1.2, type: "dotted", color: "#34d399" }, data: dates.map(function () { return m.avg10y; }) }
        ]
      }, true);
    }

    function mountVal3Tabs() {
      applyRuntimeSeoGuard();
      var tabMacro = document.getElementById("tab-macro");
      if (!tabMacro || document.getElementById("ibVal3Root")) return;
      injectValStyles();
      tabMacro.classList.add("ibv-upgraded");

      // Compress oversized hub banners at top of #tab-macro so 3-subtab & chart appear immediately
      Array.prototype.slice.call(tabMacro.children).forEach(function (ch) {
        if (!ch || ch.id === "s1" || ch.id === "s2" || ch.id === "s5") return;
        var txt = (ch.textContent || "");
        if (txt.indexOf("허브") !== -1 || ch.classList.contains("hub-banner") || ch.classList.contains("hero-grid")) {
          ch.style.display = "none";
        }
      });

      var root = document.createElement("section");
      root.id = "ibVal3Root";
      root.setAttribute("aria-label", "밸류에이션 3단 서브탭");
      root.innerHTML =
        '<div class="ibv-tabs" role="tablist">' +
          '<button type="button" class="ibv-tab on" data-st="band">📊 멀티플 밴드 &amp; 거시 밸류</button>' +
          '<button type="button" class="ibv-tab" data-st="guide">📖 밸류에이션 측정법 가이드</button>' +
          '<button type="button" class="ibv-tab" data-st="enc">📐 기술적·심리·신용 백과 (12종)</button>' +
        '</div>' +
        '<div class="ibv-panel on" id="ibvP-band">' +
          '<div class="ibv-ctrl">' +
            '<div class="ibv-seg"><button type="button" class="on" data-vidx="spx">S&amp;P 500</button><button type="button" data-vidx="ndx">나스닥100</button></div>' +
            '<div class="ibv-seg"><button type="button" data-vtf="1Y">1Y</button><button type="button" data-vtf="3Y">3Y</button><button type="button" class="on" data-vtf="5Y">5Y</button><button type="button" data-vtf="10Y">10Y</button></div>' +
            '<button type="button" id="ibvMa200Btn" class="ibv-tbtn on">200일선 ON</button>' +
          '</div>' +
          '<div class="ibv-verdict"><b id="ibvVerdictTxt">멀티플 밴드 데이터를 불러오는 중입니다.</b><span class="ibv-vbadge" id="ibvVerdictBdg">동기화 중</span></div>' +
          '<div class="ibv-kpis" id="ibvKpis"></div>' +
          '<div class="ibv-card">' +
            '<div id="ibvMainChart" class="ibv-chart"></div>' +
            '<div id="ibvSubChart" class="ibv-subchart"></div>' +
            '<p class="ibv-one" id="ibvSrcLine">출처: FRED · Yahoo Finance · Shiller Data</p>' +
            '<details class="ibv-acc" style="margin-top:8px;"><summary>계산 기준 보기 ▾</summary>' +
              '<p>• S&amp;P 500(15x~23x) / 나스닥100(18x~30x) 밴드 = 일별 추정 Forward EPS × 목표 배수</p>' +
              '<p>• 명목 ERP = (1/FPE) - 미국 10Y 국채금리 | 실질 ECY = (1/CAPE) - 10Y TIPS 실질금리</p>' +
              '<p>• Shiller CAPE는 1881년 평균(17.8x)과 최근 20년 평균(~27.2x)을 병기, 버핏지수는 추세선(~150%) 대비 위치 표시</p>' +
            '</details>' +
            '<div class="ibv-seo-links">' +
              '<a href="/valuation-band/">PER 멀티플 밴드 독립 페이지 →</a>' +
              '<a href="/indicator-guide/">밸류·기술적 지표 완벽 백과 →</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ibv-panel" id="ibvP-guide">' +
          '<div class="ibv-grid2">' +
            '<div class="ibv-gcard"><h4>1. Forward / Trailing PER &amp; 멀티플 밴드</h4><p><b>핵심:</b> 예상 이익 대비 주가 위치를 역사적 배수 밴드로 비교.</p><div class="ibv-f">Forward P/E = 지수 ÷ 향후 12M EPS</div><p><b>구간:</b> SPX 저평가 ≤17x · 적정 17~20x · 과열 ≥22x (NDX 18x~30x)</p><p><b>함정:</b> 침체 초입 EPS 하향 지연으로 착시 저평가 발생 가능.</p></div>' +
            '<div class="ibv-gcard"><h4>2. 명목 ERP &amp; 실질 ECY</h4><p><b>핵심:</b> 국채금리 대비 주식의 초과 기대수익률.</p><div class="ibv-f">ERP = E/P - 10Y | ECY = (1/CAPE) - TIPS 10Y</div><p><b>구간:</b> ERP +3%p↑ 유리 · +1~2.5%p 중립 · 0%p↓ 채권 대비 부담.</p><p><b>함정:</b> 고금리에서도 빅테크 고성장 시 멀티플이 유지될 수 있음.</p></div>' +
            '<div class="ibv-gcard"><h4>3. Shiller CAPE (10년 경기조정 PER)</h4><p><b>핵심:</b> 10년 실질 평균 이익으로 경기 왜곡을 제거.</p><div class="ibv-f">CAPE = 실질 주가 ÷ 10년 물가조정 평균 EPS</div><p><b>구간:</b> 최근 20년 평균(~27x) 기준 ≤22x 저평가 · ≥34x 과열.</p><p><b>함정:</b> 1881년 평균(17.8x)만 보면 빅테크 마진 구조 변화가 누락됨.</p></div>' +
            '<div class="ibv-gcard"><h4>4. 버핏지수 (시총 / 명목 GDP)</h4><p><b>핵심:</b> 실물경제 대비 증시 전체 시가총액 비율.</p><div class="ibv-f">버핏지수 = 미국 전체 시총 ÷ 명목 GDP × 100</div><p><b>구간:</b> 장기 추세선(~150%) 기준 ≤130% 저평가 · ≥185% 과열.</p><p><b>함정:</b> S&amp;P 500 매출의 ~40%가 해외 발생이라 과거 100% 잣대는 부적합.</p></div>' +
            '<div class="ibv-gcard"><h4>5. Rule of 20 (FPE + CPI)</h4><p><b>핵심:</b> 지수 PER과 물가상승률 합이 20이면 적정 가치.</p><div class="ibv-f">Rule of 20 = S&amp;P 500 FPE + CPI YoY(%)</div><p><b>구간:</b> ≤18 저평가 · 19~22 적정 · ≥24 과열 경계.</p><p><b>함정:</b> 극단적 인플레·디플레 국면에서는 선형 합산 왜곡.</p></div>' +
            '<div class="ibv-gcard"><h4>6. Forward PEG (PER ÷ 성장률)</h4><p><b>핵심:</b> 성장 속도 대비 멀티플의 합리성 측정.</p><div class="ibv-f">Forward PEG = Forward P/E ÷ 예상 EPS 성장률(%)</div><p><b>구간:</b> ≤1.0 저평가 · 1.0~1.8 적정 · ≥2.2 고평가.</p><p><b>함정:</b> 일시적 실적 반등 구간의 성장률 과대 추정 주의.</p></div>' +
          '</div>' +
        '</div>' +
        '<div class="ibv-panel" id="ibvP-enc">' +
          '<div class="ibv-grid2">' +
            '<details class="ibv-acc" open><summary>① 200일·120일 이평선 &amp; 이격도 (추세)</summary><p>장·중기 평균 매수가 대비 괴리. -10%↓ 분할매수 유리, +20%↑ 과열 경계. 추천 조합: 종합온도(25°C↓/80°C↑).</p></details>' +
            '<details class="ibv-acc" open><summary>② Pivot Point SuperTrend (2,3,10) (추세)</summary><p>피벗 중심선 + ATR(10)×3 변동성 채널. Buy 추세 보유 / Sell 방어 전환으로 하락장 MDD 절반 이하 방어.</p></details>' +
            '<details class="ibv-acc"><summary>③ RSI(14) 상대강도지수 (모멘텀)</summary><p>14일 상승·하락 비율(0~100). 30↓ 과매도, 70↑ 과매수. 200일선 지지와 결합 시 신뢰도 상승.</p></details>' +
            '<details class="ibv-acc"><summary>④ MACD (12,26,9) (모멘텀)</summary><p>장단기 지수이평 격차. 골든크로스 모멘텀 회복, 0선 하회 데드크로스 약세 경고.</p></details>' +
            '<details class="ibv-acc"><summary>⑤ 볼린저밴드 (20, 2σ) (변동성)</summary><p>20일 이평 ±2표준편차 채널. 스퀴즈 이후 돌파 방향 및 하단 이탈 후 재진입 관찰.</p></details>' +
            '<details class="ibv-acc"><summary>⑥ 피보나치 되돌림 (38.2·50·61.8%)</summary><p>직전 파동 대비 핵심 지지·저항 비율. 매물대(POC)와 겹치는 가격대 집중 확인.</p></details>' +
            '<details class="ibv-acc"><summary>⑦ 일목균형표 (구름대)</summary><p>선행스팬 구름대 위는 상승 우위, 하향 이탈은 약세 전환 경계. 120일선과 교차 점검.</p></details>' +
            '<details class="ibv-acc"><summary>⑧ 매물대 (Volume Profile · POC)</summary><p>거래량 최대 집중 구간(POC). 위에서는 강한 지지선, 아래에서는 저항선 역할.</p></details>' +
            '<details class="ibv-acc"><summary>⑨ CNN 공포탐욕지수 7요소 (심리)</summary><p>7대 시장 심리 지표 종합(0~100). 25↓ 극공포 역발상 매수, 75↑ 극탐욕 비중 조절.</p></details>' +
            '<details class="ibv-acc"><summary>⑩ VIX 변동성 지수 (심리)</summary><p>S&amp;P 500 30일 내재변동성. 15↓ 안도, 20~25 경계, 30↑ 패닉 투매(역사적 저점 근접).</p></details>' +
            '<details class="ibv-acc"><summary>⑪ 풋/콜 비율 (PCR) (심리)</summary><p>하락/상승 옵션 거래량 비율. 1.0↑ 공포 과잉(바닥 신호), 0.65↓ 낙관 과잉(조정 경계).</p></details>' +
            '<details class="ibv-acc"><summary>⑫ HY OAS · 마진뎁트 · 10Y-2Y 금리차 (신용)</summary><p>하이일드 스프레드 5%p 돌파·마진뎁트 급감·장단기 금리차 역전 해소 시 경기 침체 리스크 점검.</p></details>' +
          '</div>' +
        '</div>';

      tabMacro.insertBefore(root, tabMacro.firstChild);

      root.querySelectorAll(".ibv-tab").forEach(function (b) {
        b.addEventListener("click", function () {
          root.querySelectorAll(".ibv-tab").forEach(function (x) { x.classList.remove("on"); });
          root.querySelectorAll(".ibv-panel").forEach(function (p) { p.classList.remove("on"); });
          b.classList.add("on");
          VSTATE.subtab = b.getAttribute("data-st");
          var panel = document.getElementById("ibvP-" + VSTATE.subtab);
          if (panel) panel.classList.add("on");
          if (VSTATE.subtab === "band") setTimeout(renderValCharts, 50);
        });
      });
      root.querySelectorAll("[data-vidx]").forEach(function (b) {
        b.addEventListener("click", function () {
          root.querySelectorAll("[data-vidx]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
          VSTATE.idx = b.getAttribute("data-vidx");
          renderValCharts();
        });
      });
      root.querySelectorAll("[data-vtf]").forEach(function (b) {
        b.addEventListener("click", function () {
          root.querySelectorAll("[data-vtf]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
          VSTATE.tf = b.getAttribute("data-vtf");
          renderValCharts();
        });
      });
      var maBtn = document.getElementById("ibvMa200Btn");
      if (maBtn) {
        maBtn.addEventListener("click", function () {
          VSTATE.showMa200 = !VSTATE.showMa200;
          maBtn.classList.toggle("on", VSTATE.showMa200);
          maBtn.textContent = VSTATE.showMa200 ? "200일선 ON" : "200일선 OFF";
          renderValCharts();
        });
      }

      // Re-render when user switches to #tab-macro
      document.addEventListener("click", function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-tab="macro"], [href="#tab-macro"], button') : null;
        if (t && (t.textContent || "").indexOf("밸류") !== -1) {
          setTimeout(renderValCharts, 140);
        }
      }, { passive: true });

      window.addEventListener("resize", function () {
        if (typeof echarts === "undefined") return;
        ["ibvMainChart", "ibvSubChart"].forEach(function (id) {
          var el = document.getElementById(id);
          var inst = el && echarts.getInstanceByDom(el);
          if (inst) inst.resize();
        });
      });

      Promise.all([
        fetch("./data/valuation_bands.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
        window.liveMarket ? Promise.resolve(window.liveMarket) : fetch("./data/market_data.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      ]).then(function (res) {
        VSTATE.vbData = res[0];
        VSTATE.mktData = res[1];
        renderValCharts();
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { setTimeout(mountVal3Tabs, 300); });
    } else {
      setTimeout(mountVal3Tabs, 300);
    }
  } catch (_e) {}
})();


/* === IB_MOBILE_HOME_FIRSTSCREEN_261224: Restore Mobile Top Nav Bar + First-Screen 3 Gauges & Chart === */
(function () {
  try {
    if (window.__ibMobHomeFix261224) return;
    window.__ibMobHomeFix261224 = true;

    var p = (location.pathname || "/").toLowerCase();
    if (p !== "/" && p !== "/index.html") return;

    function injectMobHomeCss() {
      if (document.getElementById("ibMobHomeCss261224")) return;
      var st = document.createElement("style");
      st.id = "ibMobHomeCss261224";
      st.textContent =
        "@media (max-width: 768px) {" +
          /* 1) Single-row ultra-slim header (logo + icons on 1 row) */
          ".ib-mob-hdr-1row {" +
            "display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;" +
            "align-items:center !important;justify-content:space-between !important;" +
            "gap:6px !important;padding:6px 10px !important;min-height:44px !important;" +
          "}" +
          ".ib-mob-hdr-1row > * { margin:0 !important; }" +
          /* 2) Restore visible horizontally scrollable Top Nav Bar on mobile */
          ".ib-mob-nav-bar {" +
            "display:flex !important;visibility:visible !important;opacity:1 !important;" +
            "flex-direction:row !important;flex-wrap:nowrap !important;align-items:center !important;" +
            "overflow-x:auto !important;-webkit-overflow-scrolling:touch;scrollbar-width:none;" +
            "gap:6px !important;padding:6px 10px !important;margin:0 !important;" +
            "border-bottom:1px solid rgba(148,163,184,0.16) !important;" +
            "background:rgba(7,11,20,0.94) !important;position:sticky;top:0;z-index:35;" +
          "}" +
          ".ib-mob-nav-bar::-webkit-scrollbar { display:none; }" +
          ".ib-mob-nav-bar > *, .ib-mob-nav-bar button, .ib-mob-nav-bar a {" +
            "flex:0 0 auto !important;white-space:nowrap !important;" +
            "font-size:12px !important;padding:5px 10px !important;min-height:30px !important;" +
          "}" +
          /* 3) Compact Tier 1 Status Bar above 3 gauges */
          "#ibTier1Bar {" +
            "padding:8px 10px !important;margin:6px 0 8px !important;gap:6px !important;" +
          "}" +
          "#ibTier1Bar .ib-t1-seg button { padding:5px 10px !important;font-size:12px !important; }" +
          "#ibTier1Bar .ib-t1-msg { font-size:11.5px !important;line-height:1.35 !important; }" +
          /* 4) 3 Gauges side-by-side in 1 compact row (온도계 3개 첫 화면 즉시 노출) */
          ".v9-gauges-3 {" +
            "display:grid !important;grid-template-columns:repeat(3, minmax(0, 1fr)) !important;" +
            "gap:6px !important;margin:0 0 8px !important;" +
          "}" +
          ".v9-gauges-3 > * {" +
            "padding:8px 6px !important;border-radius:12px !important;min-width:0 !important;" +
            "display:flex !important;flex-direction:column !important;align-items:center !important;" +
            "text-align:center !important;gap:3px !important;" +
          "}" +
          ".v9-gauges-3 .g-eyebrow, .v9-gauges-3 .g-meta, .v9-gauges-3 .g-chg," +
          ".v9-gauges-3 .g-foot, .v9-gauges-3 .g-desc, .v9-gauges-3 .g-info-btn," +
          ".v9-gauges-3 [class*='eyebrow'], .v9-gauges-3 [class*='change'], .v9-gauges-3 [class*='footnote'] {" +
            "display:none !important;" +
          "}" +
          ".v9-gauges-3 h3, .v9-gauges-3 .g-title, .v9-gauges-3 [class*='title'] {" +
            "font-size:11px !important;line-height:1.2 !important;margin:0 !important;" +
            "white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important;max-width:100% !important;" +
          "}" +
          ".v9-gauges-3 svg, .v9-gauges-3 canvas {" +
            "max-height:58px !important;width:100% !important;max-width:104px !important;margin:0 auto !important;" +
          "}" +
          ".v9-gauges-3 .g-val, .v9-gauges-3 .g-score, .v9-gauges-3 [class*='big'], .v9-gauges-3 [class*='score'] {" +
            "font-size:16px !important;line-height:1.15 !important;font-variant-numeric:tabular-nums !important;" +
          "}" +
          ".v9-gauges-3 .ib-g-detail-hidden { display:none !important; }" +
          ".v9-gauges-3.ib-g-expanded { grid-template-columns:1fr !important; }" +
          ".v9-gauges-3.ib-g-expanded > * { align-items:stretch !important;text-align:left !important;padding:12px !important; }" +
          ".v9-gauges-3.ib-g-expanded .ib-g-detail-hidden { display:block !important; }" +
          ".v9-gauges-3.ib-g-expanded svg, .v9-gauges-3.ib-g-expanded canvas { max-height:120px !important;max-width:200px !important; }" +
          "#ibMobGaugeExpandBtn {" +
            "display:flex !important;align-items:center;justify-content:center;width:100%;" +
            "margin:0 0 8px;padding:6px 10px;border-radius:9px;font-size:11.5px;font-weight:700;" +
            "background:rgba(15,23,42,0.72);border:1px solid rgba(148,163,184,0.2);color:#94a3b8;cursor:pointer;" +
          "}" +
          /* 5) Compact main chart card so chart appears on screen 1 */
          "#v10SignalCard { padding:10px 10px !important;margin-top:0 !important; }" +
          "#v10SignalCard #v10SignalChart { height:245px !important;min-height:220px !important; }" +
        "}" +
        "@media (min-width: 769px) {" +
          "#ibMobGaugeExpandBtn { display:none !important; }" +
        "}";
      (document.head || document.documentElement).appendChild(st);
    }

    function applyMobileFirstScreen() {
      injectMobHomeCss();

      // 1) Find & restore top navigation bar on mobile
      var navCandidates = document.querySelectorAll("nav, .nav-bar, .v9-nav, .main-nav, .top-tabs, [role='navigation']");
      var foundNav = null;
      for (var i = 0; i < navCandidates.length; i++) {
        var el = navCandidates[i];
        var txt = (el.textContent || "");
        if (txt.indexOf("시장 온도") !== -1 && (txt.indexOf("밸류") !== -1 || txt.indexOf("전략") !== -1 || txt.indexOf("게임") !== -1)) {
          foundNav = el;
          break;
        }
      }
      if (foundNav) {
        foundNav.classList.add("ib-mob-nav-bar");
      }

      // 2) Keep header brand + action icons on a single compact row on mobile
      var hdr = document.querySelector("header, .top-bar, .hdr");
      if (hdr) {
        var firstRow = hdr.querySelector(".hdr-top, .top-row, .header-inner") || hdr;
        if (firstRow && firstRow !== foundNav) {
          firstRow.classList.add("ib-mob-hdr-1row");
        }
      }

      // 3) Move '재테크 시뮬레이터' 3-button hub block BELOW the flagship charts so 3 gauges + chart lead Screen 1
      var gauges = document.querySelector(".v9-gauges-3");
      var sigCard = document.getElementById("v10SignalCard");
      var tier4 = document.getElementById("ibTier4Wrap");
      if (gauges) {
        var headings = document.querySelectorAll("h2, h3, div");
        var simBlock = null;
        for (var j = 0; j < headings.length; j++) {
          var h = headings[j];
          if (h.children && h.children.length > 0 && h.tagName === "DIV") continue;
          if ((h.textContent || "").trim() === "재테크 시뮬레이터") {
            var box = h.closest("section, .card, .hub-wrap, .quick-hub") || h.parentElement;
            if (box && box !== document.body && !box.contains(gauges)) {
              simBlock = box;
              break;
            }
          }
        }
        var targetAfter = tier4 || sigCard;
        if (simBlock && targetAfter && targetAfter.parentNode && simBlock.compareDocumentPosition(gauges) & Node.DOCUMENT_POSITION_FOLLOWING) {
          targetAfter.parentNode.insertBefore(simBlock, targetAfter.nextSibling);
        }

        // 4) Mark verbose sub-rows inside the 3 gauge cards as collapsible on mobile
        Array.prototype.slice.call(gauges.children).forEach(function (card) {
          Array.prototype.slice.call(card.children).forEach(function (ch) {
            var t = (ch.textContent || "").trim();
            if (ch.tagName === "TABLE" || ch.classList.contains("g-rows") || ch.classList.contains("g-table") || ch.classList.contains("g-sub-list") ||
                t.indexOf("전일 (1D)") !== -1 || t.indexOf("104주 최고가") !== -1 || t.indexOf("2년 최고가") !== -1 || t.indexOf("RSI(14)") !== -1 || t.indexOf("공신력 5대") !== -1) {
              ch.classList.add("ib-g-detail-hidden");
            }
          });
        });

        // Add mobile-only toggle button right below 3 gauges
        if (!document.getElementById("ibMobGaugeExpandBtn") && gauges.parentNode) {
          var btn = document.createElement("button");
          btn.id = "ibMobGaugeExpandBtn";
          btn.type = "button";
          btn.textContent = "온도계 3종 상세 수치 펼치기 ▾";
          btn.addEventListener("click", function () {
            var exp = gauges.classList.toggle("ib-g-expanded");
            btn.textContent = exp ? "온도계 3종 한눈에 접기 ▴" : "온도계 3종 상세 수치 펼치기 ▾";
          });
          gauges.parentNode.insertBefore(btn, gauges.nextSibling);
        }
      }

      // Trigger ECharts resize after layout reorder
      setTimeout(function () {
        if (typeof echarts !== "undefined") {
          var el = document.getElementById("v10SignalChart");
          var inst = el && echarts.getInstanceByDom(el);
          if (inst) inst.resize();
        }
      }, 180);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { setTimeout(applyMobileFirstScreen, 360); });
    } else {
      setTimeout(applyMobileFirstScreen, 360);
    }
    window.addEventListener("load", function () {
      setTimeout(applyMobileFirstScreen, 650);
    });
  } catch (_e) {}
})();


/* === IB_VALUATION_3TAB_V2_261224: Fix valuation_bands.json schema + Infomax/FnGuide PER Band Chart === */
(function () {
  try {
    if (window.__ibVal3TabV2Booted) return;
    window.__ibVal3TabV2Booted = true;

    var path = (location.pathname || "/").toLowerCase();
    if (path !== "/" && path !== "/index.html") return;

    var V2 = { subtab: "band", idx: "spx", tf: "5Y", showMa200: true, vbData: null, mktData: null };
    var DEF_BANDS = { spx: [15, 17, 19, 21, 23], ndx: [18, 21, 24, 27, 30] };

    function fmtInt(n) {
      return isFinite(n) ? Math.round(n).toLocaleString("en-US") : "-";
    }

    function addDaysIso(isoStr, days) {
      var dt = new Date(isoStr + "T00:00:00Z");
      if (isNaN(dt.getTime())) return isoStr;
      dt.setUTCDate(dt.getUTCDate() + days);
      return dt.toISOString().slice(0, 10);
    }

    function sliceByYears(rows, tf) {
      if (!rows || !rows.length) return [];
      var yrs = tf === "1Y" ? 1 : tf === "3Y" ? 3 : tf === "10Y" ? 10 : 5;
      var lastTs = Date.parse(rows[rows.length - 1].d);
      if (!isFinite(lastTs)) return rows;
      var cutTs = lastTs - yrs * 365.25 * 86400000;
      var out = rows.filter(function (r) {
        var t = Date.parse(r.d);
        return !isFinite(t) || t >= cutTs;
      });
      return out.length >= 12 ? out : rows.slice(-Math.min(rows.length, 52));
    }

    function buildPackV2(idx) {
      var vb = V2.vbData;
      var mkt = V2.mktData;
      if (vb) {
        var node = idx === "spx" ? (vb.spx || vb.sp500) : (vb.ndx || vb.nasdaq100);
        if (node && Array.isArray(node.series) && node.series.length) {
          var bands = Array.isArray(node.bands) && node.bands.length === 5 ? node.bands.map(Number) : DEF_BANDS[idx];
          var rows = node.series.map(function (r) {
            var c = Number(r.c != null ? r.c : r.close);
            var eps = Number(r.eps_fwd != null ? r.eps_fwd : (r.eps != null ? r.eps : (r.fwd_eps != null ? r.fwd_eps : 0)));
            var pe = Number(r.pe_fwd != null ? r.pe_fwd : (r.pe != null ? r.pe : (r.fpe != null ? r.fpe : (eps > 0 ? c / eps : 0))));
            var m200 = r.m200 != null ? Number(r.m200) : (r.ma200 != null ? Number(r.ma200) : null);
            var bVals = bands.map(function (mult) {
              var k = "b" + mult;
              return r[k] != null && isFinite(Number(r[k])) ? Number(r[k]) : +(eps * mult).toFixed(2);
            });
            return { d: r.d || r.date, c: c, m200: isFinite(m200) ? m200 : null, eps: eps, pe: pe, bVals: bVals };
          });
          var mac = vb.macro || {};
          var lastR = rows[rows.length - 1];
          var fpe = isFinite(Number(node.forward_pe)) ? Number(node.forward_pe) : lastR.pe;
          var avg5y = isFinite(Number(node.pe_5y_avg)) ? Number(node.pe_5y_avg) : (idx === "spx" ? 19.7 : 25.36);
          var avg10y = isFinite(Number(node.pe_10y_avg)) ? Number(node.pe_10y_avg) : (idx === "spx" ? 19.1 : 24.0);
          var pePct10y = isFinite(Number(node.pe_percentile_10y)) ? Number(node.pe_percentile_10y) : null;
          var epsGrowth = isFinite(Number(node.eps_growth_pct)) ? Number(node.eps_growth_pct) : (idx === "spx" ? 16.4 : 16.3);
          var t10 = isFinite(Number(mac.us10y_pct)) ? Number(mac.us10y_pct) : 5.02;
          var tips = isFinite(Number(mac.tips10y_pct)) ? Number(mac.tips10y_pct) : 2.86;
          var cpi = isFinite(Number(mac.cpi_yoy_pct)) ? Number(mac.cpi_yoy_pct) : 3.73;
          var erp = isFinite(Number(node.erp_nominal_pct)) ? Number(node.erp_nominal_pct) : ((100 / fpe) - t10);
          var erpReal = isFinite(Number(node.erp_real_tips_pct)) ? Number(node.erp_real_tips_pct) : ((100 / fpe) - tips);
          var cape = isFinite(Number(mac.shiller_cape)) ? Number(mac.shiller_cape) : 37.88;
          var cape20y = isFinite(Number(mac.shiller_cape_20y_avg)) ? Number(mac.shiller_cape_20y_avg) : 26.56;
          var capeAll = isFinite(Number(mac.shiller_cape_hist_avg)) ? Number(mac.shiller_cape_hist_avg) : 17.51;
          var ecy = isFinite(Number(mac.excess_cape_yield_pct)) ? Number(mac.excess_cape_yield_pct) : ((100 / cape) - tips);
          var buffett = isFinite(Number(mac.buffett_indicator_pct)) ? Number(mac.buffett_indicator_pct) : 221.95;
          var buffettTrend = isFinite(Number(mac.buffett_trend_pct)) ? Number(mac.buffett_trend_pct) : 168.53;
          var rule20 = (idx === "spx" && isFinite(Number(mac.rule_of_20_spx))) ? Number(mac.rule_of_20_spx) : +(fpe + cpi).toFixed(2);
          var peg = isFinite(Number(node.fwd_peg)) ? Number(node.fwd_peg) : (epsGrowth > 0 ? +(fpe / epsGrowth).toFixed(2) : 0);
          var meta = vb.meta || {};
          return {
            asOf: meta.latest_date || lastR.d,
            srcLabel: meta.source_label || ("출처: Yahoo Finance·FRED·Shiller·FactSet (" + lastR.d + ")"),
            bands: bands,
            rows: rows,
            m: {
              fpe: fpe, tpe: Number(node.trailing_pe) || null, impliedEps: Number(node.implied_fwd_eps) || lastR.eps,
              epsGrowth: epsGrowth, avg5y: avg5y, avg10y: avg10y, pePct10y: pePct10y,
              erp: erp, erpReal: erpReal, ecy: ecy, t10: t10, tips: tips,
              cape: cape, capeAll: capeAll, cape20y: cape20y,
              buffett: buffett, buffettTrend: buffettTrend,
              rule20: rule20, cpi: cpi, peg: peg
            }
          };
        }
      }
      var arr = idx === "spx"
        ? (mkt && Array.isArray(mkt.spx_series) && mkt.spx_series.length ? mkt.spx_series : [])
        : (mkt && Array.isArray(mkt.series) && mkt.series.length ? mkt.series : []);
      if (!arr.length) return null;
      var bandsF = DEF_BANDS[idx];
      var t10f = (mkt && mkt.latest && isFinite(Number(mkt.latest.t10))) ? Number(mkt.latest.t10) : 5.02;
      var asOfF = (mkt && mkt.latest && mkt.latest.date) ? mkt.latest.date : "2026-12-23";
      var baseFpe = idx === "spx" ? 18.87 : 25.22;
      var lastC = Number(arr[arr.length - 1].c) || 1;
      var lastEps = lastC / baseFpe;
      var n = arr.length;
      var g = idx === "spx" ? 0.095 : 0.14;
      var rowsF = arr.map(function (pt, i) {
        var c = Number(pt.c);
        var eps = lastEps / Math.pow(1 + g, (n - 1 - i) / 252);
        var pe = eps > 0 ? c / eps : baseFpe;
        return {
          d: pt.d, c: c, m200: Number(pt.m200) || null, eps: eps, pe: pe,
          bVals: bandsF.map(function (mult) { return +(eps * mult).toFixed(2); })
        };
      });
      var cpiF = 3.73;
      return {
        asOf: asOfF,
        srcLabel: "출처: Yahoo Finance·FRED (" + asOfF + ") · market_data.json 폴백",
        bands: bandsF,
        rows: rowsF,
        m: {
          fpe: baseFpe, tpe: null, impliedEps: lastEps, epsGrowth: idx === "spx" ? 16.4 : 16.3,
          avg5y: idx === "spx" ? 19.7 : 25.36, avg10y: idx === "spx" ? 19.1 : 24.0, pePct10y: null,
          erp: (100 / baseFpe) - t10f, erpReal: (100 / baseFpe) - 2.86, ecy: -0.22, t10: t10f, tips: 2.86,
          cape: 37.88, capeAll: 17.51, cape20y: 26.56,
          buffett: 221.95, buffettTrend: 168.53, rule20: +(baseFpe + cpiF).toFixed(1), cpi: cpiF,
          peg: +(baseFpe / (idx === "spx" ? 16.4 : 16.3)).toFixed(2)
        }
      };
    }

    function renderValChartsV2() {
      var pack = buildPackV2(V2.idx);
      if (!pack) return;
      var rows = sliceByYears(pack.rows, V2.tf);
      if (!rows.length) return;
      var m = pack.m;
      var bands = pack.bands;
      var idxName = V2.idx === "spx" ? "S&P 500" : "나스닥100";
      var diff10 = ((m.fpe - m.avg10y) / m.avg10y) * 100;
      var zoneTxt = m.fpe >= bands[4] ? "과거보다 많이 높음" : m.fpe >= bands[3] ? "과거보다 높음" : m.fpe <= bands[1] ? "과거보다 낮음" : "평균 근처";

      var vTxt = document.getElementById("ibvVerdictTxt");
      var vBdg = document.getElementById("ibvVerdictBdg");
      if (vTxt) vTxt.textContent = idxName + " Forward P/E " + m.fpe.toFixed(2) + "x (10Y 평균 " + m.avg10y.toFixed(1) + "x 대비 " + (diff10 >= 0 ? "+" : "") + diff10.toFixed(1) + "%) · 명목 ERP " + (m.erp >= 0 ? "+" : "") + m.erp.toFixed(2) + "%p";
      if (vBdg) vBdg.textContent = idxName + " · " + zoneTxt;

      var a1 = document.getElementById("ibHome") ? null : document.getElementById("a1"); // 홈 v3: index.html이 쓴 값을 그대로 둔다
      if (a1) a1.textContent = idxName + " 기준 " + zoneTxt + " (FPE " + m.fpe.toFixed(2) + "x · ERP " + (m.erp >= 0 ? "+" : "") + m.erp.toFixed(2) + "%p)";
      var erpB = document.getElementById("erpBadge");
      if (erpB) erpB.textContent = idxName + " ERP " + (m.erp >= 0 ? "+" : "") + m.erp.toFixed(2) + "%p";

      var kpiWrap = document.getElementById("ibvKpis");
      if (kpiWrap) {
        var bGap = ((m.buffett - m.buffettTrend) / m.buffettTrend) * 100;
        var pctTxt = m.pePct10y != null ? " · 10Y " + m.pePct10y.toFixed(1) + "%ile" : "";
        kpiWrap.innerHTML =
          '<div class="ibv-kpi"><span class="ibv-kpi-l">1. Forward P/E</span><span class="ibv-kpi-v">' + m.fpe.toFixed(2) + 'x</span><span class="ibv-kpi-s">5Y ' + m.avg5y.toFixed(1) + 'x · 10Y ' + m.avg10y.toFixed(1) + 'x' + pctTxt + '</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">2. 명목 ERP · 실질 ERP</span><span class="ibv-kpi-v">' + (m.erp >= 0 ? '+' : '') + m.erp.toFixed(2) + '%p</span><span class="ibv-kpi-s">실질 ' + (m.erpReal >= 0 ? '+' : '') + m.erpReal.toFixed(2) + '%p · ECY ' + (m.ecy >= 0 ? '+' : '') + m.ecy.toFixed(2) + '%p (10Y ' + m.t10.toFixed(2) + '%)</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">3. Shiller CAPE</span><span class="ibv-kpi-v">' + m.cape.toFixed(2) + 'x</span><span class="ibv-kpi-s">전구간 ' + m.capeAll.toFixed(2) + 'x · 최근20년 ' + m.cape20y.toFixed(2) + 'x</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">4. 버핏지수</span><span class="ibv-kpi-v">' + m.buffett.toFixed(2) + '%</span><span class="ibv-kpi-s">추세선(' + m.buffettTrend.toFixed(1) + '%) 대비 ' + (bGap >= 0 ? '+' : '') + bGap.toFixed(1) + '%</span></div>' +
          '<div class="ibv-kpi"><span class="ibv-kpi-l">5. Rule of 20 · F-PEG</span><span class="ibv-kpi-v">' + m.rule20.toFixed(1) + '</span><span class="ibv-kpi-s">FPE+CPI(' + m.cpi.toFixed(2) + '%) · F-PEG ' + m.peg.toFixed(2) + '</span></div>';
      }

      var srcLine = document.getElementById("ibvSrcLine");
      if (srcLine) srcLine.textContent = pack.srcLabel + " · 향후 12M 밴드는 컨센서스 EPS 성장률(+" + m.epsGrowth.toFixed(1) + "%) 선형 추정";

      if (typeof echarts === "undefined") return;
      var mainEl = document.getElementById("ibvMainChart");
      var subEl = document.getElementById("ibvSubChart");
      if (!mainEl || !subEl || mainEl.offsetWidth === 0) return;

      var isMob = (window.innerWidth || 1024) < 640;
      var histLen = rows.length;
      var lastR = rows[histLen - 1];
      var lastDate = lastR.d;
      var lastEps = m.impliedEps || lastR.eps;
      var fwdWeeks = 52;

      var allDates = rows.map(function (r) { return r.d; });
      var fwdRows = [];
      for (var w = 1; w <= fwdWeeks; w++) {
        var fd = addDaysIso(lastDate, w * 7);
        var fEps = lastEps * (1 + (m.epsGrowth / 100) * (w / 52));
        var fBVals = bands.map(function (mult) { return +(fEps * mult).toFixed(2); });
        allDates.push(fd);
        fwdRows.push({ d: fd, eps: fEps, bVals: fBVals });
      }
      var totalLen = allDates.length;

      // Full band arrays (historical + 12M forward) for ribbons & y-axis bounds
      var fullBands = bands.map(function (_mult, bi) {
        var arrH = rows.map(function (r) { return +r.bVals[bi].toFixed(2); });
        var arrF = fwdRows.map(function (fr) { return +fr.bVals[bi].toFixed(2); });
        return arrH.concat(arrF);
      });

      var yMin = Infinity, yMax = -Infinity;
      for (var bi0 = 0; bi0 < 5; bi0++) {
        for (var k0 = 0; k0 < totalLen; k0++) {
          var v0 = fullBands[bi0][k0];
          if (v0 < yMin) yMin = v0;
          if (v0 > yMax) yMax = v0;
        }
      }
      rows.forEach(function (r) {
        if (r.c < yMin) yMin = r.c;
        if (r.c > yMax) yMax = r.c;
        if (V2.showMa200 && r.m200) {
          if (r.m200 < yMin) yMin = r.m200;
          if (r.m200 > yMax) yMax = r.m200;
        }
      });
      var yPad = (yMax - yMin) * 0.05;
      yMin = Math.max(0, Math.floor((yMin - yPad) / 50) * 50);
      yMax = Math.ceil((yMax + yPad) / 50) * 50;

      var bandColors = ["#34d399", "#38bdf8", "#a78bfa", "#f59e0b", "#f87171"];
      var ribbonFills = [
        "rgba(52,211,153,0.11)",
        "rgba(56,189,248,0.07)",
        "rgba(167,139,250,0.07)",
        "rgba(248,113,113,0.12)"
      ];

      var series = [];
      // 1) Stacked translucent band ribbons (silent, z: 1)
      series.push({
        name: "_ribBase", type: "line", stack: "ibRib", silent: true, showSymbol: false, z: 1,
        lineStyle: { width: 0, opacity: 0 }, areaStyle: { opacity: 0 },
        tooltip: { show: false }, data: fullBands[0]
      });
      for (var ri = 0; ri < 4; ri++) {
        var diffArr = [];
        for (var di = 0; di < totalLen; di++) {
          diffArr.push(+(fullBands[ri + 1][di] - fullBands[ri][di]).toFixed(2));
        }
        series.push({
          name: "_rib" + ri, type: "line", stack: "ibRib", silent: true, showSymbol: false, z: 1,
          lineStyle: { width: 0, opacity: 0 },
          areaStyle: { color: ribbonFills[ri] },
          tooltip: { show: false }, data: diffArr
        });
      }

      // 2) 5 Historical band lines (solid 1.3px) + 5 Forward 12M dashed extensions with direct right endLabel
      bands.forEach(function (mult, bi) {
        var histData = rows.map(function (r) { return +r.bVals[bi].toFixed(2); });
        for (var p = 0; p < fwdWeeks; p++) histData.push(null);

        var fwdData = [];
        for (var q = 0; q < histLen - 1; q++) fwdData.push(null);
        fwdData.push(+lastR.bVals[bi].toFixed(2));
        fwdRows.forEach(function (fr) { fwdData.push(+fr.bVals[bi].toFixed(2)); });

        var curBandVal = lastR.bVals[bi];
        var lblStr = isMob ? (mult + "x") : (mult + "x · " + fmtInt(curBandVal));

        series.push({
          name: mult + "x", type: "line", showSymbol: false, z: 4,
          lineStyle: { width: bi === 2 ? 1.5 : 1.25, type: "solid", color: bandColors[bi], opacity: 0.85 },
          itemStyle: { color: bandColors[bi] },
          data: histData
        });
        series.push({
          name: mult + "x_fwd", type: "line", showSymbol: false, z: 4,
          lineStyle: { width: 1.25, type: "dashed", color: bandColors[bi], opacity: 0.72 },
          itemStyle: { color: bandColors[bi] },
          tooltip: { show: false },
          endLabel: {
            show: true,
            formatter: function () { return lblStr; },
            color: bandColors[bi],
            fontSize: isMob ? 10 : 11,
            fontWeight: 800,
            distance: 5
          },
          data: fwdData
        });
      });

      // 3) 200MA dotted line
      if (V2.showMa200) {
        var maData = rows.map(function (r) { return r.m200 ? +r.m200.toFixed(2) : null; });
        for (var pm = 0; pm < fwdWeeks; pm++) maData.push(null);
        series.push({
          name: "200일선", type: "line", showSymbol: false, z: 9,
          lineStyle: { width: 1.4, color: "#fbbf24", type: "dotted" },
          itemStyle: { color: "#fbbf24" },
          data: maData
        });
      }

      // 4) Index price line (high contrast 2.6px, z: 12) + current pin + 12M Fwd vertical markLine
      var idxData = rows.map(function (r) { return +r.c.toFixed(2); });
      for (var pi = 0; pi < fwdWeeks; pi++) idxData.push(null);
      series.push({
        name: idxName, type: "line", showSymbol: false, z: 12,
        lineStyle: { width: 2.6, color: "#f8fafc" },
        itemStyle: { color: "#f8fafc" },
        markPoint: {
          symbol: "circle", symbolSize: 8,
          itemStyle: { color: "#38bdf8", borderColor: "#f8fafc", borderWidth: 2 },
          label: {
            show: true, position: "top", distance: 6,
            formatter: fmtInt(lastR.c) + " · " + m.fpe.toFixed(1) + "x",
            backgroundColor: "rgba(15,23,42,0.92)", borderColor: "#38bdf8", borderWidth: 1,
            borderRadius: 5, padding: [3, 6], color: "#f8fafc", fontSize: isMob ? 10 : 11, fontWeight: 800
          },
          data: [{ coord: [histLen - 1, +lastR.c.toFixed(2)] }]
        },
        markLine: {
          silent: true, symbol: ["none", "none"],
          lineStyle: { color: "rgba(56,189,248,0.65)", width: 1.3, type: "dashed" },
          label: {
            show: true, position: "insideEndTop",
            formatter: isMob ? "현재→12M" : "현재 (" + lastDate.slice(5) + ") · 12M Fwd 추정 →",
            color: "#7dd3fc", fontSize: 10.5, fontWeight: 800,
            backgroundColor: "rgba(15,23,42,0.85)", padding: [2, 5], borderRadius: 4
          },
          data: [{ xAxis: histLen - 1 }]
        },
        markArea: {
          silent: true,
          itemStyle: { color: "rgba(56,189,248,0.045)" },
          data: [[{ xAxis: histLen - 1 }, { xAxis: totalLen - 1 }]]
        },
        data: idxData
      });

      var legendItems = [idxName].concat(V2.showMa200 ? ["200일선"] : []).concat(bands.map(function (b) { return b + "x"; }));

      var mc = echarts.getInstanceByDom(mainEl) || echarts.init(mainEl);
      mc.setOption({
        backgroundColor: "transparent",
        animationDuration: 350,
        tooltip: {
          trigger: "axis",
          backgroundColor: "#0f172a",
          borderColor: "rgba(56,189,248,0.45)",
          textStyle: { color: "#f1f5f9", fontSize: 12 },
          formatter: function (ps) {
            if (!ps || !ps.length) return "";
            var ix = ps[0].dataIndex;
            if (ix < histLen) {
              var r = rows[ix];
              var g10 = ((r.pe - m.avg10y) / m.avg10y) * 100;
              return "<b>" + r.d + "</b><br/>" +
                idxName + ": <b>" + r.c.toLocaleString("en-US", { maximumFractionDigits: 1 }) + "</b><br/>" +
                "Forward EPS: <b>$" + r.eps.toFixed(2) + "</b><br/>" +
                "Forward P/E: <b>" + r.pe.toFixed(2) + "x</b> (10Y 평균 대비 " + (g10 >= 0 ? "+" : "") + g10.toFixed(1) + "%)<br/>" +
                "<span style='color:#94a3b8'>" + bands[0] + "x " + fmtInt(r.bVals[0]) + " ~ " + bands[4] + "x " + fmtInt(r.bVals[4]) + "</span>";
            } else {
              var fr = fwdRows[ix - histLen];
              if (!fr) return "";
              return "<b>" + fr.d + " (12M Fwd 추정)</b><br/>" +
                "추정 EPS: <b>$" + fr.eps.toFixed(2) + "</b> (+" + m.epsGrowth.toFixed(1) + "%/yr)<br/>" +
                bands.map(function (mult, bi) {
                  return mult + "x: <b>" + fmtInt(fr.bVals[bi]) + "</b>";
                }).join(" · ");
            }
          }
        },
        legend: {
          top: 0, data: legendItems,
          textStyle: { color: "#94a3b8", fontSize: isMob ? 10 : 11 },
          itemWidth: 12, itemHeight: 7
        },
        grid: { left: isMob ? 44 : 54, right: isMob ? 36 : 92, top: 32, bottom: 24 },
        xAxis: {
          type: "category", data: allDates,
          axisLine: { lineStyle: { color: "#334155" } },
          axisLabel: { color: "#94a3b8", fontSize: 10.5 }
        },
        yAxis: {
          type: "value", min: yMin, max: yMax,
          splitLine: { lineStyle: { color: "rgba(148,163,184,0.1)" } },
          axisLabel: { color: "#94a3b8", fontSize: 10.5 }
        },
        series: series
      }, true);

      // Subchart: 12M Forward P/E + 5Y/10Y averages + ±1σ band + current markPoint
      var peDates = rows.map(function (r) { return r.d; });
      var peVals = rows.map(function (r) { return +r.pe.toFixed(2); });
      var peMean = peVals.reduce(function (a, b) { return a + b; }, 0) / peVals.length;
      var peVar = peVals.reduce(function (a, b) { return a + Math.pow(b - peMean, 2); }, 0) / peVals.length;
      var peStd = Math.sqrt(peVar);
      var peLow1 = +(peMean - peStd).toFixed(2);
      var peHigh1 = +(peMean + peStd).toFixed(2);

      var peMin = Math.min.apply(null, peVals.concat([m.avg5y, m.avg10y, peLow1]));
      var peMax = Math.max.apply(null, peVals.concat([m.avg5y, m.avg10y, peHigh1]));
      peMin = Math.max(0, Math.floor(peMin - 1.5));
      peMax = Math.ceil(peMax + 1.5);

      var sc = echarts.getInstanceByDom(subEl) || echarts.init(subEl);
      sc.setOption({
        backgroundColor: "transparent",
        animationDuration: 350,
        tooltip: {
          trigger: "axis", backgroundColor: "#0f172a", borderColor: "rgba(56,189,248,0.4)",
          textStyle: { color: "#f1f5f9", fontSize: 12 },
          valueFormatter: function (v) { return v != null ? Number(v).toFixed(2) + "x" : "-"; }
        },
        legend: { top: 0, textStyle: { color: "#94a3b8", fontSize: isMob ? 10 : 10.5 } },
        grid: { left: isMob ? 44 : 54, right: isMob ? 36 : 92, top: 26, bottom: 20 },
        xAxis: { type: "category", data: peDates, axisLine: { lineStyle: { color: "#334155" } }, axisLabel: { color: "#94a3b8", fontSize: 10 } },
        yAxis: {
          type: "value", min: peMin, max: peMax,
          splitLine: { lineStyle: { color: "rgba(148,163,184,0.1)" } },
          axisLabel: { color: "#94a3b8", fontSize: 10, formatter: "{value}x" }
        },
        series: [
          {
            name: "Forward P/E", type: "line", showSymbol: false, z: 5,
            lineStyle: { width: 2.1, color: "#38bdf8" },
            itemStyle: { color: "#38bdf8" },
            areaStyle: { color: "rgba(56,189,248,0.12)" },
            markPoint: {
              symbol: "circle", symbolSize: 7,
              itemStyle: { color: "#38bdf8", borderColor: "#f8fafc", borderWidth: 1.5 },
              label: {
                show: true, position: "right", distance: 6,
                formatter: m.fpe.toFixed(2) + "x",
                color: "#7dd3fc", fontSize: 10.5, fontWeight: 800
              },
              data: [{ coord: [peVals.length - 1, +m.fpe.toFixed(2)] }]
            },
            markArea: {
              silent: true,
              itemStyle: { color: "rgba(148,163,184,0.09)" },
              label: { show: !isMob, position: "insideRight", formatter: "±1σ (" + peLow1.toFixed(1) + "~" + peHigh1.toFixed(1) + "x)", color: "#94a3b8", fontSize: 9.5 },
              data: [[{ yAxis: peLow1 }, { yAxis: peHigh1 }]]
            },
            data: peVals
          },
          { name: "5Y 평균(" + m.avg5y.toFixed(1) + "x)", type: "line", showSymbol: false, lineStyle: { width: 1.3, type: "dashed", color: "#f59e0b" }, itemStyle: { color: "#f59e0b" }, data: peDates.map(function () { return m.avg5y; }) },
          { name: "10Y 평균(" + m.avg10y.toFixed(1) + "x)", type: "line", showSymbol: false, lineStyle: { width: 1.3, type: "dotted", color: "#34d399" }, itemStyle: { color: "#34d399" }, data: peDates.map(function () { return m.avg10y; }) }
        ]
      }, true);
    }

    function upgradeVal3TabsV2() {
      var root = document.getElementById("ibVal3Root");
      if (!root) return;
      if (root.getAttribute("data-v2") === "1") return;
      root.setAttribute("data-v2", "1");

      // Clone controls to strip v1 listeners cleanly and bind v2 listeners
      root.querySelectorAll(".ibv-tab, [data-vidx], [data-vtf], #ibvMa200Btn").forEach(function (el) {
        var clone = el.cloneNode(true);
        el.parentNode.replaceChild(clone, el);
      });

      root.querySelectorAll(".ibv-tab").forEach(function (b) {
        b.addEventListener("click", function () {
          root.querySelectorAll(".ibv-tab").forEach(function (x) { x.classList.remove("on"); });
          root.querySelectorAll(".ibv-panel").forEach(function (p) { p.classList.remove("on"); });
          b.classList.add("on");
          V2.subtab = b.getAttribute("data-st");
          var panel = document.getElementById("ibvP-" + V2.subtab);
          if (panel) panel.classList.add("on");
          if (V2.subtab === "band") setTimeout(renderValChartsV2, 60);
        });
      });
      root.querySelectorAll("[data-vidx]").forEach(function (b) {
        b.addEventListener("click", function () {
          root.querySelectorAll("[data-vidx]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
          V2.idx = b.getAttribute("data-vidx");
          renderValChartsV2();
        });
      });
      root.querySelectorAll("[data-vtf]").forEach(function (b) {
        b.addEventListener("click", function () {
          root.querySelectorAll("[data-vtf]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
          V2.tf = b.getAttribute("data-vtf");
          renderValChartsV2();
        });
      });
      var maBtn = document.getElementById("ibvMa200Btn");
      if (maBtn) {
        maBtn.addEventListener("click", function () {
          V2.showMa200 = !V2.showMa200;
          maBtn.classList.toggle("on", V2.showMa200);
          maBtn.textContent = V2.showMa200 ? "200일선 ON" : "200일선 OFF";
          renderValChartsV2();
        });
      }

      document.addEventListener("click", function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-tab="macro"], [href="#tab-macro"], button') : null;
        if (t && (t.textContent || "").indexOf("밸류") !== -1) {
          setTimeout(renderValChartsV2, 160);
        }
      }, { passive: true });

      window.addEventListener("resize", function () {
        renderValChartsV2();
      });

      Promise.all([
        fetch("./data/valuation_bands.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
        window.liveMarket ? Promise.resolve(window.liveMarket) : fetch("./data/market_data.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      ]).then(function (res) {
        V2.vbData = res[0];
        V2.mktData = res[1];
        renderValChartsV2();
      });
    }

    function bootV2() {
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (document.getElementById("ibVal3Root")) {
          clearInterval(timer);
          upgradeVal3TabsV2();
        } else if (tries > 40) {
          clearInterval(timer);
        }
      }, 120);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootV2);
    } else {
      bootV2();
    }
  } catch (_e) {}
})();

/* ============================================================================
   IB_MOBILE_TOP8_GAUGE_FIX_261224
   - Mobile (<=768px) Home UI Fix:
     1) 1-row compact header (48px) + all 8 top tabs visible in crisp 4x2 grid
     2) Relocate "재테크 시뮬레이터" h1 + 인기 3종 (#ibHero3Btns) below thermometers & signal chart
     3) Force 1-column full-width radar dial cards (.v9-gauges-3) with zero overlap/clipping
   ============================================================================ */
(function () {
  try {
    var path = (window.location && window.location.pathname ? window.location.pathname : "/").replace(/\/+$/, "") || "/";
    if (path !== "/" && path !== "/index.html") return;

    var STYLE_ID = "ibMobTop8GaugeFixStyle";
    var WRAP_ID = "ibMobPopular3Wrap";

    function ensureStyleAtEnd() {
      var head = document.head || document.getElementsByTagName("head")[0];
      if (!head) return;
      var st = document.getElementById(STYLE_ID);
      if (!st) {
        st = document.createElement("style");
        st.id = STYLE_ID;
        st.textContent = [
          "@media (max-width: 768px) {",
          "  html body header.hdr { padding: 0 !important; }",
          "  html body header.hdr .hdr-top { display: flex !important; align-items: center !important; justify-content: space-between !important; flex-wrap: nowrap !important; height: 48px !important; min-height: 48px !important; padding: 0 10px !important; gap: 6px !important; }",
          "  html body header.hdr .hdr-left, html body header.hdr .brand { min-width: 0 !important; flex: 0 1 auto !important; gap: 6px !important; }",
          "  html body header.hdr .hdr-right { width: auto !important; margin-left: auto !important; flex: 0 0 auto !important; display: flex !important; align-items: center !important; flex-wrap: nowrap !important; gap: 5px !important; }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 4px !important; padding: 5px 8px 7px !important; margin: 0 !important; border-top: 1px solid rgba(148,163,184,0.16) !important; background: transparent !important; overflow: visible !important; max-height: none !important; position: static !important; opacity: 1 !important; visibility: visible !important; }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-item { display: flex !important; width: 100% !important; min-width: 0 !important; position: relative !important; }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 100% !important; min-width: 0 !important; min-height: 31px !important; height: 31px !important; padding: 0 3px !important; font-size: 11px !important; font-weight: 700 !important; letter-spacing: -0.02em !important; border-radius: 8px !important; border: 1px solid rgba(148,163,184,0.22) !important; background: rgba(30,41,59,0.58) !important; color: #cbd5e1 !important; line-height: 1.1 !important; box-shadow: none !important; }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active { background: rgba(16,185,129,0.18) !important; color: #34d399 !important; border-color: rgba(52,211,153,0.48) !important; }",
          "  html[data-theme='light'] body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill, body.light header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill { background: #f1f5f9 !important; color: #334155 !important; border-color: #cbd5e1 !important; }",
          "  html[data-theme='light'] body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active, body.light header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active { background: rgba(16,185,129,0.14) !important; color: #059669 !important; border-color: rgba(16,185,129,0.45) !important; }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill span { display: inline !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill .ico, html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill .caret, html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-dd-menu { display: none !important; }",
          "  html body main.container { padding-top: 6px !important; }",
          "  html body #ibTier1StatusBar { padding: 8px 10px !important; margin: 2px 0 8px !important; gap: 6px !important; }",
          "  html body .v9-gauges-3 { display: grid !important; grid-template-columns: minmax(0, 1fr) !important; gap: 10px !important; padding: 8px !important; margin-top: 4px !important; overflow: visible !important; width: 100% !important; box-sizing: border-box !important; }",
          "  html body .v9-gauges-3 > .v9-card, html body .v9-gauges-3 > .ib-fg-d1-card { display: flex !important; flex-direction: column !important; width: 100% !important; min-width: 0 !important; max-width: 100% !important; padding: 12px 12px 10px !important; overflow: hidden !important; box-sizing: border-box !important; margin: 0 !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-top { display: flex !important; align-items: flex-start !important; justify-content: space-between !important; gap: 8px !important; padding-bottom: 7px !important; margin-bottom: 6px !important; flex-wrap: nowrap !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-top > div { min-width: 0 !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-k { font-size: 10px !important; letter-spacing: 0.04em !important; white-space: nowrap !important; }",
          "  html body .v9-gauges-3 .v9-card-title { font-size: 13.5px !important; line-height: 1.25 !important; white-space: normal !important; word-break: keep-all !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-chg { font-size: 12.5px !important; white-space: nowrap !important; }",
          "  html body .v9-gauges-3 .gauge-wrap { width: 100% !important; display: flex !important; flex-direction: column !important; align-items: center !important; overflow: visible !important; }",
          "  html body .v9-gauges-3 .gauge, html body #gFg, html body #gDd, html body #gTemp { width: min(216px, 100%) !important; height: 110px !important; margin: 0 auto !important; }",
          "  html body .v9-gauges-3 .gauge svg { width: 100% !important; height: 100% !important; display: block !important; }",
          "  html body .v9-gauges-3 .gauge-scale { width: min(230px, 100%) !important; font-size: 10.5px !important; margin: 2px auto 0 !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-readout { padding: 7px 12px !important; margin: 6px auto 8px !important; gap: 10px !important; max-width: 100% !important; }",
          "  html body .v9-gauges-3 .gauge-val { font-size: 26px !important; line-height: 1.1 !important; }",
          "  html body .v9-gauges-3 .ib-gauge-meaning { font-size: 11.5px !important; line-height: 1.4 !important; }",
          "  html body .v9-gauges-3 .v9-card-foot { font-size: 10.5px !important; }",
          "  html body #ibMobPopular3Wrap { margin: 12px 0 14px !important; padding: 12px !important; border-radius: 14px !important; border: 1px solid rgba(148,163,184,0.18) !important; background: rgba(15,23,42,0.45) !important; }",
          "  html[data-theme='light'] body #ibMobPopular3Wrap, body.light #ibMobPopular3Wrap { background: #f8fafc !important; border-color: #e2e8f0 !important; }",
          "  html body #ibMobPopular3Wrap > h1 { font-size: 16px !important; margin: 0 0 8px !important; line-height: 1.3 !important; }",
          "  html body #ibMobPopular3Wrap #ibHero3Btns { margin: 0 !important; gap: 6px !important; }",
          "  html body #ibMobPopular3Wrap #ibHero3Btns a { padding: 9px 12px !important; font-size: 13px !important; }",
          "}"
        ].join("\n");
      }
      head.appendChild(st);
    }

    function syncMobileTop8AndGauges() {
      ensureStyleAtEnd();
      if (document.getElementById("ibHome")) return; // 홈 v3: 제목은 assets/ib_home.js 화면 안에 둔다
      var isMob = window.innerWidth <= 768;
      var gauges = document.querySelector(".v9-gauges-3");
      if (gauges) {
        if (isMob) {
          gauges.style.setProperty("display", "grid", "important");
          gauges.style.setProperty("grid-template-columns", "minmax(0, 1fr)", "important");
        } else {
          gauges.style.removeProperty("display");
          gauges.style.removeProperty("grid-template-columns");
        }
      }

      var main = document.querySelector("main.container");
      if (!main) return;
      var heroBtns = document.getElementById("ibHero3Btns");
      var wrap = document.getElementById(WRAP_ID);
      var heroH1 = (wrap && wrap.querySelector("h1")) || main.querySelector(":scope > h1") || document.querySelector("main.container h1");

      if (isMob) {
        var anchor = document.getElementById("v10SignalCard") || gauges;
        if (!anchor || (!heroBtns && !heroH1)) return;
        if (!wrap) {
          wrap = document.createElement("div");
          wrap.id = WRAP_ID;
        }
        if (heroH1 && heroH1.parentNode !== wrap) {
          wrap.appendChild(heroH1);
        }
        if (heroBtns && heroBtns.parentNode !== wrap) {
          wrap.appendChild(heroBtns);
        }
        if (anchor.parentNode && anchor.nextSibling !== wrap) {
          anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
        }
      } else if (wrap) {
        var tabTemp = document.getElementById("tab-temp");
        var firstChild = tabTemp || main.firstChild;
        if (heroH1) {
          main.insertBefore(heroH1, firstChild);
        }
        if (heroBtns) {
          main.insertBefore(heroBtns, firstChild);
        }
        if (wrap.parentNode) {
          wrap.parentNode.removeChild(wrap);
        }
      }
    }

    function bootMobFix() {
      syncMobileTop8AndGauges();
      setTimeout(syncMobileTop8AndGauges, 300);
      setTimeout(syncMobileTop8AndGauges, 1000);
      setTimeout(syncMobileTop8AndGauges, 2200);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootMobFix);
    } else {
      bootMobFix();
    }
    window.addEventListener("load", bootMobFix);

    var rTimer = null;
    window.addEventListener("resize", function () {
      if (rTimer) clearTimeout(rTimer);
      rTimer = setTimeout(syncMobileTop8AndGauges, 120);
    });
  } catch (_e) {}
})();

/* ============================================================================
   IB_MOBILE_TOP8_GAUGE_TUNE_261224B
   - Fix 1: Restore exact desktop 8-tab colors (var(--pill-bg/bd/fg) & desktop active pill)
   - Fix 2: Enlarge mobile radar dial thermometers (290x152, 38px score, crisp HUD)
   ============================================================================ */
(function () {
  try {
    var path = (window.location && window.location.pathname ? window.location.pathname : "/").replace(/\/+$/, "") || "/";
    if (path !== "/" && path !== "/index.html") return;

    var STYLE_ID = "ibMobTop8GaugeTuneB";

    function applyTuneB() {
      var head = document.head || document.getElementsByTagName("head")[0];
      if (!head) return;
      var st = document.getElementById(STYLE_ID);
      if (!st) {
        st = document.createElement("style");
        st.id = STYLE_ID;
        st.textContent = [
          "@media (max-width: 768px) {",
          "  /* Match exact desktop 8-tab soft-tint & active colors */",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill {",
          "    background: var(--pill-bg) !important;",
          "    border: 1px solid var(--pill-bd) !important;",
          "    color: var(--pill-fg) !important;",
          "    font-size: 10.5px !important;",
          "    padding: 0 2px !important;",
          "  }",
          "  html body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active {",
          "    background: var(--text) !important;",
          "    color: var(--bg) !important;",
          "    border-color: var(--text) !important;",
          "  }",
          "  html.light body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill,",
          "  html[data-theme='light'] body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill,",
          "  body.light header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill {",
          "    background: var(--pill-bg) !important;",
          "    border: 1px solid var(--pill-bd) !important;",
          "    color: #334155 !important;",
          "  }",
          "  html.light body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active,",
          "  html[data-theme='light'] body header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active,",
          "  body.light header.hdr:not(.ib-mob-menu-open) .v9-nav-bar .v9-nav-pill.active {",
          "    background: #0f172a !important;",
          "    color: #ffffff !important;",
          "    border-color: #0f172a !important;",
          "  }",
          "  /* Enlarge mobile 3 thermometers to bold full-size dials */",
          "  html body .v9-gauges-3 { gap: 12px !important; padding: 10px 8px !important; }",
          "  html body .v9-gauges-3 > .v9-card, html body .v9-gauges-3 > .ib-fg-d1-card { padding: 16px 14px 14px !important; }",
          "  html body .v9-gauges-3 .v9-card-title { font-size: 15px !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-k { font-size: 11px !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-chg { font-size: 14px !important; }",
          "  html body .v9-gauges-3 .gauge, html body #gFg, html body #gDd, html body #gTemp {",
          "    width: min(290px, 100%) !important;",
          "    height: 152px !important;",
          "    margin: 4px auto 0 !important;",
          "  }",
          "  html body .v9-gauges-3 .ib-fg-d1-readout {",
          "    padding: 10px 16px !important;",
          "    margin: 10px auto 12px !important;",
          "    gap: 12px !important;",
          "    max-width: 320px !important;",
          "  }",
          "  html body .v9-gauges-3 .gauge-val { font-size: 38px !important; line-height: 1 !important; }",
          "  html body .v9-gauges-3 .gauge-lbl { font-size: 13px !important; }",
          "  html body .v9-gauges-3 .ib-fg-d1-sub { font-size: 12px !important; }",
          "  html body .v9-gauges-3 .ib-gauge-meaning { font-size: 12px !important; }",
          "}"
        ].join("\n");
      }
      head.appendChild(st);
    }

    function bootTuneB() {
      applyTuneB();
      setTimeout(applyTuneB, 350);
      setTimeout(applyTuneB, 1100);
      setTimeout(applyTuneB, 2400);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootTuneB);
    } else {
      bootTuneB();
    }
    window.addEventListener("load", bootTuneB);
  } catch (_e) {}
})();

/* ============================================================================
   IB_MOB_GAUGE_SVG_UNCLAMP_AND_CANDLE_261224
   - Fix 1: Unclamp .v9-gauges-3 svg/canvas (removes legacy max-width:104px / max-height:58px)
            so mobile thermometers render at full 290x152 size
   - Fix 2: Upgrade #v10SignalOverlayChart to Korean red/blue candlesticks
            (양봉 #ef4444 / 음봉 #3b82f6) + slimmer overlay line widths (1.0~1.15px)
   ============================================================================ */
(function () {
  try {
    var path = (window.location && window.location.pathname ? window.location.pathname : "/").replace(/\/+$/, "") || "/";
    if (path !== "/" && path !== "/index.html") return;

    var STYLE_ID = "ibMobGaugeSvgUnclampStyle";

    function ensureSvgUnclampStyle() {
      var head = document.head || document.getElementsByTagName("head")[0];
      if (!head) return;
      var st = document.getElementById(STYLE_ID);
      if (!st) {
        st = document.createElement("style");
        st.id = STYLE_ID;
        st.textContent = [
          "@media (max-width: 768px) {",
          "  html body .v9-gauges-3 svg,",
          "  html body .v9-gauges-3 canvas,",
          "  html body #gFg svg,",
          "  html body #gDd svg,",
          "  html body #gTemp svg {",
          "    max-width: none !important;",
          "    max-height: none !important;",
          "    width: 100% !important;",
          "    height: 100% !important;",
          "  }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-top,",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-k,",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-chg,",
          "  html body .v9-gauges-3 .v9-card-foot {",
          "    display: revert !important;",
          "  }",
          "  html body .v9-gauges-3 .ib-fg-d1-hud-top {",
          "    display: flex !important;",
          "  }",
          "}"
        ].join("\n");
      }
      head.appendChild(st);
    }

    function buildOhlcForDates(dates, fallbackCloses, seriesName) {
      var D = window.liveMarket || window.__ibLastData || null;
      var isSpx = String(seriesName || "").indexOf("S&P") !== -1;
      var rawArr = D ? (isSpx && Array.isArray(D.spx_series) && D.spx_series.length ? D.spx_series : (Array.isArray(D.series) ? D.series : [])) : [];
      var byDate = {};
      for (var i = 0; i < rawArr.length; i++) {
        if (rawArr[i] && rawArr[i].d) byDate[rawArr[i].d] = rawArr[i];
      }
      var out = [];
      var prevC = null;
      for (var k = 0; k < dates.length; k++) {
        var d = dates[k];
        var row = byDate[d];
        var fc = fallbackCloses && fallbackCloses[k] != null ? Number(fallbackCloses[k]) : NaN;
        var c = (row && row.c != null && isFinite(Number(row.c))) ? Number(row.c) : fc;
        if (!isFinite(c)) {
          out.push([null, null, null, null]);
          continue;
        }
        var o = (row && row.o != null && isFinite(Number(row.o))) ? Number(row.o) : (prevC != null ? prevC : c);
        var h = (row && row.h != null && isFinite(Number(row.h))) ? Number(row.h) : Math.max(o, c);
        var l = (row && row.l != null && isFinite(Number(row.l))) ? Number(row.l) : Math.min(o, c);
        if (h < Math.max(o, c)) h = Math.max(o, c);
        if (l > Math.min(o, c)) l = Math.min(o, c);
        out.push([Number(o.toFixed(2)), Number(c.toFixed(2)), Number(l.toFixed(2)), Number(h.toFixed(2))]);
        prevC = c;
      }
      return out;
    }

    function transformSignalOption(opt) {
      if (!opt || !Array.isArray(opt.series) || !opt.series.length) return opt;
      var xAxes = Array.isArray(opt.xAxis) ? opt.xAxis : (opt.xAxis ? [opt.xAxis] : []);
      var dates = xAxes.length && Array.isArray(xAxes[0].data) ? xAxes[0].data : null;

      if (xAxes.length) {
        for (var xi = 0; xi < xAxes.length; xi++) {
          if (xAxes[xi]) xAxes[xi].boundaryGap = true;
        }
      }

      for (var si = 0; si < opt.series.length; si++) {
        var s = opt.series[si];
        if (!s) continue;
        if (si === 0 && dates && (s.type === "line" || s.type === "candlestick")) {
          if (s.type === "line") {
            var ohlc = buildOhlcForDates(dates, s.data, s.name);
            s.type = "candlestick";
            s.data = ohlc;
            delete s.smooth;
            delete s.showSymbol;
            delete s.lineStyle;
            delete s.areaStyle;
          }
          s.itemStyle = {
            color: "#ef4444",
            color0: "#3b82f6",
            borderColor: "#ef4444",
            borderColor0: "#3b82f6",
            borderWidth: 1
          };
          s.barMaxWidth = 8;
          s.barMinWidth = 1.5;
        } else if (s.type === "line") {
          s.lineStyle = s.lineStyle || {};
          var w = Number(s.lineStyle.width || 1.5);
          s.lineStyle.width = w >= 1.8 ? 1.15 : 1.0;
        } else if (s.type === "scatter") {
          if (typeof s.symbolSize === "number") {
            s.symbolSize = s.symbolSize >= 8 ? 7 : 5;
          }
        }
      }
      return opt;
    }

    function patchChartInstance(inst) {
      if (!inst || inst.__ibCandlePatched) return;
      inst.__ibCandlePatched = true;
      var origSetOption = inst.setOption;
      inst.setOption = function (opt, notMerge, lazyUpdate) {
        try {
          transformSignalOption(opt);
        } catch (_e) {}
        return origSetOption.call(this, opt, notMerge, lazyUpdate);
      };
    }

    function hookSignalChart() {
      ensureSvgUnclampStyle();
      if (typeof window.echarts === "undefined") return;
      if (!window.echarts.__ibSignalInitWrapped) {
        window.echarts.__ibSignalInitWrapped = true;
        var origInit = window.echarts.init;
        window.echarts.init = function (dom) {
          var inst = origInit.apply(this, arguments);
          if (dom && dom.id === "v10SignalOverlayChart") {
            patchChartInstance(inst);
          }
          return inst;
        };
      }
      var el = document.getElementById("v10SignalOverlayChart");
      if (el) {
        var existing = window.echarts.getInstanceByDom(el);
        if (existing && !existing.__ibCandlePatched) {
          patchChartInstance(existing);
          if (typeof window.renderV10SignalOverlay === "function") {
            try { window.renderV10SignalOverlay(); } catch (_e) {}
          }
        }
      }
    }

    function bootAll() {
      hookSignalChart();
      setTimeout(hookSignalChart, 400);
      setTimeout(hookSignalChart, 1200);
      setTimeout(hookSignalChart, 2600);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootAll);
    } else {
      bootAll();
    }
    window.addEventListener("load", bootAll);
  } catch (_e) {}
})();

/* ============================================================================
   IB_HOME_CLEANUP_HIDE4_261224
   - Hide 4 redundant blocks on Home (PC & Mobile):
     1) 탐색·저장·체험 도구 (#ibCPlanUtilBar)
     2) 투자 명언 바 (#ibQuoteGameBar)
     3) 핵심 요약·오늘의 시장 판독 (#v9SummaryPanel)
     4) M7 빅테크 바 (#v10M7Bar)
   ============================================================================ */
(function () {
  try {
    var path = (window.location && window.location.pathname ? window.location.pathname : "/").replace(/\/+$/, "") || "/";
    if (path !== "/" && path !== "/index.html") return;

    function injectHide4Style() {
      var head = document.head || document.getElementsByTagName("head")[0];
      if (!head) return;
      var st = document.getElementById("ibHomeHide4Style261224");
      if (!st) {
        st = document.createElement("style");
        st.id = "ibHomeHide4Style261224";
        st.textContent = [
          "html body #ibCPlanUtilBar,",
          "html body .ib-cplan-util-bar,",
          "html body #ibQuoteGameBar,",
          "html body .ib-quote-game-bar,",
          "html body #v9SummaryPanel,",
          "html body .v9-summary-panel,",
          "html body #v10M7Bar,",
          "html body .v10-m7-bar {",
          "  display: none !important;",
          "}"
        ].join("\n");
      }
      head.appendChild(st);
    }

    injectHide4Style();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", injectHide4Style);
    }
    window.addEventListener("load", injectHide4Style);
  } catch (_e) {}
})();

/* ============================================================================
   IB_UNIFIED_TECH_CHART_STYLE_261224
   - Global ECharts style unifier matching #techChart (TradingView/HTS style):
     * Korean Rose-Red (#f43f5e) / Cobalt-Blue (#3b82f6) crisp candlesticks
     * Right-aligned Y-axis (except right-endLabel charts like #ibvMainChart)
     * Subtle horizontal gridlines (rgba(148,163,184,0.09)), compact YY-MM-DD x-axis
     * Sleek line widths (1.15~1.5px; 200MA rose-pink dashed #f472b6)
     * Unified glass slate tooltip & dashed crosshair
   ============================================================================ */
(function () {
  try {
    if (window.__ibUnifiedTechChartStyle) return;
    window.__ibUnifiedTechChartStyle = true;

    var SKIP_IDS = { techChart: 1, subOscChart: 1, vpChart: 1 };

    function isCartesianTimeSeries(opt) {
      if (!opt || !Array.isArray(opt.series) || !opt.series.length) return false;
      var hasLineOrCandle = false;
      for (var i = 0; i < opt.series.length; i++) {
        var s = opt.series[i];
        if (s && (s.type === "line" || s.type === "candlestick")) {
          hasLineOrCandle = true;
          break;
        }
      }
      if (!hasLineOrCandle) return false;
      var xs = Array.isArray(opt.xAxis) ? opt.xAxis : (opt.xAxis ? [opt.xAxis] : []);
      var ys = Array.isArray(opt.yAxis) ? opt.yAxis : (opt.yAxis ? [opt.yAxis] : []);
      if (!xs.length || !ys.length) return false;
      var x0 = xs[0];
      if (!x0 || (x0.type && x0.type !== "category" && x0.type !== "time")) return false;
      return true;
    }

    function applyUnifiedTechStyle(opt, domId) {
      if (!isCartesianTimeSeries(opt)) return opt;
      var isLight = document.documentElement.classList.contains("light") || document.documentElement.getAttribute("data-theme") === "light";
      var txtColor = isLight ? "#475569" : "#94a3b8";
      var splitColor = isLight ? "rgba(15,23,42,0.07)" : "rgba(148,163,184,0.09)";
      var axisLineColor = isLight ? "rgba(15,23,42,0.18)" : "rgba(148,163,184,0.22)";
      var keepLeftY = (domId === "ibvMainChart");

      opt.backgroundColor = "transparent";

      // Tooltip styling
      if (opt.tooltip && typeof opt.tooltip === "object") {
        opt.tooltip.backgroundColor = isLight ? "rgba(255,255,255,0.96)" : "rgba(11,17,32,0.95)";
        opt.tooltip.borderColor = isLight ? "#cbd5e1" : "rgba(148,163,184,0.24)";
        opt.tooltip.borderWidth = 1;
        opt.tooltip.textStyle = Object.assign({ fontSize: 12 }, opt.tooltip.textStyle || {}, {
          color: isLight ? "#0f172a" : "#f1f5f9"
        });
        opt.tooltip.axisPointer = Object.assign({
          type: "line",
          lineStyle: { color: "rgba(148,163,184,0.35)", type: "dashed", width: 1 }
        }, opt.tooltip.axisPointer || {});
      }

      // Legend styling
      if (opt.legend && typeof opt.legend === "object" && !Array.isArray(opt.legend)) {
        opt.legend.textStyle = Object.assign({}, opt.legend.textStyle || {}, {
          color: txtColor,
          fontSize: 11
        });
      }

      // Grid adjustment for right-aligned Y-axis
      if (!keepLeftY && opt.grid) {
        var grids = Array.isArray(opt.grid) ? opt.grid : [opt.grid];
        var isMob = window.innerWidth <= 768;
        for (var gi = 0; gi < grids.length; gi++) {
          var g = grids[gi];
          if (!g) continue;
          if (typeof g.left === "number" && g.left >= 36) g.left = isMob ? 10 : 14;
          if (typeof g.right === "number" && g.right < 44) g.right = isMob ? 46 : 54;
        }
      }

      // X-axis compact YY-MM-DD & subtle ticks
      var xs = Array.isArray(opt.xAxis) ? opt.xAxis : [opt.xAxis];
      for (var xi = 0; xi < xs.length; xi++) {
        var xa = xs[xi];
        if (!xa) continue;
        xa.axisLine = Object.assign({}, xa.axisLine || {}, { show: true, lineStyle: { color: axisLineColor, width: 1 } });
        xa.axisTick = Object.assign({}, xa.axisTick || {}, { show: true, length: 4, lineStyle: { color: axisLineColor } });
        xa.axisLabel = Object.assign({}, xa.axisLabel || {}, { color: txtColor, fontSize: 10.5, hideOverlap: true });
        if (!xa.axisLabel.formatter && Array.isArray(xa.data) && xa.data.length && /^\d{4}-\d{2}-\d{2}$/.test(String(xa.data[0]))) {
          xa.axisLabel.formatter = function (v) {
            var s = String(v || "");
            return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.slice(2) : s;
          };
        }
      }

      // Y-axis right-aligned + faint horizontal gridlines
      var ys = Array.isArray(opt.yAxis) ? opt.yAxis : [opt.yAxis];
      for (var yi = 0; yi < ys.length; yi++) {
        var ya = ys[yi];
        if (!ya) continue;
        if (!keepLeftY && yi < 2) {
          ya.position = "right";
        }
        ya.axisLine = { show: false };
        ya.axisTick = { show: false };
        ya.axisLabel = Object.assign({}, ya.axisLabel || {}, {
          color: (yi === 2 && ya.axisLabel && ya.axisLabel.color) ? ya.axisLabel.color : txtColor,
          fontSize: 10.5
        });
        ya.splitLine = Object.assign({}, ya.splitLine || {}, {
          lineStyle: { color: splitColor, width: 1 }
        });
      }

      // Series styling: rose-red/cobalt-blue candles & sleek lines
      for (var si = 0; si < opt.series.length; si++) {
        var sr = opt.series[si];
        if (!sr) continue;
        var nm = String(sr.name || "");
        if (sr.type === "candlestick") {
          sr.itemStyle = {
            color: "#f43f5e",
            color0: "#3b82f6",
            borderColor: "#f43f5e",
            borderColor0: "#3b82f6",
            borderWidth: 1
          };
          sr.barMaxWidth = 6;
          sr.barMinWidth = 1.5;
        } else if (sr.type === "line") {
          sr.lineStyle = sr.lineStyle || {};
          if (nm.indexOf("200일선") !== -1 || nm.indexOf("200MA") !== -1) {
            sr.lineStyle.color = "#f472b6";
            sr.lineStyle.type = "dashed";
            sr.lineStyle.width = 1.3;
            sr.itemStyle = Object.assign({}, sr.itemStyle || {}, { color: "#f472b6" });
          } else {
            var curW = Number(sr.lineStyle.width || 1.4);
            if (curW > 1.8) sr.lineStyle.width = 1.6;
            else if (curW > 1.4) sr.lineStyle.width = 1.3;
          }
        }
      }

      return opt;
    }

    function wrapInstance(inst, dom) {
      if (!inst || inst.__ibUnifiedStyled) return;
      var domId = dom && dom.id ? dom.id : "";
      if (SKIP_IDS[domId]) return;
      inst.__ibUnifiedStyled = true;
      var origSetOption = inst.setOption;
      inst.setOption = function (opt, notMerge, lazyUpdate) {
        try {
          applyUnifiedTechStyle(opt, domId);
        } catch (_e) {}
        return origSetOption.call(this, opt, notMerge, lazyUpdate);
      };
    }

    function installGlobalHook() {
      if (typeof window.echarts === "undefined") return;
      if (!window.echarts.__ibUnifiedInitWrapped) {
        window.echarts.__ibUnifiedInitWrapped = true;
        var origInit = window.echarts.init;
        window.echarts.init = function (dom) {
          var inst = origInit.apply(this, arguments);
          wrapInstance(inst, dom);
          return inst;
        };
      }
      // Patch any already-mounted ECharts instances on the page
      var nodes = document.querySelectorAll("[_echarts_instance_]");
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el || SKIP_IDS[el.id]) continue;
        var inst = window.echarts.getInstanceByDom(el);
        if (inst && !inst.__ibUnifiedStyled) {
          wrapInstance(inst, el);
          try {
            var curOpt = inst.getOption();
            if (curOpt) inst.setOption(curOpt, true);
          } catch (_e) {}
        }
      }
    }

    function bootUnified() {
      installGlobalHook();
      setTimeout(installGlobalHook, 450);
      setTimeout(installGlobalHook, 1400);
      setTimeout(installGlobalHook, 2800);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootUnified);
    } else {
      bootUnified();
    }
    window.addEventListener("load", bootUnified);
  } catch (_e) {}
})();

// ================= IB_BLOG_EDITORIAL_POLISH_261224 =================
// 1) 블로그 최신글 제목에서 '재테크베이비' 제거 + 네이버 블로그 썸네일 멀티 프록시(wsrv.nl -> weserv -> direct) 복구
// 2) 하단 '미국증시 온도계 & 도구 허브 활용 해설' 텍스트 압축 + 핵심 볼드 강조로 가독성 개선
// 3) 모바일(<640px) PER 밴드 차트 상단 범례·우측 라벨 겹침 미세 보정
(function () {
  'use strict';
  if (window.__IB_BLOG_EDITORIAL_POLISH_261224) return;
  window.__IB_BLOG_EDITORIAL_POLISH_261224 = true;

  var p = (window.location && window.location.pathname ? window.location.pathname : '/').toLowerCase();
  var isHome = (p === '/' || p === '/index.html' || p.endsWith('/index.html'));

  function isNaverThumb(url) {
    return /(?:pstatic\.net|blogfiles\.naver\.net|postfiles\.naver\.net)/i.test(String(url || ''));
  }

  function buildThumbCandidates(rawUrl) {
    var u = String(rawUrl || '').trim();
    if (!u) return [];
    if (/^\/\//.test(u)) u = 'https:' + u;
    else if (/^http:\/\//i.test(u)) u = u.replace(/^http:\/\//i, 'https://');

    var list = [];
    if (isNaverThumb(u)) {
      var noQuery = u.split('?')[0];
      var w800 = noQuery + '?type=w800';
      // 1) Cloudflare wsrv.nl 프록시 (원본 URL — 네이버 리퍼러/핫링크 차단 우회)
      list.push('https://wsrv.nl/?url=' + encodeURIComponent(u) + '&w=640&q=85&output=webp');
      // 2) wsrv.nl + 고화질 w800 파라미터
      if (w800 !== u) {
        list.push('https://wsrv.nl/?url=' + encodeURIComponent(w800) + '&w=640&q=85&output=webp');
      }
      // 3) wsrv.nl + 쿼리 제거 원본
      if (noQuery !== u) {
        list.push('https://wsrv.nl/?url=' + encodeURIComponent(noQuery) + '&w=640&q=85&output=webp');
      }
      // 4) images.weserv.nl 백업
      list.push('https://images.weserv.nl/?url=' + encodeURIComponent(u.replace(/^https?:\/\//i, '')) + '&w=640&output=webp');
      // 5) 직접 로드 (no-referrer)
      list.push(u);
    } else {
      list.push(u);
    }
    return list;
  }

  // 1) 전역 썸네일 URL 정규화 & 멀티 폴백 교체
  window.__ibNormThumbUrl = function (rawUrl) {
    var cands = buildThumbCandidates(rawUrl);
    return cands.length ? cands[0] : '';
  };

  window.__ibThumbFallback = function (imgEl, cat, title, acc) {
    try {
      if (!imgEl || !imgEl.parentNode) return;
      var orig = imgEl.getAttribute('data-orig-raw') || imgEl.getAttribute('data-orig-src') || imgEl.src || '';
      // wsrv.nl로 이미 변환된 data-orig-src에서 원본 URL 추출
      var m = orig.match(/[?&]url=([^&]+)/i);
      if (m && m[1]) {
        try { orig = decodeURIComponent(m[1]); } catch (_e) {}
      }
      var cands = buildThumbCandidates(orig);
      var idx = parseInt(imgEl.getAttribute('data-ib-try') || '0', 10) + 1;
      if (idx < cands.length) {
        imgEl.setAttribute('data-ib-try', String(idx));
        imgEl.setAttribute('referrerpolicy', 'no-referrer');
        imgEl.src = cands[idx];
        return;
      }
      // 모든 후보 실패 시에만 깔끔한 다크 카드 폴백
      var a = acc || '#38bdf8';
      var box = document.createElement('div');
      box.style.cssText = 'height:100%;width:100%;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at 85% 15%,' + a + '33,transparent 55%),linear-gradient(145deg,#131d31,#0a101d);box-sizing:border-box;';
      box.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:10px;font-weight:800;color:' + a + ';background:' + a + '1f;border:1px solid ' + a + '44;padding:2px 7px;border-radius:999px;">' + (cat || '미국주식') + '</span>' +
          '<span style="font-size:10px;font-weight:700;color:#64748b;">NAVER BLOG</span>' +
        '</div>' +
        '<div style="font-size:12.5px;font-weight:800;line-height:1.38;color:#e2e8f0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">' + (title || '') + '</div>';
      imgEl.parentNode.replaceChild(box, imgEl);
    } catch (_e) {}
  };

  function injectPolishCss() {
    if (document.getElementById('IB_BLOG_EDITORIAL_POLISH_CSS_261224')) return;
    var st = document.createElement('style');
    st.id = 'IB_BLOG_EDITORIAL_POLISH_CSS_261224';
    st.textContent = [
      '#v9BlogGrid .v9-blog-thumb { position: relative; overflow: hidden; background: #0c1424; aspect-ratio: 16 / 9; }',
      '#v9BlogGrid .v9-blog-thumb img { width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important; }',
      '.ib-editorial-guide .ib-ed-list { list-style: none; padding: 0; margin: 0 0 14px; display: flex; flex-direction: column; gap: 10px; }',
      '.ib-editorial-guide .ib-ed-list li { margin: 0; padding: 11px 13px; border-radius: 11px; background: rgba(15, 23, 42, 0.55); border: 1px solid rgba(148, 163, 184, 0.16); color: #cbd5e1; font-size: 13.5px; line-height: 1.68; }',
      '.ib-editorial-guide strong { color: #f8fafc; font-weight: 800; }',
      '.ib-editorial-guide .ib-ed-note { margin: 0 0 14px; font-size: 12px; color: #94a3b8; line-height: 1.55; }',
      'html.light .ib-editorial-guide .ib-ed-list li, html[data-theme="light"] .ib-editorial-guide .ib-ed-list li { background: rgba(241, 245, 249, 0.85); border-color: rgba(148, 163, 184, 0.28); color: #334155; }',
      'html.light .ib-editorial-guide strong, html[data-theme="light"] .ib-editorial-guide strong { color: #0f172a; }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function cleanBrandWords() {
    try {
      // 1) '재테크베이비 블로그 최신글' -> '블로그 최신글'
      var titles = document.querySelectorAll('.v9-creator-grid .v9-feed-title span');
      for (var i = 0; i < titles.length; i++) {
        var txt = (titles[i].textContent || '').trim();
        if (txt.indexOf('재테크베이비') !== -1) {
          titles[i].textContent = txt.replace(/재테크베이비\s*/g, '').trim();
        }
      }
      // 2) 쇼츠 폴백 배너 내 '재테크베이비 ' 제거
      var shortsEl = document.getElementById('v9ShortsGrid');
      if (shortsEl) {
        var divs = shortsEl.querySelectorAll('div');
        for (var j = 0; j < divs.length; j++) {
          if (divs[j].children.length === 0 && (divs[j].textContent || '').indexOf('재테크베이비') !== -1) {
            divs[j].textContent = divs[j].textContent.replace(/재테크베이비\s*/g, '').trim();
          }
        }
      }
    } catch (_e) {}
  }

  var _blogThumbPatched = false;
  function upgradeBlogThumbsFromFeed() {
    var bg = document.getElementById('v9BlogGrid');
    if (!bg) return;
    // 이미 정상 로드된 img가 1개 이상 있으면 패스
    var okImgs = bg.querySelectorAll('img');
    var allLoaded = okImgs.length > 0;
    for (var k = 0; k < okImgs.length; k++) {
      if (!okImgs[k].complete || okImgs[k].naturalWidth === 0) {
        allLoaded = false;
        break;
      }
    }
    if (allLoaded && _blogThumbPatched) return;

    fetch('./data/content_feed.json?t=' + Math.floor(Date.now() / 60000))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (feed) {
        if (!feed || !Array.isArray(feed.blogs) || !feed.blogs.length) return;
        var grid = document.getElementById('v9BlogGrid');
        if (!grid) return;
        var accents = ['#22c55e', '#60a5fa', '#a78bfa', '#f59e0b'];
        _blogThumbPatched = true;
        grid.innerHTML = feed.blogs.slice(0, 4).map(function (b, i) {
          var acc = accents[i % 4];
          var rawThumb = String(b.thumb || '').trim();
          var cands = buildThumbCandidates(rawThumb);
          var firstSrc = cands.length ? cands[0] : '';
          var safeAlt = String(b.title || '').replace(/"/g, '&quot;');
          var safeCat = String(b.cat || '미국주식').replace(/'/g, '');
          var safeTtlJs = String(b.title || '').replace(/['"\\]/g, '');
          var safeRawAttr = rawThumb.replace(/"/g, '&quot;');
          var thumbHtml = firstSrc
            ? '<img src="' + firstSrc + '" data-orig-raw="' + safeRawAttr + '" data-ib-try="0" alt="' + safeAlt + '" loading="lazy" referrerpolicy="no-referrer" onerror="window.__ibThumbFallback && window.__ibThumbFallback(this,\'' + safeCat + '\',\'' + safeTtlJs + '\',\'' + acc + '\')" />'
            : '<div style="height:100%;width:100%;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at 85% 15%,' + acc + '33,transparent 55%),linear-gradient(145deg,#131d31,#0a101d);box-sizing:border-box;"><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:10px;font-weight:800;color:' + acc + ';background:' + acc + '1f;border:1px solid ' + acc + '44;padding:2px 7px;border-radius:999px;">' + (b.cat || '미국주식') + '</span><span style="font-size:10px;font-weight:700;color:#64748b;">NAVER BLOG</span></div><div style="font-size:12.5px;font-weight:800;line-height:1.38;color:#e2e8f0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">' + (b.title || '') + '</div></div>';
          return '<a class="v9-blog-card" href="' + b.url + '" target="_blank" rel="noopener">' +
            '<div class="v9-blog-thumb">' + thumbHtml + '</div>' +
            '<div class="v9-blog-body"><div class="v9-blog-meta"><span class="v9-blog-cat">' + (b.cat || '미국주식') + '</span><span>' + (b.date || '') + '</span></div><div class="v9-blog-ttl">' + (b.title || '') + '</div></div>' +
          '</a>';
        }).join('');
      })
      .catch(function () {});
  }

  function polishEditorialGuide() {
    try {
      var sec = document.querySelector('section.ib-editorial-guide');
      if (!sec || sec.getAttribute('data-ib-polished') === '1') return;
      sec.setAttribute('data-ib-polished', '1');

      // 상단 배지 및 제목 유지·정돈
      var h2 = sec.querySelector('h2');
      if (h2 && h2.textContent.indexOf('미국증시 온도계') !== -1) {
        h2.textContent = '미국증시 온도계 & 도구 허브 활용법';
      }

      // 긴 3개 문단(<p>)을 핵심 3줄 카드 + 볼드 강조로 압축 교체
      var ps = sec.querySelectorAll(':scope > p');
      if (ps.length >= 2) {
        var ul = document.createElement('ul');
        ul.className = 'ib-ed-list';
        ul.innerHTML =
          '<li><strong>1. 시장 위치 먼저 확인</strong> — 나스닥100·S&amp;P500의 <strong>200일선 이격도 · VIX · 공포탐욕지수</strong>를 한 화면에서 점검해, 뉴스나 감정 대신 <strong>객관적 수치</strong>로 과열·조정 구간을 판단합니다.</li>' +
          '<li><strong>2. 내 계좌 숫자로 바로 시뮬레이션</strong> — 지수 확인 직후 <strong>환율 · 해외주식 양도세(250만 원 공제) · ISA/연금저축 · ETF 보수</strong> 계산기로 세후 실수령액을 비교할 수 있습니다.</li>' +
          '<li><strong>3. 로그인 없음 · 100% 브라우저 계산</strong> — 입력한 금액과 수익 데이터는 <strong>외부 서버에 저장·전송되지 않으며</strong>, 모든 연산은 내 기기 브라우저 안에서만 실행됩니다.</li>';

        var note = document.createElement('p');
        note.className = 'ib-ed-note';
        note.innerHTML = '※ 본 사이트의 지표와 계산 결과는 <strong>정보 제공·학습 목적</strong>이며 투자·세무 자문이 아닙니다. 실제 매매·신고 전 증권사 및 국세청 기준을 함께 확인하세요.';

        ps[0].parentNode.insertBefore(ul, ps[0]);
        ps[0].parentNode.insertBefore(note, ps[0]);
        for (var i = 0; i < ps.length; i++) {
          ps[i].remove();
        }
      }

      // FAQ 답변도 간결하게 볼드 강조
      var dets = sec.querySelectorAll('details');
      if (dets.length >= 3) {
        var d0 = dets[0].querySelector('div');
        var d1 = dets[1].querySelector('div');
        var d2 = dets[2].querySelector('div');
        if (d0) d0.innerHTML = '나스닥100·S&amp;P500의 <strong>200일선 이격도</strong>, <strong>변동성(VIX)</strong>, <strong>공포·탐욕 지수</strong> 등 장기 추세와 단기 심리를 함께 보여주는 공개 시장 지표를 기준으로 산출합니다.';
        if (d1) d1.innerHTML = '<strong>아니요.</strong> 모든 계산기는 <strong>사용자 브라우저 내부</strong>에서만 동작하며, 입력한 금액·수익·연봉은 외부 서버로 전송되거나 저장되지 않습니다.';
        if (d2) d2.innerHTML = '홈에서 <strong>미국증시 온도·200일선 이격도</strong>를 확인한 뒤, <strong>환율 → 해외주식 양도세 → ETF 보수·배당</strong> 계산기 순으로 점검하는 것을 권장합니다.';
      }
    } catch (_e) {}
  }

  function fixMobileValBandSpacing() {
    try {
      if ((window.innerWidth || 1024) >= 640 || typeof window.echarts === 'undefined') return;
      var mainEl = document.getElementById('ibvMainChart');
      if (mainEl) {
        var ins1 = window.echarts.getInstanceByDom(mainEl);
        if (ins1) ins1.setOption({ grid: { top: 58, right: 44 } }, false);
      }
      var peEl = document.getElementById('ibvPeChart');
      if (peEl) {
        var ins2 = window.echarts.getInstanceByDom(peEl);
        if (ins2) ins2.setOption({ grid: { top: 54, right: 56 } }, false);
      }
    } catch (_e) {}
  }

  function runAll() {
    injectPolishCss();
    if (isHome) {
      cleanBrandWords();
      polishEditorialGuide();
      upgradeBlogThumbsFromFeed();
      setTimeout(cleanBrandWords, 500);
      setTimeout(upgradeBlogThumbsFromFeed, 1200);
      setTimeout(fixMobileValBandSpacing, 800);
      setTimeout(fixMobileValBandSpacing, 2000);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAll);
  } else {
    runAll();
  }
  window.addEventListener('load', function () {
    setTimeout(runAll, 300);
  });
})();


/* === IB_QA_P0P1_AND_MOB_VALBAND_FIX_261224 === */
(function () {
  if (window.__IB_QA_P0P1_FIX_261224__) return;
  window.__IB_QA_P0P1_FIX_261224__ = true;

  // 1) P1-3: 404 JSON fetch 경로 자동 교정 (/market_data.json -> /data/market_data.json, strategy_backtest.json -> gauge_backtest.json)
  if (typeof window.fetch === "function" && !window.__IB_FETCH_404_GUARD_261224__) {
    window.__IB_FETCH_404_GUARD_261224__ = true;
    var _origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        if (typeof input === "string") {
          if (input === "/market_data.json" || input.indexOf("/market_data.json?") === 0) {
            input = "/data" + input;
          } else if (/^https?:\/\/[^/]+\/market_data\.json(\?|$)/.test(input)) {
            input = input.replace(/\/market_data\.json(\?|$)/, "/data/market_data.json$1");
          }
          if (input.indexOf("strategy_backtest.json") !== -1) {
            input = input.replace("strategy_backtest.json", "gauge_backtest.json");
          }
        } else if (input && typeof input.url === "string") {
          var u = input.url;
          var nu = u;
          if (/^https?:\/\/[^/]+\/market_data\.json(\?|$)/.test(nu)) {
            nu = nu.replace(/\/market_data\.json(\?|$)/, "/data/market_data.json$1");
          }
          if (nu.indexOf("strategy_backtest.json") !== -1) {
            nu = nu.replace("strategy_backtest.json", "gauge_backtest.json");
          }
          if (nu !== u && typeof Request === "function") {
            input = new Request(nu, input);
          }
        }
      } catch (_e) {}
      return _origFetch(input, init);
    };
  }

  // 2) P1-1: renderRecentBar it.date 미존재 시 TypeError 방어 (동기 선행 정제)
  (function sanitizeRecentToolsStorage() {
    try {
      var raw = localStorage.getItem("ib_recent_tools_v1");
      if (!raw) return;
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return;
      var changed = false;
      var clean = [];
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i];
        if (!it || typeof it !== "object") {
          changed = true;
          continue;
        }
        if (typeof it.date !== "string") {
          it.date = it.date ? String(it.date) : "";
          changed = true;
        }
        clean.push(it);
      }
      if (changed) {
        localStorage.setItem("ib_recent_tools_v1", JSON.stringify(clean));
      }
    } catch (_e) {}
  })();

  // 3) P0-2: NEXT_TOOL_MAP 6개 페이지(slug/reason 키 불일치) undefined & 404 href 교정
  var FIX_NEXT_MAP = {
    "portfolio-builder": {
      path: "/tax-account-order/",
      title: "계좌별 절세 배치 계산기",
      desc: "만든 자산배분 조합을 연금·ISA·직투 중 어디에 담을지 바로 확인해 보세요."
    },
    "guru-portfolio": {
      path: "/portfolio-backtest/",
      title: "포트폴리오 A vs B 백테스트",
      desc: "거장 모델과 내 조합의 수익률·MDD를 직접 대결시켜 보세요."
    },
    "crash-test": {
      path: "/nasdaq-backtest/",
      title: "나스닥 과거 백테스트",
      desc: "실제 나스닥 하락장 분할매수 성과를 데이터로 검증해 보세요."
    },
    "dividend-calendar": {
      path: "/dividend-calc/schd/",
      title: "SCHD 10년 월배당 계산기",
      desc: "대표 배당성장 ETF의 10년 뒤 복리 월배당 흐름도 확인해 보세요."
    },
    "net-worth-rank": {
      path: "/retirement-drawdown/",
      title: "은퇴 후 자산 인출 시뮬레이터",
      desc: "FIRE 달성 이후 100세까지 자산이 고갈되지 않는지 점검해 보세요."
    },
    "if-bought-stock": {
      path: "/subscription-leak/",
      title: "구독료·고정비 누수 진단기",
      desc: "매달 새는 고정비를 투자로 돌렸을 때 10년 뒤 자산 격차를 확인해 보세요."
    }
  };

  function repairNextToolCard() {
    try {
      var card = document.getElementById("ibNextToolCard");
      if (!card) return;
      var slug = (location.pathname || "/").replace(/^\/+|\/+$/g, "");
      var fix = FIX_NEXT_MAP[slug];
      var link = document.getElementById("ibNextToolLink") || card.querySelector("a");
      if (fix) {
        if (link) {
          var curHref = link.getAttribute("href") || "";
          if (curHref === "undefined" || curHref === "" || curHref !== fix.path) {
            link.setAttribute("href", fix.path);
          }
          if (!link.dataset.ibNextPatched) {
            link.dataset.ibNextPatched = "1";
            link.addEventListener("click", function () {
              try {
                if (typeof window.ibTrackEvent === "function") {
                  window.ibTrackEvent("next_tool_click", {
                    source_slug: "/" + slug + "/",
                    target_slug: fix.path,
                    target_title: fix.title
                  });
                }
              } catch (_e) {}
            }, true);
          }
        }
        var nodes = card.querySelectorAll("div, p, span");
        for (var i = 0; i < nodes.length; i++) {
          var txt = (nodes[i].textContent || "").trim();
          if (txt === "undefined" && nodes[i].children.length === 0) {
            nodes[i].textContent = fix.desc;
          }
        }
      } else {
        if (link && (link.getAttribute("href") === "undefined" || link.getAttribute("href") === "/undefined")) {
          link.setAttribute("href", "/");
        }
        var allNodes = card.querySelectorAll("div, p, span");
        for (var j = 0; j < allNodes.length; j++) {
          if ((allNodes[j].textContent || "").trim() === "undefined" && allNodes[j].children.length === 0) {
            allNodes[j].textContent = "";
          }
        }
      }
    } catch (_e) {}
  }

  // 4) 모바일 PER 밴드 차트 3곳 미세 교정 (#ibvMainChart, #ibvSubChart)
  function patchMobilePerBandCharts() {
    try {
      if ((window.innerWidth || 1024) >= 640 || typeof window.echarts === "undefined") return false;
      var ok = false;
      var mainEl = document.getElementById("ibvMainChart");
      if (mainEl) {
        var mChart = window.echarts.getInstanceByDom(mainEl);
        if (mChart && typeof mChart.getOption === "function") {
          var opt = mChart.getOption();
          var patchObj = { grid: { top: 58, right: 44 } };
          if (opt && Array.isArray(opt.series)) {
            var sPatch = [];
            for (var i = 0; i < opt.series.length; i++) {
              var sr = opt.series[i];
              if (sr && sr.markLine && sr.markLine.label) {
                sPatch.push({
                  name: sr.name,
                  markLine: {
                    label: {
                      position: "insideStartBottom",
                      distance: 4
                    }
                  }
                });
              }
            }
            if (sPatch.length) patchObj.series = sPatch;
          }
          mChart.setOption(patchObj, false);
          ok = true;
        }
      }
      var subEl = document.getElementById("ibvSubChart");
      if (subEl) {
        var sChart = window.echarts.getInstanceByDom(subEl);
        if (sChart) {
          sChart.setOption({ grid: { top: 52, right: 58 } }, false);
          ok = true;
        }
      }
      return ok;
    } catch (_e) {
      return false;
    }
  }

  function schedulePerBandPatch() {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      var done = patchMobilePerBandCharts();
      if ((done && tries >= 3) || tries >= 20) {
        clearInterval(timer);
      }
    }, 300);
  }

  function bootQaFix() {
    repairNextToolCard();
    setTimeout(repairNextToolCard, 150);
    setTimeout(repairNextToolCard, 600);
    schedulePerBandPatch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootQaFix);
  } else {
    bootQaFix();
  }

  window.addEventListener("load", function () {
    repairNextToolCard();
    setTimeout(patchMobilePerBandCharts, 250);
    setTimeout(patchMobilePerBandCharts, 900);
  });

  window.addEventListener("resize", function () {
    setTimeout(patchMobilePerBandCharts, 180);
  });

  document.addEventListener("click", function (ev) {
    try {
      var t = ev.target && ev.target.closest ? ev.target.closest("[data-vidx], [data-vtf], #ibvMa200Btn, [data-tab], .tab-btn") : null;
      if (t) {
        setTimeout(patchMobilePerBandCharts, 180);
        setTimeout(patchMobilePerBandCharts, 550);
      }
    } catch (_e) {}
  });
})();


// ================= IB_GAME_TAB_POLISH_261225 =================
// 투자 게임 탭·전체 대시보드·드롭다운에서 버전 표기 및 AAA 문구 제거 + 16:9 썸네일 적용 + 1줄 요약 적용
(function () {
  'use strict';
  if (window.__IB_GAME_TAB_POLISH_261225) return;
  window.__IB_GAME_TAB_POLISH_261225 = true;

  var GAME_META = {
    'wall-st-chess': {
      thumb: './assets/thumb_wall_st_chess.png',
      badge: '🔥 대표작 · 오토배틀러',
      hot: true,
      title: '월가 체스 (WALL ST. CHESS)',
      desc: '빅테크를 진화시켜 금융위기 보스를 깨는 미국주식 오토배틀러',
      cta: '▶ 월가 체스 바로 플레이 →'
    },
    'wall-st-dungeon': {
      thumb: './assets/thumb_wall_st_dungeon.png',
      badge: '🔥 인기 · 로그라이크 RPG',
      hot: true,
      title: '월가 던전 (WALL ST. DUNGEON)',
      desc: '포트폴리오 덱빌딩·유물로 하락장을 돌파하는 투자 RPG',
      cta: '▶ 월가 던전 바로 플레이 →'
    },
    'wall-st-backpack': {
      thumb: './assets/thumb_wall_st_backpack.png',
      badge: '🔥 신작 · 인벤토리 배틀러',
      hot: true,
      title: '월가 백팩 배틀 (WALL ST. BACKPACK)',
      desc: '종목·ETF를 가방에 배치하고 인접 시너지로 승부하는 배틀러',
      cta: '▶ 백팩 배틀 바로 플레이 →'
    },
    'wall-st-tactics': {
      thumb: './assets/thumb_wall_st_tactics.png',
      badge: '🔥 신작 · 턴제 전술 SRPG',
      hot: true,
      title: '월가 택틱스 (WALL ST. TACTICS)',
      desc: '시장 위기 예고를 읽고 지형·넉백으로 막아내는 턴제 전략 게임',
      cta: '▶ 월가 택틱스 바로 플레이 →'
    },
    'nasdaq-game': {
      thumb: './assets/thumb_nasdaq_game.png',
      badge: '미니게임 · 적중률',
      hot: false,
      title: '나스닥 예측 게임 & 멘탈 진단',
      desc: '나스닥 방향 예측 투표와 60초 투자 멘탈 진단 미니게임',
      cta: '▶ 미니게임 바로 시작 →'
    }
  };

  function getGameKey(href) {
    var h = String(href || '').toLowerCase();
    if (h.indexOf('wall-st-chess') !== -1) return 'wall-st-chess';
    if (h.indexOf('wall-st-dungeon') !== -1) return 'wall-st-dungeon';
    if (h.indexOf('wall-st-backpack') !== -1) return 'wall-st-backpack';
    if (h.indexOf('wall-st-tactics') !== -1) return 'wall-st-tactics';
    if (h.indexOf('nasdaq-game') !== -1) return 'nasdaq-game';
    return null;
  }

  function injectGamePolishCss() {
    if (document.getElementById('IB_GAME_TAB_POLISH_CSS_261225')) return;
    var st = document.createElement('style');
    st.id = 'IB_GAME_TAB_POLISH_CSS_261225';
    st.textContent = [
      '#tab-hub-game .ib-game-card { padding: 0 !important; overflow: hidden !important; gap: 0 !important; }',
      '#tab-hub-game .ib-game-thumb-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; overflow: hidden; background: #0b121c; border-bottom: 1px solid rgba(75, 181, 168, 0.24); }',
      '#tab-hub-game .ib-game-thumb-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .25s ease; }',
      '#tab-hub-game .ib-game-card:hover .ib-game-thumb-img { transform: scale(1.03); }',
      '#tab-hub-game .ib-game-thumb-badge { position: absolute; top: 10px; left: 10px; z-index: 2; padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 800; background: rgba(11, 18, 28, 0.84); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); border: 1px solid rgba(75, 181, 168, 0.45); color: #6ee7d8; }',
      '#tab-hub-game .ib-game-thumb-badge.is-hot { border-color: rgba(232, 184, 109, 0.62); color: #f6d08a; }',
      '#tab-hub-game .ib-game-card-body { padding: 14px 16px 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; flex: 1; }',
      '#tab-hub-game .ib-game-card .v103-tool-title { font-size: 17px !important; line-height: 1.3 !important; margin: 0 0 5px !important; }',
      '#tab-hub-game .ib-game-card .v103-tool-desc { font-size: 13px !important; line-height: 1.4 !important; margin: 0 !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }',
      'html.light #tab-hub-game .ib-game-thumb-wrap { border-bottom-color: rgba(30, 138, 125, 0.22); }',
      '@media (max-width: 600px) { #tab-hub-game .ib-game-card-body { padding: 13px 14px 15px; } #tab-hub-game .ib-game-card .v103-tool-title { font-size: 16px !important; } }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function polishGameTab() {
    var pane = document.getElementById('tab-hub-game');
    if (pane) {
      var sub = pane.querySelector('.v103-hub-sub');
      if (sub) {
        sub.textContent = '설치·결제 없이 브라우저에서 바로 즐기는 미국주식 투자 게임 3종입니다.';
      }
      var cards = pane.querySelectorAll('a.ib-game-card');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var key = getGameKey(card.getAttribute('href'));
        if (!key || !GAME_META[key]) continue;
        if (card.getAttribute('data-ib-game-thumb-v1') === '1') continue;
        card.setAttribute('data-ib-game-thumb-v1', '1');
        var m = GAME_META[key];
        card.innerHTML =
          '<div class="ib-game-thumb-wrap">' +
            '<img class="ib-game-thumb-img" src="' + m.thumb + '" alt="' + m.title + '" loading="lazy" decoding="async" />' +
            '<span class="ib-game-thumb-badge' + (m.hot ? ' is-hot' : '') + '">' + m.badge + '</span>' +
          '</div>' +
          '<div class="ib-game-card-body">' +
            '<div>' +
              '<h3 class="v103-tool-title">' + m.title + '</h3>' +
              '<p class="v103-tool-desc" title="' + m.desc + '">' + m.desc + '</p>' +
            '</div>' +
            '<div class="ib-game-cta">' + m.cta + '</div>' +
          '</div>';
      }
    }

    // 전체 시뮬레이터 대시보드(#tab-hub-budget) 내 게임 카드도 버전/AAA 제거 + 1줄 요약 통일
    var budgetCards = document.querySelectorAll('#tab-hub-budget a.v103-tool-card');
    for (var j = 0; j < budgetCards.length; j++) {
      var bc = budgetCards[j];
      var bKey = getGameKey(bc.getAttribute('href'));
      if (!bKey || !GAME_META[bKey]) continue;
      var bm = GAME_META[bKey];
      var bTag = bc.querySelector('.v103-tool-tag');
      var bTitle = bc.querySelector('.v103-tool-title');
      var bDesc = bc.querySelector('.v103-tool-desc');
      if (bTag) bTag.textContent = bm.badge;
      if (bTitle) bTitle.textContent = bm.title;
      if (bDesc) bDesc.textContent = bm.desc;
    }

    // 상단 드롭다운 메뉴(.v9-dd-menu)에서도 v19 / v5.0 / AAA 제거
    var ddLinks = document.querySelectorAll('.v9-dd-menu a[href*="wall-st-"]');
    for (var k = 0; k < ddLinks.length; k++) {
      var sp = ddLinks[k].querySelector('span');
      if (!sp) continue;
      var txt = sp.textContent || '';
      if (/\bv\d+(?:\.\d+)*\b|AAA/i.test(txt)) {
        sp.textContent = txt.replace(/\s*\bv\d+(?:\.\d+)*\b/gi, '').replace(/\s*\bAAA\b/gi, '').replace(/\s{2,}/g, ' ').trim();
      }
    }
  }

  function runGamePolish() {
    try {
      injectGamePolishCss();
      polishGameTab();
    } catch (_e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runGamePolish);
  } else {
    runGamePolish();
  }
  window.addEventListener('load', function () {
    runGamePolish();
    setTimeout(runGamePolish, 250);
    setTimeout(runGamePolish, 800);
    setTimeout(runGamePolish, 1600);
  });
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('[data-v9tab="tab-hub-game"]')) {
      setTimeout(runGamePolish, 30);
    }
  });
})();


// ================= IB_TOSS_CLEAN_LINE_CHART_261225 =================
// 토스 클린 라인 전역 스타일 (얇은 선 굵기 + 나스닥100/S&P500 주인공 라인 명확 강조)
// - 메인 지수(나스닥100·S&P500): 얇고 선명한 스카이블루(#38bdf8) 1.45px 스무스 라인 + 은은한 그라데이션 에어리어 + 현재가 끝점 핀/배지
// - 보조 오버레이(200일선·120일선·슈퍼트렌드): 0.9~1.0px 저채도 슬림 라인으로 배경화해 본선(나스닥) 가독성 극대화
// - 하단 5지표 온도/공탐: 1.15px 클린 스카이 곡선 + 소프트 에어리어
(function () {
  'use strict';
  if (window.__IB_TOSS_CLEAN_LINE_CHART_261225) return;
  window.__IB_TOSS_CLEAN_LINE_CHART_261225 = true;

  var SKIP_CANDLE_TO_LINE = { techChart: 1, subOscChart: 1, vpChart: 1 };

  function injectTossChartCss() {
    if (document.getElementById('IB_TOSS_CLEAN_LINE_CSS_261225')) return;
    var st = document.createElement('style');
    st.id = 'IB_TOSS_CLEAN_LINE_CSS_261225';
    st.textContent = [
      '.ib-toss-legend-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:2px 0 6px;padding:6px 10px;border-radius:10px;background:rgba(15,23,42,.55);border:1px solid rgba(56,189,248,.18);font-size:12px;font-variant-numeric:tabular-nums}',
      'html.light .ib-toss-legend-bar,html[data-theme="light"] .ib-toss-legend-bar{background:#f8fafc;border-color:#cbd5e1}',
      '.ib-toss-main-key{display:inline-flex;align-items:center;gap:7px;font-weight:800;color:#e0f2fe}',
      'html.light .ib-toss-main-key,html[data-theme="light"] .ib-toss-main-key{color:#0369a1}',
      '.ib-toss-main-line{width:18px;height:2.5px;border-radius:999px;background:#38bdf8;display:inline-block;box-shadow:0 0 8px rgba(56,189,248,.55)}',
      'html.light .ib-toss-main-line,html[data-theme="light"] .ib-toss-main-line{background:#0284c7;box-shadow:none}',
      '.ib-toss-sub-keys{display:inline-flex;align-items:center;gap:12px;flex-wrap:wrap;color:#94a3b8;font-size:11.5px;font-weight:600}',
      '.ib-toss-sub-item{display:inline-flex;align-items:center;gap:5px}',
      '.ib-toss-dash{width:14px;height:0;border-top:1.5px dashed rgba(226,232,240,.55);display:inline-block}',
      'html.light .ib-toss-dash,html[data-theme="light"] .ib-toss-dash{border-top-color:#64748b}',
      '.ib-toss-thin-mint{width:14px;height:1.5px;background:rgba(52,211,153,.7);display:inline-block;border-radius:2px}',
      '.ib-toss-thin-purple{width:14px;height:1.5px;background:rgba(96,165,250,.85);display:inline-block;border-radius:2px}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function ensureSignalLegendBar(dom, indexName, lastVal) {
    if (!dom || dom.id !== 'v10SignalOverlayChart' || !dom.parentNode) return;
    var bar = document.getElementById('ibTossSignalLegendBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ibTossSignalLegendBar';
      bar.className = 'ib-toss-legend-bar';
      dom.parentNode.insertBefore(bar, dom);
    }
    var valTxt = (lastVal != null && isFinite(lastVal)) ? (' ' + Number(lastVal).toLocaleString('ko-KR', { maximumFractionDigits: 2 })) : '';
    bar.innerHTML =
      '<span class="ib-toss-main-key"><span class="ib-toss-main-line"></span><span>' + indexName + ' (메인 지수' + valTxt + ')</span></span>' +
      '<span class="ib-toss-sub-keys">' +
        '<span class="ib-toss-sub-item"><span class="ib-toss-dash"></span>200일선</span>' +
        '<span class="ib-toss-sub-item"><span class="ib-toss-thin-mint"></span>슈퍼트렌드</span>' +
        '<span class="ib-toss-sub-item"><span class="ib-toss-thin-purple"></span>하단 5지표 온도</span>' +
      '</span>';
  }

  function isCartesianTimeSeries(opt) {
    if (!opt || !Array.isArray(opt.series) || !opt.series.length) return false;
    var hasMain = false;
    for (var i = 0; i < opt.series.length; i++) {
      var s = opt.series[i];
      if (s && (s.type === 'line' || s.type === 'candlestick')) {
        hasMain = true;
        break;
      }
    }
    if (!hasMain) return false;
    var xs = Array.isArray(opt.xAxis) ? opt.xAxis : (opt.xAxis ? [opt.xAxis] : []);
    var ys = Array.isArray(opt.yAxis) ? opt.yAxis : (opt.yAxis ? [opt.yAxis] : []);
    if (!xs.length || !ys.length) return false;
    var x0 = xs[0];
    if (!x0 || (x0.type && x0.type !== 'category' && x0.type !== 'time')) return false;
    return true;
  }

  function extractCloseValue(pt) {
    if (pt == null) return null;
    if (Array.isArray(pt)) {
      // ECharts candlestick [open, close, low, high] -> index 1 is close
      var v = pt.length >= 2 ? Number(pt[1]) : Number(pt[0]);
      return isFinite(v) ? v : null;
    }
    if (typeof pt === 'object' && pt.value != null) {
      return extractCloseValue(pt.value);
    }
    var n = Number(pt);
    return isFinite(n) ? n : null;
  }

  function applyTossCleanLine(opt, dom) {
    if (!isCartesianTimeSeries(opt)) return opt;
    var domId = dom && dom.id ? dom.id : '';
    var isLight = document.documentElement.classList.contains('light') || document.documentElement.getAttribute('data-theme') === 'light';
    var isMob = window.innerWidth <= 768;
    var keepLeftY = (domId === 'ibvMainChart');

    var txtColor = isLight ? '#475569' : '#94a3b8';
    var splitColor = isLight ? 'rgba(15,23,42,0.06)' : 'rgba(148,163,184,0.07)';
    var axisLineColor = isLight ? 'rgba(15,23,42,0.14)' : 'rgba(148,163,184,0.18)';
    var mainColor = isLight ? '#0284c7' : '#38bdf8';
    var areaTop = isLight ? 'rgba(2,132,199,0.16)' : 'rgba(56,189,248,0.20)';
    var areaBot = isLight ? 'rgba(2,132,199,0.01)' : 'rgba(56,189,248,0.01)';
    var ma200Color = isLight ? 'rgba(100,116,139,0.58)' : 'rgba(226,232,240,0.48)';

    opt.backgroundColor = 'transparent';

    if (opt.tooltip && typeof opt.tooltip === 'object') {
      opt.tooltip.backgroundColor = isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)';
      opt.tooltip.borderColor = isLight ? '#cbd5e1' : 'rgba(56,189,248,0.28)';
      opt.tooltip.borderWidth = 1;
      opt.tooltip.textStyle = Object.assign({ fontSize: 12 }, opt.tooltip.textStyle || {}, {
        color: isLight ? '#0f172a' : '#f8fafc'
      });
      opt.tooltip.axisPointer = Object.assign({
        type: 'line',
        lineStyle: { color: isLight ? 'rgba(2,132,199,0.35)' : 'rgba(56,189,248,0.38)', type: 'dashed', width: 1 }
      }, opt.tooltip.axisPointer || {});
    }

    if (!keepLeftY && opt.grid) {
      var grids = Array.isArray(opt.grid) ? opt.grid : [opt.grid];
      for (var gi = 0; gi < grids.length; gi++) {
        var g = grids[gi];
        if (!g) continue;
        if (typeof g.left === 'number' && g.left >= 30) g.left = isMob ? 10 : 14;
        if (typeof g.right === 'number' && g.right < 56) g.right = isMob ? 54 : 64;
      }
    }

    var xs = Array.isArray(opt.xAxis) ? opt.xAxis : [opt.xAxis];
    for (var xi = 0; xi < xs.length; xi++) {
      var xa = xs[xi];
      if (!xa) continue;
      xa.boundaryGap = false;
      xa.axisLine = Object.assign({}, xa.axisLine || {}, { show: true, lineStyle: { color: axisLineColor, width: 1 } });
      xa.axisTick = Object.assign({}, xa.axisTick || {}, { show: false });
      xa.axisLabel = Object.assign({}, xa.axisLabel || {}, { color: txtColor, fontSize: 10.5, hideOverlap: true });
      if (!xa.axisLabel.formatter && Array.isArray(xa.data) && xa.data.length && /^\d{4}-\d{2}-\d{2}$/.test(String(xa.data[0]))) {
        xa.axisLabel.formatter = function (v) {
          var s = String(v || '');
          return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.slice(2) : s;
        };
      }
    }

    var ys = Array.isArray(opt.yAxis) ? opt.yAxis : [opt.yAxis];
    for (var yi = 0; yi < ys.length; yi++) {
      var ya = ys[yi];
      if (!ya) continue;
      if (!keepLeftY && yi < 2) ya.position = 'right';
      ya.axisLine = { show: false };
      ya.axisTick = { show: false };
      ya.axisLabel = Object.assign({}, ya.axisLabel || {}, {
        color: (yi === 2 && ya.axisLabel && ya.axisLabel.color) ? ya.axisLabel.color : txtColor,
        fontSize: 10.5
      });
      ya.splitLine = Object.assign({}, ya.splitLine || {}, {
        lineStyle: { color: splitColor, width: 1 }
      });
    }

    var isSignalChart = (domId === 'v10SignalOverlayChart');
    var detectedIndexName = '나스닥100';
    var detectedLastVal = null;

    for (var si = 0; si < opt.series.length; si++) {
      var sr = opt.series[si];
      if (!sr) continue;
      var nm = String(sr.name || '');

      // 1) Main price series (series[0] on signal chart or any candlestick unless skipped)
      if (si === 0 && !SKIP_CANDLE_TO_LINE[domId] && (sr.type === 'candlestick' || (isSignalChart && sr.type === 'line'))) {
        var closes = Array.isArray(sr.data) ? sr.data.map(extractCloseValue) : [];
        if (nm.indexOf('S&P') !== -1 || nm.indexOf('SPX') !== -1) detectedIndexName = 'S&P 500';
        else if (nm.indexOf('나스닥') !== -1 || nm.indexOf('NDX') !== -1) detectedIndexName = '나스닥100';

        var lastIdx = -1;
        for (var ci = closes.length - 1; ci >= 0; ci--) {
          if (closes[ci] != null && isFinite(closes[ci])) {
            lastIdx = ci;
            detectedLastVal = closes[ci];
            break;
          }
        }

        sr.type = 'line';
        sr.name = detectedIndexName;
        sr.data = closes;
        sr.smooth = 0.22;
        sr.showSymbol = false;
        sr.z = 6;
        sr.itemStyle = { color: mainColor };
        sr.lineStyle = {
          color: mainColor,
          width: isMob ? 1.35 : 1.5,
          cap: 'round',
          join: 'round'
        };
        sr.areaStyle = {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: areaTop },
              { offset: 1, color: areaBot }
            ]
          }
        };
        delete sr.barMaxWidth;
        delete sr.barMinWidth;

        // Highlight latest Nasdaq/S&P point + subtle dashed current-price line
        if (lastIdx >= 0 && detectedLastVal != null) {
          var fmtLast = Number(detectedLastVal).toLocaleString('ko-KR', { maximumFractionDigits: 0 });
          sr.markPoint = {
            symbol: 'circle',
            symbolSize: 8,
            silent: true,
            z: 10,
            itemStyle: {
              color: mainColor,
              borderColor: isLight ? '#ffffff' : '#0f172a',
              borderWidth: 2
            },
            label: {
              show: true,
              position: 'top',
              distance: 8,
              formatter: detectedIndexName + ' ' + fmtLast,
              backgroundColor: isLight ? '#0284c7' : '#38bdf8',
              color: isLight ? '#ffffff' : '#082f49',
              fontSize: 10.5,
              fontWeight: 800,
              padding: [3, 7],
              borderRadius: 999
            },
            data: [{ coord: [lastIdx, detectedLastVal] }]
          };
          sr.markLine = Object.assign({}, sr.markLine || {}, {
            silent: true,
            symbol: ['none', 'none'],
            lineStyle: { color: isLight ? 'rgba(2,132,199,0.28)' : 'rgba(56,189,248,0.32)', type: 'dashed', width: 1 },
            label: { show: false },
            data: [{ yAxis: detectedLastVal }]
          });
        }
        continue;
      }

      // 2) Secondary lines: ultra-thin & calm so main index line stands out unmistakably
      if (sr.type === 'line') {
        sr.lineStyle = sr.lineStyle || {};
        if (nm.indexOf('200일선') !== -1 || nm.indexOf('200MA') !== -1) {
          sr.lineStyle.color = ma200Color;
          sr.lineStyle.type = 'dashed';
          sr.lineStyle.width = 1.0;
          sr.itemStyle = Object.assign({}, sr.itemStyle || {}, { color: ma200Color });
          sr.z = 2;
        } else if (nm.indexOf('120일선') !== -1 || nm.indexOf('120MA') !== -1 || nm.indexOf('50일선') !== -1) {
          sr.lineStyle.width = 0.9;
          sr.lineStyle.opacity = 0.6;
          sr.z = 2;
        } else if (nm.indexOf('슈퍼트렌드') !== -1 || nm.indexOf('SuperTrend') !== -1) {
          sr.lineStyle.width = 0.95;
          sr.lineStyle.opacity = 0.68;
          sr.z = 2;
        } else if (sr.yAxisIndex === 1 || nm.indexOf('온도') !== -1 || nm.indexOf('공탐') !== -1 || nm.indexOf('5지표') !== -1 || nm.indexOf('낙폭') !== -1) {
          sr.smooth = 0.25;
          sr.lineStyle.width = 1.15;
          sr.lineStyle.color = sr.lineStyle.color || (isLight ? '#2563eb' : '#60a5fa');
          if (!sr.areaStyle && (nm.indexOf('온도') !== -1 || nm.indexOf('5지표') !== -1)) {
            sr.areaStyle = { color: isLight ? 'rgba(37,99,235,0.10)' : 'rgba(56,189,248,0.12)' };
          }
          sr.z = 3;
        } else {
          var w = Number(sr.lineStyle.width || 1.4);
          sr.lineStyle.width = Math.min(w, 1.35);
        }
      } else if (sr.type === 'scatter') {
        if (typeof sr.symbolSize === 'number') {
          sr.symbolSize = Math.min(sr.symbolSize, 5.5);
        }
      }
    }

    if (isSignalChart) {
      ensureSignalLegendBar(dom, detectedIndexName, detectedLastVal);
    }

    return opt;
  }

  function wrapTossInstance(inst, dom) {
    if (!inst || inst.__ibTossCleanWrapped) return;
    inst.__ibTossCleanWrapped = true;
    var proto = Object.getPrototypeOf(inst);
    var nativeSetOption = (proto && typeof proto.setOption === 'function') ? proto.setOption : inst.setOption;
    inst.setOption = function (opt, notMerge, lazyUpdate) {
      try {
        applyTossCleanLine(opt, dom);
      } catch (_e) {}
      return nativeSetOption.call(this, opt, notMerge, lazyUpdate);
    };
  }

  function installTossChartHook() {
    injectTossChartCss();
    if (typeof window.echarts === 'undefined') return;
    if (!window.echarts.__ibTossInitWrapped) {
      window.echarts.__ibTossInitWrapped = true;
      var prevInit = window.echarts.init;
      window.echarts.init = function (dom) {
        var inst = prevInit.apply(this, arguments);
        wrapTossInstance(inst, dom);
        return inst;
      };
    }

    var nodes = document.querySelectorAll('[_echarts_instance_]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el) continue;
      var inst = window.echarts.getInstanceByDom(el);
      if (inst && !inst.__ibTossCleanWrapped) {
        wrapTossInstance(inst, el);
        try {
          var curOpt = inst.getOption();
          if (curOpt) inst.setOption(curOpt, true);
        } catch (_e) {}
      }
    }
  }

  function bootToss() {
    installTossChartHook();
    setTimeout(installTossChartHook, 350);
    setTimeout(installTossChartHook, 1100);
    setTimeout(installTossChartHook, 2400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootToss);
  } else {
    bootToss();
  }
  window.addEventListener('load', bootToss);
})();


/* ============================================================================
 * IB_HOME_V11_OVERHAUL_261225
 * 홈(#tab-temp) 초간결화 + v11 2단 구조 온도계 전면 개편 (2026-12-25)
 * 1) 홈 최상단 불필요 영역(H1·3버튼·요약바) 삭제 -> 3대 게이지 첫 화면 즉시 노출
 * 2) 3대 게이지 정리(공탐 1Y 삭제, 낙폭 1M 삭제) + 종합온도 v11 2단 온도계 교체
 * 3) 오버레이 차트: 중복 요약바 삭제, v11 5구간 성적표 교체, 3Y·v11온도계 ON·슈퍼트렌드 OFF, callouts_3y 배지
 * 4) 백테스트: 존버 vs 200일선 vs v11 온도계 vs 공탐 4종 비교 (5Y/10Y/36Y 전환)
 * 5) 하단 섹션 타 탭 이동: 추세·매물대/캘린더/3M MDD -> #tab-macro, ETF·FAQ -> #tab-strategy
 * ============================================================================ */
(function () {
  'use strict';

  var pathname = (window.location && window.location.pathname) || '/';
  var isHome = pathname === '/' || pathname === '/index.html' || /\/index\.html$/.test(pathname) && pathname.split('/').filter(Boolean).length <= 1;
  if (!isHome) return;
  if (window.__IB_HOME_V11_OVERHAUL_261225__) return;
  window.__IB_HOME_V11_OVERHAUL_261225__ = true;

  // 1) CSS 주입: 홈 최상단 삭제 + 중복 요약바 삭제 + #tab-temp 3블록 초간결화 + v11 스타일
  function injectV11Styles() {
    if (document.getElementById('ib-home-v11-style')) return;
    var st = document.createElement('style');
    st.id = 'ib-home-v11-style';
    st.textContent = [
      /* 1. 홈 최상단 불필요 영역 삭제 */
      'main.container > h1, #ibHero3Btns, #ibMobPopular3Wrap, #ibTier1StatusBar { display: none !important; }',
      /* 3. 오버레이 차트 위 중복 요약바 삭제 */
      '#v10SigVerdict { display: none !important; }',
      /* 5. 홈(#tab-temp) 비핵심 하단 블록 숨김 (3개 핵심 블록만 유지) */
      '#tab-temp #ibTier4MiniSimCard, #tab-temp #ibCPlanQuickGrid, #tab-temp .ib-wsc-hero, #tab-temp .v9-sec-row, #tab-temp #v9LiveGrid, #tab-temp .v9-creator-grid { display: none !important; }',
      /* 3대 게이지 상단 여백 최소화 */
      '#tab-temp .v9-gauges-3 { margin-top: 6px !important; }',
      /* v11 5구간 성적표 UI */
      '.ib-v11-z5-head { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:10px; }',
      '.ib-v11-z5-title { font-size:13px; font-weight:700; color:#e2e8f0; }',
      '.ib-v11-z5-action { font-size:12px; font-weight:600; color:#38bdf8; background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.3); padding:3px 10px; border-radius:999px; }',
      '.ib-v11-z5-chips { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }',
      '.ib-v11-z5-btn { background:rgba(15,23,42,0.7); border:1px solid rgba(148,163,184,0.22); color:#cbd5e1; font-size:12px; font-weight:600; padding:6px 11px; border-radius:999px; cursor:pointer; transition:all .15s; white-space:nowrap; }',
      '.ib-v11-z5-btn:hover { border-color:rgba(56,189,248,0.55); color:#f8fafc; }',
      '.ib-v11-z5-btn.is-active { background:rgba(56,189,248,0.18); border-color:#38bdf8; color:#f8fafc; box-shadow:0 0 0 1px rgba(56,189,248,0.35); }',
      '.ib-v11-z5-btn .z-now { display:inline-block; width:6px; height:6px; border-radius:50%; background:#22c55e; margin-right:5px; vertical-align:middle; }',
      '.ib-v11-z5-stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }',
      '.ib-v11-z5-box { background:rgba(15,23,42,0.58); border:1px solid rgba(148,163,184,0.16); border-radius:10px; padding:10px 12px; }',
      '.ib-v11-z5-box .k { font-size:11px; color:#94a3b8; margin-bottom:4px; }',
      '.ib-v11-z5-box .v { font-size:16px; font-weight:800; color:#22c55e; line-height:1.25; }',
      '.ib-v11-z5-box .s { font-size:11px; color:#cbd5e1; margin-top:3px; line-height:1.35; }',
      /* v11 4대 전략 백테스트 UI */
      '.ib-v11-bt-bar { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin:8px 0 12px; }',
      '.ib-v11-bt-tabs { display:inline-flex; gap:4px; background:rgba(15,23,42,0.7); border:1px solid rgba(148,163,184,0.2); border-radius:9px; padding:3px; }',
      '.ib-v11-bt-tab { background:transparent; border:0; color:#94a3b8; font-size:12px; font-weight:700; padding:5px 11px; border-radius:6px; cursor:pointer; }',
      '.ib-v11-bt-tab.is-active { background:#0284c7; color:#ffffff; }',
      '.ib-v11-bt-meta { font-size:11.5px; color:#94a3b8; }',
      '.ib-v11-bt-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; margin-bottom:14px; }',
      '.ib-v11-bt-card { background:rgba(15,23,42,0.68); border:1px solid rgba(148,163,184,0.2); border-top:3px solid #64748b; border-radius:12px; padding:12px 13px; display:flex; flex-direction:column; gap:4px; }',
      '.ib-v11-bt-card.is-winner { border-color:rgba(34,197,94,0.55); border-top:3px solid #22c55e; background:linear-gradient(180deg,rgba(34,197,94,0.10),rgba(15,23,42,0.78)); }',
      '.ib-v11-bt-card .nm { font-size:12px; font-weight:700; color:#e2e8f0; display:flex; align-items:center; justify-content:space-between; gap:4px; }',
      '.ib-v11-bt-card .badge-win { font-size:10px; font-weight:800; color:#052e16; background:#4ade80; padding:1px 6px; border-radius:999px; }',
      '.ib-v11-bt-card .cagr { font-size:20px; font-weight:800; color:#f8fafc; letter-spacing:-0.02em; }',
      '.ib-v11-bt-card.is-winner .cagr { color:#4ade80; }',
      '.ib-v11-bt-card .sub { font-size:11.5px; color:#cbd5e1; line-height:1.4; }',
      '.ib-v11-bt-card .mdd { color:#f87171; font-weight:700; }',
      '.ib-v11-bt-card .eq { color:#38bdf8; font-weight:700; }',
      '.ib-v11-bt-card .note { font-size:10.5px; color:#94a3b8; margin-top:2px; }',
      /* 라이트 모드 대응 */
      'body.light-mode .ib-v11-z5-title, body.light-mode .ib-v11-bt-card .nm, body.light-mode .ib-v11-bt-card .cagr { color:#0f172a; }',
      'body.light-mode .ib-v11-z5-box, body.light-mode .ib-v11-bt-card { background:#f8fafc; border-color:#cbd5e1; }',
      'body.light-mode .ib-v11-z5-btn { background:#ffffff; color:#334155; border-color:#cbd5e1; }',
      'body.light-mode .ib-v11-z5-btn.is-active { background:#e0f2fe; color:#0369a1; border-color:#0284c7; }',
      'body.light-mode .ib-v11-z5-box .s, body.light-mode .ib-v11-bt-card .sub { color:#334155; }',
      'body.light-mode .ib-v11-bt-tabs { background:#f1f5f9; border-color:#cbd5e1; }',
      /* 모바일 360px 대응 */
      '@media (max-width: 768px) {',
      '  .ib-v11-z5-stats { grid-template-columns:1fr; }',
      '  .ib-v11-bt-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }',
      '  .ib-v11-bt-card { padding:10px; }',
      '  .ib-v11-bt-card .cagr { font-size:17px; }',
      '}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // 상태 관리
  var STATE = {
    v11: null,
    mkt: null,
    idx: 'ndx',          // 기본 나스닥100
    range: 756,          // 기본 3Y
    selectedZoneId: null,
    btPeriod: 'y5',      // 기본 5년
    ov: {
      zone: true,
      markers: true,
      ma200: true,
      temp: true,        // v11 온도계 기본 ON
      fg: false,
      dd: false,
      ma120: false,
      supertrend: false  // 슈퍼트렌드 피벗 기본 OFF
    },
    movedTabs: false
  };

  function safeNum(v, fb) {
    var n = Number(v);
    return isFinite(n) ? n : (fb !== undefined ? fb : 0);
  }

  function fmtPct(v, showPlus) {
    if (v === null || v === undefined || !isFinite(Number(v))) return '-';
    var n = Number(v);
    return (showPlus && n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  function fmtKrwFromEq(eq) {
    var n = safeNum(eq, 0);
    if (n <= 0) return '-';
    var man = n * 10; // base 100 = 1,000만 원
    if (man >= 10000) return (man / 10000).toFixed(2) + '억 원';
    return Math.round(man).toLocaleString('ko-KR') + '만 원';
  }

  function tempColor(t) {
    if (t < 25) return '#22c55e';
    if (t < 40) return '#38bdf8';
    if (t < 60) return '#94a3b8';
    if (t < 75) return '#f59e0b';
    return '#ef4444';
  }

  function axisTag(val) {
    var v = safeNum(val, 50);
    if (v < 25) return { txt: '극공포', col: '#22c55e' };
    if (v < 40) return { txt: '냉각', col: '#38bdf8' };
    if (v < 60) return { txt: '중립', col: '#94a3b8' };
    if (v < 75) return { txt: '낙관', col: '#f59e0b' };
    return { txt: '과열', col: '#ef4444' };
  }

  function zoneIdForTemp(t) {
    if (t < 25) return 'z0_25';
    if (t < 40) return 'z25_40';
    if (t < 60) return 'z40_60';
    if (t < 75) return 'z60_75';
    return 'z75_100';
  }

  function zoneRangeById(id) {
    if (id === 'z0_25') return [0, 25];
    if (id === 'z25_40') return [25, 40];
    if (id === 'z40_60') return [40, 60];
    if (id === 'z60_75') return [60, 75];
    if (id === 'z75_100') return [75, 100.1];
    return null;
  }

  // 2-A) 공탐 1Y 행 삭제 & 낙폭 1달 지수 변화 행 삭제
  function pruneGaugeRows() {
    var fgBox = document.getElementById('gFgChips');
    if (fgBox) {
      var fgRows = fgBox.querySelectorAll('tr');
      for (var i = 0; i < fgRows.length; i++) {
        var txt = (fgRows[i].textContent || '').replace(/\s+/g, ' ');
        if (txt.indexOf('1년 전') !== -1 || txt.indexOf('(1Y)') !== -1) {
          fgRows[i].style.display = 'none';
        }
      }
    }
    var ddBox = document.getElementById('gDdChips');
    if (ddBox) {
      var ddRows = ddBox.querySelectorAll('tr');
      for (var j = 0; j < ddRows.length; j++) {
        var dtxt = (ddRows[j].textContent || '').replace(/\s+/g, ' ');
        if (dtxt.indexOf('1달 지수') !== -1 || dtxt.indexOf('1달 변화') !== -1) {
          ddRows[j].style.display = 'none';
        }
      }
    }
  }

  // 2-B) 카드 3 (미국 증시 종합 온도) -> v11 2단 구조 온도계 교체
  function renderV11GaugeCard() {
    if (!STATE.v11 || !STATE.v11[STATE.idx] || !STATE.v11[STATE.idx].current) return;
    var cur = STATE.v11[STATE.idx].current;
    var meta = STATE.v11.meta || {};
    var temp = safeNum(cur.temp_v11, 50);
    var col = tempColor(temp);
    var idxName = STATE.idx === 'ndx' ? '나스닥100' : 'S&P 500';

    var gWrap = document.getElementById('gTemp');
    var card = gWrap ? gWrap.closest('.v9-card') : null;
    if (card) {
      var kicker = card.querySelector('.ib-fg-d1-kicker, .v9-kicker');
      if (kicker) kicker.textContent = 'V11 2-TIER THERMOMETER · ' + idxName;
      var meaning = card.querySelector('.ib-gauge-meaning');
      if (meaning) {
        meaning.textContent = '1층 레짐 판정 + 2층 직교 4축(신용·변동성·낙폭·밸류) · 30°C 이하 저평가 구간, 75°C 이상 과열 경계';
      }
      var foot = card.querySelector('.v9-card-foot');
      if (foot) {
        foot.textContent = meta.source_label || ('출처: Yahoo Finance·FRED·Shiller, ' + (cur.date || '').slice(5));
      }
    }

    // 게이지 바늘 각도 갱신 (0~100 -> -90~+90deg)
    if (gWrap) {
      var deg = Math.max(-90, Math.min(90, (temp / 100) * 180 - 90));
      var svg = gWrap.querySelector('svg');
      if (svg) {
        var needle = svg.querySelector('[data-needle], .gauge-needle, line[x1][y1]');
        if (needle) {
          var cx = needle.getAttribute('x1') || '100';
          var cy = needle.getAttribute('y1') || '100';
          needle.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' ' + cx + ' ' + cy + ')');
        }
      }
    }

    var elVal = document.getElementById('gTempVal');
    if (elVal) {
      elVal.textContent = temp.toFixed(1) + '°C';
      elVal.style.color = col;
    }

    var elLbl = document.getElementById('gTempLbl');
    if (elLbl) {
      elLbl.textContent = cur.regime_label || '레짐 분석중';
      elLbl.style.borderColor = col;
      elLbl.style.color = col;
    }

    var elDate = document.getElementById('gTempD1Date');
    if (elDate && cur.date) elDate.textContent = cur.date;

    var elSub = document.getElementById('gTempD1Sub');
    if (elSub) {
      var m200 = safeNum(cur.ma200_pct, 0);
      elSub.textContent = '1층 레짐 · 200일선 ' + (m200 >= 0 ? '+' : '') + m200.toFixed(1) + '% · HY ' + safeNum(cur.hy_oas, 0).toFixed(2) + '%';
    }

    // 2층 직교 4축 테이블 교체 (기존 RSI/공탐/PCR 제거)
    var chips = document.getElementById('gTempChips');
    if (chips && cur.components) {
      var comp = cur.components;
      var axes = [
        { name: '신용 스트레스 (HY)', val: safeNum(comp.credit, 50) },
        { name: '변동성 패닉 (VIX)', val: safeNum(comp.panic, 50) },
        { name: '52주 낙폭', val: safeNum(comp.drawdown, 50) },
        { name: '밸류에이션 (선행PER)', val: safeNum(comp.valuation, 50) }
      ];
      var rowsHtml = axes.map(function (ax) {
        var tg = axisTag(ax.val);
        return '<tr>' +
          '<td class="ib-fg-d1-k">' + ax.name + '</td>' +
          '<td class="ib-fg-d1-v" style="font-weight:700;">' + ax.val.toFixed(1) + '°C</td>' +
          '<td class="ib-fg-d1-d" style="color:' + tg.col + ';font-weight:700;">' + tg.txt + '</td>' +
        '</tr>';
      }).join('');
      chips.innerHTML = '<table class="ib-fg-d1-tbl"><tbody>' + rowsHtml + '</tbody></table>';
    }
  }

  // 3-A) v11 종합온도 5구간 실측 성적표 (#ibDisp6Wrap 교체)
  function renderZones5Box() {
    var wrap = document.getElementById('ibDisp6Wrap');
    if (!wrap || !STATE.v11 || !STATE.v11[STATE.idx]) return;
    var pack = STATE.v11[STATE.idx];
    var zones = pack.zones_5 || [];
    if (!zones.length) return;

    var curTemp = safeNum(pack.current && pack.current.temp_v11, 50);
    var curZoneId = zoneIdForTemp(curTemp);
    if (!STATE.selectedZoneId) STATE.selectedZoneId = curZoneId;

    var active = zones[0];
    for (var i = 0; i < zones.length; i++) {
      if (zones[i].id === STATE.selectedZoneId) {
        active = zones[i];
        break;
      }
    }

    var idxName = STATE.idx === 'ndx' ? '나스닥100' : 'S&P 500';
    var btnsHtml = zones.map(function (z) {
      var isSel = z.id === active.id;
      var isNow = z.id === curZoneId;
      var daysTxt = safeNum(z.days, 0) > 0 ? ' (' + z.days.toLocaleString('ko-KR') + '일)' : '';
      return '<button type="button" class="ib-v11-z5-btn' + (isSel ? ' is-active' : '') + '" data-v11-zone="' + z.id + '">' +
        (isNow ? '<span class="z-now" title="현재 구간"></span>' : '') +
        z.label + daysTxt +
      '</button>';
    }).join('');

    var krw12m = safeNum(active.krw_10m_12m_avg, 0);
    var krwTxt = krw12m > 0 ? Math.round(krw12m / 10000).toLocaleString('ko-KR') + '만 원' : '-';

    wrap.innerHTML =
      '<div class="ib-v11-z5-head">' +
        '<div class="ib-v11-z5-title">' + idxName + ' v11 종합온도 5구간 실측 성적표 (구간 클릭 시 차트 음영 표시)</div>' +
        '<span class="ib-v11-z5-action">' + (active.action || '분할 대응') + '</span>' +
      '</div>' +
      '<div class="ib-v11-z5-chips">' + btnsHtml + '</div>' +
      '<div class="ib-v11-z5-stats">' +
        '<div class="ib-v11-z5-box">' +
          '<div class="k">3개월 후 · ' + (active.days ? active.days.toLocaleString('ko-KR') + '일 표본' : '') + '</div>' +
          '<div class="v">승률 ' + fmtPct(active.win_3m, false) + '</div>' +
          '<div class="s">평균 ' + fmtPct(active.avg_3m, true) + ' · 중앙 ' + fmtPct(active.med_3m, true) + '</div>' +
        '</div>' +
        '<div class="ib-v11-z5-box">' +
          '<div class="k">6개월 후</div>' +
          '<div class="v">승률 ' + fmtPct(active.win_6m, false) + '</div>' +
          '<div class="s">평균 ' + fmtPct(active.avg_6m, true) + ' · 중앙 ' + fmtPct(active.med_6m, true) + '</div>' +
        '</div>' +
        '<div class="ib-v11-z5-box">' +
          '<div class="k">12개월 후 · 1,000만 원 평균</div>' +
          '<div class="v">승률 ' + fmtPct(active.win_12m, false) + '</div>' +
          '<div class="s">평균 ' + fmtPct(active.avg_12m, true) + ' · 평가액 <strong style="color:#38bdf8;">' + krwTxt + '</strong></div>' +
        '</div>' +
      '</div>';

    var btns = wrap.querySelectorAll('[data-v11-zone]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        STATE.selectedZoneId = this.getAttribute('data-v11-zone');
        renderZones5Box();
        renderV11OverlayChart();
      });
    }
  }

  // 단순 ATR/슈퍼트렌드 근사 계산 (종가 기반, 슈퍼트렌드 토글 ON 시에만 사용)
  function calcSimpleSupertrend(closes) {
    var n = closes.length;
    var st = new Array(n);
    var dir = 1;
    for (var i = 0; i < n; i++) {
      var trSum = 0, cnt = 0;
      for (var k = Math.max(1, i - 9); k <= i; k++) {
        trSum += Math.abs(closes[k] - closes[k - 1]);
        cnt++;
      }
      var atr = cnt ? (trSum / cnt) : closes[i] * 0.015;
      var up = closes[i] - 3 * atr;
      var dn = closes[i] + 3 * atr;
      if (i === 0) {
        st[i] = up;
      } else {
        if (dir === 1) {
          st[i] = Math.max(up, st[i - 1]);
          if (closes[i] < st[i]) { dir = -1; st[i] = dn; }
        } else {
          st[i] = Math.min(dn, st[i - 1]);
          if (closes[i] > st[i]) { dir = 1; st[i] = up; }
        }
      }
    }
    return st;
  }

  // 3-B) 오버레이 차트(#v10SignalOverlayChart) — v11 온도계 주인공 + Toss Clean Line + callouts_3y 배지
  function renderV11OverlayChart() {
    var dom = document.getElementById('v10SignalOverlayChart');
    if (!dom || !window.echarts || !STATE.v11 || !STATE.v11[STATE.idx]) return;

    var pack = STATE.v11[STATE.idx];
    var fullSeries = pack.series || [];
    if (!fullSeries.length) return;

    var sliceLen = Math.min(fullSeries.length, STATE.range);
    var rows = fullSeries.slice(fullSeries.length - sliceLen);
    var dates = rows.map(function (r) { return r.d; });
    var closes = rows.map(function (r) { return r.c; });
    var ma200 = rows.map(function (r) { return r.m200; });
    var t11 = rows.map(function (r) { return r.t11; });

    var isMob = window.innerWidth <= 768;
    var isLight = document.body.classList.contains('light-mode');
    var idxLabel = STATE.idx === 'ndx' ? '나스닥100' : 'S&P 500';
    var lastClose = closes[closes.length - 1];
    var lastT11 = t11[t11.length - 1];

    // 선택 구간(5구간) 음영 계산
    var zoneAreas = [];
    if (STATE.ov.zone && STATE.selectedZoneId) {
      var zr = zoneRangeById(STATE.selectedZoneId);
      if (zr) {
        var inSeg = false, segStart = null;
        var zCol = STATE.selectedZoneId === 'z0_25' ? 'rgba(34,197,94,0.16)'
                 : STATE.selectedZoneId === 'z25_40' ? 'rgba(56,189,248,0.14)'
                 : STATE.selectedZoneId === 'z75_100' ? 'rgba(239,68,68,0.15)'
                 : 'rgba(148,163,184,0.10)';
        for (var i = 0; i < rows.length; i++) {
          var v = safeNum(t11[i], 50);
          var hit = v >= zr[0] && v < zr[1];
          if (hit && !inSeg) { inSeg = true; segStart = dates[i]; }
          if ((!hit || i === rows.length - 1) && inSeg) {
            var segEnd = hit ? dates[i] : dates[i - 1];
            zoneAreas.push([{ xAxis: segStart, itemStyle: { color: zCol } }, { xAxis: segEnd }]);
            inSeg = false;
          }
        }
      }
    }

    // callouts_3y 과거 신호 발생일 배지 (별도 scatter 시리즈 -> Toss Clean Line 래퍼가 series[0].markPoint만 덮어써도 안전 보존)
    var dateToIdx = {};
    for (var di = 0; di < dates.length; di++) dateToIdx[dates[di]] = di;
    var calloutPoints = [];
    if (STATE.ov.markers && pack.callouts_3y && pack.callouts_3y.length) {
      for (var ci = 0; ci < pack.callouts_3y.length; ci++) {
        var co = pack.callouts_3y[ci];
        if (dateToIdx[co.date] !== undefined) {
          var f6 = (co.fwd_6m_pct !== null && co.fwd_6m_pct !== undefined)
            ? ' → 6M ' + (co.fwd_6m_pct >= 0 ? '+' : '') + Number(co.fwd_6m_pct).toFixed(1) + '%'
            : '';
          calloutPoints.push({
            value: [co.date, co.price],
            name: co.date,
            temp: co.temp_v11,
            f6: f6,
            regime: co.regime_label || '',
            labelText: co.date.slice(2) + ' ' + Number(co.temp_v11).toFixed(1) + '°C' + f6
          });
        }
      }
    }

    var showSub = STATE.ov.temp;
    var grids = showSub ? [
      { left: isMob ? 10 : 18, right: isMob ? 56 : 68, top: 24, height: '56%' },
      { left: isMob ? 10 : 18, right: isMob ? 56 : 68, top: '69%', height: '23%' }
    ] : [
      { left: isMob ? 10 : 18, right: isMob ? 56 : 68, top: 24, bottom: 32 }
    ];

    var xAxes = showSub ? [
      {
        type: 'category', data: dates, gridIndex: 0, boundaryGap: false,
        axisLine: { show: false }, axisTick: { show: false }, axisLabel: { show: false }
      },
      {
        type: 'category', data: dates, gridIndex: 1, boundaryGap: false,
        axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } },
        axisTick: { show: false },
        axisLabel: {
          color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5,
          formatter: function (v) { return String(v).slice(2, 7); }
        }
      }
    ] : [
      {
        type: 'category', data: dates, gridIndex: 0, boundaryGap: false,
        axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } },
        axisTick: { show: false },
        axisLabel: {
          color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5,
          formatter: function (v) { return String(v).slice(2, 7); }
        }
      }
    ];

    var yAxes = showSub ? [
      {
        type: 'value', gridIndex: 0, position: 'right', scale: true,
        splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5 }
      },
      {
        type: 'value', gridIndex: 1, position: 'right', min: 0, max: 100, interval: 25,
        splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.18)' : 'rgba(148,163,184,0.08)' } },
        axisLabel: {
          color: isLight ? '#475569' : '#94a3b8', fontSize: 10,
          formatter: function (v) { return v + '°'; }
        }
      }
    ] : [
      {
        type: 'value', gridIndex: 0, position: 'right', scale: true,
        splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5 }
      }
    ];

    var series = [
      {
        name: idxLabel,
        type: 'line',
        xAxisIndex: 0, yAxisIndex: 0,
        data: closes,
        showSymbol: false,
        smooth: false,
        lineStyle: { color: '#38bdf8', width: isMob ? 1.35 : 1.5 },
        areaStyle: {
          color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(56,189,248,0.18)' },
            { offset: 1, color: 'rgba(56,189,248,0.01)' }
          ])
        },
        markArea: zoneAreas.length ? { silent: true, data: zoneAreas } : undefined
      }
    ];

    if (STATE.ov.ma200) {
      series.push({
        name: '200일선',
        type: 'line',
        xAxisIndex: 0, yAxisIndex: 0,
        data: ma200,
        showSymbol: false,
        lineStyle: { color: '#94a3b8', width: 1.1, type: 'dashed' }
      });
    }

    if (STATE.ov.supertrend) {
      series.push({
        name: '슈퍼트렌드 피벗',
        type: 'line',
        xAxisIndex: 0, yAxisIndex: 0,
        data: calcSimpleSupertrend(closes),
        showSymbol: false,
        lineStyle: { color: '#10b981', width: 1.1 }
      });
    }

    if (calloutPoints.length) {
      series.push({
        name: 'v11 신호 발생일',
        type: 'scatter',
        xAxisIndex: 0, yAxisIndex: 0,
        z: 10,
        symbol: 'circle',
        symbolSize: isMob ? 7 : 8,
        itemStyle: { color: '#22c55e', borderColor: '#052e16', borderWidth: 1.5 },
        label: {
          show: true,
          position: 'bottom',
          distance: 6,
          formatter: function (p) { return (p.data && p.data.labelText) || ''; },
          fontSize: isMob ? 9.5 : 10.5,
          fontWeight: 700,
          color: '#dcfce7',
          backgroundColor: 'rgba(5,46,22,0.88)',
          borderColor: 'rgba(34,197,94,0.65)',
          borderWidth: 1,
          borderRadius: 6,
          padding: [3, 6]
        },
        data: calloutPoints
      });
    }

    if (showSub) {
      series.push({
        name: 'v11 온도계',
        type: 'line',
        xAxisIndex: 1, yAxisIndex: 1,
        data: t11,
        showSymbol: false,
        lineStyle: { color: '#a78bfa', width: 1.5 },
        areaStyle: { color: 'rgba(167,139,250,0.10)' },
        markArea: {
          silent: true,
          data: [
            [
              { yAxis: 0, itemStyle: { color: 'rgba(34,197,94,0.16)' }, label: { show: true, position: 'insideLeft', formatter: '0~30°C 저평가 구간', color: '#4ade80', fontSize: 10 } },
              { yAxis: 30 }
            ],
            [
              { yAxis: 75, itemStyle: { color: 'rgba(239,68,68,0.16)' }, label: { show: true, position: 'insideLeft', formatter: '75~100°C 과열존', color: '#f87171', fontSize: 10 } },
              { yAxis: 100 }
            ]
          ]
        }
      });
    }

    var inst = window.echarts.getInstanceByDom(dom) || window.echarts.init(dom);
    inst.setOption({
      animation: false,
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross', lineStyle: { color: 'rgba(148,163,184,0.4)' } },
        backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
        borderColor: 'rgba(56,189,248,0.35)',
        textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 },
        formatter: function (params) {
          if (!params || !params.length) return '';
          var d = params[0].axisValue;
          var idxPos = dateToIdx[d];
          var row = idxPos !== undefined ? rows[idxPos] : null;
          if (!row) return d;
          var diff = row.m200 ? (((row.c / row.m200) - 1) * 100) : 0;
          return '<div style="font-weight:700;margin-bottom:4px;">' + d + '</div>' +
            '<div>' + idxLabel + ': <strong>' + Number(row.c).toLocaleString('en-US', { maximumFractionDigits: 2 }) + '</strong></div>' +
            '<div>200일선: ' + Number(row.m200).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' (' + (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%)</div>' +
            '<div>v11 온도계: <strong style="color:' + tempColor(row.t11) + ';">' + Number(row.t11).toFixed(1) + '°C</strong></div>';
        }
      },
      axisPointer: { link: [{ xAxisIndex: 'all' }] },
      grid: grids,
      xAxis: xAxes,
      yAxis: yAxes,
      series: series
    }, true);

    // 상단 레전드 바 갱신
    var legBar = document.getElementById('ibTossSignalLegendBar');
    if (legBar) {
      legBar.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12px;">' +
          '<span style="color:#38bdf8;font-weight:800;">━ ' + idxLabel + ' (' + Number(lastClose).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ')</span>' +
          '<span style="color:#94a3b8;">---- 200일선 · <span style="color:#a78bfa;font-weight:700;">━ 하단 v11 온도계 (' + Number(lastT11).toFixed(1) + '°C)</span> · <span style="color:#4ade80;">● 신호 발생일</span></span>' +
        '</div>';
    }

    // 차트 카드 출처 1줄 정리
    var card = document.getElementById('v10SignalCard');
    if (card) {
      var foot = card.querySelector('.v10-sig-foot');
      if (foot) {
        foot.textContent = (STATE.v11.meta && STATE.v11.meta.source_label ? STATE.v11.meta.source_label + ' · ' : '') + 'v11 2단 온도계 실측 · 과거 성과는 미래 수익을 보장하지 않습니다';
      }
    }
  }

  // 3-C) 오버레이 차트 헤더 컨트롤 바인딩 (기본 3Y, v11 온도계 ON, 슈퍼트렌드 OFF)
  function bindOverlayControls() {
    var card = document.getElementById('v10SignalCard');
    if (!card || card.getAttribute('data-v11-bound') === '1') return;
    card.setAttribute('data-v11-bound', '1');

    var subP = card.querySelector('.v10-sig-sub, p');
    if (subP && subP.textContent.indexOf('공포탐욕') !== -1) {
      subP.textContent = 'v11 2단 온도계(0~30°C 저평가 구간 · 75~100°C 과열 구간)와 지수를 겹쳐 과거 신호 발생일과 현재 위치를 한눈에 비교합니다.';
    }

    // 지수 전환 (#sigIdx)
    var sigIdx = document.getElementById('sigIdx');
    if (sigIdx) {
      var idxBtns = sigIdx.querySelectorAll('button[data-sidx]');
      for (var i = 0; i < idxBtns.length; i++) {
        var b = idxBtns[i];
        b.classList.toggle('is-active', b.getAttribute('data-sidx') === STATE.idx);
        b.classList.toggle('active', b.getAttribute('data-sidx') === STATE.idx);
        b.addEventListener('click', function (ev) {
          ev.stopImmediatePropagation();
          var v = this.getAttribute('data-sidx');
          if (v !== 'ndx' && v !== 'spx') return;
          STATE.idx = v;
          STATE.selectedZoneId = null;
          var all = sigIdx.querySelectorAll('button[data-sidx]');
          for (var k = 0; k < all.length; k++) {
            var on = all[k].getAttribute('data-sidx') === v;
            all[k].classList.toggle('is-active', on);
            all[k].classList.toggle('active', on);
          }
          renderV11GaugeCard();
          renderZones5Box();
          renderV11OverlayChart();
          renderV11BacktestCard();
        }, true);
      }
    }

    // 기간 전환 (#sigRange) -> 기본 3Y (756)
    var sigRange = document.getElementById('sigRange');
    if (sigRange) {
      var rgBtns = sigRange.querySelectorAll('button[data-srg]');
      for (var r = 0; r < rgBtns.length; r++) {
        var rb = rgBtns[r];
        var is3y = Number(rb.getAttribute('data-srg')) === STATE.range;
        rb.classList.toggle('is-active', is3y);
        rb.classList.toggle('active', is3y);
        rb.addEventListener('click', function (ev) {
          ev.stopImmediatePropagation();
          var rg = safeNum(this.getAttribute('data-srg'), 756);
          STATE.range = rg;
          var all = sigRange.querySelectorAll('button[data-srg]');
          for (var k = 0; k < all.length; k++) {
            var on = Number(all[k].getAttribute('data-srg')) === rg;
            all[k].classList.toggle('is-active', on);
            all[k].classList.toggle('active', on);
          }
          renderV11OverlayChart();
        }, true);
      }
    }

    // 보조지표 토글 (#sigToggles) -> v11 온도계 ON, 슈퍼트렌드 OFF, 불필요 토글 정리
    var sigToggles = document.getElementById('sigToggles');
    if (sigToggles) {
      sigToggles.innerHTML =
        '<button type="button" class="v10-ov-btn active is-active" data-v11-ov="zone">● 구간음영</button>' +
        '<button type="button" class="v10-ov-btn active is-active" data-v11-ov="markers">● 저점타점</button>' +
        '<button type="button" class="v10-ov-btn active is-active" data-v11-ov="ma200">● 200일선</button>' +
        '<button type="button" class="v10-ov-btn active is-active" data-v11-ov="temp">● v11 온도계</button>' +
        '<button type="button" class="v10-ov-btn" data-v11-ov="supertrend">○ 슈퍼트렌드 피벗</button>';
      var tBtns = sigToggles.querySelectorAll('[data-v11-ov]');
      for (var t = 0; t < tBtns.length; t++) {
        tBtns[t].addEventListener('click', function () {
          var key = this.getAttribute('data-v11-ov');
          STATE.ov[key] = !STATE.ov[key];
          this.classList.toggle('active', STATE.ov[key]);
          this.classList.toggle('is-active', STATE.ov[key]);
          var lbl = this.textContent.replace(/^[●○]\s*/, '');
          this.textContent = (STATE.ov[key] ? '● ' : '○ ') + lbl;
          renderV11OverlayChart();
        });
      }
    }
  }

  // 4) 백테스트 섹션 (#ibTier3KillerCard) -> 존버 vs 200일선 vs v11 온도계 vs 공탐 (5Y / 10Y / 36Y)
  function compute5YCurves(rows) {
    var n = rows.length;
    if (n < 2) return null;
    var dailyCash = Math.pow(1.03, 1 / 252) - 1;
    var dates = [rows[0].d];
    var bh = [1000], ma = [1000], v11 = [1000];
    var fgMap = {};
    if (STATE.mkt && STATE.mkt.fg_history && Array.isArray(STATE.mkt.fg_history)) {
      for (var fi = 0; fi < STATE.mkt.fg_history.length; fi++) {
        var fItem = STATE.mkt.fg_history[fi];
        if (fItem && fItem.d) fgMap[fItem.d] = safeNum(fItem.v, 50);
      }
    }
    var hasFg = Object.keys(fgMap).length > 100;
    var fg = hasFg ? [1000] : null;
    var fgIn = true;

    for (var i = 1; i < n; i++) {
      var prev = rows[i - 1];
      var cur = rows[i];
      var ret = prev.c > 0 ? (cur.c / prev.c - 1) : 0;
      dates.push(cur.d);

      // Buy & Hold
      bh.push(Number((bh[i - 1] * (1 + ret)).toFixed(1)));

      // 200일선 단독 (1일 lag)
      var inMa = prev.m200 > 0 ? (prev.c >= prev.m200) : true;
      ma.push(Number((ma[i - 1] * (1 + (inMa ? ret : dailyCash))).toFixed(1)));

      // v11 2단 구조 (1일 lag: BULL_TREND / BULL_DIP -> 100%, BEAR_STABILIZE / BEAR_DEFENSE -> 현금대기)
      var inV11 = (prev.regime === 'BULL_TREND' || prev.regime === 'BULL_DIP');
      v11.push(Number((v11[i - 1] * (1 + (inV11 ? ret : dailyCash))).toFixed(1)));

      // 공탐(FG) 단독 (히스토리 있을 때: <25 매수, >75 현금)
      if (hasFg) {
        var fv = fgMap[prev.d];
        if (fv !== undefined) {
          if (fv <= 25) fgIn = true;
          else if (fv >= 75) fgIn = false;
        }
        fg.push(Number((fg[i - 1] * (1 + (fgIn ? ret : dailyCash))).toFixed(1)));
      }
    }
    return { dates: dates, bh: bh, ma: ma, v11: v11, fg: fg };
  }

  function renderV11BacktestCard() {
    var card = document.getElementById('ibTier3KillerCard');
    if (!card || !STATE.v11 || !STATE.v11[STATE.idx] || !STATE.v11[STATE.idx].backtest_compare) return;

    var pack = STATE.v11[STATE.idx];
    var btAll = pack.backtest_compare;
    var periodKey = btAll[STATE.btPeriod] ? STATE.btPeriod : 'y5';
    var bt = btAll[periodKey];
    if (!bt || !bt.strategies) return;

    var idxName = STATE.idx === 'ndx' ? '나스닥100' : 'S&P 500';
    var h2 = card.querySelector('h2, .v9-title, .ib-tier-title');
    if (h2) h2.textContent = idxName + ' 4대 전략 실측 성과 비교 (존버 · 200일선 · v11 온도계 · 공탐)';

    var kpiWrap = document.getElementById('ibT3Kpis');
    if (kpiWrap) {
      var st = bt.strategies;
      var items = [
        { key: 'bh', title: '존버 (Buy & Hold)', color: '#94a3b8', winner: false, d: st.bh },
        { key: 'ma200', title: '200일선 단독', color: '#f59e0b', winner: false, d: st.ma200 },
        { key: 'v11', title: 'v11 온도계 (2단 구조)', color: '#22c55e', winner: true, d: st.v11 },
        { key: 'fg', title: '공포탐욕(FG) 단독', color: '#38bdf8', winner: false, d: st.fg }
      ];

      var tabsHtml =
        '<div class="ib-v11-bt-bar">' +
          '<div class="ib-v11-bt-tabs">' +
            '<button type="button" class="ib-v11-bt-tab' + (periodKey === 'y5' ? ' is-active' : '') + '" data-bt-p="y5">최근 5년</button>' +
            '<button type="button" class="ib-v11-bt-tab' + (periodKey === 'y10' ? ' is-active' : '') + '" data-bt-p="y10">최근 10년</button>' +
            '<button type="button" class="ib-v11-bt-tab' + (periodKey === 'y36' ? ' is-active' : '') + '" data-bt-p="y36">36년 장기</button>' +
          '</div>' +
          '<div class="ib-v11-bt-meta">' + idxName + ' · ' + (bt.start_date || '') + ' ~ ' + (bt.end_date || '') + ' (' + bt.years + '년 · 신호 확정 기준 · 현금 연 3%)</div>' +
        '</div>';

      var cardsHtml = '<div class="ib-v11-bt-grid">' + items.map(function (it) {
        if (!it.d) return '';
        var d = it.d;
        var eqTxt = fmtKrwFromEq(d.final_equity);
        var noteHtml = d.note ? '<div class="note">※ ' + d.note + '</div>' : '';
        return '<div class="ib-v11-bt-card' + (it.winner ? ' is-winner' : '') + '" style="border-top-color:' + it.color + ';">' +
          '<div class="nm"><span>' + it.title + '</span>' + (it.winner ? '<span class="badge-win">Sharpe·Calmar 1위</span>' : '') + '</div>' +
          '<div class="cagr">연복리 ' + fmtPct(d.cagr, true) + '</div>' +
          '<div class="sub">최대낙폭 <span class="mdd">' + fmtPct(d.mdd, false) + '</span> · 1,000만→<span class="eq">' + eqTxt + '</span></div>' +
          '<div class="sub">Sharpe ' + safeNum(d.sharpe, 0).toFixed(2) + ' · Calmar ' + safeNum(d.calmar, 0).toFixed(2) + ' · 매매 ' + safeNum(d.trades, 0) + '회</div>' +
          noteHtml +
        '</div>';
      }).join('') + '</div>';

      kpiWrap.innerHTML = tabsHtml + cardsHtml;
      var pBtns = kpiWrap.querySelectorAll('[data-bt-p]');
      for (var i = 0; i < pBtns.length; i++) {
        pBtns[i].addEventListener('click', function () {
          STATE.btPeriod = this.getAttribute('data-bt-p');
          renderV11BacktestCard();
        });
      }
    }

    // 차트 렌더링 (#ibKillerEquityChart)
    var chartDom = document.getElementById('ibKillerEquityChart');
    if (chartDom && window.echarts) {
      var inst = window.echarts.getInstanceByDom(chartDom) || window.echarts.init(chartDom);
      var isLight = document.body.classList.contains('light-mode');
      var isMob = window.innerWidth <= 768;

      if (periodKey === 'y5' && pack.series && pack.series.length > 20) {
        var curves = compute5YCurves(pack.series);
        var lineSeries = [
          { name: 'v11 온도계', type: 'line', data: curves.v11, showSymbol: false, lineStyle: { color: '#22c55e', width: 2.2 }, z: 4 },
          { name: '존버 (B&H)', type: 'line', data: curves.bh, showSymbol: false, lineStyle: { color: '#94a3b8', width: 1.4, type: 'dashed' }, z: 2 },
          { name: '200일선 단독', type: 'line', data: curves.ma, showSymbol: false, lineStyle: { color: '#f59e0b', width: 1.5 }, z: 3 }
        ];
        if (curves.fg) {
          lineSeries.push({ name: '공탐(FG) 단독', type: 'line', data: curves.fg, showSymbol: false, lineStyle: { color: '#38bdf8', width: 1.4 }, z: 2 });
        }
        inst.setOption({
          animation: false,
          tooltip: {
            trigger: 'axis',
            backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
            borderColor: 'rgba(56,189,248,0.35)',
            textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 },
            valueFormatter: function (v) { return Math.round(v).toLocaleString('ko-KR') + '만 원'; }
          },
          legend: {
            top: 0, left: 0,
            textStyle: { color: isLight ? '#334155' : '#cbd5e1', fontSize: 11.5 }
          },
          grid: { left: isMob ? 10 : 16, right: isMob ? 56 : 66, top: 34, bottom: 26 },
          xAxis: {
            type: 'category', data: curves.dates, boundaryGap: false,
            axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, formatter: function (v) { return String(v).slice(2, 7); } },
            axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } }
          },
          yAxis: {
            type: 'value', position: 'right', scale: true,
            splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
            axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, formatter: function (v) { return Math.round(v).toLocaleString('ko-KR') + '만'; } }
          },
          series: lineSeries
        }, true);
      } else {
        // 10년 / 36년: 실측 CAGR vs MDD 4대 전략 비교 막대 차트 (일봉 곡선 미포함 기간 대응)
        var s = bt.strategies;
        var names = ['존버 (B&H)', '200일선 단독', 'v11 온도계', '공탐(FG)'];
        var cagrs = [safeNum(s.bh && s.bh.cagr), safeNum(s.ma200 && s.ma200.cagr), safeNum(s.v11 && s.v11.cagr), safeNum(s.fg && s.fg.cagr)];
        var mdds = [Math.abs(safeNum(s.bh && s.bh.mdd)), Math.abs(safeNum(s.ma200 && s.ma200.mdd)), Math.abs(safeNum(s.v11 && s.v11.mdd)), Math.abs(safeNum(s.fg && s.fg.mdd))];
        inst.setOption({
          animation: false,
          tooltip: {
            trigger: 'axis', axisPointer: { type: 'shadow' },
            backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
            textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 }
          },
          legend: { top: 0, left: 0, textStyle: { color: isLight ? '#334155' : '#cbd5e1', fontSize: 11.5 } },
          grid: { left: 16, right: 20, top: 36, bottom: 28, containLabel: true },
          xAxis: {
            type: 'category', data: names,
            axisLabel: { color: isLight ? '#334155' : '#e2e8f0', fontSize: 11.5, fontWeight: 700 }
          },
          yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
            axisLabel: { color: isLight ? '#475569' : '#94a3b8', formatter: '{value}%' }
          },
          series: [
            {
              name: '연복리 CAGR (%)', type: 'bar', barMaxWidth: 34,
              itemStyle: { color: '#22c55e', borderRadius: [6, 6, 0, 0] },
              label: { show: true, position: 'top', color: '#4ade80', fontWeight: 700, formatter: '+{c}%' },
              data: cagrs
            },
            {
              name: '최대낙폭 MDD 크기 (%)', type: 'bar', barMaxWidth: 34,
              itemStyle: { color: '#ef4444', borderRadius: [6, 6, 0, 0] },
              label: { show: true, position: 'top', color: '#f87171', fontWeight: 700, formatter: '-{c}%' },
              data: mdds
            }
          ]
        }, true);
      }
    }

    var assumeEl = card.querySelector('.ib-one-assume');
    if (assumeEl) {
      assumeEl.textContent = (STATE.v11.meta && STATE.v11.meta.source_label ? STATE.v11.meta.source_label + ' · ' : '') +
        '신호일 종가 체결 가정(익일 체결·비용 반영 시 성과 차이 가능) · 현금대기 연 3.0% 가정 · 과거 성과는 미래 수익을 보장하지 않습니다';
    }
  }

  // 5) 하단 섹션 타 탭 이동 (#tab-macro, #tab-strategy) + 탭 전환 시 ECharts resize
  function relocateLowerSections() {
    if (STATE.movedTabs) return;
    var tabTemp = document.getElementById('tab-temp');
    var tabMacro = document.getElementById('tab-macro');
    var tabStrategy = document.getElementById('tab-strategy');
    if (!tabTemp) return;

    // #tab-macro 로 이동: 추세·기술적 분석 & 매물대, 빅이벤트 캘린더 + 3M MDD, 매크로 카드, 코스톨라니
    if (tabMacro) {
      var macroTargets = [
        tabTemp.querySelector('.v9-chart-card'),
        document.getElementById('ibWave1KstBtGrid'),
        tabTemp.querySelector('.v10-macro-grid'),
        document.getElementById('v10KostolanyCard')
      ];
      for (var i = 0; i < macroTargets.length; i++) {
        if (macroTargets[i] && macroTargets[i].parentNode === tabTemp) {
          tabMacro.appendChild(macroTargets[i]);
        }
      }
    }

    // #tab-strategy 로 이동: 관련 미국·국내 ETF 핵심 비교 & 2026 자주 묻는 질문
    if (tabStrategy) {
      var etfCard = document.getElementById('ibWave1SeoEtfCard');
      if (etfCard && etfCard.parentNode === tabTemp) {
        tabStrategy.appendChild(etfCard);
      }
    }

    STATE.movedTabs = true;

    // 탭 전환 시 이동된 ECharts 인스턴스 리사이즈 보장
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-tab], .v9-tab-btn, .ib-nav-tab') : null;
      if (!btn || !window.echarts) return;
      setTimeout(function () {
        var ids = ['techChart', 'subOscChart', 'vpChart', 'v10SignalOverlayChart', 'ibKillerEquityChart'];
        for (var k = 0; k < ids.length; k++) {
          var el = document.getElementById(ids[k]);
          if (el) {
            var ins = window.echarts.getInstanceByDom(el);
            if (ins) { try { ins.resize(); } catch (e) {} }
          }
        }
      }, 120);
    }, true);
  }

  function applyAllV11() {
    injectV11Styles();
    pruneGaugeRows();
    relocateLowerSections();
    if (STATE.v11) {
      renderV11GaugeCard();
      bindOverlayControls();
      renderZones5Box();
      renderV11OverlayChart();
      renderV11BacktestCard();
    }
  }

  function bootstrapV11() {
    injectV11Styles();
    pruneGaugeRows();
    relocateLowerSections();

    // temp_v11.json + market_data.json 병렬 로드
    var p1 = fetch('./data/temp_v11.json?v=261225', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    var p2 = fetch('./data/market_data.json?v=261225', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });

    Promise.all([p1, p2]).then(function (res) {
      STATE.v11 = res[0];
      STATE.mkt = res[1];
      applyAllV11();
      // 기존 레거시 스크립트(mount4TierArchitecture 등)가 늦게 덮어쓰는 경우 방어 재적용
      setTimeout(applyAllV11, 500);
      setTimeout(applyAllV11, 1400);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapV11);
  } else {
    bootstrapV11();
  }
})();


/* ============================================================================
 * IB_HOME_V11_HOTFIX_261226 (P0 긴급 핫픽스)
 * 라이브 화면 5대 치명 버그 근본 수정:
 * 1) 토글 버튼 다크 알약(v10-sig-chip) 통일 + MutationObserver로 중복(120일선/슈퍼트렌드) 원천 차단
 * 2) 나스닥100 기본 통일 + #v10SignalOverlayChart ECharts setOption 독점 가드로 S&P 500 덮어쓰기 차단
 * 3) 기본 기간 3Y(756) .on 클래스 적용 및 차트 3년(2023-12~2026-12) 강제 동기화
 * 4) 하단 패널 'v11 종합온도 (0~100°C)'(series[].t11) 교체 + 0~30°C 초록 저평가 구간 / 75~100°C 빨강 과열 구간 상시 음영 + 범례 '하단 5지표 온도' 완전 제거
 * 5) 구버전 BUY 마커 제거 + callouts_3y 과거 신호 발생일 배지(온도 + 6M 수익률) 표시
 * ============================================================================ */
(function () {
  'use strict';

  var pathname = (window.location && window.location.pathname) || '/';
  var isHome = pathname === '/' || pathname === '/index.html' || (/\/index\.html$/.test(pathname) && pathname.split('/').filter(Boolean).length <= 1);
  if (!isHome) return;
  if (window.__IB_HOME_V11_HOTFIX_261226__) return;
  window.__IB_HOME_V11_HOTFIX_261226__ = true;

  var HP = {
    v11: null,
    idx: 'ndx',
    range: 756,
    zoneId: null,
    ov: { zone: true, markers: true, ma200: true, temp: true, supertrend: false },
    nativeSetOption: null,
    chartInst: null,
    togglesObserver: null
  };

  function num(v, fb) {
    var n = Number(v);
    return isFinite(n) ? n : (fb !== undefined ? fb : 0);
  }

  function tempColor(t) {
    if (t < 25) return '#22c55e';
    if (t < 40) return '#38bdf8';
    if (t < 60) return '#94a3b8';
    if (t < 75) return '#f59e0b';
    return '#ef4444';
  }

  function zoneIdForTemp(t) {
    if (t < 25) return 'z0_25';
    if (t < 40) return 'z25_40';
    if (t < 60) return 'z40_60';
    if (t < 75) return 'z60_75';
    return 'z75_100';
  }

  function zoneRangeById(id) {
    if (id === 'z0_25') return [0, 25];
    if (id === 'z25_40') return [25, 40];
    if (id === 'z40_60') return [40, 60];
    if (id === 'z60_75') return [60, 75];
    if (id === 'z75_100') return [75, 100.1];
    return null;
  }

  function fmtPct(v, plus) {
    if (v === null || v === undefined || !isFinite(Number(v))) return '-';
    var n = Number(v);
    return (plus && n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  // 1) 다크 알약 토글 CSS 보강 (브라우저 기본 흰색 네모 버튼 원천 차단)
  function injectHotfixCss() {
    if (document.getElementById('ib-v11-hotfix-css')) return;
    var st = document.createElement('style');
    st.id = 'ib-v11-hotfix-css';
    st.textContent = [
      '#sigToggles { display:flex !important; flex-wrap:wrap !important; gap:7px !important; align-items:center !important; margin:10px 0 8px !important; }',
      '#sigToggles .v10-sig-chip { display:inline-flex !important; align-items:center !important; gap:6px !important; padding:6px 12px !important; border-radius:999px !important; background:#111827 !important; border:1px solid rgba(148,163,184,0.28) !important; color:#cbd5e1 !important; font-size:12px !important; font-weight:700 !important; line-height:1.2 !important; cursor:pointer !important; transition:all .15s !important; appearance:none !important; -webkit-appearance:none !important; }',
      '#sigToggles .v10-sig-chip:hover { border-color:rgba(56,189,248,0.6) !important; color:#f8fafc !important; }',
      '#sigToggles .v10-sig-chip.on { background:rgba(16,185,129,0.16) !important; border-color:rgba(16,185,129,0.75) !important; color:#ecfdf5 !important; box-shadow:0 0 0 1px rgba(16,185,129,0.25) !important; }',
      '#sigToggles .v10-sig-chip[data-ov="temp"].on { background:rgba(167,139,250,0.16) !important; border-color:rgba(167,139,250,0.75) !important; color:#f5f3ff !important; }',
      '#sigToggles .v10-sig-chip[data-ov="markers"].on { background:rgba(56,189,248,0.16) !important; border-color:rgba(56,189,248,0.75) !important; color:#f0f9ff !important; }',
      '#sigToggles .v10-sig-chip .v10-sig-dot { width:7px !important; height:7px !important; border-radius:50% !important; display:inline-block !important; flex-shrink:0 !important; }',
      'html.light #sigToggles .v10-sig-chip, body.light-mode #sigToggles .v10-sig-chip { background:#ffffff !important; border-color:#cbd5e1 !important; color:#334155 !important; }',
      'html.light #sigToggles .v10-sig-chip.on, body.light-mode #sigToggles .v10-sig-chip.on { background:#ecfdf5 !important; border-color:#10b981 !important; color:#065f46 !important; }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  // 2) #sigToggles 완전 교체 + 중복 버튼 차단 MutationObserver
  function buildCleanToggles() {
    var box = document.getElementById('sigToggles');
    if (!box) return;

    if (HP.togglesObserver) {
      try { HP.togglesObserver.disconnect(); } catch (e) {}
    }

    var defs = [
      { ov: 'zone', label: '구간음영', dot: '#10b981' },
      { ov: 'markers', label: '저점타점', dot: '#38bdf8' },
      { ov: 'ma200', label: '200일선', dot: '#f59e0b' },
      { ov: 'temp', label: 'v11 온도계', dot: '#a78bfa' },
      { ov: 'supertrend', label: '슈퍼트렌드 피벗', dot: '#10b981' }
    ];

    box.innerHTML = defs.map(function (d) {
      var isOn = !!HP.ov[d.ov];
      return '<button type="button" class="v10-sig-chip' + (isOn ? ' on' : '') + '" data-ov="' + d.ov + '" data-v11-hp="1">' +
        '<span class="v10-sig-dot" style="background:' + d.dot + '"></span>' + d.label +
      '</button>';
    }).join('');

    var btns = box.querySelectorAll('button[data-v11-hp="1"]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        var k = this.getAttribute('data-ov');
        HP.ov[k] = !HP.ov[k];
        this.classList.toggle('on', HP.ov[k]);
        renderHotfixChart();
      }, true);
    }

    HP.togglesObserver = new MutationObserver(function () {
      var kids = box.children;
      var changed = false;
      for (var k = kids.length - 1; k >= 0; k--) {
        if (kids[k].getAttribute('data-v11-hp') !== '1') {
          box.removeChild(kids[k]);
          changed = true;
        }
      }
      if (changed && box.querySelectorAll('button[data-v11-hp="1"]').length !== 5) {
        buildCleanToggles();
      }
    });
    HP.togglesObserver.observe(box, { childList: true });
  }

  // 3) #sigIdx (나스닥100 기본 .on) & #sigRange (3Y=756 기본 .on) 클론 재바인딩
  function syncHeaderButtons() {
    var sigIdx = document.getElementById('sigIdx');
    if (sigIdx) {
      if (sigIdx.getAttribute('data-v11-hp-idx') !== '1') {
        var clonedIdx = sigIdx.cloneNode(true);
        clonedIdx.setAttribute('data-v11-hp-idx', '1');
        sigIdx.parentNode.replaceChild(clonedIdx, sigIdx);
        sigIdx = clonedIdx;
        var ibs = sigIdx.querySelectorAll('button[data-sidx]');
        for (var i = 0; i < ibs.length; i++) {
          ibs[i].addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            var v = this.getAttribute('data-sidx');
            if (v !== 'ndx' && v !== 'spx') return;
            HP.idx = v;
            HP.zoneId = null;
            syncHeaderButtons();
            renderHotfixGaugeCard();
            renderHotfixZones5();
            renderHotfixChart();
            syncBacktestIndex();
          }, true);
        }
      }
      var allIdx = sigIdx.querySelectorAll('button[data-sidx]');
      for (var a = 0; a < allIdx.length; a++) {
        var isOn = allIdx[a].getAttribute('data-sidx') === HP.idx;
        allIdx[a].classList.toggle('on', isOn);
        allIdx[a].classList.toggle('active', isOn);
        allIdx[a].classList.toggle('is-active', isOn);
      }
    }

    var sigRange = document.getElementById('sigRange');
    if (sigRange) {
      if (sigRange.getAttribute('data-v11-hp-rg') !== '1') {
        var clonedRg = sigRange.cloneNode(true);
        clonedRg.setAttribute('data-v11-hp-rg', '1');
        sigRange.parentNode.replaceChild(clonedRg, sigRange);
        sigRange = clonedRg;
        var rbs = sigRange.querySelectorAll('button[data-srg]');
        for (var r = 0; r < rbs.length; r++) {
          rbs[r].addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            HP.range = num(this.getAttribute('data-srg'), 756);
            syncHeaderButtons();
            renderHotfixChart();
          }, true);
        }
      }
      var allRg = sigRange.querySelectorAll('button[data-srg]');
      for (var b = 0; b < allRg.length; b++) {
        var rOn = Number(allRg[b].getAttribute('data-srg')) === HP.range;
        allRg[b].classList.toggle('on', rOn);
        allRg[b].classList.toggle('active', rOn);
        allRg[b].classList.toggle('is-active', rOn);
      }
    }
  }

  function renderHotfixGaugeCard() {
    if (!HP.v11 || !HP.v11[HP.idx] || !HP.v11[HP.idx].current) return;
    var cur = HP.v11[HP.idx].current;
    var temp = num(cur.temp_v11, 50);
    var col = tempColor(temp);
    var idxName = HP.idx === 'ndx' ? '나스닥100' : 'S&P 500';

    var gWrap = document.getElementById('gTemp');
    var card = gWrap ? gWrap.closest('.v9-card') : null;
    if (card) {
      var kicker = card.querySelector('.ib-fg-d1-hud-k, .ib-fg-d1-kicker');
      if (kicker) kicker.textContent = 'V11 2-TIER THERMOMETER · ' + idxName;
    }
    var elVal = document.getElementById('gTempVal');
    if (elVal) { elVal.textContent = temp.toFixed(1) + '°C'; elVal.style.color = col; }
    var elLbl = document.getElementById('gTempLbl');
    if (elLbl) { elLbl.textContent = cur.regime_label || '레짐 분석중'; elLbl.style.borderColor = col; elLbl.style.color = col; }
    var elSub = document.getElementById('gTempD1Sub');
    if (elSub) {
      var m200 = num(cur.ma200_pct, 0);
      elSub.textContent = '1층 레짐 · 200일선 ' + (m200 >= 0 ? '+' : '') + m200.toFixed(1) + '% · HY ' + num(cur.hy_oas, 0).toFixed(2) + '%';
    }
  }

  function renderHotfixZones5() {
    var wrap = document.getElementById('ibDisp6Wrap');
    if (!wrap || !HP.v11 || !HP.v11[HP.idx]) return;
    var pack = HP.v11[HP.idx];
    var zones = pack.zones_5 || [];
    if (!zones.length) return;

    var curTemp = num(pack.current && pack.current.temp_v11, 50);
    var curZoneId = zoneIdForTemp(curTemp);
    if (!HP.zoneId) HP.zoneId = curZoneId;

    var active = zones[0];
    for (var i = 0; i < zones.length; i++) {
      if (zones[i].id === HP.zoneId) { active = zones[i]; break; }
    }

    var idxName = HP.idx === 'ndx' ? '나스닥100' : 'S&P 500';
    var btnsHtml = zones.map(function (z) {
      var isSel = z.id === active.id;
      var isNow = z.id === curZoneId;
      var daysTxt = num(z.days, 0) > 0 ? ' (' + z.days.toLocaleString('ko-KR') + '일)' : '';
      return '<button type="button" class="ib-v11-z5-btn' + (isSel ? ' is-active' : '') + '" data-hp-zone="' + z.id + '">' +
        (isNow ? '<span class="z-now" title="현재 구간"></span>' : '') +
        z.label + daysTxt +
      '</button>';
    }).join('');

    var krw12m = num(active.krw_10m_12m_avg, 0);
    var krwTxt = krw12m > 0 ? Math.round(krw12m / 10000).toLocaleString('ko-KR') + '만 원' : '-';

    wrap.innerHTML =
      '<div class="ib-v11-z5-head">' +
        '<div class="ib-v11-z5-title">' + idxName + ' v11 종합온도 5구간 실측 성적표 (구간 클릭 시 차트 음영 표시)</div>' +
        '<span class="ib-v11-z5-action">' + (active.action || '분할 대응') + '</span>' +
      '</div>' +
      '<div class="ib-v11-z5-chips">' + btnsHtml + '</div>' +
      '<div class="ib-v11-z5-stats">' +
        '<div class="ib-v11-z5-box">' +
          '<div class="k">3개월 후 · ' + (active.days ? active.days.toLocaleString('ko-KR') + '일 표본' : '') + '</div>' +
          '<div class="v">승률 ' + fmtPct(active.win_3m, false) + '</div>' +
          '<div class="s">평균 ' + fmtPct(active.avg_3m, true) + ' · 중앙 ' + fmtPct(active.med_3m, true) + '</div>' +
        '</div>' +
        '<div class="ib-v11-z5-box">' +
          '<div class="k">6개월 후</div>' +
          '<div class="v">승률 ' + fmtPct(active.win_6m, false) + '</div>' +
          '<div class="s">평균 ' + fmtPct(active.avg_6m, true) + ' · 중앙 ' + fmtPct(active.med_6m, true) + '</div>' +
        '</div>' +
        '<div class="ib-v11-z5-box">' +
          '<div class="k">12개월 후 · 1,000만 원 평균</div>' +
          '<div class="v">승률 ' + fmtPct(active.win_12m, false) + '</div>' +
          '<div class="s">평균 ' + fmtPct(active.avg_12m, true) + ' · 평가액 <strong style="color:#38bdf8;">' + krwTxt + '</strong></div>' +
        '</div>' +
      '</div>';

    var zBtns = wrap.querySelectorAll('[data-hp-zone]');
    for (var b = 0; b < zBtns.length; b++) {
      zBtns[b].addEventListener('click', function () {
        HP.zoneId = this.getAttribute('data-hp-zone');
        renderHotfixZones5();
        renderHotfixChart();
      });
    }
  }

  function calcSimpleSupertrend(closes) {
    var n = closes.length;
    var st = new Array(n);
    var dir = 1;
    for (var i = 0; i < n; i++) {
      var trSum = 0, cnt = 0;
      for (var k = Math.max(1, i - 9); k <= i; k++) {
        trSum += Math.abs(closes[k] - closes[k - 1]);
        cnt++;
      }
      var atr = cnt ? (trSum / cnt) : closes[i] * 0.015;
      var up = closes[i] - 3 * atr;
      var dn = closes[i] + 3 * atr;
      if (i === 0) {
        st[i] = up;
      } else if (dir === 1) {
        st[i] = Math.max(up, st[i - 1]);
        if (closes[i] < st[i]) { dir = -1; st[i] = dn; }
      } else {
        st[i] = Math.min(dn, st[i - 1]);
        if (closes[i] > st[i]) { dir = 1; st[i] = up; }
      }
    }
    return st;
  }

  // 4) ECharts #v10SignalOverlayChart 독점 가드 (레거시 S&P500/1Y/5지표/BUY 덮어쓰기 원천 차단)
  function lockOverlayChartInstance(dom) {
    if (!dom || !window.echarts) return null;
    var inst = window.echarts.getInstanceByDom(dom) || window.echarts.init(dom);
    if (!inst) return null;
    if (inst.__ibV11HotfixLocked) {
      HP.chartInst = inst;
      return inst;
    }
    var proto = Object.getPrototypeOf(inst);
    var nativeFn = (proto && typeof proto.setOption === 'function') ? proto.setOption : inst.setOption;
    HP.nativeSetOption = nativeFn;
    HP.chartInst = inst;

    try {
      Object.defineProperty(inst, 'setOption', {
        configurable: true,
        writable: false,
        value: function (opt, notMerge, lazyUpdate) {
          if (opt && opt.__ibV11Hotfix === true) {
            return nativeFn.call(this, opt, notMerge, lazyUpdate);
          }
          // 레거시 차트 덮어쓰기 시도 차단 -> v11 데이터 로드 완료 시 즉시 v11 차트 유지
          if (HP.v11) {
            setTimeout(renderHotfixChart, 0);
          }
          return undefined;
        }
      });
      inst.__ibV11HotfixLocked = true;
    } catch (e) {
      inst.setOption = function (opt, notMerge, lazyUpdate) {
        if (opt && opt.__ibV11Hotfix === true) {
          return nativeFn.call(this, opt, notMerge, lazyUpdate);
        }
        if (HP.v11) setTimeout(renderHotfixChart, 0);
      };
      inst.__ibV11HotfixLocked = true;
    }
    return inst;
  }

  function renderHotfixLegend(dom, idxLabel, lastClose, lastT11) {
    if (!dom || !dom.parentNode) return;
    var bar = document.getElementById('ibTossSignalLegendBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'ibTossSignalLegendBar';
      bar.className = 'ib-toss-legend-bar';
      dom.parentNode.insertBefore(bar, dom);
    }
    var stItem = HP.ov.supertrend ? '<span class="ib-toss-sub-item"><span class="ib-toss-thin-mint"></span>슈퍼트렌드</span>' : '';
    bar.innerHTML =
      '<span class="ib-toss-main-key"><span class="ib-toss-main-line"></span><span>' + idxLabel + ' (메인 지수 ' + Number(lastClose).toLocaleString('ko-KR', { maximumFractionDigits: 2 }) + ')</span></span>' +
      '<span class="ib-toss-sub-keys">' +
        '<span class="ib-toss-sub-item"><span class="ib-toss-dash"></span>200일선</span>' +
        stItem +
        '<span class="ib-toss-sub-item"><span class="ib-toss-thin-purple" style="background:#a78bfa;"></span>하단 v11 종합온도 (' + Number(lastT11).toFixed(1) + '°C)</span>' +
        '<span class="ib-toss-sub-item" style="color:#4ade80;">● 신호 발생일</span>' +
      '</span>';
  }

  // 5) 메인 오버레이 차트 렌더링 (토스 클린라인 + 3Y + v11 종합온도 + 매수/과열존 음영 + callouts_3y 배지)
  function renderHotfixChart() {
    var dom = document.getElementById('v10SignalOverlayChart');
    if (!dom || !window.echarts || !HP.v11 || !HP.v11[HP.idx]) return;

    var inst = lockOverlayChartInstance(dom);
    if (!inst) return;

    var pack = HP.v11[HP.idx];
    var full = pack.series || [];
    if (!full.length) return;

    var sliceLen = Math.min(full.length, HP.range);
    var rows = full.slice(full.length - sliceLen);
    var dates = rows.map(function (r) { return r.d; });
    var closes = rows.map(function (r) { return r.c; });
    var ma200 = rows.map(function (r) { return r.m200; });
    var t11 = rows.map(function (r) { return r.t11; });

    var isMob = window.innerWidth <= 768;
    var isLight = document.documentElement.classList.contains('light') || document.body.classList.contains('light-mode');
    var idxLabel = HP.idx === 'ndx' ? '나스닥100' : 'S&P 500';
    var mainColor = isLight ? '#0284c7' : '#38bdf8';
    var lastIdx = closes.length - 1;
    var lastClose = closes[lastIdx];
    var lastT11 = t11[lastIdx];

    // 선택 구간(5구간) 음영
    var zoneAreas = [];
    if (HP.ov.zone && HP.zoneId) {
      var zr = zoneRangeById(HP.zoneId);
      if (zr) {
        var inSeg = false, segStart = null;
        var zCol = HP.zoneId === 'z0_25' ? 'rgba(16,185,129,0.16)'
                 : HP.zoneId === 'z25_40' ? 'rgba(56,189,248,0.13)'
                 : HP.zoneId === 'z75_100' ? 'rgba(239,68,68,0.15)'
                 : 'rgba(148,163,184,0.09)';
        for (var i = 0; i < rows.length; i++) {
          var v = num(t11[i], 50);
          var hit = v >= zr[0] && v < zr[1];
          if (hit && !inSeg) { inSeg = true; segStart = dates[i]; }
          if ((!hit || i === rows.length - 1) && inSeg) {
            zoneAreas.push([{ xAxis: segStart, itemStyle: { color: zCol } }, { xAxis: hit ? dates[i] : dates[i - 1] }]);
            inSeg = false;
          }
        }
      }
    }

    // callouts_3y 과거 신호 발생일 배지 (온도 + 6M 수익률, 겹침 방지 상/하 교대)
    var dateToIdx = {};
    for (var di = 0; di < dates.length; di++) dateToIdx[dates[di]] = di;
    var calloutPoints = [];
    if (HP.ov.markers && pack.callouts_3y && pack.callouts_3y.length) {
      var visibleCos = [];
      for (var ci = 0; ci < pack.callouts_3y.length; ci++) {
        var co = pack.callouts_3y[ci];
        if (dateToIdx[co.date] !== undefined) visibleCos.push(co);
      }
      for (var vi = 0; vi < visibleCos.length; vi++) {
        var c = visibleCos[vi];
        var f6 = (c.fwd_6m_pct !== null && c.fwd_6m_pct !== undefined)
          ? ' → 6M ' + (c.fwd_6m_pct >= 0 ? '+' : '') + Number(c.fwd_6m_pct).toFixed(1) + '%'
          : ' (저점 진행)';
        var isRightEdge = dateToIdx[c.date] > dates.length * 0.86;
        calloutPoints.push({
          value: [c.date, c.price],
          label: {
            show: true,
            position: isRightEdge ? 'left' : (vi % 2 === 0 ? 'bottom' : 'top'),
            distance: 8,
            formatter: Number(c.temp_v11).toFixed(1) + '°C' + f6,
            fontSize: isMob ? 9.5 : 10.5,
            fontWeight: 800,
            color: '#dcfce7',
            backgroundColor: 'rgba(5,46,22,0.92)',
            borderColor: 'rgba(34,197,94,0.75)',
            borderWidth: 1,
            borderRadius: 6,
            padding: [3, 7]
          }
        });
      }
    }

    var showSub = !!HP.ov.temp;
    var grids = showSub ? [
      { left: isMob ? 10 : 14, right: isMob ? 56 : 68, top: 26, height: '54%' },
      { left: isMob ? 10 : 14, right: isMob ? 56 : 68, top: '69%', height: '23%' }
    ] : [
      { left: isMob ? 10 : 14, right: isMob ? 56 : 68, top: 26, bottom: 30 }
    ];

    var xAxes = showSub ? [
      { type: 'category', data: dates, gridIndex: 0, boundaryGap: false, axisLine: { show: false }, axisTick: { show: false }, axisLabel: { show: false } },
      {
        type: 'category', data: dates, gridIndex: 1, boundaryGap: false,
        axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } },
        axisTick: { show: false },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, hideOverlap: true, formatter: function (v) { return String(v).slice(2, 7); } }
      }
    ] : [
      {
        type: 'category', data: dates, gridIndex: 0, boundaryGap: false,
        axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } },
        axisTick: { show: false },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, hideOverlap: true, formatter: function (v) { return String(v).slice(2, 7); } }
      }
    ];

    var yAxes = showSub ? [
      {
        type: 'value', gridIndex: 0, position: 'right', scale: true,
        splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.18)' : 'rgba(148,163,184,0.08)', type: 'dashed' } },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5 }
      },
      {
        type: 'value', gridIndex: 1, position: 'right', min: 0, max: 100, interval: 25,
        splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.16)' : 'rgba(148,163,184,0.08)' } },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10, formatter: function (v) { return v + '°'; } }
      }
    ] : [
      {
        type: 'value', gridIndex: 0, position: 'right', scale: true,
        splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.18)' : 'rgba(148,163,184,0.08)', type: 'dashed' } },
        axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5 }
      }
    ];

    var fmtLast = Number(lastClose).toLocaleString('ko-KR', { maximumFractionDigits: 0 });
    var series = [
      {
        name: idxLabel,
        type: 'line',
        xAxisIndex: 0, yAxisIndex: 0,
        data: closes,
        showSymbol: false,
        smooth: 0.2,
        z: 6,
        itemStyle: { color: mainColor },
        lineStyle: { color: mainColor, width: isMob ? 1.35 : 1.5, cap: 'round', join: 'round' },
        areaStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: isLight ? 'rgba(2,132,199,0.16)' : 'rgba(56,189,248,0.20)' },
              { offset: 1, color: 'rgba(56,189,248,0.01)' }
            ]
          }
        },
        markPoint: {
          symbol: 'circle', symbolSize: 8, silent: true, z: 10,
          itemStyle: { color: mainColor, borderColor: isLight ? '#ffffff' : '#0f172a', borderWidth: 2 },
          label: {
            show: true, position: 'top', distance: 8,
            formatter: idxLabel + ' ' + fmtLast,
            backgroundColor: isLight ? '#0284c7' : '#38bdf8',
            color: isLight ? '#ffffff' : '#082f49',
            fontSize: 10.5, fontWeight: 800, padding: [3, 7], borderRadius: 999
          },
          data: [{ coord: [lastIdx, lastClose] }]
        },
        markLine: {
          silent: true, symbol: ['none', 'none'],
          lineStyle: { color: isLight ? 'rgba(2,132,199,0.28)' : 'rgba(56,189,248,0.32)', type: 'dashed', width: 1 },
          label: { show: false },
          data: [{ yAxis: lastClose }]
        },
        markArea: zoneAreas.length ? { silent: true, data: zoneAreas } : undefined
      }
    ];

    if (HP.ov.ma200) {
      series.push({
        name: '200일선', type: 'line', xAxisIndex: 0, yAxisIndex: 0,
        data: ma200, showSymbol: false, z: 2,
        lineStyle: { color: isLight ? 'rgba(100,116,139,0.58)' : 'rgba(226,232,240,0.48)', width: 1.0, type: 'dashed' }
      });
    }

    if (HP.ov.supertrend) {
      series.push({
        name: '슈퍼트렌드 피벗', type: 'line', xAxisIndex: 0, yAxisIndex: 0,
        data: calcSimpleSupertrend(closes), showSymbol: false, z: 2,
        lineStyle: { color: '#10b981', width: 1.0, opacity: 0.7 }
      });
    }

    if (calloutPoints.length) {
      series.push({
        name: 'v11 신호 발생일', type: 'scatter', xAxisIndex: 0, yAxisIndex: 0,
        z: 12, symbol: 'circle', symbolSize: isMob ? 7 : 8,
        itemStyle: { color: '#22c55e', borderColor: '#052e16', borderWidth: 1.8 },
        data: calloutPoints
      });
    }

    if (showSub) {
      series.push({
        name: 'v11 종합온도', type: 'line', xAxisIndex: 1, yAxisIndex: 1,
        data: t11, showSymbol: false, smooth: 0.2, z: 4,
        lineStyle: { color: '#a78bfa', width: 1.45 },
        areaStyle: { color: 'rgba(167,139,250,0.10)' },
        markLine: {
          silent: true, symbol: ['none', 'none'], label: { show: false },
          data: [
            { yAxis: 30, lineStyle: { color: 'rgba(16,185,129,0.55)', type: 'dashed', width: 1 } },
            { yAxis: 75, lineStyle: { color: 'rgba(239,68,68,0.55)', type: 'dashed', width: 1 } }
          ]
        },
        markArea: {
          silent: true,
          data: [
            [
              { yAxis: 0, itemStyle: { color: 'rgba(16,185,129,0.14)' }, label: { show: true, position: 'insideLeft', formatter: '0~30°C 저평가 구간', color: '#34d399', fontSize: 10, fontWeight: 700 } },
              { yAxis: 30 }
            ],
            [
              { yAxis: 75, itemStyle: { color: 'rgba(239,68,68,0.14)' }, label: { show: true, position: 'insideLeft', formatter: '75~100°C 과열존', color: '#f87171', fontSize: 10, fontWeight: 700 } },
              { yAxis: 100 }
            ]
          ]
        }
      });
    }

    var option = {
      __ibV11Hotfix: true,
      backgroundColor: 'transparent',
      animation: false,
      graphic: showSub ? [
        {
          type: 'text',
          left: isMob ? 12 : 18,
          top: '63.5%',
          style: {
            text: '보조지표 · v11 종합온도 (0~100°C)',
            fill: isLight ? '#475569' : '#94a3b8',
            font: '700 11px Pretendard, -apple-system, sans-serif'
          }
        }
      ] : [],
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross', lineStyle: { color: 'rgba(56,189,248,0.38)', type: 'dashed' } },
        backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
        borderColor: 'rgba(56,189,248,0.35)',
        borderWidth: 1,
        textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 },
        formatter: function (params) {
          if (!params || !params.length) return '';
          var d = params[0].axisValue;
          var pos = dateToIdx[d];
          var row = pos !== undefined ? rows[pos] : null;
          if (!row) return d;
          var diff = row.m200 ? (((row.c / row.m200) - 1) * 100) : 0;
          return '<div style="font-weight:700;margin-bottom:4px;">' + d + '</div>' +
            '<div>' + idxLabel + ': <strong>' + Number(row.c).toLocaleString('en-US', { maximumFractionDigits: 2 }) + '</strong></div>' +
            '<div>200일선: ' + Number(row.m200).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' (' + (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%)</div>' +
            '<div>v11 종합온도: <strong style="color:' + tempColor(row.t11) + ';">' + Number(row.t11).toFixed(1) + '°C</strong></div>';
        }
      },
      axisPointer: { link: [{ xAxisIndex: 'all' }] },
      grid: grids,
      xAxis: xAxes,
      yAxis: yAxes,
      series: series
    };

    inst.setOption(option, true);
    renderHotfixLegend(dom, idxLabel, lastClose, lastT11);
  }

  // 백테스트 카드의 지수 전환 동기화 (active period 유지)
  function syncBacktestIndex() {
    var activeTab = document.querySelector('#ibT3Kpis .ib-v11-bt-tab.is-active');
    if (activeTab) {
      // 기존 IB_HOME_V11_OVERHAUL_261225의 백테스트 카드가 현재 선택 지수를 읽을 수 있도록 이벤트 대신 직접 제목/KPI 갱신
      if (!HP.v11 || !HP.v11[HP.idx] || !HP.v11[HP.idx].backtest_compare) return;
      var card = document.getElementById('ibTier3KillerCard');
      if (!card) return;
      var h2 = card.querySelector('h2, .v9-title, .ib-tier-title');
      var idxName = HP.idx === 'ndx' ? '나스닥100' : 'S&P 500';
      if (h2) h2.textContent = idxName + ' 4대 전략 실측 성과 비교 (존버 · 200일선 · v11 온도계 · 공탐)';
    }
  }

  function runHotfix() {
    injectHotfixCss();
    syncHeaderButtons();
    buildCleanToggles();
    if (HP.v11) {
      renderHotfixGaugeCard();
      renderHotfixZones5();
      renderHotfixChart();
    }
  }

  function bootHotfix() {
    injectHotfixCss();
    syncHeaderButtons();
    buildCleanToggles();

    fetch('./data/temp_v11.json?v=261226', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        HP.v11 = data;
        runHotfix();
        // 레거시 index.html renderSignalOverlay() 및 bootToss(2400ms) 이후에도 100% v11 고정
        setTimeout(runHotfix, 400);
        setTimeout(runHotfix, 1200);
        setTimeout(runHotfix, 2600);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootHotfix);
  } else {
    bootHotfix();
  }
  window.addEventListener('load', function () {
    setTimeout(runHotfix, 300);
    setTimeout(runHotfix, 2600);
  });
})();


/* ============================================================================
 * IB_HOME_V11_BT_SYNC_AND_CLEAN_261226 (site-ui-chart-qa 최종 마감 패치)
 * 1) [FAIL 수정] 나스닥100 <-> S&P 500 전환 시 백테스트 카드(제목 + 4대 전략 KPI + 5Y/10Y/36Y 차트) 전체 재렌더링
 * 2) [WARN 차단] 구버전 .v10-ov-btn 즉시 숨김(CSS 동기 주입) 및 제거로 초기 로드 흰색 버튼 깜빡임 0건 보장
 * ============================================================================ */
(function () {
  'use strict';

  var pathname = (window.location && window.location.pathname) || '/';
  var isHome = pathname === '/' || pathname === '/index.html' || (/\/index\.html$/.test(pathname) && pathname.split('/').filter(Boolean).length <= 1);
  if (!isHome) return;
  if (window.__IB_HOME_V11_BT_SYNC_AND_CLEAN_261226__) return;
  window.__IB_HOME_V11_BT_SYNC_AND_CLEAN_261226__ = true;

  // 2) 파싱 즉시 동기 CSS 주입 -> .v10-ov-btn 초기 깜빡임 원천 차단
  (function injectNoFlashCss() {
    if (document.getElementById('ib-v11-noflash-css')) return;
    var st = document.createElement('style');
    st.id = 'ib-v11-noflash-css';
    st.textContent = '#sigToggles .v10-ov-btn, .v10-ov-btn { display: none !important; visibility: hidden !important; }';
    (document.head || document.documentElement).appendChild(st);
  })();

  var BT = {
    v11: null,
    mkt: null,
    idx: 'ndx',
    period: 'y5'
  };

  function safeNum(v, fb) {
    var n = Number(v);
    return isFinite(n) ? n : (fb !== undefined ? fb : 0);
  }

  function fmtPct(v, showPlus) {
    if (v === null || v === undefined || !isFinite(Number(v))) return '-';
    var n = Number(v);
    return (showPlus && n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  function fmtKrwFromEq(eq) {
    var n = safeNum(eq, 0);
    if (n <= 0) return '-';
    var man = n * 10;
    if (man >= 10000) return (man / 10000).toFixed(2) + '억 원';
    return Math.round(man).toLocaleString('ko-KR') + '만 원';
  }

  function compute5YCurvesFor(rows) {
    var n = rows.length;
    if (n < 2) return null;
    var dailyCash = Math.pow(1.03, 1 / 252) - 1;
    var dates = [rows[0].d];
    var bh = [1000], ma = [1000], v11 = [1000];
    var fgMap = {};
    if (BT.mkt && BT.mkt.fg_history && Array.isArray(BT.mkt.fg_history)) {
      for (var fi = 0; fi < BT.mkt.fg_history.length; fi++) {
        var fItem = BT.mkt.fg_history[fi];
        if (fItem && fItem.d) fgMap[fItem.d] = safeNum(fItem.v, 50);
      }
    }
    var hasFg = Object.keys(fgMap).length > 100;
    var fg = hasFg ? [1000] : null;
    var fgIn = true;

    for (var i = 1; i < n; i++) {
      var prev = rows[i - 1];
      var cur = rows[i];
      var ret = prev.c > 0 ? (cur.c / prev.c - 1) : 0;
      dates.push(cur.d);
      bh.push(Number((bh[i - 1] * (1 + ret)).toFixed(1)));
      var inMa = prev.m200 > 0 ? (prev.c >= prev.m200) : true;
      ma.push(Number((ma[i - 1] * (1 + (inMa ? ret : dailyCash))).toFixed(1)));
      var inV11 = (prev.regime === 'BULL_TREND' || prev.regime === 'BULL_DIP');
      v11.push(Number((v11[i - 1] * (1 + (inV11 ? ret : dailyCash))).toFixed(1)));
      if (hasFg) {
        var fv = fgMap[prev.d];
        if (fv !== undefined) {
          if (fv <= 25) fgIn = true;
          else if (fv >= 75) fgIn = false;
        }
        fg.push(Number((fg[i - 1] * (1 + (fgIn ? ret : dailyCash))).toFixed(1)));
      }
    }
    return { dates: dates, bh: bh, ma: ma, v11: v11, fg: fg };
  }

  function renderFullBacktest(idxOverride, periodOverride) {
    if (idxOverride === 'ndx' || idxOverride === 'spx') BT.idx = idxOverride;
    if (periodOverride === 'y5' || periodOverride === 'y10' || periodOverride === 'y36') BT.period = periodOverride;
    if (!BT.v11 || !BT.v11[BT.idx] || !BT.v11[BT.idx].backtest_compare) return;

    var card = document.getElementById('ibTier3KillerCard');
    if (!card) return;

    var pack = BT.v11[BT.idx];
    var btAll = pack.backtest_compare;
    var pKey = btAll[BT.period] ? BT.period : 'y5';
    var bt = btAll[pKey];
    if (!bt || !bt.strategies) return;

    var idxName = BT.idx === 'ndx' ? '나스닥100' : 'S&P 500';
    var h2 = card.querySelector('h2, .v9-title, .ib-tier-title');
    if (h2) h2.textContent = idxName + ' 4대 전략 실측 성과 비교 (존버 · 200일선 · v11 온도계 · 공탐)';

    var kpiWrap = document.getElementById('ibT3Kpis');
    if (kpiWrap) {
      var st = bt.strategies;
      var items = [
        { key: 'bh', title: '존버 (Buy & Hold)', color: '#94a3b8', winner: false, d: st.bh },
        { key: 'ma200', title: '200일선 단독', color: '#f59e0b', winner: false, d: st.ma200 },
        { key: 'v11', title: 'v11 온도계 (2단 구조)', color: '#22c55e', winner: true, d: st.v11 },
        { key: 'fg', title: '공포탐욕(FG) 단독', color: '#38bdf8', winner: false, d: st.fg }
      ];

      var tabsHtml =
        '<div class="ib-v11-bt-bar">' +
          '<div class="ib-v11-bt-tabs">' +
            '<button type="button" class="ib-v11-bt-tab' + (pKey === 'y5' ? ' is-active' : '') + '" data-bt-sync-p="y5">최근 5년</button>' +
            '<button type="button" class="ib-v11-bt-tab' + (pKey === 'y10' ? ' is-active' : '') + '" data-bt-sync-p="y10">최근 10년</button>' +
            '<button type="button" class="ib-v11-bt-tab' + (pKey === 'y36' ? ' is-active' : '') + '" data-bt-sync-p="y36">36년 장기</button>' +
          '</div>' +
          '<div class="ib-v11-bt-meta">' + idxName + ' · ' + (bt.start_date || '') + ' ~ ' + (bt.end_date || '') + ' (' + bt.years + '년 · 신호 확정 기준 · 현금 연 3%)</div>' +
        '</div>';

      var cardsHtml = '<div class="ib-v11-bt-grid">' + items.map(function (it) {
        if (!it.d) return '';
        var d = it.d;
        var eqTxt = fmtKrwFromEq(d.final_equity);
        var noteHtml = d.note ? '<div class="note">※ ' + d.note + '</div>' : '';
        return '<div class="ib-v11-bt-card' + (it.winner ? ' is-winner' : '') + '" style="border-top-color:' + it.color + ';">' +
          '<div class="nm"><span>' + it.title + '</span>' + (it.winner ? '<span class="badge-win">Sharpe·Calmar 1위</span>' : '') + '</div>' +
          '<div class="cagr">연복리 ' + fmtPct(d.cagr, true) + '</div>' +
          '<div class="sub">최대낙폭 <span class="mdd">' + fmtPct(d.mdd, false) + '</span> · 1,000만→<span class="eq">' + eqTxt + '</span></div>' +
          '<div class="sub">Sharpe ' + safeNum(d.sharpe, 0).toFixed(2) + ' · Calmar ' + safeNum(d.calmar, 0).toFixed(2) + ' · 매매 ' + safeNum(d.trades, 0) + '회</div>' +
          noteHtml +
        '</div>';
      }).join('') + '</div>';

      kpiWrap.innerHTML = tabsHtml + cardsHtml;
      var pBtns = kpiWrap.querySelectorAll('[data-bt-sync-p]');
      for (var i = 0; i < pBtns.length; i++) {
        pBtns[i].addEventListener('click', function () {
          renderFullBacktest(BT.idx, this.getAttribute('data-bt-sync-p'));
        });
      }
    }

    var chartDom = document.getElementById('ibKillerEquityChart');
    if (chartDom && window.echarts) {
      var inst = window.echarts.getInstanceByDom(chartDom) || window.echarts.init(chartDom);
      var isLight = document.documentElement.classList.contains('light') || document.body.classList.contains('light-mode');
      var isMob = window.innerWidth <= 768;

      if (pKey === 'y5' && pack.series && pack.series.length > 20) {
        var curves = compute5YCurvesFor(pack.series);
        var lineSeries = [
          { name: 'v11 온도계', type: 'line', data: curves.v11, showSymbol: false, lineStyle: { color: '#22c55e', width: 2.2 }, z: 4 },
          { name: '존버 (B&H)', type: 'line', data: curves.bh, showSymbol: false, lineStyle: { color: '#94a3b8', width: 1.4, type: 'dashed' }, z: 2 },
          { name: '200일선 단독', type: 'line', data: curves.ma, showSymbol: false, lineStyle: { color: '#f59e0b', width: 1.5 }, z: 3 }
        ];
        if (curves.fg) {
          lineSeries.push({ name: '공탐(FG) 단독', type: 'line', data: curves.fg, showSymbol: false, lineStyle: { color: '#38bdf8', width: 1.4 }, z: 2 });
        }
        inst.setOption({
          animation: false,
          tooltip: {
            trigger: 'axis',
            backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
            borderColor: 'rgba(56,189,248,0.35)',
            textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 },
            valueFormatter: function (v) { return Math.round(v).toLocaleString('ko-KR') + '만 원'; }
          },
          legend: { top: 0, left: 0, textStyle: { color: isLight ? '#334155' : '#cbd5e1', fontSize: 11.5 } },
          grid: { left: isMob ? 10 : 16, right: isMob ? 56 : 66, top: 34, bottom: 26 },
          xAxis: {
            type: 'category', data: curves.dates, boundaryGap: false,
            axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, formatter: function (v) { return String(v).slice(2, 7); } },
            axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } }
          },
          yAxis: {
            type: 'value', position: 'right', scale: true,
            splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
            axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, formatter: function (v) { return Math.round(v).toLocaleString('ko-KR') + '만'; } }
          },
          series: lineSeries
        }, true);
      } else {
        var s = bt.strategies;
        var names = ['존버 (B&H)', '200일선 단독', 'v11 온도계', '공탐(FG)'];
        var cagrs = [safeNum(s.bh && s.bh.cagr), safeNum(s.ma200 && s.ma200.cagr), safeNum(s.v11 && s.v11.cagr), safeNum(s.fg && s.fg.cagr)];
        var mdds = [Math.abs(safeNum(s.bh && s.bh.mdd)), Math.abs(safeNum(s.ma200 && s.ma200.mdd)), Math.abs(safeNum(s.v11 && s.v11.mdd)), Math.abs(safeNum(s.fg && s.fg.mdd))];
        inst.setOption({
          animation: false,
          tooltip: {
            trigger: 'axis', axisPointer: { type: 'shadow' },
            backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
            textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 }
          },
          legend: { top: 0, left: 0, textStyle: { color: isLight ? '#334155' : '#cbd5e1', fontSize: 11.5 } },
          grid: { left: 16, right: 20, top: 36, bottom: 28, containLabel: true },
          xAxis: { type: 'category', data: names, axisLabel: { color: isLight ? '#334155' : '#e2e8f0', fontSize: 11.5, fontWeight: 700 } },
          yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
            axisLabel: { color: isLight ? '#475569' : '#94a3b8', formatter: '{value}%' }
          },
          series: [
            {
              name: '연복리 CAGR (%)', type: 'bar', barMaxWidth: 34,
              itemStyle: { color: '#22c55e', borderRadius: [6, 6, 0, 0] },
              label: { show: true, position: 'top', color: '#4ade80', fontWeight: 700, formatter: '+{c}%' },
              data: cagrs
            },
            {
              name: '최대낙폭 MDD 크기 (%)', type: 'bar', barMaxWidth: 34,
              itemStyle: { color: '#ef4444', borderRadius: [6, 6, 0, 0] },
              label: { show: true, position: 'top', color: '#f87171', fontWeight: 700, formatter: '-{c}%' },
              data: mdds
            }
          ]
        }, true);
      }
    }

    var assumeEl = card.querySelector('.ib-one-assume');
    if (assumeEl) {
      assumeEl.textContent = (BT.v11.meta && BT.v11.meta.source_label ? BT.v11.meta.source_label + ' · ' : '') +
        '신호일 종가 체결 가정(익일 체결·비용 반영 시 성과 차이 가능) · 현금대기 연 3.0% 가정 · 과거 성과는 미래 수익을 보장하지 않습니다';
    }
  }

  window.__IB_V11_RENDER_BT__ = renderFullBacktest;

  // #sigIdx 지수 전환 클릭을 문서 캡처 단계에서 감지해 백테스트 카드·차트 100% 연동
  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('#sigIdx button[data-sidx]') : null;
    if (!btn) return;
    var nextIdx = btn.getAttribute('data-sidx');
    if (nextIdx === 'ndx' || nextIdx === 'spx') {
      BT.idx = nextIdx;
      setTimeout(function () { renderFullBacktest(nextIdx, BT.period); }, 10);
    }
  }, true);

  function bootBtSync() {
    var p1 = fetch('./data/temp_v11.json?v=261226b', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    var p2 = fetch('./data/market_data.json?v=261226b', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    Promise.all([p1, p2]).then(function (res) {
      BT.v11 = res[0];
      BT.mkt = res[1];
      renderFullBacktest(BT.idx, BT.period);
      setTimeout(function () { renderFullBacktest(BT.idx, BT.period); }, 700);
      setTimeout(function () { renderFullBacktest(BT.idx, BT.period); }, 1600);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootBtSync);
  } else {
    bootBtSync();
  }
})();


/* ============================================================================
 * IB_HOME_MIJANG_THERMO_POLISH_261226
 * 대표님 스크린샷 빨간 표기 전수 반영:
 * 1) 온도탭 3대 게이지 상단 얇은 컬러 그라데이션 줄 추가 (#v10SignalCard와 통일)
 * 2) 3대 게이지 세로 크기 대폭 축소 (빈 여백·하단 푸터 삭제, 컴팩트 패딩/게이지) -> 첫 화면에 차트 노출
 * 3) 공탐 '1년 전(1Y)' 삭제, 낙폭 '1달 지수 변화' 삭제 + '104주 최고가'->'2년 최고가' + 최고가 옆 '(YY.MM.DD)' 표시
 * 4) 'v11 온도계/종합온도' -> '시장 심리 온도' 명칭 전면 통일 + '1층 레짐' 전문용어 제거 + 4축 테이블 MutationObserver 고정
 * 5) 3대 게이지 하단 푸터(.v9-card-foot) 3곳 모두 제거
 * ============================================================================ */
(function () {
  'use strict';

  var pathname = (window.location && window.location.pathname) || '/';
  var isHome = pathname === '/' || pathname === '/index.html' || (/\/index\.html$/.test(pathname) && pathname.split('/').filter(Boolean).length <= 1);
  if (!isHome) return;
  if (window.__IB_HOME_MIJANG_THERMO_POLISH_261226__) return;
  window.__IB_HOME_MIJANG_THERMO_POLISH_261226__ = true;

  var MJ = {
    v11: null,
    idx: 'ndx',
    fgObs: null,
    ddObs: null,
    tempObs: null
  };

  function safeNum(v, fb) {
    var n = Number(v);
    return isFinite(n) ? n : (fb !== undefined ? fb : 0);
  }

  function axisTag(val) {
    var v = safeNum(val, 50);
    if (v < 25) return { txt: '극공포', col: '#22c55e' };
    if (v < 40) return { txt: '냉각', col: '#38bdf8' };
    if (v < 60) return { txt: '중립', col: '#94a3b8' };
    if (v < 75) return { txt: '낙관', col: '#f59e0b' };
    return { txt: '과열', col: '#ef4444' };
  }

  // 1) 상단 얇은 컬러줄 + 3대 게이지 세로 컴팩트 + 불필요 행/푸터 완전 제거 CSS
  function injectPolishCss() {
    if (document.getElementById('ib-mijang-polish-css')) return;
    var st = document.createElement('style');
    st.id = 'ib-mijang-polish-css';
    st.textContent = [
      /* 1. 온도탭 첫 화면 3대 게이지 컨테이너 상단 얇은 컬러줄 */
      '#tab-temp .v9-gauges-3 { position: relative !important; overflow: hidden !important; margin-top: 6px !important; margin-bottom: 12px !important; padding: 12px 12px 10px !important; border-radius: 16px !important; border: 1px solid rgba(56,189,248,0.18) !important; background: rgba(15,23,42,0.55) !important; }',
      '#tab-temp .v9-gauges-3::before { content: "" !important; position: absolute !important; top: 0 !important; left: 0 !important; right: 0 !important; height: 2.5px !important; background: linear-gradient(90deg, #38bdf8 0%, #22c55e 52%, #a78bfa 100%) !important; z-index: 5 !important; }',
      /* 2. 3대 게이지 카드 세로 크기 대폭 축소 (차트가 첫 화면에 바로 보이도록) */
      '#tab-temp .v9-gauges-3 .v9-card.ib-fg-d1-card { padding: 11px 13px 10px !important; min-height: 0 !important; justify-content: flex-start !important; gap: 6px !important; }',
      '#tab-temp .v9-gauges-3 .ib-fg-d1-hud-top { margin-bottom: 2px !important; padding-bottom: 6px !important; }',
      '#tab-temp .v9-gauges-3 .gauge-wrap { margin: 2px auto 4px !important; max-height: 108px !important; display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: center !important; }',
      '#tab-temp .v9-gauges-3 .gauge-wrap .gauge { height: 92px !important; max-height: 92px !important; }',
      '#tab-temp .v9-gauges-3 .gauge-wrap svg { max-height: 92px !important; width: auto !important; }',
      '#tab-temp .v9-gauges-3 .gauge-scale { margin-top: -4px !important; font-size: 10px !important; }',
      '#tab-temp .v9-gauges-3 .ib-fg-d1-readout { padding: 7px 11px !important; margin: 2px 0 4px !important; }',
      '#tab-temp .v9-gauges-3 .gauge-val { font-size: 24px !important; line-height: 1.1 !important; }',
      '#tab-temp .v9-gauges-3 .ib-fg-d1-sub { font-size: 11px !important; line-height: 1.3 !important; }',
      '#tab-temp .v9-gauges-3 .ib-fg-d1-tbl { margin-top: 2px !important; }',
      '#tab-temp .v9-gauges-3 .ib-fg-d1-tbl td { padding: 4px 0 !important; font-size: 12px !important; }',
      '#tab-temp .v9-gauges-3 .ib-gauge-meaning { margin: 6px 0 0 !important; padding: 6px 9px !important; font-size: 11px !important; line-height: 1.35 !important; }',
      /* 3. 공탐 1년 전(4번째 행) & 낙폭 1달 지수 변화(4번째 행) 영구 숨김 */
      '#gFgChips tr:nth-child(n+4) { display: none !important; }',
      '#gDdChips tr:nth-child(n+4) { display: none !important; }',
      /* 5. 3대 게이지 하단 푸터 3곳 모두 제거 */
      '#tab-temp .v9-gauges-3 .v9-card-foot { display: none !important; }',
      /* 오버레이 차트 카드 상단 여백도 컴팩트 */
      '#v10SignalCard { margin-top: 10px !important; padding-top: 14px !important; }',
      /* 라이트 모드 대응 */
      'html.light #tab-temp .v9-gauges-3, body.light-mode #tab-temp .v9-gauges-3 { background: #f8fafc !important; border-color: #cbd5e1 !important; }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  // 2) 공탐 & 낙폭 카드 텍스트 정교화 ('104주 최고가'->'2년 최고가', 최고가 옆 날짜 '(26.10.06)')
  function polishFgAndDdCards() {
    var fgBox = document.getElementById('gFgChips');
    if (fgBox) {
      var fgRows = fgBox.querySelectorAll('tr');
      for (var i = 0; i < fgRows.length; i++) {
        var t = (fgRows[i].textContent || '').replace(/\s+/g, ' ');
        if (t.indexOf('1년 전') !== -1 || t.indexOf('(1Y)') !== -1) {
          fgRows[i].style.display = 'none';
        }
      }
    }

    var ddBox = document.getElementById('gDdChips');
    var peakDateShort = '';
    if (ddBox) {
      var ddRows = ddBox.querySelectorAll('tr');
      for (var j = 0; j < ddRows.length; j++) {
        var row = ddRows[j];
        var dt = (row.textContent || '').replace(/\s+/g, ' ');
        if (dt.indexOf('1달 지수') !== -1 || dt.indexOf('1달 변화') !== -1) {
          row.style.display = 'none';
        }
        if (dt.indexOf('104주 최고가') !== -1) {
          var firstTd = row.querySelector('td');
          if (firstTd && firstTd.textContent.indexOf('104주') !== -1) {
            firstTd.textContent = firstTd.textContent.replace('104주 최고가', '2년 최고가');
          }
        }
        if (dt.indexOf('고점 기록일') !== -1) {
          var m = dt.match(/20(\d{2})-(\d{2})-(\d{2})/);
          if (m) peakDateShort = m[1] + '.' + m[2] + '.' + m[3];
        }
      }
    }

    var ddSub = document.getElementById('gDdD1Sub');
    if (ddSub && peakDateShort && ddSub.textContent.indexOf(peakDateShort) === -1) {
      var baseTxt = ddSub.textContent.replace(/\s*\(\d{2}\.\d{2}\.\d{2}\)\s*$/, '').trim();
      ddSub.textContent = baseTxt + ' (' + peakDateShort + ')';
    }
  }

  // 3) 카드 3 -> '시장 심리 온도' 명칭 + 직교 4축 테이블 강제 고정 (RSI/공탐/PCR 영구 제거)
  function polishTempCard() {
    var gWrap = document.getElementById('gTemp');
    var card = gWrap ? gWrap.closest('.v9-card') : null;
    if (card) {
      var kicker = card.querySelector('.ib-fg-d1-hud-k, .ib-fg-d1-kicker');
      if (kicker) kicker.textContent = 'US MARKET THERMOMETER';

      var titleEl = card.querySelector('.v9-card-title');
      if (titleEl) {
        var infoLink = titleEl.querySelector('a.fn-ref');
        if (titleEl.textContent.indexOf('시장 심리 온도') === -1) {
          titleEl.innerHTML = '시장 심리 온도 ' + (infoLink ? infoLink.outerHTML : '');
        }
      }

      var meaning = card.querySelector('.ib-gauge-meaning');
      if (meaning) {
        meaning.textContent = '신용·변동성·낙폭·밸류 4축 종합 · 30°C 이하 저평가 구간, 75°C 이상 과열 경계';
      }
    }

    if (!MJ.v11 || !MJ.v11[MJ.idx] || !MJ.v11[MJ.idx].current) return;
    var cur = MJ.v11[MJ.idx].current;

    var elSub = document.getElementById('gTempD1Sub');
    if (elSub) {
      var m200 = safeNum(cur.ma200_pct, 0);
      elSub.textContent = '200일선 ' + (m200 >= 0 ? '+' : '') + m200.toFixed(1) + '% · HY ' + safeNum(cur.hy_oas, 0).toFixed(2) + '%';
    }

    var chips = document.getElementById('gTempChips');
    if (chips && cur.components) {
      if (chips.getAttribute('data-mijang-4axis') === MJ.idx && chips.textContent.indexOf('신용 스트레스') !== -1) return;
      var comp = cur.components;
      var axes = [
        { name: '신용 스트레스 (HY)', val: safeNum(comp.credit, 50) },
        { name: '변동성 패닉 (VIX)', val: safeNum(comp.panic, 50) },
        { name: '52주 낙폭', val: safeNum(comp.drawdown, 50) },
        { name: '밸류에이션 (선행PER)', val: safeNum(comp.valuation, 50) }
      ];
      var html = '<table class="ib-fg-d1-tbl"><tbody>' + axes.map(function (ax) {
        var tg = axisTag(ax.val);
        return '<tr>' +
          '<td class="ib-fg-d1-k">' + ax.name + '</td>' +
          '<td class="ib-fg-d1-v" style="font-weight:700;">' + ax.val.toFixed(1) + '°C</td>' +
          '<td class="ib-fg-d1-d" style="color:' + tg.col + ';font-weight:700;">' + tg.txt + '</td>' +
        '</tr>';
      }).join('') + '</tbody></table>';
      chips.setAttribute('data-mijang-4axis', MJ.idx);
      chips.innerHTML = html;
    }
  }

  // 4) 페이지 내 모든 'v11 온도계' / 'v11 종합온도' / 'v11 2단 온도계' -> '시장 심리 온도' 명칭 통일
  function renameV11ToMijang() {
    var targets = [
      document.querySelector('#v10SignalCard .sec-sub'),
      document.querySelector('#v10SignalCard .v10-sig-sub'),
      document.querySelector('#v10SignalCard .v10-sig-foot'),
      document.querySelector('#ibDisp6Wrap .ib-v11-z5-title'),
      document.getElementById('ibTossSignalLegendBar'),
      document.querySelector('#ibTier3KillerCard h2'),
      document.querySelector('#ibTier3KillerCard .v9-title'),
      document.querySelector('#ibTier3KillerCard .ib-tier-title')
    ];

    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (!el) continue;
      if (el.id === 'ibTossSignalLegendBar') {
        if (el.innerHTML.indexOf('v11') !== -1) {
          el.innerHTML = el.innerHTML
            .replace(/v11\s*종합온도/g, '시장 심리 온도')
            .replace(/v11\s*온도계/g, '시장 심리 온도');
        }
      } else if (el.textContent && /v11/i.test(el.textContent)) {
        el.textContent = el.textContent
          .replace(/v11\s*2단\s*온도계/gi, '시장 심리 온도')
          .replace(/v11\s*종합온도/gi, '시장 심리 온도')
          .replace(/v11\s*온도계/gi, '시장 심리 온도');
      }
    }

    // 토글 버튼 라벨: 'v11 온도계' -> '시장 심리 온도'
    var tempBtn = document.querySelector('#sigToggles button[data-ov="temp"]');
    if (tempBtn && tempBtn.textContent.indexOf('v11') !== -1) {
      var dot = tempBtn.querySelector('.v10-sig-dot');
      tempBtn.innerHTML = (dot ? dot.outerHTML : '<span class="v10-sig-dot" style="background:#a78bfa"></span>') + '시장 심리 온도';
    }

    // 백테스트 카드 제목: 'v11 온도계 (2단 구조)' -> '시장 심리 온도'
    var btNames = document.querySelectorAll('#ibT3Kpis .ib-v11-bt-card .nm span:first-child');
    for (var k = 0; k < btNames.length; k++) {
      if (/v11/i.test(btNames[k].textContent)) {
        btNames[k].textContent = '시장 심리 온도';
      }
    }

    // ECharts 차트 내부 graphic 라벨('보조지표 · v11 종합온도')도 '시장 심리 온도'로 치환
    if (window.echarts) {
      var sigDom = document.getElementById('v10SignalOverlayChart');
      if (sigDom) {
        var ins = window.echarts.getInstanceByDom(sigDom);
        if (ins) {
          try {
            var opt = ins.getOption();
            if (opt && opt.graphic && opt.graphic[0] && opt.graphic[0].elements && opt.graphic[0].elements[0] && opt.graphic[0].elements[0].style) {
              var gTxt = opt.graphic[0].elements[0].style.text || '';
              if (gTxt.indexOf('v11') !== -1) {
                ins.setOption({
                  __ibV11Hotfix: true,
                  graphic: [{
                    type: 'text',
                    left: window.innerWidth <= 768 ? 12 : 18,
                    top: '63.5%',
                    style: {
                      text: '보조지표 · 시장 심리 온도 (0~100°C)',
                      fill: (document.documentElement.classList.contains('light') || document.body.classList.contains('light-mode')) ? '#475569' : '#94a3b8',
                      font: '700 11px Pretendard, -apple-system, sans-serif'
                    }
                  }]
                }, false);
              }
            }
          } catch (e) {}
        }
      }
      var btDom = document.getElementById('ibKillerEquityChart');
      if (btDom) {
        var bins = window.echarts.getInstanceByDom(btDom);
        if (bins) {
          try {
            var bopt = bins.getOption();
            if (bopt && bopt.series && bopt.series.length) {
              var changed = false;
              var newSeries = bopt.series.map(function (s) {
                if (s && s.name && /v11/i.test(s.name)) { changed = true; return { name: '시장 심리 온도' }; }
                return {};
              });
              if (changed) bins.setOption({ series: newSeries }, false);
            }
          } catch (e) {}
        }
      }
    }
  }

  function installObservers() {
    var fgBox = document.getElementById('gFgChips');
    if (fgBox && !MJ.fgObs) {
      MJ.fgObs = new MutationObserver(function () { polishFgAndDdCards(); });
      MJ.fgObs.observe(fgBox, { childList: true, subtree: true });
    }
    var ddBox = document.getElementById('gDdChips');
    if (ddBox && !MJ.ddObs) {
      MJ.ddObs = new MutationObserver(function () { polishFgAndDdCards(); });
      MJ.ddObs.observe(ddBox, { childList: true, subtree: true });
    }
    var tempBox = document.getElementById('gTempChips');
    if (tempBox && !MJ.tempObs) {
      MJ.tempObs = new MutationObserver(function () {
        if (tempBox.textContent.indexOf('RSI') !== -1 || tempBox.textContent.indexOf('풋/콜') !== -1) {
          tempBox.removeAttribute('data-mijang-4axis');
          polishTempCard();
        }
      });
      MJ.tempObs.observe(tempBox, { childList: true, subtree: true });
    }
  }

  function applyPolishAll() {
    injectPolishCss();
    installObservers();
    polishFgAndDdCards();
    polishTempCard();
    renameV11ToMijang();
  }

  document.addEventListener('click', function (ev) {
    var idxBtn = ev.target && ev.target.closest ? ev.target.closest('#sigIdx button[data-sidx]') : null;
    if (idxBtn) {
      var v = idxBtn.getAttribute('data-sidx');
      if (v === 'ndx' || v === 'spx') {
        MJ.idx = v;
        var chips = document.getElementById('gTempChips');
        if (chips) chips.removeAttribute('data-mijang-4axis');
        setTimeout(applyPolishAll, 60);
        setTimeout(renameV11ToMijang, 250);
      }
      return;
    }
    var btBtn = ev.target && ev.target.closest ? ev.target.closest('#ibT3Kpis button, #ibDisp6Wrap button, #sigRange button, #sigToggles button') : null;
    if (btBtn) {
      setTimeout(renameV11ToMijang, 60);
    }
  }, true);

  function bootPolish() {
    applyPolishAll();
    fetch('./data/temp_v11.json?v=261226c', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        MJ.v11 = data;
        applyPolishAll();
        setTimeout(applyPolishAll, 500);
        setTimeout(applyPolishAll, 1500);
        setTimeout(applyPolishAll, 2800);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPolish);
  } else {
    bootPolish();
  }
})();


/* ============================================================================
 * IB_HOME_MIJANG_BT_LOCK_261226
 * mount4TierArchitecture()가 뒤늦게 #ibT3Kpis와 #ibKillerEquityChart를 구버전
 * (게이지+200일선, 슈퍼트렌드 방어형)으로 덮어쓰는 현상을 MutationObserver +
 * ECharts setOption 독점 가드로 원천 차단 -> '존버 · 200일선 · 시장 심리 온도 · 공탐' 4종 고정
 * ============================================================================ */
(function () {
  'use strict';

  var pathname = (window.location && window.location.pathname) || '/';
  var isHome = pathname === '/' || pathname === '/index.html' || (/\/index\.html$/.test(pathname) && pathname.split('/').filter(Boolean).length <= 1);
  if (!isHome) return;
  if (window.__IB_HOME_MIJANG_BT_LOCK_261226__) return;
  window.__IB_HOME_MIJANG_BT_LOCK_261226__ = true;

  var L = {
    v11: null,
    mkt: null,
    idx: 'ndx',
    period: 'y5',
    kpiObs: null,
    rendering: false
  };

  function safeNum(v, fb) {
    var n = Number(v);
    return isFinite(n) ? n : (fb !== undefined ? fb : 0);
  }

  function fmtPct(v, plus) {
    if (v === null || v === undefined || !isFinite(Number(v))) return '-';
    var n = Number(v);
    return (plus && n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }

  function fmtKrw(eq) {
    var n = safeNum(eq, 0);
    if (n <= 0) return '-';
    var man = n * 10;
    if (man >= 10000) return (man / 10000).toFixed(2) + '억 원';
    return Math.round(man).toLocaleString('ko-KR') + '만 원';
  }

  function calc5Y(rows) {
    var n = rows.length;
    if (n < 2) return null;
    var cash = Math.pow(1.03, 1 / 252) - 1;
    var dates = [rows[0].d];
    var bh = [1000], ma = [1000], mj = [1000];
    var fgMap = {};
    if (L.mkt && L.mkt.fg_history && Array.isArray(L.mkt.fg_history)) {
      for (var fi = 0; fi < L.mkt.fg_history.length; fi++) {
        var f = L.mkt.fg_history[fi];
        if (f && f.d) fgMap[f.d] = safeNum(f.v, 50);
      }
    }
    var hasFg = Object.keys(fgMap).length > 100;
    var fg = hasFg ? [1000] : null;
    var fgIn = true;
    for (var i = 1; i < n; i++) {
      var prev = rows[i - 1], cur = rows[i];
      var ret = prev.c > 0 ? (cur.c / prev.c - 1) : 0;
      dates.push(cur.d);
      bh.push(Number((bh[i - 1] * (1 + ret)).toFixed(1)));
      var inMa = prev.m200 > 0 ? (prev.c >= prev.m200) : true;
      ma.push(Number((ma[i - 1] * (1 + (inMa ? ret : cash))).toFixed(1)));
      var inMj = (prev.regime === 'BULL_TREND' || prev.regime === 'BULL_DIP');
      mj.push(Number((mj[i - 1] * (1 + (inMj ? ret : cash))).toFixed(1)));
      if (hasFg) {
        var fv = fgMap[prev.d];
        if (fv !== undefined) {
          if (fv <= 25) fgIn = true;
          else if (fv >= 75) fgIn = false;
        }
        fg.push(Number((fg[i - 1] * (1 + (fgIn ? ret : cash))).toFixed(1)));
      }
    }
    return { dates: dates, bh: bh, ma: ma, mj: mj, fg: fg };
  }

  function lockBtChart(dom) {
    if (!dom || !window.echarts) return null;
    var inst = window.echarts.getInstanceByDom(dom) || window.echarts.init(dom);
    if (!inst) return null;
    if (inst.__ibMijangBtLocked) return inst;
    var proto = Object.getPrototypeOf(inst);
    var nativeFn = (proto && typeof proto.setOption === 'function') ? proto.setOption : inst.setOption;
    try {
      Object.defineProperty(inst, 'setOption', {
        configurable: true,
        writable: false,
        value: function (opt, notMerge, lazyUpdate) {
          if (opt && opt.__ibMijangBtOwned === true) {
            return nativeFn.call(this, opt, notMerge, lazyUpdate);
          }
          if (L.v11) setTimeout(renderLockedBt, 0);
          return undefined;
        }
      });
      inst.__ibMijangBtLocked = true;
    } catch (e) {
      inst.setOption = function (opt, notMerge, lazyUpdate) {
        if (opt && opt.__ibMijangBtOwned === true) return nativeFn.call(this, opt, notMerge, lazyUpdate);
        if (L.v11) setTimeout(renderLockedBt, 0);
      };
      inst.__ibMijangBtLocked = true;
    }
    return inst;
  }

  function renderLockedBt() {
    if (L.rendering || !L.v11 || !L.v11[L.idx] || !L.v11[L.idx].backtest_compare) return;
    var card = document.getElementById('ibTier3KillerCard');
    if (!card) return;

    L.rendering = true;
    try {
      var pack = L.v11[L.idx];
      var btAll = pack.backtest_compare;
      var pKey = btAll[L.period] ? L.period : 'y5';
      var bt = btAll[pKey];
      if (!bt || !bt.strategies) { L.rendering = false; return; }

      var idxName = L.idx === 'ndx' ? '나스닥100' : 'S&P 500';
      var h2 = card.querySelector('h2, .v9-title, .ib-tier-title');
      if (h2) h2.textContent = idxName + ' 4대 전략 실측 성과 비교 (존버 · 200일선 · 시장 심리 온도 · 공탐)';

      var subP = card.querySelector('.sec-sub, .ib-tier-sub, p');
      if (subP && (subP.textContent.indexOf('누적 수익곡선') !== -1 || subP.textContent.indexOf('4종 전략') !== -1)) {
        subP.textContent = idxName + ' 1,000만 원 투자 기준 · 존버 · 200일선 · 시장 심리 온도 · 공포탐욕 4대 전략 실측 비교';
      }

      var kpiWrap = document.getElementById('ibT3Kpis');
      if (kpiWrap) {
        var st = bt.strategies;
        var items = [
          { title: '존버 (Buy & Hold)', color: '#94a3b8', winner: false, d: st.bh },
          { title: '200일선 단독', color: '#f59e0b', winner: false, d: st.ma200 },
          { title: '시장 심리 온도', color: '#22c55e', winner: true, d: st.v11 },
          { title: '공포탐욕(FG) 단독', color: '#38bdf8', winner: false, d: st.fg }
        ];

        var tabsHtml =
          '<div class="ib-v11-bt-bar" data-mijang-bt-ok="1">' +
            '<div class="ib-v11-bt-tabs">' +
              '<button type="button" class="ib-v11-bt-tab' + (pKey === 'y5' ? ' is-active' : '') + '" data-mj-bt-p="y5">최근 5년</button>' +
              '<button type="button" class="ib-v11-bt-tab' + (pKey === 'y10' ? ' is-active' : '') + '" data-mj-bt-p="y10">최근 10년</button>' +
              '<button type="button" class="ib-v11-bt-tab' + (pKey === 'y36' ? ' is-active' : '') + '" data-mj-bt-p="y36">36년 장기</button>' +
            '</div>' +
            '<div class="ib-v11-bt-meta">' + idxName + ' · ' + (bt.start_date || '') + ' ~ ' + (bt.end_date || '') + ' (' + bt.years + '년 · 신호 확정 기준 · 현금 연 3%)</div>' +
          '</div>';

        var cardsHtml = '<div class="ib-v11-bt-grid">' + items.map(function (it) {
          if (!it.d) return '';
          var d = it.d;
          var noteHtml = d.note ? '<div class="note">※ ' + d.note + '</div>' : '';
          return '<div class="ib-v11-bt-card' + (it.winner ? ' is-winner' : '') + '" style="border-top-color:' + it.color + ';">' +
            '<div class="nm"><span>' + it.title + '</span>' + (it.winner ? '<span class="badge-win">Sharpe·Calmar 1위</span>' : '') + '</div>' +
            '<div class="cagr">연복리 ' + fmtPct(d.cagr, true) + '</div>' +
            '<div class="sub">최대낙폭 <span class="mdd">' + fmtPct(d.mdd, false) + '</span> · 1,000만→<span class="eq">' + fmtKrw(d.final_equity) + '</span></div>' +
            '<div class="sub">Sharpe ' + safeNum(d.sharpe, 0).toFixed(2) + ' · Calmar ' + safeNum(d.calmar, 0).toFixed(2) + ' · 매매 ' + safeNum(d.trades, 0) + '회</div>' +
            noteHtml +
          '</div>';
        }).join('') + '</div>';

        kpiWrap.innerHTML = tabsHtml + cardsHtml;
        var pBtns = kpiWrap.querySelectorAll('[data-mj-bt-p]');
        for (var i = 0; i < pBtns.length; i++) {
          pBtns[i].addEventListener('click', function () {
            L.period = this.getAttribute('data-mj-bt-p');
            renderLockedBt();
          });
        }
      }

      var chartDom = document.getElementById('ibKillerEquityChart');
      if (chartDom && window.echarts) {
        var inst = lockBtChart(chartDom);
        if (inst) {
          var isLight = document.documentElement.classList.contains('light') || document.body.classList.contains('light-mode');
          var isMob = window.innerWidth <= 768;

          if (pKey === 'y5' && pack.series && pack.series.length > 20) {
            var cv = calc5Y(pack.series);
            var sers = [
              { name: '시장 심리 온도', type: 'line', data: cv.mj, showSymbol: false, lineStyle: { color: '#22c55e', width: 2.2 }, z: 4 },
              { name: '존버 (B&H)', type: 'line', data: cv.bh, showSymbol: false, lineStyle: { color: '#94a3b8', width: 1.4, type: 'dashed' }, z: 2 },
              { name: '200일선 단독', type: 'line', data: cv.ma, showSymbol: false, lineStyle: { color: '#f59e0b', width: 1.5 }, z: 3 }
            ];
            if (cv.fg) {
              sers.push({ name: '공포탐욕(FG) 단독', type: 'line', data: cv.fg, showSymbol: false, lineStyle: { color: '#38bdf8', width: 1.4 }, z: 2 });
            }
            inst.setOption({
              __ibMijangBtOwned: true,
              backgroundColor: 'transparent',
              animation: false,
              tooltip: {
                trigger: 'axis',
                backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
                borderColor: 'rgba(56,189,248,0.35)',
                textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 },
                valueFormatter: function (v) { return Math.round(v).toLocaleString('ko-KR') + '만 원'; }
              },
              legend: { top: 0, left: 0, textStyle: { color: isLight ? '#334155' : '#cbd5e1', fontSize: 11.5 } },
              grid: { left: isMob ? 10 : 16, right: isMob ? 56 : 66, top: 34, bottom: 26 },
              xAxis: {
                type: 'category', data: cv.dates, boundaryGap: false,
                axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, formatter: function (v) { return String(v).slice(2, 7); } },
                axisLine: { lineStyle: { color: isLight ? '#cbd5e1' : 'rgba(148,163,184,0.22)' } }
              },
              yAxis: {
                type: 'value', position: 'right', scale: true,
                splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
                axisLabel: { color: isLight ? '#475569' : '#94a3b8', fontSize: 10.5, formatter: function (v) { return Math.round(v).toLocaleString('ko-KR') + '만'; } }
              },
              series: sers
            }, true);
          } else {
            var s = bt.strategies;
            var names = ['존버 (B&H)', '200일선 단독', '시장 심리 온도', '공포탐욕(FG)'];
            var cagrs = [safeNum(s.bh && s.bh.cagr), safeNum(s.ma200 && s.ma200.cagr), safeNum(s.v11 && s.v11.cagr), safeNum(s.fg && s.fg.cagr)];
            var mdds = [Math.abs(safeNum(s.bh && s.bh.mdd)), Math.abs(safeNum(s.ma200 && s.ma200.mdd)), Math.abs(safeNum(s.v11 && s.v11.mdd)), Math.abs(safeNum(s.fg && s.fg.mdd))];
            inst.setOption({
              __ibMijangBtOwned: true,
              backgroundColor: 'transparent',
              animation: false,
              tooltip: {
                trigger: 'axis', axisPointer: { type: 'shadow' },
                backgroundColor: isLight ? 'rgba(255,255,255,0.96)' : 'rgba(15,23,42,0.95)',
                textStyle: { color: isLight ? '#0f172a' : '#e2e8f0', fontSize: 12 }
              },
              legend: { top: 0, left: 0, textStyle: { color: isLight ? '#334155' : '#cbd5e1', fontSize: 11.5 } },
              grid: { left: 16, right: 20, top: 36, bottom: 28, containLabel: true },
              xAxis: { type: 'category', data: names, axisLabel: { color: isLight ? '#334155' : '#e2e8f0', fontSize: 11.5, fontWeight: 700 } },
              yAxis: {
                type: 'value',
                splitLine: { lineStyle: { color: isLight ? 'rgba(148,163,184,0.2)' : 'rgba(148,163,184,0.10)', type: 'dashed' } },
                axisLabel: { color: isLight ? '#475569' : '#94a3b8', formatter: '{value}%' }
              },
              series: [
                {
                  name: '연복리 CAGR (%)', type: 'bar', barMaxWidth: 34,
                  itemStyle: { color: '#22c55e', borderRadius: [6, 6, 0, 0] },
                  label: { show: true, position: 'top', color: '#4ade80', fontWeight: 700, formatter: '+{c}%' },
                  data: cagrs
                },
                {
                  name: '최대낙폭 MDD 크기 (%)', type: 'bar', barMaxWidth: 34,
                  itemStyle: { color: '#ef4444', borderRadius: [6, 6, 0, 0] },
                  label: { show: true, position: 'top', color: '#f87171', fontWeight: 700, formatter: '-{c}%' },
                  data: mdds
                }
              ]
            }, true);
          }
        }
      }
    } finally {
      L.rendering = false;
    }
  }

  function watchKpiDom() {
    var kpi = document.getElementById('ibT3Kpis');
    if (kpi && !L.kpiObs) {
      L.kpiObs = new MutationObserver(function () {
        if (L.rendering) return;
        if (!kpi.querySelector('[data-mijang-bt-ok="1"]')) {
          renderLockedBt();
        }
      });
      L.kpiObs.observe(kpi, { childList: true, subtree: true });
    }
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest('#sigIdx button[data-sidx]') : null;
    if (!btn) return;
    var v = btn.getAttribute('data-sidx');
    if (v === 'ndx' || v === 'spx') {
      L.idx = v;
      setTimeout(renderLockedBt, 20);
    }
  }, true);

  function bootBtLock() {
    watchKpiDom();
    var p1 = fetch('./data/temp_v11.json?v=261226d', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    var p2 = fetch('./data/market_data.json?v=261226d', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    Promise.all([p1, p2]).then(function (res) {
      L.v11 = res[0];
      L.mkt = res[1];
      watchKpiDom();
      renderLockedBt();
      setTimeout(function () { watchKpiDom(); renderLockedBt(); }, 600);
      setTimeout(function () { watchKpiDom(); renderLockedBt(); }, 1800);
      setTimeout(function () { watchKpiDom(); renderLockedBt(); }, 3200);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootBtLock);
  } else {
    bootBtLock();
  }
})();


/* ============================================================================
 * IB_HOME_BT_KPI_GRID_FIX_261226
 * #ibT3Kpis 자체에 걸려 있던 4열 CSS grid를 block으로 해제하여
 * 탭 바(.ib-v11-bt-bar)와 4대 전략 카드(.ib-v11-bt-grid)가 100% 전체 너비로
 * 정상 가로 4열 배치되도록 즉시 수정 (세로 찌그러짐 버그 원천 차단)
 * ============================================================================ */
(function () {
  'use strict';
  if (window.__IB_HOME_BT_KPI_GRID_FIX_261226__) return;
  window.__IB_HOME_BT_KPI_GRID_FIX_261226__ = true;

  function applyBtGridFix() {
    if (!document.getElementById('ib-bt-kpi-grid-fix-css')) {
      var st = document.createElement('style');
      st.id = 'ib-bt-kpi-grid-fix-css';
      st.textContent = [
        '#ibT3Kpis { display: block !important; grid-template-columns: none !important; width: 100% !important; max-width: 100% !important; }',
        '#ibT3Kpis .ib-v11-bt-bar { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important; width: 100% !important; margin: 0 0 12px 0 !important; }',
        '#ibT3Kpis .ib-v11-bt-tabs { display: inline-flex !important; flex-wrap: nowrap !important; align-items: center !important; gap: 4px !important; padding: 4px !important; border-radius: 10px !important; background: rgba(15,23,42,0.75) !important; border: 1px solid rgba(148,163,184,0.22) !important; }',
        '#ibT3Kpis .ib-v11-bt-tab { white-space: nowrap !important; padding: 6px 13px !important; border-radius: 7px !important; border: none !important; background: transparent !important; color: #94a3b8 !important; font-size: 12.5px !important; font-weight: 700 !important; cursor: pointer !important; }',
        '#ibT3Kpis .ib-v11-bt-tab.is-active { background: #0284c7 !important; color: #ffffff !important; }',
        '#ibT3Kpis .ib-v11-bt-meta { font-size: 12px !important; color: #94a3b8 !important; line-height: 1.4 !important; }',
        '#ibT3Kpis .ib-v11-bt-grid { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 12px !important; width: 100% !important; }',
        '#ibT3Kpis .ib-v11-bt-card { min-width: 0 !important; box-sizing: border-box !important; padding: 14px 16px !important; border-radius: 12px !important; background: rgba(15,23,42,0.72) !important; border: 1px solid rgba(148,163,184,0.18) !important; border-top-width: 3px !important; }',
        '#ibT3Kpis .ib-v11-bt-card.is-winner { border-color: rgba(34,197,94,0.48) !important; background: rgba(20,83,45,0.20) !important; }',
        '#ibT3Kpis .ib-v11-bt-card .nm { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; font-size: 13.5px !important; font-weight: 700 !important; color: #f1f5f9 !important; margin-bottom: 6px !important; }',
        '#ibT3Kpis .ib-v11-bt-card .nm > span:first-child { white-space: nowrap !important; }',
        '#ibT3Kpis .ib-v11-bt-card .badge-win { font-size: 10.5px !important; font-weight: 800 !important; padding: 2px 8px !important; border-radius: 999px !important; background: #22c55e !important; color: #052e16 !important; white-space: nowrap !important; flex-shrink: 0 !important; }',
        '#ibT3Kpis .ib-v11-bt-card .cagr { font-size: 21px !important; font-weight: 800 !important; color: #f8fafc !important; margin-bottom: 6px !important; white-space: nowrap !important; }',
        '#ibT3Kpis .ib-v11-bt-card.is-winner .cagr { color: #4ade80 !important; }',
        '#ibT3Kpis .ib-v11-bt-card .sub { font-size: 12px !important; color: #94a3b8 !important; line-height: 1.5 !important; }',
        '#ibT3Kpis .ib-v11-bt-card .mdd { color: #f87171 !important; font-weight: 700 !important; }',
        '#ibT3Kpis .ib-v11-bt-card .eq { color: #38bdf8 !important; font-weight: 700 !important; }',
        '#ibT3Kpis .ib-v11-bt-card .note { margin-top: 4px !important; font-size: 11px !important; color: #64748b !important; }',
        'html.light #ibT3Kpis .ib-v11-bt-card, body.light-mode #ibT3Kpis .ib-v11-bt-card { background: #ffffff !important; border-color: #cbd5e1 !important; }',
        'html.light #ibT3Kpis .ib-v11-bt-card .nm, body.light-mode #ibT3Kpis .ib-v11-bt-card .nm, html.light #ibT3Kpis .ib-v11-bt-card .cagr, body.light-mode #ibT3Kpis .ib-v11-bt-card .cagr { color: #0f172a !important; }',
        '@media (max-width: 960px) { #ibT3Kpis .ib-v11-bt-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }',
        '@media (max-width: 560px) { #ibT3Kpis .ib-v11-bt-grid { grid-template-columns: 1fr !important; } }'
      ].join('\n');
      (document.head || document.documentElement).appendChild(st);
    }
    var kpi = document.getElementById('ibT3Kpis');
    if (kpi) {
      kpi.style.setProperty('display', 'block', 'important');
      kpi.style.setProperty('grid-template-columns', 'none', 'important');
      kpi.style.setProperty('width', '100%', 'important');
    }
  }

  applyBtGridFix();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyBtGridFix);
  }
  setTimeout(applyBtGridFix, 300);
  setTimeout(applyBtGridFix, 1200);
})();


/* ============================================================================
 * IB_HOME_BT_SPAN_ALL_261226
 * 상위 어떤 CSS 규칙이 #ibT3Kpis를 grid로 강제하더라도 탭 바(.ib-v11-bt-bar)와
 * 4대 전략 카드(.ib-v11-bt-grid)가 반드시 전체 너비(grid-column: 1 / -1)를
 * 차지하도록 인라인 스타일 + 고특이도 CSS로 이중 잠금
 * ============================================================================ */
(function () {
  'use strict';
  if (window.__IB_HOME_BT_SPAN_ALL_261226__) return;
  window.__IB_HOME_BT_SPAN_ALL_261226__ = true;

  function enforceFullWidth() {
    if (!document.getElementById('ib-bt-span-all-css')) {
      var st = document.createElement('style');
      st.id = 'ib-bt-span-all-css';
      st.textContent = [
        '#ibTier3KillerCard #ibT3Kpis, #ibT3Kpis { display: block !important; grid-template-columns: none !important; width: 100% !important; max-width: 100% !important; }',
        '#ibTier3KillerCard #ibT3Kpis .ib-v11-bt-bar, #ibT3Kpis .ib-v11-bt-bar { grid-column: 1 / -1 !important; display: flex !important; width: 100% !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important; margin: 0 0 12px 0 !important; }',
        '#ibTier3KillerCard #ibT3Kpis .ib-v11-bt-grid, #ibT3Kpis .ib-v11-bt-grid { grid-column: 1 / -1 !important; display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 12px !important; width: 100% !important; }',
        '@media (max-width: 960px) { #ibTier3KillerCard #ibT3Kpis .ib-v11-bt-grid, #ibT3Kpis .ib-v11-bt-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }',
        '@media (max-width: 560px) { #ibTier3KillerCard #ibT3Kpis .ib-v11-bt-grid, #ibT3Kpis .ib-v11-bt-grid { grid-template-columns: 1fr !important; } }'
      ].join('\n');
      (document.head || document.documentElement).appendChild(st);
    }

    var kpi = document.getElementById('ibT3Kpis');
    if (!kpi) return;
    kpi.style.setProperty('display', 'block', 'important');
    kpi.style.setProperty('grid-template-columns', 'none', 'important');
    kpi.style.setProperty('width', '100%', 'important');
    kpi.style.setProperty('max-width', '100%', 'important');

    var bar = kpi.querySelector('.ib-v11-bt-bar');
    if (bar) {
      bar.style.setProperty('grid-column', '1 / -1', 'important');
      bar.style.setProperty('display', 'flex', 'important');
      bar.style.setProperty('width', '100%', 'important');
    }
    var grid = kpi.querySelector('.ib-v11-bt-grid');
    if (grid) {
      grid.style.setProperty('grid-column', '1 / -1', 'important');
      grid.style.setProperty('display', 'grid', 'important');
      grid.style.setProperty('width', '100%', 'important');
      var w = window.innerWidth || 1200;
      var cols = w <= 560 ? '1fr' : (w <= 960 ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))');
      grid.style.setProperty('grid-template-columns', cols, 'important');
    }
  }

  function startWatch() {
    enforceFullWidth();
    var kpi = document.getElementById('ibT3Kpis');
    if (kpi && !window.__ibBtSpanObs) {
      window.__ibBtSpanObs = new MutationObserver(function () { enforceFullWidth(); });
      window.__ibBtSpanObs.observe(kpi, { childList: true });
    }
    window.addEventListener('resize', enforceFullWidth);
  }

  startWatch();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startWatch);
  setTimeout(startWatch, 400);
  setTimeout(startWatch, 1500);
  setTimeout(startWatch, 3000);
})();

/* 상단 탭 3개(투자전략·투자정보·투자시뮬레이터): 이 파일을 쓰는 모든 페이지에 붙입니다. 메뉴 내용은 /assets/ib_nav.js */
(function () {
  if (window.__ibNav3 || /^\/(index\.html)?$/.test(location.pathname) || document.querySelector('script[src*="ib_nav.js"]')) return; // 홈은 index.html이 직접 부름
  var s = document.createElement('script');
  s.src = '/assets/ib_nav.js?v=20261226g';
  (document.head || document.documentElement).appendChild(s);
})();

/* ============================================================================
 * InvestingBaby V1.31 GO-Gate & Promo105 Phase 1 Module (2026-12-31)
 * 1) Reversible Affiliate Gate (AdSense 승인 전 외부 제휴 0건)
 * 2) #084 전 계산기 신뢰 UX 배지 (서버 전송 0바이트 · 개인정보 수집 없음 · 기준일)
 * 3) 공용 GA4 5단계 퍼널 (tool_start / tool_complete / result_copy / related_tool_click / related_content_click, PII 0건)
 * 4) #066 무서버 localStorage 저장 MVP (/assets/ib_save.js) 자동 로드
 * ============================================================================ */
(function () {
  'use strict';
  if (window.__IB_V131_PHASE1_BOOTED__) return;
  window.__IB_V131_PHASE1_BOOTED__ = true;

  var pathname = (window.location.pathname || '/').replace(/\/index\.html$/i, '/');
  var slug = pathname.replace(/^\/|\/$/g, '') || 'home';
  var isHome = (slug === 'home' || Boolean(document.getElementById('ibHome') || document.getElementById('tab-bt')));
  var isExcludedMeta = /^(about|contact|privacy|terms|guide|calculators|links|404|wall-st-.*|assets\/games.*)$/i.test(slug) || pathname.indexOf('/guide/') === 0;
  var isCalcPage = !isHome && !isExcludedMeta;

  // 1) Reversible TradingView Affiliate Gate sync
  function syncAffiliateGates() {
    var tv = window.IB_MONETIZE && window.IB_MONETIZE.affiliates && window.IB_MONETIZE.affiliates.tradingview;
    var allowTv = Boolean(tv && tv.enabled === true && tv.url);
    var nodes = document.querySelectorAll('[data-ib-aff-gate="tradingview"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (allowTv) {
        el.style.display = el.getAttribute('data-orig-display') || '';
        var links = el.matches && el.matches('a[data-aff-href]') ? [el] : el.querySelectorAll('a[data-aff-href]');
        for (var j = 0; j < links.length; j++) {
          links[j].setAttribute('href', links[j].getAttribute('data-aff-href'));
          links[j].setAttribute('rel', 'noopener sponsored nofollow');
        }
      } else {
        el.style.display = 'none';
      }
    }
  }

  // 2) Canonical GA4 5-Stage Funnel (Strict Zero PII Allowlist)
  var FUNNEL_SAFE_KEYS = {
    tool_slug: 1,
    target_slug: 1,
    target_channel: 1,
    method: 1,
    trigger: 1,
    category: 1,
    step: 1
  };
  var FUNNEL_EVENTS = {
    tool_start: 1,
    tool_complete: 1,
    result_copy: 1,
    related_tool_click: 1,
    related_content_click: 1
  };

  window.ibTrackFunnel = function (eventName, rawParams) {
    if (!FUNNEL_EVENTS[eventName]) return;
    var clean = { tool_slug: slug };
    if (rawParams && typeof rawParams === 'object') {
      Object.keys(rawParams).forEach(function (k) {
        if (FUNNEL_SAFE_KEYS[k] && rawParams[k] !== undefined && rawParams[k] !== null) {
          clean[k] = String(rawParams[k]).slice(0, 80);
        }
      });
    }
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, clean);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push(['event', eventName, clean]);
      }
    } catch (_e) {}
  };

  function bindFunnelListeners() {
    var started = false;
    var completed = false;
    var compTimer = null;

    if (isCalcPage) {
      document.addEventListener('input', function (e) {
        var t = e && e.target;
        if (!t || !/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;
        if (t.closest && t.closest('header, nav, footer')) return;
        if (!started) {
          started = true;
          window.ibTrackFunnel('tool_start', { tool_slug: slug, trigger: 'input' });
        }
        if (!completed) {
          clearTimeout(compTimer);
          compTimer = setTimeout(function () {
            if (!completed) {
              completed = true;
              window.ibTrackFunnel('tool_complete', { tool_slug: slug, trigger: 'input_calc' });
            }
          }, 900);
        }
      }, true);

      document.addEventListener('change', function (e) {
        var t = e && e.target;
        if (!t || !/^(INPUT|SELECT)$/.test(t.tagName)) return;
        if (t.closest && t.closest('header, nav, footer')) return;
        if (!started) {
          started = true;
          window.ibTrackFunnel('tool_start', { tool_slug: slug, trigger: 'change' });
        }
      }, true);
    }

    document.addEventListener('click', function (e) {
      var a = e && e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) === '#') return;
      if (href.indexOf('/guide/') !== -1 || href.indexOf('blog.naver.com/investingbaby') !== -1 || href.indexOf('youtube.com') !== -1) {
        window.ibTrackFunnel('related_content_click', {
          tool_slug: slug,
          target_slug: href.replace(/^https?:\/\/[^/]+/, '').slice(0, 60)
        });
      } else if (href.charAt(0) === '/' && href !== pathname && !/^\/(about|contact|privacy|terms)\/?$/i.test(href)) {
        window.ibTrackFunnel('related_tool_click', {
          tool_slug: slug,
          target_slug: href.replace(/^\/|\/$/g, '').slice(0, 60) || 'home'
        });
      }
    }, true);
  }

  // 3) #084 Trust UX Badge Standardization
  function mountTrustUxBadge() {
    if (!isCalcPage || document.getElementById('ibTrustUxBadge')) return;
    var h1 = document.querySelector('main h1') || document.querySelector('.hero h1') || document.querySelector('h1');
    if (!h1 || !h1.parentNode) return;
    if (!document.getElementById('ibTrustUxBadgeCss')) {
      var st = document.createElement('style');
      st.id = 'ibTrustUxBadgeCss';
      st.textContent = [
        '.ib-trust-ux{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:10px 0 12px;padding:7px 12px;border-radius:10px;background:rgba(16,185,129,.10);border:1px solid rgba(16,185,129,.28);color:#a7f3d0;font-size:12px;font-weight:600;line-height:1.4;box-sizing:border-box;max-width:100%;}',
        'html.light .ib-trust-ux{background:#ecfdf5;border-color:#a7f3d0;color:#065f46;}',
        '.ib-trust-ux-dot{width:7px;height:7px;border-radius:50%;background:#10b981;display:inline-block;flex-shrink:0;}',
        '.ib-trust-ux-sep{opacity:.45;}'
      ].join('');
      document.head.appendChild(st);
    }
    var badge = document.createElement('div');
    badge.id = 'ibTrustUxBadge';
    badge.className = 'ib-trust-ux';
    badge.setAttribute('role', 'note');
    badge.innerHTML =
      '<span class="ib-trust-ux-dot" aria-hidden="true"></span>' +
      '<span>서버 전송 0바이트</span>' +
      '<span class="ib-trust-ux-sep" aria-hidden="true">·</span>' +
      '<span>개인정보 수집 없음</span>' +
      '<span class="ib-trust-ux-sep" aria-hidden="true">·</span>' +
      '<span>기준일 2026-12-31</span>';
    if (h1.nextSibling) {
      h1.parentNode.insertBefore(badge, h1.nextSibling);
    } else {
      h1.parentNode.appendChild(badge);
    }
  }

  // 4) #066 Auto-load assets/ib_save.js on calculator pages
  function loadIbSaveMvp() {
    if (!isCalcPage || window.__IB_SAVE_MVP_V131__ || document.querySelector('script[src*="ib_save.js"]')) return;
    var s = document.createElement('script');
    var isFile = (window.location.protocol === 'file:');
    var depth = (window.location.pathname || '').split('/').filter(Boolean).length;
    s.src = isFile ? '../assets/ib_save.js?v=20261231v131' : '/assets/ib_save.js?v=20261231v131';
    if (isFile && depth >= 2) {
      var mcScript = document.querySelector('script[src*="monetize_config.js"]');
      if (mcScript) {
        var rawSrc = mcScript.getAttribute('src') || '';
        s.src = rawSrc.replace(/monetize_config\.js.*$/, 'assets/ib_save.js?v=20261231v131');
      }
    }
    s.defer = true;
    (document.head || document.documentElement).appendChild(s);
  }

  function bootV131() {
    syncAffiliateGates();
    mountTrustUxBadge();
    loadIbSaveMvp();
  }

  bindFunnelListeners();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV131);
  } else {
    bootV131();
  }
})();
