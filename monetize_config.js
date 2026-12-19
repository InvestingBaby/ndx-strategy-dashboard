// ============================================================================
// 재테크베이비 개인 사이트 수익화 설정 파일 (이 파일만 수정하면 사이트 전체에 반영됩니다)
// ============================================================================
window.IB_MONETIZE = {
  // 1) 구글 애드센스 (커스텀 도메인 연결 후 승인받은 pub ID와 슬롯 ID 입력)
  //    예: adsenseClient: "ca-pub-1234567890123456"
  adsenseClient: "",
  adsenseSlots: {
    top: "",        // 상단 가로 반응형 슬롯 ID
    inContent: "",  // 계산기 결과 하단 슬롯 ID
    footer: ""      // 푸터 상단 반응형 슬롯 ID
  },

  // 2) 구글 애널리틱스 GA4 측정 ID (예: "G-XXXXXXXXXX")
  ga4Id: "",

  // 3) 금융 애드링크 (파트너 승인 후 본인 레퍼럴 URL로 교체하세요)
  affiliates: {
    tradingView: {
      url: "https://www.tradingview.com/?aff_id=YOUR_ID",
      badge: "차트 도구",
      title: "TradingView 실시간 일목균형표·매물대 차트 열기",
      desc: "나스닥 100·엔비디아·QQQ 실시간 호가와 보조지표를 무료로 바로 확인하세요.",
      cta: "실시간 차트 보기 →",
      note: "제휴 링크를 통해 유료 플랜 가입 시 운영자에게 소정의 수수료가 지급될 수 있습니다."
    },
    seekingAlpha: {
      url: "https://seekingalpha.com/",
      badge: "배당·재무 분석",
      title: "Seeking Alpha 미국주식 배당 안전성·월가 컨센서스 확인",
      desc: "SCHD·JEPI·개별주 배당 성장률과 애널리스트 목표주가를 한눈에 비교하세요.",
      cta: "배당 등급 보기 →",
      note: "외부 제휴 링크가 포함될 수 있습니다."
    },
    coupangBook: {
      url: "https://link.coupang.com/",
      badge: "추천 도서",
      title: "미국주식 양도세 절세 & ETF 자산배분 필독서 모음",
      desc: "연말 250만 원 비과세 활용법과 장기 적립식 투자 전략을 책으로 정리하세요.",
      cta: "추천 도서 보기 →",
      note: "이 링크는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."
    }
  }
};
