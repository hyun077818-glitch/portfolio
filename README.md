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

## 내용 수정 방법
1. `src/data/portfolioData.js` 파일을 엽니다.
2. **GitHub 링크 연결**: `sharedData.socials.githubUrl`에 본인 GitHub 프로필 주소(예: `'https://github.com/아이디'`)를 입력하면 즉시 외부 링크로 활성화됩니다.
3. **새 프로젝트 추가**: `portfolioData.ko.projects.items`와 `portfolioData.en.projects.items` 배열에 새 객체를 추가하면 자동으로 카드와 상세 모달이 생성됩니다. (`filterTypes` 배열에 일반 프로젝트는 `[]`, 출품작은 `['exhibited']`, 수상작은 `['awarded']`, 출품 및 수상작은 `['exhibited', 'awarded']`를 지정하면 상단 소형 필터와 자동 연동됩니다.)

## Vercel 배포 방법
1. 이 폴더를 GitHub 저장소에 Push합니다.
2. [Vercel](https://vercel.com)에서 **Add New Project** → 해당 GitHub 저장소를 선택합니다.
3. Framework Preset이 **Vite**로 자동 인식되며 **Deploy** 버튼을 누르면 즉시 배포됩니다. (이후 GitHub에 수정사항을 Push할 때마다 자동 재배포됩니다.)
