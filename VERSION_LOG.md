## 2027-01-01 — 스윙 4종 숫자 정정(신호 당일 종가 → 다음 날 종가)
- 10년 연수익/낙폭(2017-01~2026-12-30): 풀파워 31.6/-40.4, 3단 기어 28.9/-39.7, 2종목 스위치 26.8/-54.7, 하락 방패 16.4/-21.5. 아래 옛 항목의 숫자는 당일 종가 기준이라 쓰지 않음.
- 바꾼 파일: data/ib_swing_top4.json, data/ib_swing_signals.json, assets/ib_swing_detail.js, assets/ib_swing_top4.js, strategy/swing-* 4쪽, index.html(버전 번호).
- 원본: 03 GITHUB/_archive/270101_스윙4종_정정_원본/

## V1.31 (2026-12-31) — 애드센스 GO-Gate 차단 3건 해소 + 홍보전략 105선 Phase 1 완결
- **[P0-1] 외부 제휴 배너/링크 일시 OFF (복원 플래그 구조)**: `monetize_config.js`(`resultSlot.enabled=false`, `affiliates.tradingview.enabled=false`) 및 `index.html` 4곳(`data-ib-aff-gate="tradingview"`) 비활성화 — 애드센스 재심사 승인 확정 전까지 외부 광고·제휴 배너 `0건` 유지(승인 후 플래그 `true`로 즉시 복원).
- **[P0-2] 온도계 오표기 전수 중립화 & 체결 시점 명시**: `monetize_config.js` 내 `'매수존'`(6건)·`'저점 타점'`(8건)·`'0-lookahead'`/`'미래 참조 0'`(13건) 전수 중립 표현 교체 + `run4StrategyBacktest` 결과 UI에 `"신호일 종가 체결 가정(익일 체결 시 성과 차이 가능)"` 명시.
- **[P1-3] `#066` 무서버 `localStorage` 저장 MVP (`assets/ib_save.js`) + 공용 GA4 5단계 퍼널**: 로그인 없이 계산기 입력 조건 최대 5개 저장·불러오기·직전 저장 대비 변화 비교 지원 + `monetize_config.js`·`ib_share_card.js`·`ib_save.js`에 정본 5단계 GA4 퍼널(`tool_start`, `tool_complete`, `result_copy`, `related_tool_click`, `related_content_click`) 일괄 연동(금액·연봉·대출금·세액 등 PII 전송 `0건`).
- **[P1-4] `#084` 전 계산기 신뢰 UX 배지 표준화**: 핵심 계산기 상단에 `서버 전송 0바이트 · 개인정보 수집 없음 · 기준일 2026-12-31` 배지 공용 주입.
- **네이버 서치어드바이저 연동 준비**: `index.html` `<head>` 소유권 확인 메타태그 삽입 위치 확보 및 `robots.txt`·`sitemap.xml`(130 URL) 호환성 검증 완료.
- **백업**: `03 GITHUB/_BACKUPS/V1.31_adsense_promo105_261231/`

## V1.30 (2026-12-31) — 주택담보대출 · 전세자금대출 완전 가이드 & 심층 시뮬레이터 허브 신설
- **[Flagship Hub] `/housing-loan-hub/` 신규 구축**: 2026년 12월 말 최신 6.27 대책·스트레스 DSR 3단계·생애최초 취득세 감면(200만/만 40세 미만 300만 개정안)·버팀목(청년·신혼·신생아·일반)·시중 HF/HUG/SGI 보증기관·전세대출 DSR(1주택자 이자 반영)·전세보증보험 안전도(90%/60%)를 6대 모듈로 총망라.
- **[6대 핵심 모듈]**: ① 통합 한도·자격·부대비용 진단기(원클릭 프리셋 4종·세전/세후 전환), ② 심층 상환 시뮬레이터(원리금/원금/체증/만기일시 4종 비교·금리 ±1.0%p 스트레스·중도상환 절감·ECharts 2종·PNG 카드 저장·URL 복원), ③ 정적 HTML SEO 완전 가이드(4,200자+) & FAQ 10선 JSON-LD, ④ 은행 방문 준비물 체크리스트 & 나만의 은행 5곳 실효금리 비교표(`localStorage`·CSV), ⑤ 은행 필수 질문 25선(복사·인쇄), ⑥ D-90 실행 타임라인 3시나리오.
- **[전역 등록 & QA]**: `calculators/index.html`(부동산·대출 최상단), `index.html`(대출·부동산 드롭다운), `sitemap.xml`(`129 → 130 URL`), `version.json`(`1.30`), `VERSION_LOG.md` 반영 및 4뷰포트 헤드리스 크로미움 실클릭·차트·육안 검수 통과.
- **백업**: `03 GITHUB/_BACKUPS/V1.30_housing_loan_hub_261231/`

