# 말랑이 국어 오답 진단

수능 국어 오답을 정답과 해설만으로 끝내지 않고, 내가 어떤 근거와 생각으로 선지를 판단했는지 돌아보는 메타인지 학습 도우미의 웹 프로토타입입니다.

## 현재 기능
- 학년도 / 시험 / 문항 번호 / 영역 선택
- 헷갈린 선지, 지문 근거, 판단 이유, 정답·해설 입력
- 입력 내용 표시를 중심으로 한 체험용 진단 화면
- 반응형 PC / 모바일 디자인
- GitHub Pages 정적 배포 가능

> 현재 진단 결과는 실제 AI 분석이 아니라 입력을 정리해 보여주는 더미 체험입니다.

## 실행
파일을 내려받아 `index.html`을 브라우저에서 열면 됩니다. 서버나 설치 과정이 필요하지 않습니다.

## GitHub Pages 배포
1. 새 GitHub Repository 생성
2. 프로젝트 파일 5개(`index.html`, `styles.css`, `app.js`, `README.md`, `.gitignore`)를 저장소 루트에 업로드
3. 저장소 Settings → Pages
4. Build and deployment에서 Deploy from a branch 선택
5. `main` 브랜치와 `/ (root)` 선택 후 Save

## 파일 구조
- `index.html`: 콘텐츠 및 UI
- `styles.css`: 레이아웃, 스타일, 모바일 반응형
- `app.js`: 단계 이동 및 체험용 진단
- `README.md`: 안내 문서
- `.gitignore`: 기본 무시 설정

## 실제 Claude API 분석 연동
GitHub Pages는 정적 호스팅이므로 API 키를 브라우저 코드에 넣지 마세요. 실제 AI 분석을 연결하려면 서버리스 함수 또는 별도 백엔드를 구성하고, API 키를 서버 환경 변수로 저장해야 합니다.
