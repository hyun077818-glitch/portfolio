# 김대현 / Diego — Interactive Portfolio

한림대학교 소프트웨어·AI계열 (주전공: 스마트IoT전공 / 복수전공: 디지털인문예술전공) 포트폴리오 웹사이트입니다.

## 주요 특징
- **인터랙티브 3D 히어로 (Three.js)**: 마우스 커서와 스크롤에 반응하는 3D CAD 와이어프레임 & 드론 자이로 짐벌 코어
- **자동 시스템 테마 + 구석 미니 컨트롤**: 사용자 브라우저 다크/라이트 설정을 자동 감지하며, 우측 하단 구석의 작은 버튼으로 언제든 테마 및 언어를 전환 가능
- **안전한 한·영 데이터 분리 (`KO` / `EN`)**: 기계 번역이 아닌 별도로 다듬어진 한국어/영어 데이터셋 즉시 전환 (기본 한국어)
- **빠른 명령 팔레트 (`Ctrl/⌘ + K`)**: 섹션 이동, 언어·테마 전환, 이메일 복사 원클릭 실행
- **유지보수 최적화**: [`src/data/portfolioData.js`](./src/data/portfolioData.js) 파일 하나만 수정하면 새 프로젝트, 자격증, 블로그 글, GitHub 프로필 링크를 손쉽게 업데이트 가능

## 로컬 실행 방법
```bash
npm install
npm run dev
```

## 내용 수정 방법 (웹에서 바로 수정 — Private 편집 모드)
코드를 직접 고칠 필요 없이 웹 브라우저에서 바로 수정하고 Public 사이트에 실시간 반영할 수 있습니다.

1. 사이트 주소 뒤에 **`/admin`** 을 붙여 접속하거나(예: `http://localhost:5173/admin`), 화면에서 **`Ctrl + Shift + E`** (또는 `Ctrl + K` → `Private 관리자 편집 모드`)를 누릅니다.
2. 상단 관리자 바에서 **[Google 계정으로 로그인]** 을 눌러 지정된 관리자 계정(**`hyun077818@gmail.com`**)으로 로그인합니다. *(다른 계정은 로그인 및 DB 저장이 차단됩니다.)*
3. 똑같이 생긴 화면 위에서 바로 편집합니다:
   - **텍스트 인라인 수정**: 제목, 소개글, 전공 설명, 이력 등 원하는 글자를 클릭해 그 자리에서 바로 수정
   - **취미 / 과목 / 기술 태그 관리**: 각 항목의 `+ 추가` 버튼으로 새 태그를 넣고 `×` 버튼으로 삭제
   - **새 프로젝트 등록**: 프로젝트 섹션의 **`+ 새 프로젝트 직접 추가하기`** 점선 블록을 클릭하면 프로젝트 작성 창이 열리며, `전체` / `출품작` / `수상작` 분류와 상세 내용을 채워 즉시 카드를 생성
   - **한/영 전환 편집**: 상단 `KO / EN` 버튼으로 언어를 바꿔 영문 페이지도 동일하게 편집 가능
4. 상단 바의 **[Public에 바로 저장]** 버튼을 누르면 Cloud Firestore에 저장되어 모든 방문자의 Public 화면에 즉시(0.1초 내) 실시간 반영됩니다.

> **Vercel 등 외부 도메인 배포 시 최초 1회 설정**: 배포된 도메인(예: `my-portfolio.vercel.app`)에서 Google 로그인을 사용하려면 [Firebase Console → Authentication → Settings → 승인된 도메인](https://console.firebase.google.com/project/altdiego-portfolio/authentication/settings)에 해당 도메인(`https://` 제외 도메인명만)을 한 줄 추가해 주세요. (`localhost`는 기본 등록되어 있어 로컬에서는 바로 작동합니다.)

## Vercel 배포 방법
1. 이 폴더를 GitHub 저장소에 Push합니다.
2. [Vercel](https://vercel.com)에서 **Add New Project** → 해당 GitHub 저장소를 선택합니다.
3. Framework Preset이 **Vite**로 자동 인식되며 **Deploy** 버튼을 누르면 즉시 배포됩니다. (이후 GitHub에 수정사항을 Push할 때마다 자동 재배포됩니다.)
