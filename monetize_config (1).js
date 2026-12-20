// 재테크베이비 투자 허브 v10.5 수익화 (TradingView 파트너 aff_id=1178037 · 엑셀 무료배포 · 뉴스레터/텔레그램 숨김)·브랜드 배지·배너 최적화 설정
// 261220 24개 사이트 벤치마킹 설계서 반영:
// - 첫 화면(Above the Fold) 광고 0개 유지
// - 계산 결과 하단(여백 40px+) 황금 전환 슬롯: 애드센스 승인 전 맥락형 제휴 카드(TradingView / 다크모드 추천 도서), 승인 후 수동 애드센스 1슬롯 자동 전환
// - 푸터 직전 쿠팡 파트너스 다이나믹 배너(다크 프레임 + CLS 고정 min-height + 공정위 문구) 재활성화 (애드센스 심사 시 enabled: false 1스위치 숨김)
// - 전 페이지 하단 재테크베이비 브랜드 배지(/assets/brand-mark.png) 자동 마운트
window.IB_MONETIZE = {
  brand: "재테크베이비",
  brandSlogan: "성장하는 투자습관 · 미국증시 데이터 & 36종 금융 계산기",
  brandMarkPath: "/assets/brand-mark.png",
  blogUrl: "https://blog.naver.com/investingbaby",
  youtubeUrl: "https://www.youtube.com/@Invest_ing_Baby",
  clipUrl: "https://clip.naver.com/@investingbaby",
  xUrl: "https://x.com/investingbaby",
  blogRssUrl: "https://rss.blog.naver.com/investingbaby.xml",
  youtubeShortsUrl: "https://www.youtube.com/@Invest_ing_Baby",
  latestBlogFallback: [
    { date: "2026.12.19", tag: "NVDA", cat: "미국 개별주", title: "엔비디아(NVDA) 주가 전망 · 밸류에이션 & 200일선 핵심 체크", url: "https://blog.naver.com/investingbaby", accent: "#22c55e", metric: "200MA" },
    { date: "2026.12.19", tag: "AMD", cat: "AI 반도체", title: "AMD 실적·AI 가속기 점유율 분석 및 분할 접근 구간 정리", url: "https://blog.naver.com/investingbaby", accent: "#60a5fa", metric: "PER" },
    { date: "2026.12.19", tag: "AAPL", cat: "빅테크", title: "애플(AAPL) 현금흐름·자사주 매입과 현 주가 위치 점검", url: "https://blog.naver.com/investingbaby", accent: "#a78bfa", metric: "FCF" },
    { date: "2026.12.18", tag: "MU", cat: "메모리", title: "마이크론(MU) HBM 사이클 체크 · 지금 사도 될까?", url: "https://blog.naver.com/investingbaby", accent: "#f59e0b", metric: "HBM" }
  ],
  latestShorts: [
    { ticker: "NVDA", title: "엔비디아 지금 사면 안 되는 1가지 조건", date: "12.19", stat: "-2.9% vs 200MA", accent: "#22c55e", videoId: "", url: "https://www.youtube.com/@Invest_ing_Baby" },
    { ticker: "AMD", title: "AMD 30초 핵심 지표 & 무효화 라인", date: "12.19", stat: "AI GPU 체크", accent: "#60a5fa", videoId: "", url: "https://www.youtube.com/@Invest_ing_Baby" },
    { ticker: "AAPL", title: "애플 조정장 분할매수 기준선 30초 요약", date: "12.19", stat: "8단계 -2구간", accent: "#a78bfa", videoId: "", url: "https://www.youtube.com/@Invest_ing_Baby" }
  ],
  customDomain: "https://investingbaby.com",
  ga4: {
    enabled: true,
    measurementId: "G-LLL58NH3H5"
  },
  adsense: {
    enabled: false, // 애드센스 승인 완료 후 true + client/slots 입력 시 결과 하단(inContent) 수동 슬롯 자동 활성화
    client: "ca-pub-XXXXXXXXXXXXXXXX",
    slots: {
      top: "1111111111",
      inContent: "2222222222",
      footer: "3333333333"
    }
  },
  newsletter: {
    enabled: false, // 준비 전 비노출 (연결 시 true 전환)
    title: "월요일 아침 미국증시온도 레터",
    subtitle: "매주 월요일 오전 07:30 · 공포탐욕·200일선·서학개미 TOP10을 1분 요약으로 받아보세요.",
    formAction: "", // 스티비(Stibee) 또는 메일리(Mailiy) 구독 폼 URL 입력 시 자동 연동
    provider: "stibee"
  },
  coupangBanner: {
    enabled: true, // 쿠팡 파트너스 다이나믹 배너 활성화 (애드센스 심사 기간 임시 숨김 필요 시 false로 전환)
    id: 1069414,
    template: "carousel",
    trackingCode: "AF3424710",
    width: 680,
    height: 140,
    tsource: "",
    notice: "이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
  },
  retentionBanner: {
    enabled: false, // 텔레그램 제외·비노출 (필요 시 true 전환) // 메인 대시보드 및 양도세 계산기 하단 0원 리텐션(텔레그램/북마크) 슬롯
    telegramUrl: "", // 추후 텔레그램 채널/알림방 URL 입력 시 즉시 라이브 버튼으로 전환
    title: "매일 아침 미국증시온도 · 절세 체크 알림 받기",
    subtitle: "시장 급변 구간과 연말 양도세·배당 절세 일정을 놓치지 않도록 북마크하거나 무료 텔레그램 알림을 받아보세요."
  },
  resultSlot: {
    enabled: true, // 계산 결과 아래 황금 전환 지점(여백 40px+, CLS 고정 min-height) 맥락형 카드 / 수동 애드센스 슬롯
    taxSheetSlugs: [
      "capital-gains-tax",
      "dividend-calc",
      "isa-pension",
      "financial-income-tax",
      "year-end-tax-2026"
    ],
    chartSlugs: [
      "nasdaq-200ma",
      "fear-greed",
      "etf-compare",
      "stock-averaging",
      "leverage-decay",
      "lump-vs-dca",
      "us-stock-fx-return"
    ]
  },
  affiliates: {
    tradingview: {
      name: "TradingView 실시간 차트 · 지표 알림",
      badge: "차트 파트너 추천",
      desc: "나스닥100 200일선·이격도·매물대와 종목별 가격 알림을 실시간 차트로 확인하세요. (링크 가입 후 첫 결제 시 $15 할인)",
      url: "https://www.tradingview.com/?aff_id=1178037&source=investingbaby", // 공식 파트너 링크(위젯 외부 독립 CTA — 2026-10-30 규정 준수)
      cta: "TradingView 무료로 시작하기 →",
      notice: "본 링크는 TradingView 공식 파트너 링크이며, 가입·결제 시 일정액의 수수료를 제공받을 수 있습니다."
    },
    seekingalpha: {
      name: "Seeking Alpha 퀀트 리서치",
      badge: "글로벌 리서치 참고",
      desc: "미국 개별주 밸류에이션·배당 안전도·월가 실적 컨센서스를 한눈에 비교할 수 있습니다.",
      url: "https://seekingalpha.com/",
      cta: "Seeking Alpha 살펴보기 →"
    },
    books_tax: {
      name: "직장인 미국주식 절세 · 자산배분 추천 도서",
      badge: "추천 도서 · 쿠팡 파트너스",
      desc: "ISA·연금저축·해외주식 양도세와 월급·은퇴 자산배분 전략을 한 권으로 정리한 필독서 모음입니다.",
      url: "https://link.coupang.com/a/jB9Z64767M",
      cta: "추천 도서 목록 보기 →",
      notice: "이 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
    },
    digital_sheet: {
      name: "ISA · 연금저축 · 해외직투 절세 & 미국증시온도 엑셀 시트 v1.1 (무료)",
      badge: "무료 다운로드 · 비자문 계산 도구",
      desc: "종목 추천이 아닌 순수 세금·200일선 자동 계산 엑셀 시트입니다. 로그인 없이 바로 내려받아 활용해 보세요.",
      url: "/assets/investingbaby_tax_nasdaq_pro_v1.1.xlsx",
      cta: "무료 엑셀 시트 받기 ↓"
    }
  }
};

