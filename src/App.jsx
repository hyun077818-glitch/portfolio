import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { ADMIN_EMAIL, auth, googleProvider } from './lib/firebase';
import {
  cloneData,
  ensureInitialPortfolioSeeded,
  loadCachedSiteData,
  savePortfolioToCloud,
  subscribePortfolioData,
} from './lib/portfolioService';
import Navbar from './components/Navbar';
import OpeningIntro from './components/OpeningIntro';
import AdminToolbar from './components/AdminToolbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Shelf from './components/Shelf';
import Contact from './components/Contact';
import FloatingControls from './components/FloatingControls';
import CommandPalette from './components/CommandPalette';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('diego-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function checkIsAdminRoute() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return path === '/admin' || hash === '#admin' || params.has('admin');
}

function shouldPlayInitialOpening() {
  if (typeof window === 'undefined') return false;
  if (checkIsAdminRoute()) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    if (window.sessionStorage.getItem('diego-opening-played') === '1') {
      return false;
    }
  } catch {
    // ignore storage errors
  }
  return true;
}

export default function App() {
  const [lang, setLang] = useState('ko');
  const [theme, setTheme] = useState(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [openingRunId, setOpeningRunId] = useState(() => {
    const play = shouldPlayInitialOpening();
    return play ? 1 : 0;
  });
  const [introStage, setIntroStage] = useState(() =>
    shouldPlayInitialOpening() ? 'assembling' : 'idle'
  );
  const introBridgeRef = useRef({
    active: shouldPlayInitialOpening(),
    t: 0,
  });
  const [toastMsg, setToastMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState('');

  // Cloud + Draft 상태
  const [cloudData, setCloudData] = useState(loadCachedSiteData);
  const [draftData, setDraftData] = useState(() => cloneData(cloudData));
  const hasUnsavedRef = useRef(false);

  // Private 관리자 인증 및 편집 상태
  const [privateView, setPrivateView] = useState(checkIsAdminRoute);
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [authError, setAuthError] = useState('');

  const isOwner = Boolean(
    user && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  const hasChanges = useMemo(
    () => JSON.stringify(draftData) !== JSON.stringify(cloudData),
    [draftData, cloudData]
  );

  useEffect(() => {
    hasUnsavedRef.current = hasChanges;
  }, [hasChanges]);

  // Firestore 실시간 구독 (Private 저장 시 모든 Public 방문자 화면에도 실시간 반영)
  useEffect(() => {
    const unsub = subscribePortfolioData((liveData) => {
      setCloudData(liveData);
      if (!hasUnsavedRef.current) {
        setDraftData(cloneData(liveData));
      }
    });
    return () => unsub();
  }, []);

  // Firebase Google Auth 상태 감지 (본인 계정 hyun077818@gmail.com 만 허용)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setIsEditing(false);
        return;
      }

      if (fbUser.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        await signOut(auth).catch(() => {});
        setUser(null);
        setIsEditing(false);
        setAuthError('unauthorized');
        return;
      }

      setAuthError('');
      setUser(fbUser);
      setPrivateView(true);
      setIsEditing(true);
      ensureInitialPortfolioSeeded(fbUser).catch(() => {});
    });

    return () => unsub();
  }, []);

  // URL 해시/뒤로가기 감지
  useEffect(() => {
    const onUrlChange = () => {
      if (checkIsAdminRoute()) {
        setPrivateView(true);
      }
    };
    window.addEventListener('hashchange', onUrlChange);
    window.addEventListener('popstate', onUrlChange);
    return () => {
      window.removeEventListener('hashchange', onUrlChange);
      window.removeEventListener('popstate', onUrlChange);
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? '' : curr));
    }, 2600);
  }, []);

  const activeSite = isOwner ? draftData : cloudData;
  const content = activeSite[lang];
  const shared = activeSite.shared;
  const activeEditing = isOwner && privateView && isEditing;

  // HTML data-theme 속성 동기화
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // HTML lang 속성 및 문서 타이틀 동기화
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    if (content?.meta?.pageTitle) {
      document.title = content.meta.pageTitle;
    }
  }, [lang, content?.meta?.pageTitle]);

  // OS 다크모드 변경 반영
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      try {
        const saved = window.localStorage.getItem('diego-theme');
        if (!saved) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // 스크롤 진입 애니메이션 관찰자
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang, activeEditing]);

  // 단축키: Ctrl/Cmd + K (빠른 메뉴), Ctrl/Cmd + Shift + E (Private 관리자 바 열기)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (
        (e.metaKey || e.ctrlKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === 'e'
      ) {
        e.preventDefault();
        setPrivateView((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('diego-theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ko' ? 'en' : 'ko'));
  }, []);

  const handleCopyEmail = useCallback(
    (email) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      setCopiedEmail(email);
      showToast(
        lang === 'ko' ? `${email} 복사 완료` : `Copied ${email} to clipboard`
      );
      window.setTimeout(() => {
        setCopiedEmail((curr) => (curr === email ? '' : curr));
      }, 2200);
    },
    [lang, showToast]
  );

  // Google 원클릭 로그인
  const handleAdminLogin = useCallback(async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      if (err?.code === 'auth/popup-closed-by-user') return;
      if (err?.code === 'auth/unauthorized-domain') {
        setAuthError(
          `현재 도메인(${window.location.hostname})을 Firebase Console > Authentication > Settings > 승인된 도메인에 추가해 주세요.`
        );
        return;
      }
      setAuthError(err?.message || '로그인 중 오류가 발생했습니다.');
    }
  }, []);

  const handleAdminLogout = useCallback(async () => {
    await signOut(auth).catch(() => {});
    setIsEditing(false);
    showToast(lang === 'ko' ? '로그아웃되었습니다.' : 'Signed out.');
  }, [lang, showToast]);

  const handleExitPrivateView = useCallback(() => {
    setPrivateView(false);
    setAuthError('');
    if (checkIsAdminRoute()) {
      window.history.replaceState({}, '', '/');
    }
  }, []);

  // CAD 조립 구간 동안만 스크롤을 상단에 잠깐 고정해 3D 코어와 도면 축이 정확히 정렬되도록 유지
  useEffect(() => {
    if (introStage === 'assembling') {
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [introStage]);

  const handleOpenPrivateMode = useCallback(() => {
    introBridgeRef.current.active = false;
    setIntroStage('idle');
    setOpeningRunId(0);
    setPrivateView(true);
    if (window.location.pathname !== '/admin') {
      window.history.replaceState({}, '', '/admin');
    }
  }, []);

  const handleOpeningRevealStart = useCallback(() => {
    setIntroStage('revealing');
  }, []);

  const handleCompleteOpening = useCallback(() => {
    try {
      window.sessionStorage.setItem('diego-opening-played', '1');
    } catch {
      // ignore
    }
    introBridgeRef.current.active = false;
    setIntroStage('idle');
    setOpeningRunId(0);
  }, []);

  const handleReplayOpening = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    introBridgeRef.current = { active: true, t: 0 };
    setIntroStage('assembling');
    setOpeningRunId((prev) => (prev <= 0 ? 2 : prev + 1));
  }, []);

  // 클라우드(Public) 저장
  const handleSaveToCloud = useCallback(async () => {
    if (!user || !isOwner) return;
    setSaving(true);
    try {
      await savePortfolioToCloud(draftData, user);
      setCloudData(cloneData(draftData));
      showToast(
        lang === 'ko'
          ? 'Public 페이지에 실시간 저장 및 반영되었습니다!'
          : 'Published live to Public portfolio!'
      );
    } catch (err) {
      showToast(
        lang === 'ko'
          ? `저장 실패: ${err?.message || '권한 또는 네트워크 확인'}`
          : `Save failed: ${err?.message || 'Check permissions'}`
      );
    } finally {
      setSaving(false);
    }
  }, [draftData, isOwner, lang, showToast, user]);

  const handleResetDraft = useCallback(() => {
    setDraftData(cloneData(cloudData));
    showToast(
      lang === 'ko'
        ? '저장 전 수정 내용을 되돌렸습니다.'
        : 'Reverted unsaved changes.'
    );
  }, [cloudData, lang, showToast]);

  // 현재 언어 섹션 업데이트 헬퍼
  const updateLangSection = useCallback(
    (sectionKey, nextSectionVal) => {
      setDraftData((prev) => ({
        ...prev,
        [lang]: {
          ...prev[lang],
          [sectionKey]: nextSectionVal,
        },
      }));
    },
    [lang]
  );

  const updateSharedData = useCallback((nextShared) => {
    setDraftData((prev) => ({
      ...prev,
      shared: nextShared,
    }));
  }, []);

  // 프로젝트 카드 생성 / 수정 / 삭제 핸들러
  const handleSaveProjectItem = useCallback(
    (savedProj, isNew, syncOtherLang) => {
      const otherLang = lang === 'ko' ? 'en' : 'ko';
      setDraftData((prev) => {
        const currItems = prev[lang].projects.items || [];
        const nextItems = isNew
          ? [...currItems, savedProj]
          : currItems.map((p) => (p.id === savedProj.id ? savedProj : p));

        const nextState = {
          ...prev,
          [lang]: {
            ...prev[lang],
            projects: {
              ...prev[lang].projects,
              items: nextItems,
            },
          },
        };

        if (isNew && syncOtherLang) {
          const otherItems = prev[otherLang].projects.items || [];
          nextState[otherLang] = {
            ...prev[otherLang],
            projects: {
              ...prev[otherLang].projects,
              items: [...otherItems, cloneData(savedProj)],
            },
          };
        }

        return nextState;
      });
    },
    [lang]
  );

  const handleDeleteProjectItem = useCallback(
    (projId) => {
      setDraftData((prev) => ({
        ...prev,
        [lang]: {
          ...prev[lang],
          projects: {
            ...prev[lang].projects,
            items: (prev[lang].projects.items || []).filter((p) => p.id !== projId),
          },
        },
      }));
    },
    [lang]
  );

  const introShellClass =
    introStage === 'assembling'
      ? 'is-intro-assembling'
      : introStage === 'revealing'
        ? 'is-intro-revealing'
        : '';

  return (
    <div
      className={`app-shell ${privateView ? 'has-admin-bar' : ''} ${introShellClass}`}
    >
      {openingRunId > 0 && (
        <OpeningIntro
          key={openingRunId}
          active
          theme={theme}
          lang={lang}
          introBridgeRef={introBridgeRef}
          onRevealStart={handleOpeningRevealStart}
          onComplete={handleCompleteOpening}
        />
      )}

      <AdminToolbar
        visible={privateView}
        user={user}
        isOwner={isOwner}
        isEditing={isEditing}
        onToggleEditing={() => setIsEditing((prev) => !prev)}
        hasChanges={hasChanges}
        saving={saving}
        authError={authError}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
        onSave={handleSaveToCloud}
        onResetDraft={handleResetDraft}
        onExitPrivateView={handleExitPrivateView}
        lang={lang}
      />

      <Navbar
        navItems={content.nav}
        lang={lang}
        onToggleLang={handleToggleLang}
        meta={content.meta}
      />

      <main>
        <Hero
          hero={content.hero}
          shared={shared}
          theme={theme}
          introBridgeRef={introBridgeRef}
          isEditing={activeEditing}
          onUpdateHero={(val) => updateLangSection('hero', val)}
        />
        <About
          about={content.about}
          shared={shared}
          lang={lang}
          isEditing={activeEditing}
          onUpdateAbout={(val) => updateLangSection('about', val)}
          onUpdateShared={updateSharedData}
        />
        <Projects
          projects={content.projects}
          lang={lang}
          isEditing={activeEditing}
          onUpdateProjects={(val) => updateLangSection('projects', val)}
          onSaveProjectItem={handleSaveProjectItem}
          onDeleteProjectItem={handleDeleteProjectItem}
        />
        <Skills
          skills={content.skills}
          lang={lang}
          isEditing={activeEditing}
          onUpdateSkills={(val) => updateLangSection('skills', val)}
        />
        <Timeline
          journey={content.journey}
          lang={lang}
          isEditing={activeEditing}
          onUpdateJourney={(val) => updateLangSection('journey', val)}
        />
        <Shelf
          shelf={content.shelf}
          lang={lang}
          isEditing={activeEditing}
          onUpdateShelf={(val) => updateLangSection('shelf', val)}
        />
        <Contact
          contact={content.contact}
          shared={shared}
          lang={lang}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          isEditing={activeEditing}
          onUpdateContact={(val) => updateLangSection('contact', val)}
          onUpdateShared={updateSharedData}
        />
      </main>

      <FloatingControls
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenPalette={() => setPaletteOpen(true)}
        meta={content.meta}
      />

      {toastMsg && (
        <div className="copy-toast" role="status" aria-live="polite">
          <span>{toastMsg}</span>
        </div>
      )}

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        navItems={content.nav}
        paletteText={content.commandPalette}
        lang={lang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
        onCopyEmail={handleCopyEmail}
        onOpenPrivateMode={handleOpenPrivateMode}
        onReplayOpening={handleReplayOpening}
      />
    </div>
  );
}
