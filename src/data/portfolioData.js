/**
 * ============================================================================
 * DIEGO (김대현) — PORTFOLIO DATA FILE
 * ============================================================================
 * 앞으로 포트폴리오 내용을 추가하거나 수정할 때 이 파일만 편집하면 됩니다.
 * - sharedData: 한/영 공통 정보 (이메일, 외부 링크, 인용구 원문 등)
 * - portfolioData.ko: 한국어 버전 전용 데이터
 * - portfolioData.en: 영어 버전 전용 데이터 (기계 번역이 아닌 자연스러운 별도 영문 데이터)
 * ============================================================================
 */

export const sharedData = {
  emails: [
    {
      key: 'primary',
      labelKo: '메인 이메일',
      labelEn: 'Primary (Gmail)',
      address: 'altime1201@gmail.com',
    },
    {
      key: 'secondary',
      labelKo: '보조 이메일',
      labelEn: 'Secondary (Outlook)',
      address: 'hbcnofpskvyiu@outlook.kr',
    },
  ],
  socials: {
    blog: 'https://blog.naver.com/hun077818',
    instagramMain: 'https://instagram.com/d.altime',
    instagramPhoto: 'https://instagram.com/c_mp.alt_p',
    // 나중에 GitHub 프로필 주소(예: 'https://github.com/아이디')를 아래에 넣으면 바로 연결됩니다.
    githubUrl: '',
    githubAccountEmail: 'hyun077818@gmail.com',
  },
  // 한/영 모두 원문 단독 표기
  quote: {
    text: 'Any sufficiently advanced technology is indistinguishable from magic.',
    author: 'Sir Arthur C. Clarke',
  },
  refAcronym: [
    { letter: 'R', word: 'Respect first.' },
    { letter: 'E', word: 'Ethics always.' },
    { letter: 'F', word: 'Finish strong.' },
  ],
};

