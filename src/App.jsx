import { useCallback, useEffect, useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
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

export default function App() {
  // 기본 언어: 한국어 ('ko')
  const [lang, setLang] = useState('ko');
  const [theme, setTheme] = useState(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState('');

  const content = portfolioData[lang];

  // HTML data-theme 속성 동기화
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // HTML lang 속성 및 문서 타이틀 동기화
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    if (content.meta?.pageTitle) {
      document.title = content.meta.pageTitle;
    }
  }, [lang, content.meta]);

  // 사용자가 수동으로 고정하지 않은 경우 브라우저/OS 다크모드 변경 실시간 반영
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  // Ctrl/Cmd + K 단축키로 빠른 메뉴 토글
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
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

  const handleCopyEmail = useCallback((email) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopiedEmail(email);
    window.setTimeout(() => {
      setCopiedEmail((curr) => (curr === email ? '' : curr));
    }, 2200);
  }, []);

  return (
    <div className="app-shell">
      <Navbar
        navItems={content.nav}
        lang={lang}
        onToggleLang={handleToggleLang}
        meta={content.meta}
      />

      <main>
        <Hero hero={content.hero} theme={theme} />
        <About about={content.about} />
        <Projects projects={content.projects} />
        <Skills skills={content.skills} />
        <Timeline journey={content.journey} />
        <Shelf shelf={content.shelf} />
        <Contact
          contact={content.contact}
          lang={lang}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      {/* 화면 우측 하단 구석 미니 컨트롤 (KO/EN + 다크/라이트 + 빠른 메뉴) */}
      <FloatingControls
        theme={theme}
        onToggleTheme={handleToggleTheme}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenPalette={() => setPaletteOpen(true)}
        meta={content.meta}
      />

      {/* 이메일 복사 토스트 알림 */}
      {copiedEmail && (
        <div className="copy-toast" role="status" aria-live="polite">
          <span>
            {lang === 'ko'
              ? `${copiedEmail} 복사 완료`
              : `Copied ${copiedEmail} to clipboard`}
          </span>
        </div>
      )}

      {/* Ctrl/Cmd + K 빠른 메뉴 */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        navItems={content.nav}
        paletteText={content.commandPalette}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}