window.ibTrack = function(eventName, params) {
  try {
    if (window.gtag && window.IB_MONETIZE && window.IB_MONETIZE.ga4 && window.IB_MONETIZE.ga4.enabled) {
      window.gtag("event", eventName, params || {});
    }
  } catch (_e) {}
};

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

// 2) 계산 결과 아래 황금 전환 슬롯 자동 마운트 (261220 벤치마킹 설계서 반영: 여백 40px+, CLS 고정, 맥락 일치형)
(function() {
  try {
    if (window.__ibResultSlotBooted) return;
    var cfg = window.IB_MONETIZE || {};
    if (!cfg.resultSlot || !cfg.resultSlot.enabled) return;
    var p = (window.location.pathname || "/").toLowerCase();
    // 홈, 링크 허브, 소개, 개인정보처리방침, 전체 계산기 허브에서는 제외 (단독 계산기 36종만 노출)
    if (p === "/" || p === "/index.html" || p.indexOf("/links") !== -1 || p.indexOf("/privacy") !== -1 || p.indexOf("/about") !== -1 || p.indexOf("/calculators") !== -1) return;
    window.__ibResultSlotBooted = true;

    function mountResultSlot() {
      if (document.getElementById("ibResultPromoWrap")) return;
      var chartSlugs = (cfg.resultSlot && cfg.resultSlot.chartSlugs) || [];
      var taxSheetSlugs = (cfg.resultSlot && cfg.resultSlot.taxSheetSlugs) || [];
      var isChartTool = chartSlugs.some(function(slug) { return p.indexOf("/" + slug) !== -1; });
      var isTaxSheetTool = taxSheetSlugs.some(function(slug) { return p.indexOf("/" + slug) !== -1; });
      var aff = isChartTool ? cfg.affiliates.tradingview : (isTaxSheetTool ? cfg.affiliates.digital_sheet : cfg.affiliates.books_tax);
      if (!aff) return;

      var wrap = document.createElement("section");
      wrap.id = "ibResultPromoWrap";
      wrap.setAttribute("aria-label", "추천 도구 및 스폰서");
      wrap.style.cssText = "margin:40px auto 24px;padding:18px 20px;min-height:112px;background:linear-gradient(135deg,#0f172a 0%,#131e33 100%);border:1px solid rgba(56,189,248,0.22);border-radius:16px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;";

      var ads = cfg.adsense || {};
      var useAdsense = Boolean(ads.enabled && ads.client && String(ads.client).indexOf("XXXX") === -1 && ads.slots && ads.slots.inContent);

      if (useAdsense) {
        wrap.innerHTML =
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<span style="font-size:11px;font-weight:700;letter-spacing:.04em;color:#94a3b8;background:rgba(148,163,184,0.12);padding:2px 8px;border-radius:999px;">AD</span>' +
            '<span style="font-size:11px;color:#64748b;">계산 결과 참고 광고</span>' +
          '</div>' +
          '<div style="min-height:100px;display:flex;align-items:center;justify-content:center;">' +
            '<ins class="adsbygoogle" style="display:block;width:100%;min-height:100px;" data-ad-client="' + ads.client + '" data-ad-slot="' + ads.slots.inContent + '" data-ad-format="auto" data-full-width-responsive="true"></ins>' +
          '</div>';
      } else {
        var accent = isChartTool ? "#38bdf8" : "#34d399";
        var accentBg = isChartTool ? "rgba(56,189,248,0.12)" : "rgba(52,211,153,0.12)";
        var slotType = isChartTool ? "tradingview_result_cta" : (isTaxSheetTool ? "free_excel_sheet_cta" : "books_result_cta");
        var linkAttr = isTaxSheetTool ? 'download="재테크베이비_절세_미국증시온도_프로시트_v1.1.xlsx"' : 'target="_blank" rel="noopener sponsored nofollow"';
        wrap.innerHTML =
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">' +
            '<div style="flex:1 1 280px;min-width:0;">' +
              '<span style="display:inline-block;font-size:11px;font-weight:800;color:' + accent + ';background:' + accentBg + ';border:1px solid ' + accent + '44;padding:3px 9px;border-radius:999px;margin-bottom:6px;">' + aff.badge + '</span>' +
              '<div style="font-size:15.5px;font-weight:800;color:#f8fafc;line-height:1.35;">' + aff.name + '</div>' +
              '<div style="font-size:13px;color:#94a3b8;margin-top:4px;line-height:1.5;">' + aff.desc + '</div>' +
            '</div>' +
            '<a href="' + aff.url + '" ' + linkAttr + ' ' +
               'onclick="if(window.ibTrack)window.ibTrack(\'affiliate_click\',{slot:\'' + slotType + '\',page:location.pathname});" ' +
               'style="display:inline-flex;align-items:center;justify-content:center;padding:11px 18px;border-radius:12px;background:' + accent + ';color:#061018;font-size:13.5px;font-weight:800;text-decoration:none;white-space:nowrap;flex-shrink:0;">' +
              aff.cta +
            '</a>' +
          '</div>' +
          (aff.notice ? '<div style="font-size:11px;color:#64748b;line-height:1.45;border-top:1px solid rgba(148,163,184,0.12);padding-top:8px;">' + aff.notice + '</div>' : '');
      }

      // 1순위: 기존 6종 핵심 계산기의 #subAdSlot 위치
      var subSlot = document.getElementById("subAdSlot");
      if (subSlot && subSlot.parentNode) {
        subSlot.parentNode.insertBefore(wrap, subSlot);
        if (useAdsense && window.adsbygoogle) {
          try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_e) {}
        }
        return;
      }

      // 2순위: 신규 30종 계산기의 결과 카드(#verdictOut 소속 .card) 바로 뒤
      var verdict = document.getElementById("verdictOut");
      if (verdict) {
        var resultCard = verdict.closest ? verdict.closest("section, .card") : verdict.parentNode;
        if (resultCard && resultCard.parentNode) {
          resultCard.parentNode.insertBefore(wrap, resultCard.nextSibling);
          if (useAdsense && window.adsbygoogle) {
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (_e) {}
          }
        }
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountResultSlot);
    } else {
      mountResultSlot();
    }
  } catch (_e) {}
})();