## V1.29 (2026-12-30) — 커뮤니티 무제재 바이럴 공유 무기 3종 + 상위 12종 SEO·순환 퍼널 팩
- **[Growth] 공용 바이럴 모듈 신설 (`assets/ib_share_card.js`)**: 외부 CDN 의존 없이 순수 브라우저 Canvas 2D(`1080×640`)로 결과 카드 PNG 저장(우측 하단 `investingbaby.com · 무료 투자 계산기` 워터마크 자동 삽입), 논쟁형 비교 프리셋 4종 원클릭 적용, `?` 쿼리 파라미터 입력값 복원 공유 URL 및 커뮤니티 3~4줄 요약 텍스트 복사 구현.
- **[SEO & Funnel] 상위 12개 핵심 페이지 일괄 반영**: 핵심 계산기 8종(`etf-compare`, `capital-gains-tax`, `dividend-calc`, `isa-pension`, `salary-net-2026`, `stress-dsr-calc`, `stock-averaging`, `us-stock-fx-return`) + 스윙 전략 상세 4종(`swing-balance`, `swing-max`, `swing-simple`, `swing-safe`)에 공유 무기 3종, `WebApplication`·`FAQPage` JSON-LD(누락분 보강), 스윙 4종 정적 HTML 해설·FAQ(700자+), `기준일 2026-12-30` 배지 및 유효 라우트 기반 연관 계산기 3종+`/guide/` 1편 순환 퍼널 적용.
- **[Cleanup] 중복 파일 정리**: `stock-averaging`, `us-stock-fx-return` 내 구버전 중복 `index.html` 2건 `_BACKUPS` 이관.
- **백업**: `03 GITHUB/_BACKUPS/V1.29_pre_growth_pack_261230/`

## V1.28 (2026-12-30) — AdSense '가치가 별로 없는 콘텐츠' 근본 해소 및 정합성 패치
- **[P0] 얇은 스텁 16건 전수 격리**: `<1.3KB` 리다이렉트 스텁 16건 전수 실측 확인 후 `noindex` 누락 3건(`13f-deadlines`, `guru-cross`, `goal-reverse`)에 `<meta name="robots" content="noindex,follow">` 적용 완료 (기존 13건 `noindex, follow` 확인).
- **[P0] `sitemap.xml` 단일 정합화 (`135 → 129 URL`)**: `noindex` 리다이렉트 스텁 `/guide/*` 6건(`kr-cpi-real-return`, `sec-13f-howto`, `isa-2026`, `us-tax-2026`, `nasdaq-200ma-strategy`, `dividend-portfolio`)을 `sitemap.xml`에서 전량 제외.
- **[P1] YMYL E-E-A-T 보강**: `/guide/` 심층 가이드 4편 가시 바이라인에 `/about/` 링크 및 `최종수정일: 2026-12-30`(JSON-LD `dateModified` 포함) 추가, 메인 헤더(`index.html`) 및 공용 내비(`assets/ib_nav.js`) 상단 동선에 `/guide/`·`/about/` 직접 노출.
- **백업**: `03 GITHUB/_BACKUPS/V1.28_pre_adsense_patch_261230/`

