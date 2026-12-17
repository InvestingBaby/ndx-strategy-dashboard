# 나스닥 100(`^NDX`) 멀티 시그널 & 8단계 포트폴리오 자동 업데이트 대시보드

공포탐욕지수, 나스닥 100(`^NDX`), 120·200일 이동평균선, RSI(14), VIX, 풋/콜 비율, 마진 뎁트, Forward P/E, 피보나치 되돌림, ZigZag 파동 추정, **104주 전고점 산식(LET 함수 이식)**, 그리고 **8단계 매수전략 & 종목별 리밸런싱 계산기**까지 한 페이지에 담은 정적 대시보드입니다.

## GitHub 무료 배포 5분 가이드 (Public 저장소 무료)

1. GitHub에서 **New repository** → 이름 예: `ndx-strategy-dashboard` → **Public(공개)** 선택 → `Create repository`.
2. 이 ZIP 파일 압축을 푼 폴더 안의 모든 파일(`.github` 폴더 포함!)을 저장소에 업로드합니다.
3. 저장소 `Settings` → `Actions` → `General` → `Workflow permissions`에서 **Read and write permissions** 선택 후 `Save`.
4. `Actions` 탭 → `Daily NDX Master Dashboard Update` → `Run workflow` 클릭으로 첫 갱신을 실행합니다.
5. `Settings` → `Pages` → `Source: Deploy from a branch` → Branch `main` / `/ (root)` 선택 후 `Save`.
6. 1~2분 뒤 `https://<본인아이디>.github.io/ndx-strategy-dashboard/`에서 매일 자동 갱신되는 대시보드를 확인합니다.

## 로컬 실행 방법

```bash
pip install -r requirements.txt
python scripts/update_data.py
python -m http.server 8000
```
브라우저에서 `http://localhost:8000`으로 접속하면 됩니다. (또는 `index.html`을 그대로 더블클릭해도 내장 스냅샷으로 바로 동작합니다.)
