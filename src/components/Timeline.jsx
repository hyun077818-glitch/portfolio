import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Flag,
  GraduationCap,
  Link2,
  MapPin,
  Plus,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import EditableText, { InlineTagAdder } from './EditableText';

export default function Timeline({
  journey,
  lang = 'ko',
  isEditing = false,
  onUpdateJourney,
}) {
  const isKo = lang === 'ko';
  const [activeTab, setActiveTab] = useState('education');

  const updateField = (key, val) => {
    onUpdateJourney?.({ ...journey, [key]: val });
  };

  // 학력 편집 헬퍼
  const updateEdu = (idx, key, val) => {
    const next = journey.educationList.map((e, i) =>
      i === idx ? { ...e, [key]: val } : e
    );
    updateField('educationList', next);
  };

  const addEdu = () => {
    updateField('educationList', [
      {
        period: isKo ? '기간 입력' : 'Period',
        title: isKo ? '학교 / 과정명' : 'Institution / Program',
        place: isKo ? '지역' : 'Location',
        detail: isKo ? '세부 설명을 입력하세요.' : 'Enter details.',
        tags: [],
        links: [],
      },
      ...journey.educationList,
    ]);
  };

  const removeEdu = (idx) => {
    updateField(
      'educationList',
      journey.educationList.filter((_, i) => i !== idx)
    );
  };

  const addEduLink = (idx) => {
    const curr = journey.educationList[idx].links || [];
    updateEdu(idx, 'links', [
      ...curr,
      { label: isKo ? '홈페이지' : 'Website', url: 'https://' },
    ]);
  };

  const updateEduLink = (eduIdx, lnkIdx, key, val) => {
    const curr = journey.educationList[eduIdx].links || [];
    updateEdu(
      eduIdx,
      'links',
      curr.map((l, i) => (i === lnkIdx ? { ...l, [key]: val } : l))
    );
  };

  const removeEduLink = (eduIdx, lnkIdx) => {
    const curr = journey.educationList[eduIdx].links || [];
    updateEdu(
      eduIdx,
      'links',
      curr.filter((_, i) => i !== lnkIdx)
    );
  };

  // 활동 편집 헬퍼
  const updateAct = (idx, key, val) => {
    const next = journey.activitiesList.map((a, i) =>
      i === idx ? { ...a, [key]: val } : a
    );
    updateField('activitiesList', next);
  };

  const addAct = () => {
    updateField('activitiesList', [
      {
        period: isKo ? '2027' : '2027',
        badge: isKo ? '활동 분류' : 'Activity',
        title: isKo ? '새 활동 제목' : 'New Activity Title',
        detail: isKo ? '활동 내용을 입력하세요.' : 'Describe the activity.',
      },
      ...journey.activitiesList,
    ]);
  };

  const removeAct = (idx) => {
    updateField(
      'activitiesList',
      journey.activitiesList.filter((_, i) => i !== idx)
    );
  };

  // 자격증 및 로드맵 편집 헬퍼
  const updateCertsRoot = (key, val) => {
    updateField('certifications', { ...journey.certifications, [key]: val });
  };

  const updateEarned = (idx, key, val) => {
    const next = journey.certifications.earned.map((c, i) =>
      i === idx ? { ...c, [key]: val } : c
    );
    updateCertsRoot('earned', next);
  };

  const addEarned = () => {
    updateCertsRoot('earned', [
      ...journey.certifications.earned,
      {
        name: isKo ? '새 자격증' : 'New Certification',
        category: isKo ? '분류' : 'Category',
        note: isKo ? '취득 내용 또는 비고' : 'Notes',
      },
    ]);
  };

  const removeEarned = (idx) => {
    updateCertsRoot(
      'earned',
      journey.certifications.earned.filter((_, i) => i !== idx)
    );
  };

  const updateRoadmap = (idx, key, val) => {
    const next = journey.certifications.roadmap.map((r, i) =>
      i === idx ? { ...r, [key]: val } : r
    );
    updateCertsRoot('roadmap', next);
  };

  const addRoadmap = () => {
    updateCertsRoot('roadmap', [
      ...journey.certifications.roadmap,
      {
        step: `GOAL 0${journey.certifications.roadmap.length + 1}`,
        title: isKo ? '새 로드맵 목표' : 'New Milestone',
        desc: isKo ? '목표 세부 계획' : 'Milestone details',
      },
    ]);
  };

  const removeRoadmap = (idx) => {
    updateCertsRoot(
      'roadmap',
      journey.certifications.roadmap.filter((_, i) => i !== idx)
    );
  };

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{journey.sectionTag}</span>
          <EditableText
            tag="h2"
            className="section-title"
            isEditing={isEditing}
            value={journey.title}
            onChange={(v) => updateField('title', v)}
          />
        </div>

        <div className="filter-tabs reveal" role="tablist" aria-label="Journey categories">
          {journey.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`filter-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 탭 1: 학력 · 수강과목 */}
        {activeTab === 'education' && (
          <div className="timeline-stack fade-in">
            {isEditing && (
              <button
                type="button"
                className="inline-block-add-btn"
                onClick={addEdu}
              >
                <Plus size={14} />
                <span>{isKo ? '새 학력 카드 추가' : 'Add Education Card'}</span>
              </button>
            )}

            {journey.educationList.map((edu, idx) => (
              <article key={idx} className="card timeline-card">
                <div className="timeline-meta">
                  <span className="timeline-period">
                    <GraduationCap size={14} />
                    <EditableText
                      isEditing={isEditing}
                      value={edu.period}
                      onChange={(v) => updateEdu(idx, 'period', v)}
                    />
                  </span>
                  <div className="timeline-meta-right">
                    <span className="timeline-place">
                      <MapPin size={13} />
                      <EditableText
                        isEditing={isEditing}
                        value={edu.place}
                        onChange={(v) => updateEdu(idx, 'place', v)}
                      />
                    </span>
                    {isEditing && (
                      <button
                        type="button"
                        className="mini-del-btn"
                        onClick={() => removeEdu(idx)}
                        title={isKo ? '학력 카드 삭제' : 'Remove card'}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="timeline-edu-body">
                  <div className="timeline-edu-main">
                    <EditableText
                      tag="h3"
                      className="timeline-title"
                      isEditing={isEditing}
                      value={edu.title}
                      onChange={(v) => updateEdu(idx, 'title', v)}
                    />
                    <EditableText
                      tag="p"
                      className="timeline-detail"
                      isEditing={isEditing}
                      multiline
                      value={edu.detail}
                      onChange={(v) => updateEdu(idx, 'detail', v)}
                    />
                    {((edu.tags && edu.tags.length > 0) || isEditing) && (
                      <div className="tag-cluster">
                        {(edu.tags || []).map((t, tIdx) => (
                          <span
                            key={`${tIdx}-${t}`}
                            className={`tech-chip ${isEditing ? 'editable-chip' : ''}`}
                          >
                            <EditableText
                              isEditing={isEditing}
                              value={t}
                              onChange={(v) =>
                                updateEdu(
                                  idx,
                                  'tags',
                                  edu.tags.map((item, j) => (j === tIdx ? v : item))
                                )
                              }
                            />
                            {isEditing && (
                              <button
                                type="button"
                                className="chip-del-btn"
                                onClick={() =>
                                  updateEdu(
                                    idx,
                                    'tags',
                                    edu.tags.filter((_, j) => j !== tIdx)
                                  )
                                }
                              >
                                <X size={11} />
                              </button>
                            )}
                          </span>
                        ))}

                        <InlineTagAdder
                          isEditing={isEditing}
                          buttonLabel={isKo ? '태그 추가' : 'Add Tag'}
                          placeholder={isKo ? '과목·키워드 입력...' : 'New tag...'}
                          onAdd={(val) =>
                            updateEdu(idx, 'tags', [...(edu.tags || []), val])
                          }
                        />
                      </div>
                    )}
                  </div>

                  {!isEditing && edu.links && edu.links.length > 0 && (
                    <div className="timeline-edu-links">
                      {edu.links.map((lnk) => (
                        <a
                          key={lnk.label}
                          href={lnk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="edu-link-btn"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  )}

                  {isEditing && (
                    <div className="timeline-edu-links-editor">
                      {(edu.links || []).map((lnk, lIdx) => (
                        <div key={lIdx} className="edu-link-edit-item">
                          <Link2 size={12} />
                          <input
                            type="text"
                            className="edu-link-label-input"
                            value={lnk.label}
                            onChange={(e) =>
                              updateEduLink(idx, lIdx, 'label', e.target.value)
                            }
                            placeholder={isKo ? '버튼명' : 'Label'}
                          />
                          <input
                            type="url"
                            className="edu-link-url-input"
                            value={lnk.url}
                            onChange={(e) =>
                              updateEduLink(idx, lIdx, 'url', e.target.value)
                            }
                            placeholder="https://..."
                          />
                          <button
                            type="button"
                            className="mini-del-btn"
                            onClick={() => removeEduLink(idx, lIdx)}
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        className="inline-tag-add-btn"
                        onClick={() => addEduLink(idx)}
                      >
                        <Plus size={12} />
                        <span>{isKo ? '링크 버튼 추가' : 'Add Link'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 탭 2: 동아리 · 전시 · 현장 */}
        {activeTab === 'activities' && (
          <div className="timeline-stack fade-in">
            {isEditing && (
              <button
                type="button"
                className="inline-block-add-btn"
                onClick={addAct}
              >
                <Plus size={14} />
                <span>{isKo ? '새 활동 카드 추가' : 'Add Activity Card'}</span>
              </button>
            )}

            {journey.activitiesList.map((act, idx) => (
              <article key={idx} className="card timeline-card">
                <div className="timeline-meta">
                  <EditableText
                    tag="span"
                    className="activity-badge"
                    isEditing={isEditing}
                    value={act.badge}
                    onChange={(v) => updateAct(idx, 'badge', v)}
                  />
                  <div className="timeline-meta-right">
                    <EditableText
                      tag="span"
                      className="timeline-period-plain"
                      isEditing={isEditing}
                      value={act.period}
                      onChange={(v) => updateAct(idx, 'period', v)}
                    />
                    {isEditing && (
                      <button
                        type="button"
                        className="mini-del-btn"
                        onClick={() => removeAct(idx)}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
                <EditableText
                  tag="h3"
                  className="timeline-title"
                  isEditing={isEditing}
                  value={act.title}
                  onChange={(v) => updateAct(idx, 'title', v)}
                />
                <EditableText
                  tag="p"
                  className="timeline-detail"
                  isEditing={isEditing}
                  multiline
                  value={act.detail}
                  onChange={(v) => updateAct(idx, 'detail', v)}
                />
              </article>
            ))}
          </div>
        )}

        {/* 탭 3: 자격증 · 미래 로드맵 */}
        {activeTab === 'certs' && (
          <div className="certs-roadmap-grid fade-in">
            <div className="card certs-column">
              <div className="card-kicker">
                <Award size={15} />
                <EditableText
                  isEditing={isEditing}
                  value={journey.certifications.earnedTitle}
                  onChange={(v) => updateCertsRoot('earnedTitle', v)}
                />
              </div>
              <div className="cert-items">
                {journey.certifications.earned.map((cert, idx) => (
                  <div key={idx} className="cert-item">
                    <div className="academic-item-top">
                      <EditableText
                        tag="span"
                        className="cert-category"
                        isEditing={isEditing}
                        value={cert.category}
                        onChange={(v) => updateEarned(idx, 'category', v)}
                      />
                      {isEditing && (
                        <button
                          type="button"
                          className="mini-del-btn"
                          onClick={() => removeEarned(idx)}
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    <EditableText
                      tag="h4"
                      className="cert-name"
                      isEditing={isEditing}
                      value={cert.name}
                      onChange={(v) => updateEarned(idx, 'name', v)}
                    />
                    <EditableText
                      tag="p"
                      className="cert-note"
                      isEditing={isEditing}
                      multiline
                      value={cert.note}
                      onChange={(v) => updateEarned(idx, 'note', v)}
                    />
                  </div>
                ))}

                {isEditing && (
                  <button
                    type="button"
                    className="inline-block-add-btn"
                    onClick={addEarned}
                  >
                    <Plus size={14} />
                    <span>{isKo ? '자격증 추가' : 'Add Certification'}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="card roadmap-column">
              <div className="card-kicker">
                <Target size={15} />
                <EditableText
                  isEditing={isEditing}
                  value={journey.certifications.roadmapTitle}
                  onChange={(v) => updateCertsRoot('roadmapTitle', v)}
                />
              </div>
              <div className="roadmap-items">
                {journey.certifications.roadmap.map((goal, idx) => (
                  <div key={idx} className="roadmap-item">
                    <div className="academic-item-top">
                      <div className="roadmap-step-row">
                        <Flag size={13} />
                        <EditableText
                          tag="span"
                          className="roadmap-step"
                          isEditing={isEditing}
                          value={goal.step}
                          onChange={(v) => updateRoadmap(idx, 'step', v)}
                        />
                      </div>
                      {isEditing && (
                        <button
                          type="button"
                          className="mini-del-btn"
                          onClick={() => removeRoadmap(idx)}
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    <EditableText
                      tag="h4"
                      className="roadmap-title"
                      isEditing={isEditing}
                      value={goal.title}
                      onChange={(v) => updateRoadmap(idx, 'title', v)}
                    />
                    <EditableText
                      tag="p"
                      className="roadmap-desc"
                      isEditing={isEditing}
                      multiline
                      value={goal.desc}
                      onChange={(v) => updateRoadmap(idx, 'desc', v)}
                    />
                  </div>
                ))}

                {isEditing && (
                  <button
                    type="button"
                    className="inline-block-add-btn"
                    onClick={addRoadmap}
                  >
                    <Plus size={14} />
                    <span>{isKo ? '로드맵 목표 추가' : 'Add Milestone'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
