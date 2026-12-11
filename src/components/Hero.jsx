import { ArrowDownRight, Cpu, Sparkles } from 'lucide-react';
import HeroCanvas from './HeroCanvas';
import EditableText from './EditableText';
import { sharedData } from '../data/portfolioData';

export default function Hero({
  hero,
  shared,
  theme,
  introBridgeRef,
  isEditing = false,
  onUpdateHero,
}) {
  const scrollTo = (id) => {
    if (isEditing) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const acronyms = shared?.refAcronym || sharedData.refAcronym;

  const updateField = (key, val) => {
    if (!onUpdateHero) return;
    onUpdateHero({ ...hero, [key]: val });
  };

  const updateMajor = (idx, key, val) => {
    if (!onUpdateHero) return;
    const nextMajors = hero.majors.map((m, i) => (i === idx ? { ...m, [key]: val } : m));
    onUpdateHero({ ...hero, majors: nextMajors });
  };

  return (
    <section id="top" className="hero-section">
      <HeroCanvas theme={theme} introBridgeRef={introBridgeRef} />
      <div className="hero-gradient-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-text-col">
          <div className="hero-badge">
            <Cpu size={14} />
            <EditableText
              isEditing={isEditing}
              value={hero.badge}
              onChange={(v) => updateField('badge', v)}
            />
          </div>

          <EditableText
            tag="p"
            className="hero-greeting"
            isEditing={isEditing}
            value={hero.greeting}
            onChange={(v) => updateField('greeting', v)}
          />

          <h1 className="hero-title">
            <EditableText
              tag="span"
              className="hero-name-primary"
              isEditing={isEditing}
              value={hero.name}
              onChange={(v) => updateField('name', v)}
            />
            {hero.englishName && (
              <EditableText
                tag="span"
                className="hero-name-secondary"
                isEditing={isEditing}
                value={hero.englishName}
                onChange={(v) => updateField('englishName', v)}
              />
            )}
          </h1>

          <EditableText
            tag="p"
            className="hero-affiliation"
            isEditing={isEditing}
            value={hero.affiliation}
            onChange={(v) => updateField('affiliation', v)}
          />

          <div className="hero-majors-grid">
            {hero.majors.map((m, idx) => (
              <div key={idx} className="hero-major-chip">
                <EditableText
                  tag="span"
                  className="major-chip-type"
                  isEditing={isEditing}
                  value={m.type}
                  onChange={(v) => updateMajor(idx, 'type', v)}
                />
                <EditableText
                  tag="strong"
                  className="major-chip-name"
                  isEditing={isEditing}
                  value={m.name}
                  onChange={(v) => updateMajor(idx, 'name', v)}
                />
              </div>
            ))}
          </div>

          <EditableText
            tag="p"
            className="hero-summary"
            isEditing={isEditing}
            multiline
            value={hero.summary}
            onChange={(v) => updateField('summary', v)}
          />

          <div className="hero-ref-banner" aria-label="REF Motto">
            <div className="ref-letters">
              {acronyms.map((item) => (
                <span key={item.letter} className="ref-letter-pill" title={item.word}>
                  {item.letter}
                </span>
              ))}
            </div>
            <div className="ref-texts">
              <EditableText
                tag="p"
                className="ref-ko"
                isEditing={isEditing}
                value={hero.mottoKo}
                onChange={(v) => updateField('mottoKo', v)}
              />
              <EditableText
                tag="p"
                className="ref-en"
                isEditing={isEditing}
                value={hero.mottoEn}
                onChange={(v) => updateField('mottoEn', v)}
              />
            </div>
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => scrollTo('projects')}
            >
              <EditableText
                isEditing={isEditing}
                value={hero.ctaPrimary}
                onChange={(v) => updateField('ctaPrimary', v)}
              />
              <ArrowDownRight size={17} />
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => scrollTo('contact')}
            >
              <EditableText
                isEditing={isEditing}
                value={hero.ctaSecondary}
                onChange={(v) => updateField('ctaSecondary', v)}
              />
            </button>
          </div>

          <p className="hero-canvas-hint">
            <Sparkles size={13} />
            <span>{hero.canvasHint}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
