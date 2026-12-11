import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Copy,
  Globe,
  Lock,
  Moon,
  Play,
  Search,
  Sun,
  X,
} from 'lucide-react';

export default function CommandPalette({
  isOpen,
  onClose,
  navItems,
  paletteText,
  lang = 'ko',
  theme,
  onToggleTheme,
  onToggleLang,
  onCopyEmail,
  onOpenPrivateMode,
  onReplayOpening,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
    }
  }, [isOpen]);

  const commands = useMemo(() => {
    const navCmds = navItems.map((item) => ({
      id: `nav-${item.id}`,
      group: paletteText.groups.nav,
      label: item.label,
      icon: Compass,
      run: () => {
        const el = document.getElementById(item.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const actionCmds = [
      {
        id: 'act-lang',
        group: paletteText.groups.actions,
        label: paletteText.actions.toggleLang,
        icon: Globe,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: paletteText.groups.actions,
        label: paletteText.actions.toggleTheme,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: paletteText.groups.actions,
        label: paletteText.actions.copyPrimaryEmail,
        icon: Copy,
        run: () => {
          onCopyEmail('altime1201@gmail.com');
          onClose();
        },
      },
      {
        id: 'act-rnb',
        group: paletteText.groups.actions,
        label: paletteText.actions.openRnb,
        icon: ArrowUpRight,
        run: () => {
          window.open('https://rnb-teal.vercel.app', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-opening',
        group: paletteText.groups.actions,
        label:
          lang === 'ko'
            ? '3D CAD 오프닝 인트로 다시 보기'
            : 'Replay 3D CAD Opening Intro',
        icon: Play,
        run: () => {
          onReplayOpening?.();
          onClose();
        },
      },
      {
        id: 'act-admin',
        group: paletteText.groups.actions,
        label:
          lang === 'ko'
            ? 'Private 관리자 편집 모드 (/admin)'
            : 'Private Admin Edit Mode (/admin)',
        icon: Lock,
        run: () => {
          onOpenPrivateMode?.();
          onClose();
        },
      },
    ];

    const all = [...navCmds, ...actionCmds];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((cmd) => cmd.label.toLowerCase().includes(q));
  }, [
    navItems,
    paletteText,
    lang,
    theme,
    query,
    onToggleLang,
    onToggleTheme,
    onCopyEmail,
    onOpenPrivateMode,
    onReplayOpening,
    onClose,
  ]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div className="palette-search-row">
          <Search size={17} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={paletteText.placeholder}
            className="palette-input"
          />
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="palette-list">
          {commands.length === 0 ? (
            <p className="palette-empty">{paletteText.empty}</p>
          ) : (
            commands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className="palette-item"
                  onClick={cmd.run}
                >
                  <span className="palette-item-left">
                    <Icon size={15} />
                    <span>{cmd.label}</span>
                  </span>
                  <span className="palette-item-group">{cmd.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