## V1.27 (2026-12-30) — 실제 브라우저 전수 실측 QA 및 P0/P1 즉시 개선
- **선백업**: `03 GITHUB/_BACKUPS/V1.27_pre_browser_qa_261230/`
- **P0 중복 해소**: 동시 작업으로 잔존하던 `LIVE/sitemap.xml` 및 `LIVE/version.json` 중복 2쌍을 단일 최종본(135 URL, V1.27)으로 통합.
- **P0 경계값 무결성**: `etf-compare/index.html`의 `Math.max(100, ...)` 및 `Math.max(1, ...)` 무음 클램핑 제거(0 입력 정상 계산, 빈값·음수 명시 안내 출력).
- **P1 SEO/H1 보존**: `assets/ib_dash.js` 데이터 로드 실패 폴백 시에도 `<h1>미국증시 투자전략</h1>`이 소실되지 않도록 보강.
- **브라우저 실측 검증**: 헤드리스 크로미움 4뷰포트(1920x1080, 1366x768, 390x844, 360x800) × 11페이지 가로 스크롤 0건, 기본 흰색 버튼 0건, 5모드 경계값·`node --check` 0오류 통과.

# InvestingBaby 사이트 버전 이력 (VERSION_LOG)

## V1.26 (2026-12-30)
- **나스닥 2배 스윙전략 TOP 4 전면 교체 (과최적화 배제 · 3일 확인 실데이터)**:
  - `2종목 스위치` (`/strategy/swing-simple/`): QLD·SGOV 2종목, 200일선 단일 규칙(3일 확인), 연 2.5회 매매
  - `3단 기어` (`/strategy/swing-balance/`): QLD·QQQ·SGOV 단일 대칭 변동성 25%(3일 확인), 30·20·10·5년 전 구간 QLD 압도
  - `하락 방패` (`/strategy/swing-safe/`): 주식 50% 상한 + SGOV 방패, 10년 MDD -17.1% / 30년 -24.4%
  - `풀파워 스윙` (`/strategy/swing-max/`): 변동성 25·35% 히스테리시스(3일 확인), 10년 연 36.2% / 연 3.6회 매매 (`swing-max/index.html` 복구 포함)
- **재방문(Retention)·CRO UI 고도화**: 오늘의 실시간 신호 배지, 전환 임박도 게이지(200일선·변동성·확인 일수), 1클릭 성향 필터, 1,000만 원 체감 비교, 상세 페이지 미니 시뮬레이터·3초 조건표·약점 공개 반영.
- **백업**: `03 GITHUB/_BACKUPS/V1.26_pre_swing4_261230/`

## V1.01 (2026-12-28)
- **기준선**: `V1.00_261228_baseline` (`03 GITHUB/_BACKUPS/V1.00_261228_baseline/`)
- **폴더 구조 개편**: `03 GITHUB` 최상위를 4개 폴더(`LIVE`, `_BACKUPS`, `SITE_SNAPSHOTS`, `_system`)로 간소화하고, 구버전 백업·ZIP을 `_BACKUPS/_legacy_pre_V1/`로 무손실 이관.
- **LIVE 정리**: 루트 오입력 구글 문서 `index` 및 미사용 `wall-st-merge/` 폴더를 `_BACKUPS/_legacy_pre_V1/`로 이동.
- **10MB 이하 경량화 (100% 달성)**:
  - `wall-st-chess/index.html`: 14.65 MB → 1.19 MB (`assets/games/chess/art_1~4.js` 외부 분리, 개별 파일 최대 3.62 MB)
  - `wall-st-dungeon/index.html`: 11.84 MB → 0.75 MB (`assets/games/dungeon/art_1~4.js` 외부 분리, 개별 파일 최대 3.60 MB)
- **게임 4종 완전 연결**: `assets/ib_nav.js` 투자 게임 메뉴 4종 등록, `index.html` `#tab-hub-game` 4종 카드 허브 구성, `sitemap.xml` 게임 4종 및 신규 전략 3종 URL 반영.