// 3) 쿠팡 파트너스 다이나믹 배너 자동 마운트 (다크모드 프레임 + CLS 고정 + 공정위 문구)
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
      wrap.setAttribute("aria-label", "쿠팡 파트너스 추천 상품");
      wrap.style.cssText = "max-width:740px;margin:28px auto 16px;padding:14px 16px 12px;background:#111827;border:1px solid rgba(148,163,184,0.18);border-radius:16px;text-align:center;box-sizing:border-box;overflow:hidden;";

      var head = document.createElement("div");
      head.style.cssText = "display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;padding:0 2px;";
      head.innerHTML =
        '<span style="font-size:11px;font-weight:700;letter-spacing:.03em;color:#94a3b8;background:rgba(148,163,184,0.12);padding:2px 9px;border-radius:999px;">AD · 쿠팡 파트너스 추천</span>' +
        '<span style="font-size:11px;color:#64748b;">관심 기반 상품 추천</span>';

      var slot = document.createElement("div");
      slot.id = "ibCoupangBannerSlot";
      slot.style.cssText = "min-height:156px;display:flex;justify-content:center;align-items:center;overflow:hidden;border-radius:10px;background:#0b1120;";

      var note = document.createElement("p");
      note.style.cssText = "margin:10px 0 0;font-size:11.5px;color:#94a3b8;line-height:1.45;";
      note.textContent = cb.notice || "이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

      wrap.appendChild(head);
      wrap.appendChild(slot);
      wrap.appendChild(note);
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

