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
      title: "2026 연봉 실수령액 · 4대보험·비과세 식대 절세 포인트 정리",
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
    enabled: true, // 계산 결과 아래 [슬롯 1] (여백 40px+, CLS 고정 min-height)
    secondaryEnabled: true, // 해설/FAQ 아래 [슬롯 2] (애드센스 승인 전 추천 도서 / 승인 후 수동 2슬롯)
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
    if (p === "/" || p === "/index.html" || p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1 || p.indexOf("/calculators") !== -1) return;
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
        } else if (isChartTool && cfg.affiliates.tradingview) {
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
    if (p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1) return;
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
    if (!tv || !tv.url) return;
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
    if (p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1) return;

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
    var isTool = (path !== "/" && path !== "/about/" && path !== "/links/" && path !== "/privacy.html/" && path !== "/calculators/");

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
      "job-switch-offer": { path: "/salary-net-2026/", title: "2026 연봉 실수령액 계산기", desc: "이직 후 세후 월 실수령액 변화를 정확히 계산하세요." },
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
          tb.innerHTML = '<span style="color:#34d399;font-weight:800;">✓ 2026 기준 반영</span><span>· 100% 브라우저 로컬 계산(입력값 미저장) · 참고용 시뮬레이션</span>';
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
          "salary-net-2026": "[2026 연봉 실수령 체감 체크] 4대보험 인상 요율(국민연금 4.75%·건보 3.595%) 반영 시 세후 공제율과 인상 유지율을 확인했어요 👉 https://investingbaby.com/salary-net-2026/",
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
      "wall-st-chess": 1, "ant-survival": 1, "nasdaq-game": 1, "market-rogue": 1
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
    if (/\/(wall-st-dungeon|wall-st-chess|ant-survival|nasdaq-game)(\/|$)/.test(p)) return;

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
        var lo = (minAttr !== null && minAttr !== '') ? parseFloat(minAttr) : (NEG_HINTS.test(key) ? -100 : 0);
        var hi = (maxAttr !== null && maxAttr !== '') ? parseFloat(maxAttr)
                 : (PCT_HINTS.test(key) ? 500 : (YEAR_HINTS.test(key) ? 120 : 100000000000));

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
        '<a class="v9-dd-btn" href="./salary-net-2026/"><span>2026 연봉 실수령액 계산기</span><span class="v9-dd-sub">월급</span></a>' +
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
        '<button class="v9-dd-btn" type="button" onclick="v9Jump(\'tab-hub-game\')"><span>🎮 투자 게임 아케이드 보기</span><span class="v9-dd-sub">3종 전체</span></button>' +
        '<a class="v9-dd-btn" href="./wall-st-chess/"><span>♟️ 월가 체스 v19 (오토배틀러)</span><span class="v9-dd-sub">대표작</span></a>' +
        '<a class="v9-dd-btn" href="./wall-st-dungeon/"><span>⚔️ 월가 던전 v5.0 (로그라이크)</span><span class="v9-dd-sub">신작</span></a>' +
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
    ['./dividend-calc/', './capital-gains-tax/', './salary-net-2026/', './year-end-tax-2026/', './goal-asset-roadmap/', './wall-st-chess/', './wall-st-dungeon/'].forEach(function (u) {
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
    'wall-st-chess': true, 'wall-st-dungeon': true, 'nasdaq-game': true,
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
    var gameSlugs = { 'wall-st-chess': 1, 'wall-st-dungeon': 1, 'nasdaq-game': 1 };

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
        '<a class="v9-dd-btn" href="../salary-net-2026/"><span>2026 연봉 실수령액 계산기</span><span class="v9-dd-sub">인기</span></a>' +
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
        '<a class="v9-dd-btn" href="../?tab=tab-hub-game"><span>🎮 투자 게임 아케이드 보기</span><span class="v9-dd-sub">3종 전체</span></a>' +
        '<a class="v9-dd-btn" href="../wall-st-chess/"><span>♟️ 월가 체스 v19 (오토배틀러)</span><span class="v9-dd-sub">대표작</span></a>' +
        '<a class="v9-dd-btn" href="../wall-st-dungeon/"><span>⚔️ 월가 던전 v5.0 (로그라이크)</span><span class="v9-dd-sub">신작</span></a>' +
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
        '<a href="/salary-net-2026/">2026 연봉 실수령액 →</a>' +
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
      title: '2026 연봉 실수령액 자주 묻는 질문',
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
        ['QQQ와 QQQM의 가장 큰 차이는 무엇인가요?', '둘 다 나스닥100 지수를 추종하지만 QQQM의 총보수(0.15%)가 QQQ(0.20%)보다 연 0.05%p 낮아 장기 적립식 투자에 유리합니다.'],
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
        '<a href="/salary-net-2026/">' + svgSalary + '<span class="ib-hero-lbl">2026 연봉 실수령액 →</span></a>' +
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