## V1.00 (2026-12-28)
- 신규 1배수 4+4 메인 홈·개별 전략 실행형 UX·크롬 90% 상단 잘림 핫픽스 반영 완료 기준선.

## V1.02 (2026-12-28)
- 스윙·레버리지 전략 TOP 4 카드 클릭 시 개별 전략 상세 페이지로 이동 연결 (`ib_swing_top4.js`, `ib_swing_top4.css`)
- 스윙 전략 상세 페이지 4종 신설 (`/strategy/swing-max/`, `/strategy/swing-simple/`, `/strategy/swing-balance/`, `/strategy/swing-safe/` + `assets/ib_swing_detail.js`)
- `sitemap.xml` 스윙 전략 4종 URL 반영 (게임 관련 경로 무수정)

## V1.03 (2026-12-28)
- **S&P 500 4+4 전략 완전 반영**: `ib_strategies_spx.json` 및 `ib_strategies_sim_spx.json`에 `증시변속기(gear3)·간단전략(simple2)·추세전략(trend180)·증시온도계(temp)` 4종 실데이터 백테스트 및 월간 곡선 추가, `ib_dash.js` 유효성 검사를 나스닥100·S&P500 공통 적용.
- **미니카드 차트 레이아웃 개선**: 현재값 숫자 배지를 차트 영역 내부로 이동하고 우측 여백 축소(`pr=6`)로 차트를 가로 최대한 확장, 하단 연도 라벨 제거 및 카드 세로 높이 슬림화.
- **비교 차트 기간 6종 확장**: `30년 · 20년 · 10년 · 5년 · 1년 · 6M` 버튼 및 벤치마크 수익률/MDD 바 동시 연동 (`1년·6M`은 월별 `YY.MM` X축 라벨 적용).

## V1.04 (2026-12-28)
- **대표 배지 제거**: `증시변속기(gear3)` 카드의 `대표` 배지를 제거해 상위 4전략 간 수치 역전 혼선 해소.
- **기본 비교 카드 4종 무채색화**: 하단 기본 비교 카드 4종(`공포탐욕지수·200일선·고점 대비 하락·RSI`)의 테두리·아이콘·제목·비율 바·차트 선·CAGR 색감을 중립 슬레이트 톤으로 빼서 상위 핵심 4전략에 시각적 시선이 집중되도록 개선.
- **미니카드 텍스트 정리 및 숫자 통일**: 차트 좌상단 기간 라벨(`1997~2026`·`최근 3년`)과 하단 보조 문구(`연평균`·`최근 5년`·`최대낙폭`)를 제거해 `CAGR · 5년수익 · MDD`만 남기고, 3개 숫자 크기를 `5년수익` 크기(`18.5px`, 대형 화면 `20px`, 모바일 `14px`)로 통일.

## V1.05 (2026-12-28)
- **20년 기준 전면 통일**: 메인 미니카드(CAGR·MDD·차트 시작점 `2007`)와 개별 전략 상세 헤더·기본 차트 줌(`20년`)을 모두 20년 기준으로 통일하고, 체감 비교 1줄 `연 —%` 표시 버그 수정.
- **전략 상세 상단 정리 (첫 화면 차트 노출)**: 상단 순위 라벨(`.lb`) 삭제, 전략 제목 흰색(`#f8fafc`) 변경, `유지 중` 배지를 헤더 우측 컴팩트 칩으로 통합, `실시간 신호등 · 내 계좌 배분 실행 가이드 · 최근 변동 이력(3건)`을 차트 아래로 이동.
- **시뮬레이터 개편 및 돈 용어 5종 통일**: 제목을 `[전략명]에 맞춰 투자했다면?`으로 동적 변경, 기간 프리셋을 `20Y · 10Y · 5Y · 2Y · 1Y`로 교체, 지표 용어를 **`평가액 · 투자액 · 수익율 · 수익금 · MDD`**로 통일.