// 4) 전 페이지 하단 재테크베이비 공식 브랜드 배지 자동 마운트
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
        '</div>';

      var footer = document.querySelector("footer");
      if (footer) {
        footer.insertBefore(bar, footer.firstChild);
        return;
      }
      var footNote = document.querySelector(".foot-note");
      if (footNote && footNote.parentNode) {
        footNote.parentNode.insertBefore(bar, footNote.nextSibling);
        return;
      }
      var main = document.querySelector("main") || document.querySelector(".wrap") || document.body;
      main.appendChild(bar);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountBrandFooter);
    } else {
      mountBrandFooter();
    }
  } catch (_e) {}
})();

// 5) 메인 대시보드 & 양도세 계산기 하단 무료 텔레그램/북마크 알림 슬롯 (0원 리텐션)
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
          '<div style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:#38bdf8;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);padding:2px 9px;border-radius:999px;margin-bottom:6px;">무료 리텐션 알림' + (tgUrl ? ' · 텔레그램 연동' : ' · 텔레그램 오픈 예정') + '</div>' +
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

      var bBtn = document.getElementById("ibBookmarkBtn");
      if (bBtn) {
        bBtn.addEventListener("click", function() {
          var isMac = /mac/i.test(navigator.platform || "");
          var hint = isMac ? "⌘+D로 북마크 저장!" : "Ctrl+D로 북마크 저장!";
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(window.location.href).catch(function(){});
            hint = "URL 복사 완료 · " + hint;
          }
          var msg = document.getElementById("ibBookmarkMsg");
          if (msg) { msg.textContent = hint; msg.style.display = "inline"; }
          if (window.ibTrack) window.ibTrack("retention_bookmark_click", { page: location.pathname });
        });
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function(){ setTimeout(mountRetention, 40); });
    } else {
      setTimeout(mountRetention, 40);
    }
  } catch (_e) {}
})();

// 6) 뉴스레터 영역 비노출 스위치 (newsletter.enabled === false일 때 자동 숨김)
(function() {
  try {
    var cfg = window.IB_MONETIZE || {};
    if (!cfg.newsletter || cfg.newsletter.enabled !== false) return;
    function hideNewsletter() {
      var selectors = ["#newsletterBox", ".newsletter-box", "[data-newsletter]", "form[action*='stibee']", "form[action*='maily']"];
      selectors.forEach(function(sel) {
        document.querySelectorAll(sel).forEach(function(el) {
          el.style.display = "none";
        });
      });
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", hideNewsletter);
    } else {
      hideNewsletter();
    }
  } catch (_e) {}
})();
