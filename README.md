# 재테크베이비 | 나스닥 시장 온도계

질문에 답해 주는 리포트형 나스닥100 대시보드입니다. 매일 아침(한국시간 월~토 07:30) GitHub Actions가 데이터를 받아 `data/` 폴더를 갱신하고, GitHub Pages가 `index.html`을 그대로 보여 줍니다. 빌드 도구는 필요 없습니다.

- 사이트: https://investingbaby.github.io/ndx-strategy-dashboard/
- 블로그 해설: https://blog.naver.com/investingbaby

## 화면 구성

| 번호 | 섹션 | 답하는 질문 |
|---|---|---|
| 0 | 오늘의 결론 | 지금 시장은 어떤 국면인가? (Summary, 게이지 3개, 국면 매트릭스) |
| 1 | 밸류에이션 | 지금 나스닥은 과거 대비 싼가, 비싼가? (Forward P/E ±20% 막대, 체크리스트 6개, 지표 스코어보드) |
| 2 | 투자심리 | 투자자들은 얼마나 겁먹었나? (공포탐욕 1년 차트, CNN 7개 세부지표, VIX·풋콜) |
| 3 | 추세 | 장기 추세는 살아 있나? (메인 차트 + 보조 차트, 120/200일선, 피보나치, ZigZag, 저점 시그널) |
| 4 | 과거 백테스트 | 과거에 지금 같은 날 샀다면? (조건 칩, 6개 기간 카드, 닮은 국면 3개, 조건별 표) |
| 5 | 레버리지·신용 | 빚투와 신용시장은 과열인가? (마진 뎁트, 하이일드 스프레드, 10년물) |
| 6 | 8단계 매수전략 | 내 계좌는 지금 몇 단계인가? (LET 전고점, 8단계 표, 리밸런싱 계산기, 시나리오) |
| 7 | 스트레스 체크리스트 | 지금 켜진 경고등은 몇 개인가? |

## 파일 구조

```
index.html                       화면 전체 (HTML/CSS/JS 한 파일, 샘플 60거래일 내장)
assets/og.png                    공유 미리보기 이미지 1200×630
scripts/update_data.py           데이터 수집·계산 파이프라인
data/market_data.json            화면용 데이터 (자동 생성, 최근 5년)
data/backtest.json               백테스트 결과 (자동 생성)
data/manual_inputs.json          무료 API가 없는 값 (운영자가 직접 입력)
.github/workflows/daily_update.yml  자동 업데이트 일정
requirements.txt                 파이썬 패키지 (requests)
```

## 데이터 출처

| 지표 | 출처 | 갱신 |
|---|---|---|
| 나스닥100 일봉(^NDX), VIX(^VIX) | Yahoo Finance chart API | 자동, 매일 |
| CNN 공포탐욕지수, 풋/콜, 7개 세부지표 | CNN Fear & Greed graphdata | 자동, 매일 |
| 공포탐욕 과거치(2011~) | whit3rabbit/fear-greed-data 아카이브 | 자동 |
| 하이일드 스프레드(BAMLH0A0HYM2), 10년물(DGS10) | FRED (키 불필요 CSV) | 자동, 매일 |
| FINRA 마진 뎁트 | FINRA Margin Statistics | **수동**, 월 1회 |
| Forward P/E와 24개월 평균 | MacroMicro 등 | **수동**, 월 1회 |
| 풋/콜 보조값 | Cboe (CNN 값이 없을 때만 사용) | 수동, 선택 |

모든 지표에는 `source`(출처), `as_of`(기준일), `stale`(지연 여부)이 붙습니다. 일간 지표는 7일, 월간 지표는 75일, 수동 입력값은 45일이 지나면 화면에 '업데이트 지연' 배지가 뜹니다. 값이 없으면 숫자를 지어내지 않고 '데이터 없음'으로 표시합니다.

## 처음 설치 / 덮어쓰기

1. 이 저장소에 위 파일들을 같은 경로로 올립니다. 기존 `data/market_data.json`은 그대로 두어도 됩니다. 첫 실행 때 새 형식(schema_version 2)으로 바뀝니다.
2. **Settings → Pages**: Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 둡니다.
3. **Settings → Actions → General → Workflow permissions**: `Read and write permissions`를 선택합니다. 워크플로 파일에도 `permissions: contents: write`가 들어 있어 보통은 그대로 동작합니다.
4. **Actions → Daily NDX Master Dashboard Update → Run workflow**로 한 번 수동 실행합니다.
5. 1~2분 뒤 `data/` 폴더에 봇 커밋이 생기고, Pages가 다시 배포되면 사이트에 반영됩니다.