export const portfolioData = {
  ko: {
    meta: {
      pageTitle: '김대현 — 포트폴리오',
      brandName: '김대현',
      langLabel: 'KO',
      switchLangTitle: '영어로 전환',
      themeDarkLabel: '다크 모드',
      themeLightLabel: '라이트 모드',
      cmdHint: '빠른 메뉴',
    },
    nav: [
      { id: 'about', label: '소개' },
      { id: 'projects', label: '프로젝트' },
      { id: 'skills', label: '기술·툴' },
      { id: 'journey', label: '이력·로드맵' },
      { id: 'shelf', label: '영감' },
      { id: 'contact', label: '연락' },
    ],
    hero: {
      badge: 'EMBEDDED · 3D MODELING · DRONE',
      greeting: '안녕하세요, 끝까지 책임지는 메이커',
      name: '김대현',
      affiliation: '한림대학교 소프트웨어·AI계열 (1학년)',
      majors: [
        { type: '주전공 (2학년~)', name: '스마트IoT전공' },
        { type: '복수전공 (2학년~)', name: '디지털인문예술전공' },
      ],
      summary:
        '3D 모델링 기반의 임베디드 하드웨어와 드론 시스템을 지향하며, 데이터와 기술을 입체적으로 연결하는 엔지니어로 성장하고 있습니다.',
      mottoKo: '존중은 기본, 윤리는 중심, 책임은 끝까지.',
      mottoEn: 'Respect first. Ethics always. Finish strong.',
      ctaPrimary: '프로젝트 보기',
      ctaSecondary: '연락하기',
      canvasHint: '마우스를 움직여 3D 코어와 상호작용해 보세요',
    },
    about: {
      sectionTag: '01 / IDENTITY & STORY',
      title: '스스로 길을 찾고, 끝까지 완성합니다',
      mottoTitle: 'CORE PRINCIPLE — R.E.F',
      mottoText: '존중은 기본, 윤리는 중심, 책임은 끝까지.',
      mottoSub: 'Respect first. Ethics always. Finish strong.',
      quoteCaption: 'RESPECTED QUOTE',
      profileFacts: [
        { label: '이름', value: '김대현' },
        { label: '출신 · 거주', value: '평택 출생 → 8세 삼척 이주 → 춘천 (한림대)' },
        { label: '현재 소속', value: '한림대학교 소프트웨어·AI계열 1학년 2학기 (2026~)' },
        { label: '전공 트랙', value: '주전공 스마트IoT · 복수전공 디지털인문예술' },
        { label: '관심 분야', value: '임베디드 시스템 · 3D 모델링 · 드론(UAV, FPV)' },
        { label: '향후 계획', value: '2030 ROTC 임관 예정' },
      ],
      storyTitle: '걸어온 이야기',
      storyParagraphs: [
        '중학교 시절 진로를 정해야 한다는 아버지의 권유로 처음 미래를 진지하게 고민했습니다. 가장 좋아하던 예체능은 현실적인 비용을 고려해 스스로 내려놓았고, 대신 초등학교 5학년 아두이노 수업과 6학년 방과후 컴퓨터활용·엔트리 기억을 떠올려 코딩을 시작했습니다.',
        '중학교 2학년 후반, 지역에 아두이노와 3D 모델링 융합 코딩학원이 생기면서 약 1년 반 동안 C++ 기반 하드웨어와 3D 설계 프로젝트를 여러 차례 경험했습니다. 고1 초반 학원이 문을 닫은 뒤에도 인문계 고등학교(삼일고)에서 멈추지 않고 쌍방향 공동교육과정과 프로그래밍·드론 동아리 활동을 통해 스스로 배움을 이어갔습니다.',
        '한림대학교 소프트웨어·AI계열 진학 후에는 중고등 시절부터 이어온 하드웨어·드론에 대한 관심을 바탕으로 스마트IoT전공을 주전공으로 정했습니다. 이후 「생성형AI와 지역문화데이터」 수업을 수강하며 AI 기반 데이터 분석에 깊은 흥미와 적성을 발견했고, 이를 계기로 디지털인문예술전공을 복수전공으로 선택했습니다.',
      ],
      majorsCard: {
        tag: 'ACADEMIC TRACK',
        title: '학업 및 전공 설계',
        desc: '1학년 소프트웨어·AI계열 기초를 바탕으로 2학년부터 하드웨어 공학과 인문·데이터 분석을 융합합니다.',
        items: [
          {
            badge: '1학년 소속',
            name: '소프트웨어·AI계열',
            detail: '프로그래밍·정보과학·AI 공통 기초를 다지고 진로에 맞춰 세부 전공 트랙을 설계하는 교육과정',
            url: 'https://www.hallym.ac.kr/hallym/1002/subview.do',
          },
          {
            badge: '주전공',
            name: '스마트IoT전공',
            detail: '센서·임베디드 시스템 설계와 IoT 유무선 통신·네트워크·보안 트랙을 아우르는 공학 교육과정',
            url: 'https://sw.hallym.ac.kr/sw/3144/subview.do',
          },
          {
            badge: '복수전공',
            name: '디지털인문예술전공',
            detail: '인문학적 통찰에 AI·디지털인문학, 미래융합디자인, 문화예술콘텐츠 트랙을 결합한 융합 교육과정',
            url: 'https://www.hallym.ac.kr/future/3544/subview.do',
          },
        ],
      },
      hobbiesCard: {
        tag: 'PERSONAL INTERESTS',
        title: '취미와 개인적 관심사',
        mbti: 'ESTJ (F/T · S/N은 약 50:50 유연 전환)',
        groups: [
          {
            category: '스포츠',
            items: ['배드민턴', '야구', '농구', '탁구'],
          },
          {
            category: '창작 · 예술 · 음악',
            items: ['소묘', '시 쓰기', '베이스 기타'],
          },
          {
            category: '메이킹 · 비행',
            items: ['드론 비행', '3D 모델링'],
          },
        ],
      },
    },
    projects: {
      sectionTag: '02 / PROJECTS',
      title: '실구축한 결과물',
      subtitle: '앞으로의 프로젝트가 계속 추가될 아카이브입니다.',
      filters: [
        { id: 'all', label: '전체' },
        { id: 'exhibited', label: '출품작' },
        { id: 'awarded', label: '수상작' },
      ],
      emptyFilterTitle: '아직 등록된 항목이 없습니다',
      emptyFilterDesc: '앞으로 추가될 프로젝트와 성과가 이곳에 아카이빙됩니다.',
      teamLabel: '팀 구성',
      roleLabel: '담당 역할',
      contributionsTitle: '주요 역할 및 기여',
      takeawayTitle: '성과 및 배운 점',
      viewDetail: '상세 케이스 스터디',
      visitLive: '사이트 바로가기',
      closeModal: '닫기',
      items: [
        {
          id: 'rnb-atlas',
          featured: true,
          // 필터 구분: 일반 실구축 프로젝트는 [], 출품작은 ['exhibited'], 수상작은 ['awarded'], 출품+수상작은 ['exhibited', 'awarded']
          filterTypes: ['exhibited'],
          period: '2026.09 – 2026.12 (2026-2학기)',
          category: 'AI & Cultural Data Analysis Web',
          exhibitionBadge: '디지털인문예술전공 전시회 출품작',
          title: 'R&B ATLAS',
          tagline: '전 세계 6개 권역 · 35년간 1,050곡의 가사로 비교한 글로벌 R&B 감성 지도',
          team: '3인 팀 프로젝트 (디지털미디어콘텐츠 3학년 조장 · 디지털인문예술 3학년 · 본인 1학년)',
          role: 'AI 프롬프트·명령어 엔지니어링 설계 및 AI 활용 전략 피드백 주도',
          liveUrl: 'https://rnb-teal.vercel.app',
          metrics: [
            { label: '분석 권역', value: '6개 권역' },
            { label: '시계열 범위', value: '35년 (연 5곡)' },
            { label: '가사 데이터', value: '1,050곡' },
            { label: '텍스트 분석 기법', value: '4종 적용' },
          ],
          techStack: [
            'TF-IDF',
            '감정분석',
            '네트워크 분석',
            '토픽 모델링',
            'Codex (6.1sol · 6.1astra)',
            'Antigravity (Gemini Neon · Hydrogen)',
          ],
          overview:
            '「생성형AI와 지역문화데이터」 교과목에서 진행한 글로벌 음악 문화 데이터 분석 프로젝트입니다. 전 세계 6개 권역을 선정하고 35년 동안 매년 5곡씩 총 1,050곡의 R&B 가사 데이터를 구축한 뒤, 4가지 텍스트 마이닝 기법을 통해 권역별 감성과 시대별 흐름을 비교·시각화했습니다.',
          contributions: [
            '팀 내 가장 높은 AI 도구 활용 역량을 바탕으로 데이터 정제·분석·웹 구현 전반의 프롬프트 및 명령어 설계 지원',
            'Codex(6.1sol, 6.1astra)와 Antigravity(Gemini Neon, Hydrogen) 모델 특성에 맞춘 활용 피드백을 제공하여 3학년 선배 팀원들의 작업을 기술적으로 뒷받침',
            'TF-IDF, 감정분석, 네트워크 분석, 토픽 모델링 4종 분석 결과가 인터랙티브 웹에서 직관적으로 전달되도록 검증 및 개선',
            '완성된 웹 결과물로 한림대학교 디지털인문예술전공 전시회 참가',
          ],
          takeaway:
            'AI를 단순 보조가 아닌 정교한 데이터 분석 파트너로 활용하는 역량을 실전에서 증명했으며, 이 프로젝트의 즐거움과 적성을 계기로 디지털인문예술전공 복수전공을 결정했습니다.',
        },
        /*
         * [새 프로젝트 추가 템플릿]
         * 나중에 새 프로젝트가 생기면 위 객체를 복사해 아래에 붙여넣고 내용만 바꾸면 자동으로 카드가 추가됩니다!
         * filterTypes 예시: 일반 프로젝트 [], 출품작 ['exhibited'], 수상작 ['awarded'], 출품+수상 ['exhibited', 'awarded']
         */
      ],
      nextSlotTitle: '다음 프로젝트 준비 중',
      nextSlotDesc:
        '앞으로 진행할 다양한 실구축 프로젝트가 이곳에 계속 업데이트될 예정입니다.',
    },
    skills: {
      sectionTag: '03 / SKILLS & TOOLS',
      title: '기술 스택 및 엔지니어링 툴',
      subtitle: '숙련도 탭을 눌러 현재 강점과 앞으로 확립해 나갈 기술 영역을 확인할 수 있습니다.',
      filters: [
        { id: 'all', label: '전체 보기' },
        { id: 'confident', label: '자신 있음' },
        { id: 'experienced', label: '프로젝트·학습 경험' },
        { id: 'learning', label: '학습 중 · 확립 목표' },
      ],
      items: [
        {
          name: 'Frontend (HTML / CSS / JS)',
          level: 'confident',
          levelBadge: '자신 있음',
          period: '고2~3 집중 경험 · 대학 융합수업',
          desc: '웹 구조 설계와 인터랙티브 UI 구현에 익숙하며, 고교 동아리에서 부원들에게 HTML 기초를 직접 멘토링했습니다.',
        },
        {
          name: 'C++ & Arduino Hardware',
          level: 'experienced',
          levelBadge: '다수 프로젝트 경험 · 재확립 예정',
          period: '1년 반 융합 프로젝트 (약 3.5년 공백)',
          desc: '코딩 입문 언어로 3D 모델링이 결합된 하드웨어·임베디드 프로젝트를 여러 차례 수행했으며, 향후 주력 언어로 다시 확립할 예정입니다.',
        },
        {
          name: '3D Design',
          level: 'experienced',
          levelBadge: '모델링 경험',
          period: '임베디드 · 하드웨어 설계',
          desc: '하드웨어 외형 및 부품 구조를 입체적으로 설계하는 3D CAD 모델링 역량을 보유하고 있습니다.',
        },
        {
          name: 'AI Prompting & Text Analytics',
          level: 'confident',
          levelBadge: '실전 프로젝트 리드',
          period: '대학 전공 · 전시 출품',
          desc: '생성형 AI 모델(Codex, Antigravity) 제어 및 TF-IDF, 감정분석, 네트워크 분석, 토픽 모델링 파이프라인 활용 경험이 있습니다.',
        },
        {
          name: 'Python & Django',
          level: 'experienced',
          levelBadge: '수강 및 기초 경험',
          period: '대학 파이썬프로그래밍 · Django 1회',
          desc: '대학 파이썬 프로그래밍 이수 및 Django 웹 프레임워크 기초 사용 경험을 갖추고 있습니다.',
        },
        {
          name: 'C / C#',
          level: 'experienced',
          levelBadge: '이론 · 2D 게임 프로젝트',
          period: '고1 C 이론 · 고3 C# 2D 게임',
          desc: '고1 공동교육과정 C 이론 학습 및 고3 게임프로그래밍 기반 C# 2D 게임 프로젝트 1회 제작 경험이 있습니다.',
        },
        {
          name: 'Java',
          level: 'learning',
          levelBadge: '학습 중 · 주력 확립 목표',
          period: '현재 집중 학습 중',
          desc: '대학 「창의코딩-모두의자바」 수강과 함께 객체지향 기초를 다지고 있으며, C++와 함께 핵심 주력 언어로 확립하는 것이 목표입니다.',
        },
      ],
      toolsTitle: '협업 및 설계 환경',
      tools: [
        { name: 'SolidWorks', role: '3D CAD Modeling' },
        { name: 'GitHub', role: 'Version Control' },
        { name: 'Notion', role: 'Documentation' },
        { name: 'Slack', role: 'Team Messaging' },
        { name: 'Discord', role: 'Community & Team' },
        { name: 'Zoom', role: 'Remote Collaboration' },
      ],
    },
    journey: {
      sectionTag: '04 / JOURNEY & ROADMAP',
      title: '학력, 활동, 자격증 그리고 로드맵',
      tabs: [
        { id: 'education', label: '학력 · 수강과목' },
        { id: 'activities', label: '동아리 · 전시 · 현장' },
        { id: 'certs', label: '자격증 · 미래 로드맵' },
      ],
      educationList: [
        {
          period: '2026.03 – 현재',
          title: '한림대학교 소프트웨어·AI계열 (1학년 2학기)',
          place: '강원도 춘천',
          detail:
            '2학년 진급 전공 확정 — 주전공: 스마트IoT전공 / 복수전공: 디지털인문예술전공',
          tags: ['파이썬프로그래밍', 'AI프로젝트입문-융합(JS)', '창의코딩-모두의자바', '생성형AI와 지역문화데이터'],
          links: [
            { label: '한림대 홈페이지', url: 'https://www.hallym.ac.kr' },
          ],
        },
        {
          period: '고등학교 졸업',
          title: '삼일고등학교',
          place: '강원도 삼척',
          detail:
            '인문계 고등학교 환경에서 쌍방향 공동교육과정을 직접 신청해 프로그래밍(C), 컴퓨터시스템일반, 인공지능수학을 이수. 공학 기초 과학 이수(물리학 II 97 · 화학 II 81).',
          tags: ['프로그래밍(C)', '컴퓨터시스템일반', '인공지능수학', '물리학 II', '화학 II'],
          links: [
            { label: '삼일고 홈페이지', url: 'https://samilgo.gwe.hs.kr/main.do' },
          ],
        },
        {
          period: '초 · 중학교',
          title: '현화초 입학 → 정라초 → 삼일중학교 졸업',
          place: '평택 → 삼척 (8세 이주)',
          detail:
            '초5 아두이노·초6 엔트리 경험으로 코딩 입문 후, 중2 후반부터 아두이노·3D 모델링 융합 학원에서 하드웨어 기초를 다짐.',
          tags: ['Arduino 입문', '3D 모델링 입문'],
          links: [
            { label: '현화초', url: 'https://hyunhwa-e.goept.kr/hyunhwa-e/main.do' },
            { label: '정라초', url: 'https://jeongra.gwe.es.kr/main.do' },
            { label: '삼일중', url: 'https://samilm.gwe.ms.kr/main.do' },
          ],
        },
      ],
      activitiesList: [
        {
          period: '2026-2학기',
          badge: '전시회',
          title: '디지털인문예술전공 전시회 참가',
          detail: '3인 팀 프로젝트 「R&B ATLAS」 웹 결과물 출품 및 전시 참여.',
        },
        {
          period: '2026 (1학년 1·2학기)',
          badge: '대학 동아리',
          title: '학과 코딩 동아리 · 스포츠 · 봉사동아리 활동',
          detail:
            '1-1 코딩멘토링·코딩프로젝트(학과 동아리) 및 탁구·야구·익스트림스포츠 동아리 활동 / 1-2 봉사동아리 합류.',
        },
        {
          period: '고등학교 3학년',
          badge: '드론 동아리',
          title: '드론 동아리 강사 보조 및 실습 진행',
          detail: '드론 전문 강사님을 보조하며 다수의 비행·운용 수업을 함께 진행하고 드론 분야 진로를 구체화.',
        },
        {
          period: '고등학교 1~2학년',
          badge: '프로그래밍 동아리',
          title: 'HTML 중심 프론트엔드 멘토링',
          detail: '고2 당시 동아리 내 1·2·3학년 부원들에게 HTML 기초를 직접 가르치며 프로그래밍 흥미와 역량 향상에 기여.',
        },
        {
          period: '2025.04 – 2026.08 / 2026-2',
          badge: '성실함 · 봉사',
          title: '현장 아르바이트 병행 및 대학 봉사활동',
          detail: '식음료 매장 근무(재근무 포함)로 드론 1종 취득 비용 직접 저축 중 · 대학 1-2 봉사활동 19시간 이수.',
        },
      ],
      certifications: {
        earnedTitle: '보유 자격 및 단증',
        earned: [
          {
            name: '초경량비행장치 조종자 4종',
            category: '드론 · 무인멀티콥터',
            note: '현재 1종 자격 취득을 위해 직접 비용 저축 및 준비 중',
          },
          {
            name: 'ITQ 파워포인트',
            category: 'OA · 문서 작성',
            note: '발표 및 시각화 자료 구성',
          },
          {
            name: '태권도 2단 · 합기도 1단',
            category: '무도 단증',
            note: '꾸준한 체력 단련과 자기 관리',
          },
        ],
        roadmapTitle: '단기 · 중장기 성장 로드맵',
        roadmap: [
          {
            step: 'GOAL 01',
            title: '초경량비행장치 조종자 1종 취득',
            desc: '드론 하드웨어·임베디드 전문성을 넓히기 위한 상위 조종 자격 취득 (저축 진행 중)',
          },
          {
            step: 'GOAL 02',
            title: 'Java & C++ 핵심 언어 확립 + TOPCIT',
            desc: '임베디드·소프트웨어 개발의 주력 언어(Java, C++) 역량 확립 및 TOPCIT 응시 준비',
          },
          {
            step: 'GOAL 03',
            title: '데이터분석 · 임베디드 · SW 자격증',
            desc: '스마트IoT와 디지털인문예술 복수전공을 뒷받침할 전공 자격증 단계적 취득',
          },
          {
            step: '2030 MILESTONE',
            title: '2030 ROTC 장교 임관 예정',
            desc: '책임감과 리더십을 바탕으로 2030년 학군사관 임관 목표',
          },
        ],
      },
    },
    shelf: {
      sectionTag: '05 / INSPIRATION SHELF',
      title: '생각의 기준이 되는 책과 시',
      subtitle: '코드를 대하는 태도, AI 시대의 시야, 그리고 내면의 균형을 잡아주는 작품들입니다.',
      bookLinkHint: '교보문고 도서 페이지',
      poemModalHint: '시 전문 보기',
      poemWhyTitle: '이 시가 좋은 이유',
      closeModal: '닫기',
      items: [
        {
          type: 'BOOK · SOFTWARE CRAFT',
          title: '클린 코드',
          creator: 'Robert C. Martin',
          note: '돌아가는 코드를 넘어, 읽히고 책임질 수 있는 깔끔한 구조를 고민하게 해준 책.',
          purchaseUrl: 'https://product.kyobobook.co.kr/detail/S000001032980',
        },
        {
          type: 'BOOK · AI INSIGHT',
          title: '박태웅의 AI 강의 2025',
          creator: '박태웅',
          note: '생성형 AI의 흐름을 입체적으로 이해하고 실제 데이터 분석에 적극 활용하게 만든 이정표.',
          purchaseUrl: 'https://product.kyobobook.co.kr/detail/S000214298857',
        },
        {
          type: 'POEM · REFLECTION',
          title: '침묵',
          creator: '나태주',
          note: '화려하거나 특출난 말 없이 솔직하게 감정을 담아내어, 어려운 순간에 담백한 위로가 더 큰 도움이 될 수 있음을 느끼게 해준 시.',
          poemText:
            '힘든 때는\n아무 일도 할 일이 없을 때\n\n힘든 때는\n아무 곳도 갈 곳이 없을 때\n\n다시 힘든 때는\n아무도 만날 사람이 없을 때\n\n정말로 힘든 때는 너에게조차\n아무 말도 할 말이 없을 때',
          reflection:
            '어려운 순간에 담백한 위로가 더 큰 도움이 될 수 있음을 느끼게 해준 시입니다. 화려하거나 특출난 말 없이 솔직하게 감정을 담아내는 점이 좋아 아끼는 작품입니다.',
        },
      ],
    },
    contact: {
      sectionTag: '06 / CONTACT & CHANNELS',
      title: '언제든 편하게 연락 주세요',
      subtitle:
        '임베디드, 3D 모델링, 드론, 데이터 분석 프로젝트나 협업 제안 모두 환영합니다. 이메일을 클릭하면 클립보드에 바로 복사됩니다.',
      copyBtn: '복사',
      copiedBtn: '복사됨!',
      channelsTitle: '운영 채널 및 아카이브',
      channels: [
        {
          key: 'blog',
          name: 'Naver Blog',
          handle: 'blog.naver.com/hun077818',
          desc: '학습 및 프로젝트 기록 블로그 (방학 중 지속 연재 예정)',
        },
        {
          key: 'instagramMain',
          name: 'Instagram',
          handle: '@d.altime',
          desc: '개인 메인 인스타그램 계정',
        },
        {
          key: 'instagramPhoto',
          name: 'Photography Archive',
          handle: '@c_mp.alt_p',
          desc: '시선과 순간을 기록하는 사진 전용 계정',
        },
        {
          key: 'github',
          name: 'GitHub',
          handle: 'hyun077818@gmail.com',
          desc: '코드 저장소 계정',
        },
      ],
      footerName: '김대현',
      footerNote: 'Designed & Built as a Living Portfolio · Continuously Evolving.',
    },
    commandPalette: {
      placeholder: '섹션 이동, 언어 전환, 테마 변경, 이메일 복사...',
      empty: '일치하는 명령이 없습니다.',
      groups: {
        nav: '섹션 이동',
        actions: '빠른 실행',
      },
      actions: {
        toggleTheme: '다크 / 라이트 테마 전환',
        toggleLang: '영어로 언어 전환',
        copyPrimaryEmail: '메인 이메일 복사 (altime1201@gmail.com)',
        openRnb: 'R&B ATLAS 사이트 열기',
      },
    },
  },

  en: {
    meta: {
      pageTitle: 'Diego — Portfolio',
      brandName: 'Diego',
      langLabel: 'EN',
      switchLangTitle: 'Switch to Korean',
      themeDarkLabel: 'Dark Mode',
      themeLightLabel: 'Light Mode',
      cmdHint: 'Quick Menu',
    },
    nav: [
      { id: 'about', label: 'About' },
      { id: 'projects', label: 'Projects' },
      { id: 'skills', label: 'Skills' },
      { id: 'journey', label: 'Journey' },
      { id: 'shelf', label: 'Shelf' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      badge: 'EMBEDDED · 3D MODELING · DRONE',
      greeting: 'Hello, I am a maker who finishes strong —',
      name: 'Diego',
      affiliation: 'Hallym University · Division of Software & AI (Freshman)',
      majors: [
        { type: 'Primary Major (Sophomore~)', name: 'Smart IoT' },
        { type: 'Double Major (Sophomore~)', name: 'DIGITAL ARTS & HUMANITIES' },
      ],
      summary:
        'Focused on 3D-modeled embedded hardware and unmanned aerial systems (drones), bridging physical engineering with AI-driven cultural data analysis.',
      mottoKo: 'Respect first. Ethics always. Finish strong.',
      mottoEn: 'R.E.F — Core Personal Principle',
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Get in Touch',
      canvasHint: 'Move your cursor to interact with the 3D wireframe core',
    },
    about: {
      sectionTag: '01 / IDENTITY & STORY',
      title: 'Self-driven craft, built with responsibility',
      mottoTitle: 'CORE PRINCIPLE — R.E.F',
      mottoText: 'Respect first. Ethics always. Finish strong.',
      mottoSub: '존중은 기본, 윤리는 중심, 책임은 끝까지.',
      quoteCaption: 'RESPECTED QUOTE',
      profileFacts: [
        { label: 'Name', value: 'Diego' },
        { label: 'Roots & Base', value: 'Born in Pyeongtaek → Raised in Samcheok → Chuncheon' },
        { label: 'Affiliation', value: 'Hallym Univ. · Division of Software & AI (Freshman, 2026~)' },
        { label: 'Major Track', value: 'Smart IoT + DIGITAL ARTS & HUMANITIES' },
        { label: 'Focus Areas', value: 'Embedded Systems · 3D CAD Modeling · Drones (UAV, FPV)' },
        { label: 'Milestone', value: 'Expected ROTC Commissioning in 2030' },
      ],
      storyTitle: 'My Story',
      storyParagraphs: [
        'In middle school, encouraged by my father to choose a clear path early, I thought seriously about what I could commit to. Although arts and sports were what I loved most, I set them aside as a career due to practical costs—and instead recalled a 5th-grade Arduino class and 6th-grade Entry computing sessions to begin learning code.',
        'Late in 8th grade, an Arduino and 3D-modeling academy opened in my town. For a year and a half, I built multiple C++ hardware projects combined with 3D design. Even after the academy closed early in 10th grade, I kept pushing forward on my own at an academic high school (Samil High School) through inter-school joint computing courses, programming mentorship, and drone club training.',
        'After entering Hallym University’s Division of Software & AI, I chose Smart IoT as my primary major, continuing the hardware and drone interests I had built since middle and high school. Later, taking "Generative AI & Local Cultural Data" sparked a strong passion and aptitude for AI-driven data analytics, which led me to choose DIGITAL ARTS & HUMANITIES as my double major.',
      ],
      majorsCard: {
        tag: 'ACADEMIC TRACK',
        title: 'Academic Architecture',
        desc: 'Building on a freshman foundation in Software & AI to combine hardware engineering with humanistic data science starting sophomore year.',
        items: [
          {
            badge: 'Freshman Division',
            name: 'Division of Software & AI',
            detail: 'Common SW, computing, and AI foundations in freshman year, followed by flexible major track design',
            url: 'https://www.hallym.ac.kr/hallym/1002/subview.do',
          },
          {
            badge: 'Primary Major',
            name: 'Smart IoT',
            detail: 'Engineering curriculum spanning Embedded H/W·S/W Systems and IoT Communication & Security tracks',
            url: 'https://sw.hallym.ac.kr/sw/3144/subview.do',
          },
          {
            badge: 'Double Major',
            name: 'DIGITAL ARTS & HUMANITIES',
            detail: 'Interdisciplinary curriculum uniting humanistic insight with AI Digital Humanities, Design, and Media tracks',
            url: 'https://www.hallym.ac.kr/future/3544/subview.do',
          },
        ],
      },
      hobbiesCard: {
        tag: 'PERSONAL INTERESTS',
        title: 'Hobbies & Off-Screen Life',
        mbti: 'ESTJ (F/T & S/N ~50:50 flexible balance)',
        groups: [
          {
            category: 'Sports',
            items: ['Badminton', 'Baseball', 'Basketball', 'Table Tennis'],
          },
          {
            category: 'Arts · Writing · Music',
            items: ['Pencil Sketching', 'Writing Poetry', 'Bass Guitar'],
          },
          {
            category: 'Making & Flight',
            items: ['Drone Flying', '3D Modeling'],
          },
        ],
      },
    },
    projects: {
      sectionTag: '02 / PROJECTS',
      title: 'Built & Shipped Work',
      subtitle: 'A living archive where future projects will continue to be added.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'exhibited', label: 'Exhibited' },
        { id: 'awarded', label: 'Awards' },
      ],
      emptyFilterTitle: 'No Projects in This Category Yet',
      emptyFilterDesc: 'Upcoming builds and milestones will be archived here.',
      teamLabel: 'Team',
      roleLabel: 'Role',
      contributionsTitle: 'Key Contributions',
      takeawayTitle: 'Impact & Takeaway',
      viewDetail: 'Case Study',
      visitLive: 'Live Website',
      closeModal: 'Close',
      items: [
        {
          id: 'rnb-atlas',
          featured: true,
          filterTypes: ['exhibited'],
          period: 'Sep 2026 – Dec 2026 (Fall Semester)',
          category: 'AI & Cultural Data Analysis Web',
          exhibitionBadge: 'DIGITAL ARTS & HUMANITIES Exhibition Entry',
          title: 'R&B ATLAS',
          tagline: 'Comparative emotional atlas of global R&B across 6 regions and 1,050 lyrics over 35 years',
          team: '3-Person Team (Junior Digital Media Lead · Junior Digital Arts & Humanities · Freshman Diego)',
          role: 'Led AI Prompt/Command Engineering & AI Workflow Strategy Feedback',
          liveUrl: 'https://rnb-teal.vercel.app',
          metrics: [
            { label: 'Global Regions', value: '6 Regions' },
            { label: 'Time Horizon', value: '35 Yrs (5/yr)' },
            { label: 'Lyrics Corpus', value: '1,050 Songs' },
            { label: 'NLP Techniques', value: '4 Methods' },
          ],
          techStack: [
            'TF-IDF',
            'Sentiment Analysis',
            'Network Analysis',
            'Topic Modeling',
            'Codex (6.1sol · 6.1astra)',
            'Antigravity (Gemini Neon · Hydrogen)',
          ],
          overview:
            'Created for the "Generative AI & Local Cultural Data" course, R&B ATLAS examines cultural emotional patterns across 6 global regions using 35 years of R&B lyrics (5 songs per year, 1,050 total). Four computational text-analysis methods were applied to uncover regional sentiment shifts and thematic networks.',
          contributions: [
            'Architected high-precision prompts, commands, and iterative AI workflows to accelerate data processing and web implementation',
            'Advised upperclassman teammates on leveraging Codex (6.1sol, 6.1astra) and Antigravity (Gemini Neon, Hydrogen) effectively',
            'Supported integration and clarity of TF-IDF, Sentiment Analysis, Network Analysis, and Topic Modeling visualizations',
            'Exhibited the completed interactive web platform at the Hallym University DIGITAL ARTS & HUMANITIES Exhibition',
          ],
          takeaway:
            'Demonstrated how structured AI orchestration amplifies large-scale cultural text analysis—and inspired my decision to pursue DIGITAL ARTS & HUMANITIES as a double major.',
        },
      ],
      nextSlotTitle: 'Next Project in Progress',
      nextSlotDesc:
        'Upcoming hands-on builds and projects will continue to be published here as they ship.',
    },
    skills: {
      sectionTag: '03 / SKILLS & TOOLS',
      title: 'Technical Stack & Engineering Tools',
      subtitle: 'Filter by proficiency to view current strengths, prior project foundations, and active learning targets.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'confident', label: 'Confident' },
        { id: 'experienced', label: 'Experienced' },
        { id: 'learning', label: 'Learning & Focus' },
      ],
      items: [
        {
          name: 'Frontend (HTML / CSS / JS)',
          level: 'confident',
          levelBadge: 'Confident',
          period: '2+ Yrs High School Focus · Univ. Coursework',
          desc: 'Comfortable building clean, responsive interfaces; mentored fellow high school club members in HTML fundamentals.',
        },
        {
          name: 'C++ & Arduino Hardware',
          level: 'experienced',
          levelBadge: 'Multi-Project Foundation · Re-establishing',
          period: '1.5 Yrs Hardware + 3D Projects (3.5-Yr Gap)',
          desc: 'My first programming language, used across multiple 3D-modeled hardware builds; scheduled for core mastery alongside Java.',
        },
        {
          name: '3D Design',
          level: 'experienced',
          levelBadge: 'CAD Experience',
          period: 'Embedded & Structural Design',
          desc: '3D CAD modeling capability for designing physical enclosures, parts, and embedded hardware structures.',
        },
        {
          name: 'AI Orchestration & Text Analytics',
          level: 'confident',
          levelBadge: 'Project Lead Role',
          period: 'Coursework & Exhibition',
          desc: 'Prompt engineering across Codex & Antigravity models and applying TF-IDF, Sentiment, Network, and Topic Modeling workflows.',
        },
        {
          name: 'Python & Django',
          level: 'experienced',
          levelBadge: 'Coursework & Prototype',
          period: 'Univ. Python Course · 1x Django',
          desc: 'Completed university Python programming coursework with introductory experience using the Django web framework.',
        },
        {
          name: 'C / C#',
          level: 'experienced',
          levelBadge: 'Theory & 2D Game Build',
          period: '10th Grade C · 12th Grade C# Game',
          desc: 'Studied C theory through joint curriculum coursework and built a 2D game project in C# during senior year.',
        },
        {
          name: 'Java',
          level: 'learning',
          levelBadge: 'Active Learning · Core Target',
          period: 'Currently Studying',
          desc: 'Building object-oriented foundations through university Java coursework, aiming to establish Java and C++ as primary languages.',
        },
      ],
      toolsTitle: 'Design & Collaboration Environment',
      tools: [
        { name: 'SolidWorks', role: '3D CAD Modeling' },
        { name: 'GitHub', role: 'Version Control' },
        { name: 'Notion', role: 'Documentation' },
        { name: 'Slack', role: 'Team Messaging' },
        { name: 'Discord', role: 'Community & Team' },
        { name: 'Zoom', role: 'Remote Collaboration' },
      ],
    },
    journey: {
      sectionTag: '04 / JOURNEY & ROADMAP',
      title: 'Education, Activities, Credentials & Roadmap',
      tabs: [
        { id: 'education', label: 'Education & Courses' },
        { id: 'activities', label: 'Clubs · Exhibition · Field' },
        { id: 'certs', label: 'Certifications & Roadmap' },
      ],
      educationList: [
        {
          period: 'Mar 2026 – Present',
          title: 'Hallym University · Division of Software & AI (Freshman)',
          place: 'Chuncheon, Gangwon',
          detail:
            'Sophomore major tracks selected — Primary: Smart IoT / Double Major: DIGITAL ARTS & HUMANITIES.',
          tags: [
            'Python Programming',
            'Intro to AI Projects (JS)',
            'Creative Coding: Java',
            'Generative AI & Local Cultural Data',
          ],
          links: [
            { label: 'Hallym Univ.', url: 'https://www.hallym.ac.kr' },
          ],
        },
        {
          period: 'High School Graduate',
          title: 'Samil High School',
          place: 'Samcheok, Gangwon',
          detail:
            'Proactively enrolled in inter-school joint computing courses: Programming (C), Computer Systems, and AI Mathematics. Strong science foundation (Physics II: 97 · Chemistry II: 81).',
          tags: ['Programming (C)', 'Computer Systems', 'AI Mathematics', 'Physics II', 'Chemistry II'],
          links: [
            { label: 'Samil High', url: 'https://samilgo.gwe.hs.kr/main.do' },
          ],
        },
        {
          period: 'Elementary & Middle School',
          title: 'Hyeonhwa Elem. → Jeongna Elem. → Samil Middle School',
          place: 'Pyeongtaek → Samcheok (Moved at age 8)',
          detail:
            'Sparked interest through Arduino & Entry classes, then trained in C++ hardware and 3D modeling from late 8th grade.',
          tags: ['Early Arduino', '3D Modeling Foundation'],
          links: [
            { label: 'Hyeonhwa Elem.', url: 'https://hyunhwa-e.goept.kr/hyunhwa-e/main.do' },
            { label: 'Jeongna Elem.', url: 'https://jeongra.gwe.es.kr/main.do' },
            { label: 'Samil Middle', url: 'https://samilm.gwe.ms.kr/main.do' },
          ],
        },
      ],
      activitiesList: [
        {
          period: 'Fall 2026',
          badge: 'Exhibition',
          title: 'DIGITAL ARTS & HUMANITIES Department Exhibition',
          detail: 'Exhibited the 3-person team project "R&B ATLAS" interactive cultural data platform.',
        },
        {
          period: '2026 (Freshman Year)',
          badge: 'University Clubs',
          title: 'Department Coding, Sports & Volunteer Clubs',
          detail:
            'Spring: Coding Mentoring & Coding Project dept. clubs + Table Tennis, Baseball, Extreme Sports / Fall: Volunteer Club.',
        },
        {
          period: '12th Grade',
          badge: 'Drone Club',
          title: 'Drone Club Assistant & Flight Sessions',
          detail: 'Assisted a professional drone instructor across multiple training classes, shaping my focus on UAV systems.',
        },
        {
          period: '10th – 11th Grade',
          badge: 'Programming Club',
          title: 'HTML Frontend Peer Mentoring',
          detail: 'Taught HTML fundamentals to fellow club members across grades 10–12 during junior year.',
        },
        {
          period: '2025.04 – 2026.08 / Fall 2026',
          badge: 'Diligence & Service',
          title: 'Part-Time Work Ethic & 19h University Volunteering',
          detail: 'Consistent restaurant service roles (including re-hire) while saving toward Class 1 Drone license; 19 volunteer hours.',
        },
      ],
      certifications: {
        earnedTitle: 'Earned Certifications & Ranks',
        earned: [
          {
            name: 'Class 4 Ultralight Flight Device (Drone)',
            category: 'Unmanned Multicopter',
            note: 'Actively saving and preparing for the Class 1 pilot license',
          },
          {
            name: 'ITQ PowerPoint (PPT)',
            category: 'Presentation & Office',
            note: 'Structured visual communication',
          },
          {
            name: 'Taekwondo 2nd Dan · Hapkido 1st Dan',
            category: 'Martial Arts',
            note: 'Discipline, endurance, and consistency',
          },
        ],
        roadmapTitle: 'Growth Roadmap & Milestones',
        roadmap: [
          {
            step: 'GOAL 01',
            title: 'Class 1 Drone Pilot Certification',
            desc: 'Advancing UAV operational qualification while self-funding through steady savings',
          },
          {
            step: 'GOAL 02',
            title: 'Java & C++ Core Mastery + TOPCIT',
            desc: 'Solidifying Java and C++ for embedded/software systems and preparing for TOPCIT',
          },
          {
            step: 'GOAL 03',
            title: 'Data Analytics · Embedded · SW Credentials',
            desc: 'Earning domain certifications aligned with Smart IoT and DIGITAL ARTS & HUMANITIES',
          },
          {
            step: '2030 MILESTONE',
            title: '2030 ROTC Officer Commissioning',
            desc: 'Preparing to commission as an ROTC officer in 2030 with leadership and integrity',
          },
        ],
      },
    },
    shelf: {
      sectionTag: '05 / INSPIRATION SHELF',
      title: 'Books & Poetry That Shape My Perspective',
      subtitle: 'Works informing how I write code, approach AI, and keep a grounded inner rhythm.',
      bookLinkHint: 'View on Kyobo Book',
      poemModalHint: 'Read Full Poem',
      poemWhyTitle: 'Why This Poem Resonates',
      closeModal: 'Close',
      items: [
        {
          type: 'BOOK · SOFTWARE CRAFT',
          title: 'Clean Code',
          creator: 'Robert C. Martin',
          note: 'Taught me to care not just about code that runs, but code built with clarity and responsibility.',
          purchaseUrl: 'https://product.kyobobook.co.kr/detail/S000001032980',
        },
        {
          type: 'BOOK · AI INSIGHT',
          title: 'AI Lectures 2025 (박태웅의 AI 강의 2025)',
          creator: 'Tae-woong Park',
          note: 'Expanded my understanding of generative AI and how to apply it rigorously to real data.',
          purchaseUrl: 'https://product.kyobobook.co.kr/detail/S000214298857',
        },
        {
          type: 'POEM · REFLECTION',
          title: 'Silence (침묵)',
          creator: 'Na Tae-joo (나태주)',
          note: 'With honest emotion and no ornate words, this poem showed me how understated comfort can mean the most in difficult times.',
          poemText:
            '힘든 때는\n아무 일도 할 일이 없을 때\n\n힘든 때는\n아무 곳도 갈 곳이 없을 때\n\n다시 힘든 때는\n아무도 만날 사람이 없을 때\n\n정말로 힘든 때는 너에게조차\n아무 말도 할 말이 없을 때',
          reflection:
            'This poem made me feel how plain, understated comfort can offer greater strength in difficult moments—capturing honest emotion without flashy or elaborate words.',
        },
      ],
    },
    contact: {
      sectionTag: '06 / CONTACT & CHANNELS',
      title: 'Let’s Connect',
      subtitle:
        'Open to conversations around embedded hardware, 3D modeling, drones, and AI data projects. Click any email address to copy.',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!',
      channelsTitle: 'Channels & Archives',
      channels: [
        {
          key: 'blog',
          name: 'Naver Blog',
          handle: 'blog.naver.com/hun077818',
          desc: 'Study & build notes (more posts planned over break)',
        },
        {
          key: 'instagramMain',
          name: 'Instagram',
          handle: '@d.altime',
          desc: 'Main personal Instagram',
        },
        {
          key: 'instagramPhoto',
          name: 'Photography Archive',
          handle: '@c_mp.alt_p',
          desc: 'Visual & photography account',
        },
        {
          key: 'github',
          name: 'GitHub',
          handle: 'hyun077818@gmail.com',
          desc: 'Code repository account',
        },
      ],
      footerName: 'Diego',
      footerNote: 'Designed & Built as a Living Portfolio · Continuously Evolving.',
    },
    commandPalette: {
      placeholder: 'Jump to section, switch language/theme, copy email...',
      empty: 'No matching commands.',
      groups: {
        nav: 'Navigate',
        actions: 'Quick Actions',
      },
      actions: {
        toggleTheme: 'Toggle Dark / Light Theme',
        toggleLang: 'Switch Language to Korean (한국어)',
        copyPrimaryEmail: 'Copy Primary Email (altime1201@gmail.com)',
        openRnb: 'Open R&B ATLAS Live Site',
      },
    },
  },
};