## V1.06 (2026-12-28)
- **전 탭(8개) 드롭다운-대시보드 1:1 전면 동기화**:
  - `assets/ib_hub.js`: `투자 게임` 대시보드(`#tab-hub-game`) 및 `가계·전체` 통합 검색에 **`월가 백팩 배틀` (`/wall-st-backpack/`)**, **`월가 택틱스` (`/wall-st-tactics/`)** 2종 카드·썸네일·아이콘 추가 (2종 → 4종 완비, 기존 2×2 그리드 적용).
  - `assets/ib_nav.js`: `투자전략` 드롭다운에 메인 핵심 3전략(**`증시변속기` `/strategy/gear/`**, **`간단전략` `/strategy/simple/`**, **`추세전략` `/strategy/trend/`**) 추가.
  - `assets/ib_dash.js`: `투자전략` 메인 대시보드 하단 `다른 전략` 바에 **`신호 성적표` (`/signal-record/`)** 링크 추가.
  - `index.html`: `ib_nav.js`, `ib_dash.js`, `ib_hub.js` 캐시버스터 `?v=20261228f` 일괄 갱신 (게임 본체 폴더 `wall-st-*` 및 `assets/games/` 무수정).

## V1.07 (2026-12-28)
- **대상 파일**: `LIVE/strategy/{thermometer,gear,simple,trend}/index.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - 핵심 4개 전략 페이지 하단(스크롤 후 푸터 직전)에 UI를 해치지 않는 작은 안내문(`.ib-seo-note`, 11.5px)으로 `나스닥 전략`·`나스닥 전망`·`나스닥 주가분석` 자연 유입 문구 및 전략 간 내부 링크 추가
  - `gear`·`simple`·`trend`의 정적 fallback `<h1>`이 `증시온도계`로 중복되어 있던 오류 수정
  - 4개 페이지 `<title>`·`meta description`·`og:*` 검색어 최적화 및 `WebPage dateModified: 2026-12-28` JSON-LD 추가
  - 4개 페이지 `ib_nav.js`·`ib_dash.js` 캐시버스터를 `?v=20261228f`로 통일 동기화
- **사전 백업**: 기존 `V1.06` 파일 6종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.06_*`로 이관 보관

## V1.08 (2026-12-28)
- **대상 파일**: `LIVE/strategy/{thermometer,gear,simple,trend}/index.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**: 사용자 지시에 따라 핵심 4개 전략 페이지 `<title>`·`og:title`·`WebPage` JSON-LD 브랜드명을 `| 재테크베이비`에서 `| 투자데이터허브`로 변경(향후 1~3순위 SEO 확장 페이지도 `| 투자데이터허브` 기준 통일)
- **사전 백업**: 기존 `V1.07` 파일 6종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.07_*`로 이관 보관

## V1.09 (2026-12-28)
- **대상 파일**: `LIVE/{capital-gains-tax,dividend-calc/schd,sim-fire-retirement,salary-net-2026,etf-compare/qqq-vs-qqqm}/index.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - 1순위 핵심 계산기 5종 `<title>`·`og:title`·`WebPage` JSON-LD(`dateModified: 2026-12-28`)를 `| 투자데이터허브` 기준으로 통일
  - 각 계산기 하단(푸터 직전/`</main>` 직전)에 UI 무침범 `.ib-seo-note`(11.5px) 검색 안내문 및 관련 계산기·전략 내부 링크 추가
- **사전 백업**: 기존 파일 7종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.08_*`로 이관 보관

## V1.10 (2026-12-28)
- **대상 파일**: `LIVE/{portfolio-backtest,lump-vs-dca,jeonse-vs-sp500,stress-dsr-calc,sim-home-buy}/index.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - 2순위 틈새 계산기 5종 `<title>`·`og:title`·`WebPage` JSON-LD(`dateModified: 2026-12-28`)를 `| 투자데이터허브` 기준으로 통일
  - 각 페이지 하단(푸터/`</main>` 직전)에 UI 무침범 `.ib-seo-note`(11.5px) 검색 안내문 및 관련 도구 내부 링크 추가
- **사전 백업**: 기존 파일 7종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.09_*`로 이관 보관