## 수동 입력값 갱신 (월 1회)

`data/manual_inputs.json`을 GitHub 웹에서 연필 아이콘으로 열어 수정합니다.

```json
"forward_pe": { "value": 25.22, "ma24m": 25.36, "source": "MacroMicro NASDAQ 100 Forward PE", "as_of": "2026-12" },
"margin_debt_monthly_b": { "as_of": "2026-11", "values": { "2026-11": 1360.2, ... } }
```

- `forward_pe.value`: 최신 Forward P/E, `ma24m`: 최근 24개월 평균, `as_of`: 기준월
- `margin_debt_monthly_b.values`: `"YYYY-MM": 십억 달러` 형식으로 새 달을 한 줄 추가하고 `as_of`도 바꿉니다.
- 저장(Commit)하면 다음 자동 실행 때 반영됩니다. 바로 보려면 Actions에서 Run workflow를 누릅니다.

## 내 컴퓨터에서 미리 보기

```bash
pip install -r requirements.txt
python scripts/update_data.py && python -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

`index.html`을 더블클릭(file://)으로 열면 내장된 최근 60거래일 샘플로 표시되고 상단에 '샘플 데이터' 배지가 뜹니다. 샘플 모드에서는 백테스트를 계산하지 않습니다.

## 자동 실행 일정

- `cron: '30 22 * * 0-5'` = UTC 일~금 22:30 = **한국시간 월~토 07:30**
- 이전 버전의 `1-6`은 한국시간 화~일 실행이어서 월요일 아침 업데이트가 빠졌습니다. 이번에 바로잡았습니다.
- GitHub 서버 사정으로 몇 분~수십 분 늦게 시작될 수 있습니다.
- 공개 저장소는 60일간 활동이 없으면 예약 실행이 꺼집니다. 이 워크플로는 데이터가 바뀔 때마다 커밋하므로 평소에는 꺼지지 않습니다. 장기 휴장 등으로 꺼졌다면 Actions 탭에서 `Enable workflow`를 누르면 됩니다.

## 실패해도 안전한 구조

- 모든 요청은 3회까지 재시도합니다(지수 백오프).
- 새 파일은 임시 파일에 먼저 쓴 뒤 교체합니다. 중간에 실패하면 기존 `market_data.json`, `backtest.json`을 그대로 둡니다.
- 공포탐욕 결측은 최대 3일까지만 직전 값으로 메웁니다. 그 이상은 비워 둡니다.

## 문제 해결

| 증상 | 확인할 것 |
|---|---|
| Actions가 빨간 X | Actions 탭 → 실패한 실행 → `Fetch ...` 단계 로그. `[ERROR]` 줄에 원인이 나옵니다. |
| `Permission denied` / push 실패 | Settings → Actions → General → Workflow permissions를 Read and write로 변경 |
| 사이트가 예전 그대로 | Pages 배포는 커밋 후 1~3분 걸립니다. 강력 새로고침(Ctrl+Shift+R) |
| '업데이트 지연' 배지 | 해당 지표의 `as_of`가 오래됨. 수동 입력값이면 manual_inputs.json 갱신 |
| CNN 값이 비어 있음 | CNN 쪽 일시 차단일 수 있습니다. 다음 실행 때 다시 시도하며, 기존 값은 유지됩니다. |
| 화면이 '샘플 데이터' | `data/market_data.json`이 없거나 구버전입니다. Actions를 한 번 실행하세요. |

## 공유 이미지 바꾸기

`assets/og.png`(1200×630)를 같은 이름으로 덮어쓰면 네이버 블로그·카카오톡 링크 미리보기가 바뀝니다. 메신저가 이미지를 캐시하므로 반영에 시간이 걸릴 수 있습니다.

## 개인정보

- 쿠키, 방문 추적, 광고 스크립트, API 키를 쓰지 않습니다.
- 리밸런싱 계산기 입력값과 테마 설정은 방문자 본인의 브라우저(localStorage)에만 저장되고 서버로 보내지 않습니다.
- `index.html`의 `DEFAULT_PORTFOLIO`는 처음 방문한 사람에게 보이는 예시값입니다. 공개 저장소이므로 실제 보유 금액을 넣지 않으려면 금액을 0으로 바꾸세요.

## 면책

이 사이트는 공개 데이터를 정리한 개인 학습용 도구이며 매수·매도를 권유하지 않습니다. 백테스트는 과거 데이터 기반이며 과거 성과는 미래를 보장하지 않습니다.
