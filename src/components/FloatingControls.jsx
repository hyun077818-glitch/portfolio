import { Command, Globe, Moon, Sun } from 'lucide-react';

/**
 * FloatingControls
 * 화면 우측 하단 구석에 작고 깔끔하게 고정되는 미니 컨트롤 독
 * - 한국어(KO) / 영어(EN) 즉시 전환 버튼
 * - 라이트 / 다크 모드 토글 버튼 (기본값은 사용자 브라우저 설정 자동 감지)
 * - 빠른 메뉴(Cmd/Ctrl + K) 열기 버튼
 */
export default function FloatingControls({
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  onOpenPalette,
  meta,
}) {
  const isDark = theme === 'dark';

  return (
    <div className="floating-dock" role="region" aria-label="Quick preferences">
      <button
        type="button"
        className="dock-btn dock-lang-btn"
        onClick={onToggleLang}
        title={meta.switchLangTitle}
        aria-label={meta.switchLangTitle}
      >
        <Globe size={14} strokeWidth={2.1} />
        <span>{lang === 'ko' ? 'KO · EN' : 'EN · KO'}</span>
      </button>

      <span className="dock-divider" aria-hidden="true" />

      <button
        type="button"
        className="dock-btn dock-icon-btn"
        onClick={onToggleTheme}
        title={isDark ? meta.themeLightLabel : meta.themeDarkLabel}
        aria-label={isDark ? meta.themeLightLabel : meta.themeDarkLabel}
      >
        {isDark ? <Sun size={15} strokeWidth={2.1} /> : <Moon size={15} strokeWidth={2.1} />}
      </button>

      <button
        type="button"
        className="dock-btn dock-icon-btn"
        onClick={onOpenPalette}
        title={`${meta.cmdHint} (Ctrl/⌘ + K)`}
        aria-label={meta.cmdHint}
      >
        <Command size={14} strokeWidth={2.1} />
      </button>
    </div>
  );
}