## V1.11 (2026-12-28)
- **대상 파일**: `LIVE/strategy/{traffic-light,fear-greed,ma200,drawdown,per-band,margin-debt,supertrend,rsi,vix,swing-max,swing-simple,swing-balance,swing-safe}/index.html`, `LIVE/signal-record/index.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - 총 14개 페이지 `<title>`·`og:title`·`WebPage` JSON-LD(`dateModified: 2026-12-28`)를 `| 투자데이터허브` 기준으로 통일
  - 각 페이지 고유 정적 `<h1>` 정비 및 하단(푸터/`</main>` 직전) UI 무침범 `.ib-seo-note`(11.5px) 검색 안내문·내부 링크 추가
  - `ib_nav.js`·`ib_dash.js` 캐시버스터를 `?v=20261228f`로 통일 동기화
- **사전 백업**: 기존 파일 16종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.10_*`로 이관 보관

## V1.12 (2026-12-28)
- **대상 파일**: `LIVE/etf-compare/{index,voo-vs-spy/index,schd-vs-jepi/index,tqqq-vs-qld/index}.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - ETF 비교 4종 `<title>`·`og:title`·`WebPage` JSON-LD(`dateModified: 2026-12-28`)를 `| 투자데이터허브` 기준으로 통일
  - 각 페이지 하단(푸터/`</main>` 직전) UI 무침범 `.ib-seo-note`(11.5px) 검색 안내문 및 비교·전략 내부 링크 추가
- **사전 백업**: 기존 파일 6종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.11_*`로 이관 보관

## V1.13 (2026-12-28)
- **대상 파일**: `LIVE/assets/ib_nav.js`, `LIVE/favicon.{svg,ico}`, `LIVE/favicon-{48x48,96x96,192x192}.png`, `LIVE/apple-touch-icon.png`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - 확정 로고 시안 1(오리지널 청록 그라데이션 `#0284c7 → #10b981`) 화살표 길이 확장 반영: 헤더 `ib_nav.js` `M18 68…80 28` → `M15 71…83.5 24` (+10.5% 확대)
  - 소형 파비콘 가독성 개선: `favicon.svg` 및 래스터 5종(`ico`, `48/96/192px`, `apple-touch-icon.png`) 화살표를 `M11 76…87 21`, 선 굵기 `13`으로 크게 확대 재생성
- **사전 백업**: 기존 `V1.12` 파일 9종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.12_*`로 이관 보관

## V1.14 (2026-12-28)
- **대상 파일**: `LIVE/assets/og.png`, `LIVE/assets/brand-mark.png`, `LIVE/favicon-512x512.png`, `LIVE/site.webmanifest`, `LIVE/index.html`, `LIVE/etf-compare/{,voo-vs-spy/,schd-vs-jepi/,tqqq-vs-qld/}index.html`, `LIVE/version.json`, `03 GITHUB/_system/VERSION_LOG.md`
- **주요 변경**:
  - 누락되어 있던 `LIVE/assets/og.png` (1200×630) 신규 생성: V1.13 시안 1 화살표 확장 로고 + `투자데이터허브 by InvestingBaby`
  - `LIVE/assets/brand-mark.png` (160→512px) 및 `favicon-512x512.png` 고해상도 교체, `site.webmanifest` 512×512 & 공식 풀네임 반영
  - `etf-compare/index.html` 누락 icon/apple-touch-icon/manifest 태그 보완, `index.html` 인라인 화살표 좌표 동기화, `ib_nav.js?v=20261228j` 캐시버스터 통일
- **사전 백업**: 기존 `V1.13` 원본 9종을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/V1.13_*`로 이관 보관

