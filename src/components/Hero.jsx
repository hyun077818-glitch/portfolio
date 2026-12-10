import { ArrowDownRight, Cpu, Sparkles } from 'lucide-react';
import HeroCanvas from './HeroCanvas';
import { sharedData } from '../data/portfolioData';

export default function Hero({ hero, theme }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="hero-section">
      <HeroCanvas theme={theme} />
      <div className="hero-gradient-overlay" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-text-col">
          <div className="hero-badge">
            <Cpu size={14} />
            <span>{hero.badge}</span>
          </div>

          <p className="hero-greeting">{hero.greeting}</p>

          <h1 className="hero-title">
            <span className="hero-name-primary">{hero.name}</span>
            {hero.englishName && (
              <span className="hero-name-secondary">{hero.englishName}</span>
            )}
          </h1>

          <p className="hero-affiliation">{hero.affiliation}</p>

          <div className="hero-majors-grid">
            {hero.majors.map((m) => (
              <div key={m.name} className="hero-major-chip">
                <span className="major-chip-type">{m.type}</span>
                <strong className="major-chip-name">{m.name}</strong>
              </div>
            ))}
          </div>

          <p className="hero-summary">{hero.summary}</p>

          <div className="hero-ref-banner" aria-label="REF Motto">
            <div className="ref-letters">
              {sharedData.refAcronym.map((item) => (
                <span key={item.letter} className="ref-letter-pill" title={item.word}>
                  {item.letter}
                </span>
              ))}
            </div>
            <div className="ref-texts">
              <p className="ref-ko">{hero.mottoKo}</p>
              <p className="ref-en">{hero.mottoEn}</p>
            </div>
          </div>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-primary"
              onClick={() => scrollTo('projects')}
            >
              <span>{hero.ctaPrimary}</span>
              <ArrowDownRight size={17} />
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => scrollTo('contact')}
            >
              <span>{hero.ctaSecondary}</span>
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
