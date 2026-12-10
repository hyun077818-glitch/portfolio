import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Feather, X } from 'lucide-react';

export default function Shelf({ shelf }) {
  const [activePoem, setActivePoem] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePoem(null);
    };
    if (activePoem) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePoem]);

  return (
    <section id="shelf" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{shelf.sectionTag}</span>
          <h2 className="section-title">{shelf.title}</h2>
          <p className="section-subtitle">{shelf.subtitle}</p>
        </div>

        <div className="shelf-grid reveal">
          {shelf.items.map((item) => {
            const isPoem = item.type.includes('POEM');
            const Icon = isPoem ? Feather : BookOpen;

            const cardBody = (
              <>
                <div className="shelf-card-top">
                  <div className="card-kicker">
                    <Icon size={15} />
                    <span>{item.type}</span>
                  </div>
                  {item.purchaseUrl && (
                    <ArrowUpRight size={16} className="shelf-action-icon" />
                  )}
                  {item.poemText && (
                    <Feather size={15} className="shelf-action-icon" />
                  )}
                </div>
                <h3 className="shelf-title">{item.title}</h3>
                <p className="shelf-creator">{item.creator}</p>
                <p className="shelf-note">{item.note}</p>
                {(item.purchaseUrl || item.poemText) && (
                  <span className="shelf-action-hint">
                    <span>{item.purchaseUrl ? shelf.bookLinkHint : shelf.poemModalHint}</span>
                    <ArrowUpRight size={13} />
                  </span>
                )}
              </>
            );

            if (item.purchaseUrl) {
              return (
                <a
                  key={item.title}
                  href={item.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card shelf-card shelf-interactive-card"
                >
                  {cardBody}
                </a>
              );
            }

            if (item.poemText) {
              return (
                <button
                  key={item.title}
                  type="button"
                  className="card shelf-card shelf-interactive-card shelf-poem-btn"
                  onClick={() => setActivePoem(item)}
                >
                  {cardBody}
                </button>
              );
            }

            return (
              <article key={item.title} className="card shelf-card">
                {cardBody}
              </article>
            );
          })}
        </div>
      </div>

      {/* 시 전문 및 감상 모달 */}
      {activePoem && (
        <div
          className="modal-backdrop"
          onClick={() => setActivePoem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePoem.title}
        >
          <div
            className="project-modal poem-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="project-category">{activePoem.type}</span>
                <h3 className="modal-title">{activePoem.title}</h3>
                <p className="poem-modal-author">{activePoem.creator}</p>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setActivePoem(null)}
                aria-label={shelf.closeModal}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="poem-stanza-box">
                <p className="poem-stanza-text">{activePoem.poemText}</p>
              </div>

              {activePoem.reflection && (
                <div className="modal-section">
                  <h4 className="modal-subtitle">{shelf.poemWhyTitle}</h4>
                  <p className="modal-takeaway">{activePoem.reflection}</p>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setActivePoem(null)}
              >
                {shelf.closeModal}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