## V1.15 (2026-12-28)
- **QA 버그 수정**:
  - `ib_dash.css`: `최근 비중 변동 이력` 4열 그리드 너비 재조정(`58px 80px minmax(116px,auto) minmax(0,1fr)`) 및 구 `.bd` 모바일 숨김 제거 → 다크/라이트/모바일 `.tr`↔`.rs` 텍스트 겹침 해결.
  - `ib_dash.js`: 기간 버튼 오름차순 정렬(`1년 | 3년 | 7년 | 20년 | 전체`), `!useIef` 시 `IEF(중기채) 0%` 캡션 생략 분기, `S&P 500 PER(배) · 나스닥100 참고` 지수 라벨 명확화, 오타 `수익율` → `수익률` 수정.
  - `index.html`: `/assets/og-image.png` → `/assets/og.png` 단일화.
  - `index.html`, `strategy/per-band/index.html`, `strategy/thermometer/index.html`: `ib_dash.css?v=20261228v115` · `ib_dash.js?v=20261228v115` · `ib_nav.js?v=20261228j` 버전 쿼리 통일.
- **시뮬레이터 UX · 가시성 · 결론 카드 개편**:
  - `처음 투자액`/`매달 투자액` 빠른 증감 칩(`+100만`, `+500만`, `+10만`, `+50만`, `0`) 및 한화 콤마 보조 표기(`(5,000만원)`) 추가.
  - 차트에 `그냥 보유` 비교 점선(`var(--sl)`) 추가 및 원금 점선·범례 구분.
  - 결과 상단 `최종 결론 1줄 판단 요약 카드(.sim-verdict)` 신설(수익·방어 우위 / 방어형 우위 / 수익형 우위 / 그냥 보유 우위 4단계 색 변주, 다크·라이트 공통).

## V1.16 (2026-12-28)
- **Drive `LIVE` 구버전 중복 파일 정리**:
  - `LIVE`, `LIVE/assets`, `LIVE/strategy/{per-band,thermometer}`에 남아 있던 구버전 중복 파일 10건(`version.json` 1.02·1.09·1.14, `index.html` 구사본 2건, `ib_dash.js` 구사본 2건, `ib_dash.css` 구사본 1건, 전략 HTML 구사본 2건)을 `03 GITHUB/_BACKUPS/_legacy_pre_V1/old_*`로 무손실 이관.
- **나머지 전략 상세 15개 페이지 버전 쿼리 일괄 통일**:
  - `vix`, `rsi`, `supertrend`, `margin-debt`, `drawdown`, `fear-greed`, `ma200`, `traffic-light`, `gear`, `simple`, `trend`, `swing-safe`, `swing-balance`, `swing-simple`, `swing-max` 전체의 `ib_dash.css?v=20261228v115`, `ib_dash.js?v=20261228v115`, `ib_nav.js?v=20261228j` 통일 완료.
- **보너스 버그 수정**: `gear`·`simple`·`trend`의 `BreadcrumbList` JSON-LD에 잘못 복사돼 있던 `"증시온도계"` 명칭을 각각 `증시변속기`·`간단전략`·`추세전략`으로 정정.

## V1.17 (2026-12-28)
- **전략 상세 17개 페이지 브랜드 메타 통일**: `per-band`, `thermometer`, `vix`, `rsi`, `supertrend`, `margin-debt`, `drawdown`, `fear-greed`, `ma200`, `traffic-light`, `gear`, `simple`, `trend`, `swing-safe`, `swing-balance`, `swing-simple`, `swing-max` 전체의 `og:site_name` 및 정적 `<header class="ibp-h">` 표기를 `재테크베이비` → `투자데이터허브`로 통일.
- **`index.html` 캐시버스터 갱신**: `/assets/ib_hub.js?v=20261227b` → `/assets/ib_hub.js?v=20261228v117`.
- **게임 썸네일 2종 경량화**: `LIVE/assets/thumb_wall_st_chess.png` · `thumb_wall_st_dungeon.png`를 최대 가로 800px 최적화 PNG로 압축해 모바일 로딩 속도 개선.
