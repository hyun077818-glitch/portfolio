import {
  ArrowUpRight,
  Compass,
  GraduationCap,
  Link2,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import EditableText, { InlineTagAdder } from './EditableText';
import { sharedData } from '../data/portfolioData';

export default function About({
  about,
  shared,
  lang = 'ko',
  isEditing = false,
  onUpdateAbout,
  onUpdateShared,
}) {
  const isKo = lang === 'ko';
  const quoteData = shared?.quote || sharedData.quote;
  const acronyms = shared?.refAcronym || sharedData.refAcronym;

  const updateField = (key, val) => {
    onUpdateAbout?.({ ...about, [key]: val });
  };

  // 걸어온 이야기 문단 편집
  const updateParagraph = (idx, val) => {
    const next = about.storyParagraphs.map((p, i) => (i === idx ? val : p));
    updateField('storyParagraphs', next);
  };

  const addParagraph = () => {
    updateField('storyParagraphs', [
      ...about.storyParagraphs,
      isKo ? '새 이야기 문단을 입력하세요.' : 'Write a new story paragraph.',
    ]);
  };

  const removeParagraph = (idx) => {
    if (about.storyParagraphs.length <= 1) return;
    updateField(
      'storyParagraphs',
      about.storyParagraphs.filter((_, i) => i !== idx)
    );
  };

  // 프로필 항목 편집
  const updateFact = (idx, key, val) => {
    const next = about.profileFacts.map((f, i) => (i === idx ? { ...f, [key]: val } : f));
    updateField('profileFacts', next);
  };

  const addFact = () => {
    updateField('profileFacts', [
      ...about.profileFacts,
      {
        label: isKo ? '새 항목' : 'New Field',
        value: isKo ? '내용 입력' : 'Enter value',
      },
    ]);
  };

  const removeFact = (idx) => {
    updateField(
      'profileFacts',
      about.profileFacts.filter((_, i) => i !== idx)
    );
  };

  // 전공 설계 카드 편집
  const updateMajorsCard = (key, val) => {
    updateField('majorsCard', { ...about.majorsCard, [key]: val });
  };

  const updateMajorItem = (idx, key, val) => {
    const nextItems = about.majorsCard.items.map((item, i) =>
      i === idx ? { ...item, [key]: val } : item
    );
    updateMajorsCard('items', nextItems);
  };

  // 취미 및 관심사 카드 편집 (+ 추가 / × 제거)
  const updateHobbiesCard = (key, val) => {
    updateField('hobbiesCard', { ...about.hobbiesCard, [key]: val });
  };

  const updateHobbyCategoryName = (gIdx, val) => {
    const nextGroups = about.hobbiesCard.groups.map((g, i) =>
      i === gIdx ? { ...g, category: val } : g
    );
    updateHobbiesCard('groups', nextGroups);
  };

  const addHobbyToGroup = (gIdx, newHobby) => {
    const nextGroups = about.hobbiesCard.groups.map((g, i) =>
      i === gIdx ? { ...g, items: [...g.items, newHobby] } : g
    );
    updateHobbiesCard('groups', nextGroups);
  };

  const updateHobbyInGroup = (gIdx, hIdx, val) => {
    const nextGroups = about.hobbiesCard.groups.map((g, i) =>
      i === gIdx
        ? { ...g, items: g.items.map((h, j) => (j === hIdx ? val : h)) }
        : g
    );
    updateHobbiesCard('groups', nextGroups);
  };

  const removeHobbyFromGroup = (gIdx, hIdx) => {
    const nextGroups = about.hobbiesCard.groups.map((g, i) =>
      i === gIdx ? { ...g, items: g.items.filter((_, j) => j !== hIdx) } : g
    );
    updateHobbiesCard('groups', nextGroups);
  };

  const addHobbyGroup = () => {
    updateHobbiesCard('groups', [
      ...about.hobbiesCard.groups,
      {
        category: isKo ? '새 관심사 분류' : 'New Category',
        items: [isKo ? '새 취미' : 'New Hobby'],
      },
    ]);
  };

  const removeHobbyGroup = (gIdx) => {
    updateHobbiesCard(
      'groups',
      about.hobbiesCard.groups.filter((_, i) => i !== gIdx)
    );
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{about.sectionTag}</span>
          <EditableText
            tag="h2"
            className="section-title"
            isEditing={isEditing}
            value={about.title}
            onChange={(v) => updateField('title', v)}
          />
        </div>

        {/* 상단: R.E.F 좌우명 카드 + 아서 C. 클라크 원문 인용구 카드 */}
        <div className="philosophy-grid reveal">
          <article className="card philosophy-card">
            <div className="card-kicker">
              <ShieldCheck size={15} />
              <span>{about.mottoTitle}</span>
            </div>
            <p className="motto-headline">
              “
              <EditableText
                isEditing={isEditing}
                value={about.mottoText}
                onChange={(v) => updateField('mottoText', v)}
              />
              ”
            </p>
            <EditableText
              tag="p"
              className="motto-subline"
              isEditing={isEditing}
              value={about.mottoSub}
              onChange={(v) => updateField('mottoSub', v)}
            />
            <div className="ref-breakdown">
              {acronyms.map((item) => (
                <div key={item.letter} className="ref-breakdown-item">
                  <span className="ref-key">{item.letter}</span>
                  <span className="ref-word">{item.word}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="card quote-card">
            <div className="card-kicker">
              <Quote size={15} />
              <span>{about.quoteCaption}</span>
            </div>
            <blockquote className="clarke-blockquote">
              “
              <EditableText
                isEditing={isEditing}
                multiline
                value={quoteData.text}
                onChange={(v) =>
                  onUpdateShared?.({
                    ...shared,
                    quote: { ...quoteData, text: v },
                  })
                }
              />
              ”
            </blockquote>
            <cite className="clarke-author">
              —{' '}
              <EditableText
                isEditing={isEditing}
                value={quoteData.author}
                onChange={(v) =>
                  onUpdateShared?.({
                    ...shared,
                    quote: { ...quoteData, author: v },
                  })
                }
              />
            </cite>
          </article>
        </div>

        {/* 중단: 걸어온 스토리 + 핵심 프로필 요약 */}
        <div className="story-profile-grid reveal">
          <article className="card story-card">
            <EditableText
              tag="h3"
              className="card-title"
              isEditing={isEditing}
              value={about.storyTitle}
              onChange={(v) => updateField('storyTitle', v)}
            />
            <div className="story-paragraphs">
              {about.storyParagraphs.map((para, idx) => (
                <div key={idx} className={isEditing ? 'editable-para-row' : ''}>
                  <EditableText
                    tag="p"
                    isEditing={isEditing}
                    multiline
                    value={para}
                    onChange={(v) => updateParagraph(idx, v)}
                  />
                  {isEditing && about.storyParagraphs.length > 1 && (
                    <button
                      type="button"
                      className="mini-del-btn"
                      onClick={() => removeParagraph(idx)}
                      title={isKo ? '문단 삭제' : 'Remove paragraph'}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}

              {isEditing && (
                <button
                  type="button"
                  className="inline-block-add-btn"
                  onClick={addParagraph}
                >
                  <Plus size={14} />
                  <span>{isKo ? '문단 추가' : 'Add Paragraph'}</span>
                </button>
              )}
            </div>
          </article>

          <aside className="card facts-card">
            <div className="facts-list">
              {about.profileFacts.map((fact, idx) => (
                <div key={idx} className="fact-row">
                  <div className="fact-row-top">
                    <EditableText
                      tag="span"
                      className="fact-label"
                      isEditing={isEditing}
                      value={fact.label}
                      onChange={(v) => updateFact(idx, 'label', v)}
                    />
                    {isEditing && (
                      <button
                        type="button"
                        className="mini-del-btn"
                        onClick={() => removeFact(idx)}
                        title={isKo ? '항목 삭제' : 'Remove row'}
                      >
                        <X size={13} />
                      </button>
                    )}
                  </div>
                  <EditableText
                    tag="span"
                    className="fact-value"
                    isEditing={isEditing}
                    value={fact.value}
                    onChange={(v) => updateFact(idx, 'value', v)}
                  />
                </div>
              ))}

              {isEditing && (
                <button
                  type="button"
                  className="inline-block-add-btn"
                  onClick={addFact}
                >
                  <Plus size={14} />
                  <span>{isKo ? '프로필 항목 추가' : 'Add Profile Row'}</span>
                </button>
              )}
            </div>
          </aside>
        </div>

        {/* 하단: 학업·전공 설계 카드 vs 개인 취미·관심사 카드 */}
        <div className="dual-track-grid reveal">
          <article className="card academic-track-card">
            <div className="card-kicker">
              <GraduationCap size={15} />
              <span>{about.majorsCard.tag}</span>
            </div>
            <EditableText
              tag="h3"
              className="card-title"
              isEditing={isEditing}
              value={about.majorsCard.title}
              onChange={(v) => updateMajorsCard('title', v)}
            />
            <EditableText
              tag="p"
              className="card-desc"
              isEditing={isEditing}
              multiline
              value={about.majorsCard.desc}
              onChange={(v) => updateMajorsCard('desc', v)}
            />

            <div className="academic-items">
              {about.majorsCard.items.map((item, idx) => {
                if (isEditing) {
                  return (
                    <div key={idx} className="academic-item academic-item-editing">
                      <div className="academic-item-top">
                        <EditableText
                          tag="span"
                          className="academic-badge"
                          isEditing={isEditing}
                          value={item.badge}
                          onChange={(v) => updateMajorItem(idx, 'badge', v)}
                        />
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mini-open-link"
                            title={isKo ? '새 탭에서 링크 확인' : 'Open link'}
                          >
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                      <EditableText
                        tag="h4"
                        className="academic-name"
                        isEditing={isEditing}
                        value={item.name}
                        onChange={(v) => updateMajorItem(idx, 'name', v)}
                      />
                      <EditableText
                        tag="p"
                        className="academic-detail"
                        isEditing={isEditing}
                        multiline
                        value={item.detail}
                        onChange={(v) => updateMajorItem(idx, 'detail', v)}
                      />
                      <div className="inline-url-edit-row">
                        <Link2 size={13} />
                        <input
                          type="url"
                          className="inline-url-input"
                          value={item.url || ''}
                          onChange={(e) => updateMajorItem(idx, 'url', e.target.value)}
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  );
                }

                const inner = (
                  <>
                    <div className="academic-item-top">
                      <span className="academic-badge">{item.badge}</span>
                      {item.url && <ArrowUpRight size={15} className="academic-link-icon" />}
                    </div>
                    <h4 className="academic-name">{item.name}</h4>
                    <p className="academic-detail">{item.detail}</p>
                  </>
                );

                return item.url ? (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="academic-item academic-item-link"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.name} className="academic-item">
                    {inner}
                  </div>
                );
              })}
            </div>
          </article>

          <article className="card hobbies-track-card">
            <div className="card-kicker">
              <Compass size={15} />
              <span>{about.hobbiesCard.tag}</span>
            </div>
            <EditableText
              tag="h3"
              className="card-title"
              isEditing={isEditing}
              value={about.hobbiesCard.title}
              onChange={(v) => updateHobbiesCard('title', v)}
            />

            <div className="mbti-banner">
              <Sparkles size={14} />
              <span>
                MBTI ·{' '}
                <EditableText
                  isEditing={isEditing}
                  value={about.hobbiesCard.mbti}
                  onChange={(v) => updateHobbiesCard('mbti', v)}
                />
              </span>
            </div>

            <div className="hobby-groups">
              {about.hobbiesCard.groups.map((grp, gIdx) => (
                <div key={gIdx} className="hobby-group">
                  <div className="hobby-category-row">
                    <EditableText
                      tag="span"
                      className="hobby-category"
                      isEditing={isEditing}
                      value={grp.category}
                      onChange={(v) => updateHobbyCategoryName(gIdx, v)}
                    />
                    {isEditing && (
                      <button
                        type="button"
                        className="mini-del-btn"
                        onClick={() => removeHobbyGroup(gIdx)}
                        title={isKo ? '분류 삭제' : 'Remove category'}
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>

                  <div className="tag-cluster">
                    {grp.items.map((hobby, hIdx) => (
                      <span
                        key={`${hIdx}-${hobby}`}
                        className={`hobby-pill ${isEditing ? 'editable-chip' : ''}`}
                      >
                        <EditableText
                          isEditing={isEditing}
                          value={hobby}
                          onChange={(v) => updateHobbyInGroup(gIdx, hIdx, v)}
                        />
                        {isEditing && (
                          <button
                            type="button"
                            className="chip-del-btn"
                            onClick={() => removeHobbyFromGroup(gIdx, hIdx)}
                            aria-label={`${hobby} 삭제`}
                          >
                            <X size={12} />
                          </button>
                        )}
                      </span>
                    ))}

                    <InlineTagAdder
                      isEditing={isEditing}
                      buttonLabel={isKo ? '취미 추가' : 'Add'}
                      placeholder={isKo ? '취미 입력...' : 'New hobby...'}
                      onAdd={(val) => addHobbyToGroup(gIdx, val)}
                    />
                  </div>
                </div>
              ))}

              {isEditing && (
                <button
                  type="button"
                  className="inline-block-add-btn"
                  onClick={addHobbyGroup}
                >
                  <Plus size={14} />
                  <span>{isKo ? '관심사 분류 추가' : 'Add Hobby Category'}</span>
                </button>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
