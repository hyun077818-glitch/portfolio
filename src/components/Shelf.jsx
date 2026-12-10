import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Feather, Link2, Pencil, Plus, Trash2, X } from 'lucide-react';
import EditableText from './EditableText';

export default function Shelf({
  shelf,
  lang = 'ko',
  isEditing = false,
  onUpdateShelf,
}) {
  const isKo = lang === 'ko';
  const [activePoemIdx, setActivePoemIdx] = useState(null);

  const activePoem =
    activePoemIdx !== null && shelf.items[activePoemIdx]
      ? shelf.items[activePoemIdx]
      : null;

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePoemIdx(null);
    };
    if (activePoem) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePoem]);

  const updateField = (key, val) => {
    onUpdateShelf?.({ ...shelf, [key]: val });
  };

  const updateItem = (idx, key, val) => {
    const next = shelf.items.map((item, i) =>
      i === idx ? { ...item, [key]: val } : item
    );
    updateField('items', next);
  };

  const addBook = () => {
    updateField('items', [
      ...shelf.items,
      {
        type: 'BOOK · INSIGHT',
        title: isKo ? '새 도서 제목' : 'New Book Title',
        creator: isKo ? '저자명' : 'Author',
        note: isKo ? '책을 통해 얻은 생각이나 기준을 적어주세요.' : 'Write your takeaway.',
        purchaseUrl: 'https://product.kyobobook.co.kr/',
      },
    ]);
  };

  const addPoem = () => {
    updateField('items', [
      ...shelf.items,
      {
        type: 'POEM · REFLECTION',
        title: isKo ? '새 시 제목' : 'New Poem Title',
        creator: isKo ? '시인' : 'Poet',
        note: isKo ? '짧은 감상 메모' : 'Short reflection',
        poemText: isKo ? '시 전문을 입력하세요.' : 'Enter poem stanzas.',
        reflection: isKo ? '이 시가 좋은 이유를 적어주세요.' : 'Why this poem resonates.',
      },
    ]);
  };

  const removeItem = (idx) => {
    if (activePoemIdx === idx) setActivePoemIdx(null);
    updateField(
      'items',
      shelf.items.filter((_, i) => i !== idx)
    );
  };

  return (
    <section id="shelf" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{shelf.sectionTag}</span>
          <EditableText
            tag="h2"
            className="section-title"
            isEditing={isEditing}
            value={shelf.title}
            onChange={(v) => updateField('title', v)}
          />
          <EditableText
            tag="p"
            className="section-subtitle"
            isEditing={isEditing}
            value={shelf.subtitle}
            onChange={(v) => updateField('subtitle', v)}
          />
        </div>

        <div className="shelf-grid reveal">
          {shelf.items.map((item, idx) => {
            const isPoem = item.type.includes('POEM') || Boolean(item.poemText);
            const Icon = isPoem ? Feather : BookOpen;

            if (isEditing) {
              return (
                <article key={idx} className="card shelf-card">
                  <div className="shelf-card-top">
                    <div className="card-kicker">
                      <Icon size={15} />
                      <EditableText
                        isEditing={isEditing}
                        value={item.type}
                        onChange={(v) => updateItem(idx, 'type', v)}
                      />
                    </div>
                    <button
                      type="button"
                      className="mini-del-btn"
                      onClick={() => removeItem(idx)}
                      title={isKo ? '항목 삭제' : 'Remove item'}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <EditableText
                    tag="h3"
                    className="shelf-title"
                    isEditing={isEditing}
                    value={item.title}
                    onChange={(v) => updateItem(idx, 'title', v)}
                  />
                  <EditableText
                    tag="p"
                    className="shelf-creator"
                    isEditing={isEditing}
                    value={item.creator}
                    onChange={(v) => updateItem(idx, 'creator', v)}
                  />
                  <EditableText
                    tag="p"
                    className="shelf-note"
                    isEditing={isEditing}
                    multiline
                    value={item.note}
                    onChange={(v) => updateItem(idx, 'note', v)}
                  />

                  {!isPoem ? (
                    <div className="inline-url-edit-row" style={{ marginTop: '0.85rem' }}>
                      <Link2 size={13} />
                      <input
                        type="url"
                        className="inline-url-input"
                        value={item.purchaseUrl || ''}
                        onChange={(e) =>
                          updateItem(idx, 'purchaseUrl', e.target.value)
                        }
                        placeholder="구매 사이트 URL (https://...)"
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="inline-block-add-btn"
                      style={{ marginTop: '0.85rem' }}
                      onClick={() => setActivePoemIdx(idx)}
                    >
                      <Pencil size={13} />
                      <span>{isKo ? '시 전문 · 감상 편집' : 'Edit Poem & Reflection'}</span>
                    </button>
                  )}
                </article>
              );
            }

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
                  key={`${item.title}-${idx}`}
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
                  key={`${item.title}-${idx}`}
                  type="button"
                  className="card shelf-card shelf-interactive-card shelf-poem-btn"
                  onClick={() => setActivePoemIdx(idx)}
                >
                  {cardBody}
                </button>
              );
            }

            return (
              <article key={`${item.title}-${idx}`} className="card shelf-card">
                {cardBody}
              </article>
            );
          })}
        </div>

        {isEditing && (
          <div className="shelf-admin-add-row">
            <button type="button" className="inline-block-add-btn" onClick={addBook}>
              <Plus size={14} />
              <span>{isKo ? '새 책 추가' : 'Add Book'}</span>
            </button>
            <button type="button" className="inline-block-add-btn" onClick={addPoem}>
              <Plus size={14} />
              <span>{isKo ? '새 시 추가' : 'Add Poem'}</span>
            </button>
          </div>
        )}
      </div>

      {/* 시 전문 및 감상 모달 (편집 모드에서는 모달 안에서도 바로 수정 가능) */}
      {activePoem && (
        <div
          className="modal-backdrop"
          onClick={() => setActivePoemIdx(null)}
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
                <EditableText
                  tag="h3"
                  className="modal-title"
                  isEditing={isEditing}
                  value={activePoem.title}
                  onChange={(v) => updateItem(activePoemIdx, 'title', v)}
                />
                <EditableText
                  tag="p"
                  className="poem-modal-author"
                  isEditing={isEditing}
                  value={activePoem.creator}
                  onChange={(v) => updateItem(activePoemIdx, 'creator', v)}
                />
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setActivePoemIdx(null)}
                aria-label={shelf.closeModal}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="poem-stanza-box">
                {isEditing ? (
                  <textarea
                    className="inline-edit-input inline-edit-textarea poem-edit-textarea"
                    rows={11}
                    value={activePoem.poemText || ''}
                    onChange={(e) =>
                      updateItem(activePoemIdx, 'poemText', e.target.value)
                    }
                    placeholder="시 전문 입력 (줄바꿈 그대로 반영)"
                  />
                ) : (
                  <p className="poem-stanza-text">{activePoem.poemText}</p>
                )}
              </div>

              {(activePoem.reflection || isEditing) && (
                <div className="modal-section">
                  <h4 className="modal-subtitle">{shelf.poemWhyTitle}</h4>
                  {isEditing ? (
                    <textarea
                      className="inline-edit-input inline-edit-textarea"
                      rows={3}
                      value={activePoem.reflection || ''}
                      onChange={(e) =>
                        updateItem(activePoemIdx, 'reflection', e.target.value)
                      }
                      placeholder={isKo ? '이 시가 좋은 이유' : 'Why you love this poem'}
                    />
                  ) : (
                    <p className="modal-takeaway">{activePoem.reflection}</p>
                  )}
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setActivePoemIdx(null)}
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
