import { useState } from 'react';
import { Plus, Trash2, Wrench, X } from 'lucide-react';
import EditableText from './EditableText';

export default function Skills({
  skills,
  lang = 'ko',
  isEditing = false,
  onUpdateSkills,
}) {
  const isKo = lang === 'ko';
  const [filter, setFilter] = useState('all');

  const itemsWithIdx = skills.items.map((item, idx) => ({ ...item, _idx: idx }));
  const filteredItems =
    filter === 'all'
      ? itemsWithIdx
      : itemsWithIdx.filter((item) => item.level === filter);

  const updateField = (key, val) => {
    onUpdateSkills?.({ ...skills, [key]: val });
  };

  const updateSkillItem = (idx, key, val) => {
    const next = skills.items.map((s, i) => (i === idx ? { ...s, [key]: val } : s));
    updateField('items', next);
  };

  const addSkillItem = () => {
    const defaultLevel = filter === 'all' ? 'experienced' : filter;
    const defaultBadge =
      defaultLevel === 'confident'
        ? isKo
          ? '자신 있음'
          : 'Confident'
        : defaultLevel === 'learning'
          ? isKo
            ? '학습 중'
            : 'Learning'
          : isKo
            ? '프로젝트 경험'
            : 'Experienced';

    updateField('items', [
      ...skills.items,
      {
        name: isKo ? '새 기술 스택' : 'New Skill',
        level: defaultLevel,
        levelBadge: defaultBadge,
        period: isKo ? '경험 기간' : 'Period',
        desc: isKo ? '기술 활용 경험 및 목표를 입력하세요.' : 'Describe your experience.',
      },
    ]);
  };

  const removeSkillItem = (idx) => {
    updateField(
      'items',
      skills.items.filter((_, i) => i !== idx)
    );
  };

  const updateTool = (idx, key, val) => {
    const next = skills.tools.map((t, i) => (i === idx ? { ...t, [key]: val } : t));
    updateField('tools', next);
  };

  const addTool = () => {
    updateField('tools', [
      ...skills.tools,
      {
        name: isKo ? '새 툴' : 'New Tool',
        role: isKo ? '역할 설명' : 'Role',
      },
    ]);
  };

  const removeTool = (idx) => {
    updateField(
      'tools',
      skills.tools.filter((_, i) => i !== idx)
    );
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{skills.sectionTag}</span>
          <EditableText
            tag="h2"
            className="section-title"
            isEditing={isEditing}
            value={skills.title}
            onChange={(v) => updateField('title', v)}
          />
          <EditableText
            tag="p"
            className="section-subtitle"
            isEditing={isEditing}
            value={skills.subtitle}
            onChange={(v) => updateField('subtitle', v)}
          />
        </div>

        {/* 숙련도 필터 탭 */}
        <div className="filter-tabs reveal" role="tablist" aria-label="Skill filter">
          {skills.filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-tab-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* 스킬 카드 그리드 */}
        <div className="skills-grid reveal">
          {filteredItems.map((skill) => {
            const idx = skill._idx;
            return (
              <article key={idx} className={`card skill-card level-${skill.level}`}>
                {isEditing && (
                  <div className="card-admin-bar compact">
                    <select
                      className="inline-level-select"
                      value={skill.level}
                      onChange={(e) => updateSkillItem(idx, 'level', e.target.value)}
                    >
                      <option value="confident">{isKo ? '자신 있음' : 'Confident'}</option>
                      <option value="experienced">{isKo ? '경험' : 'Experienced'}</option>
                      <option value="learning">{isKo ? '학습 중' : 'Learning'}</option>
                    </select>
                    <button
                      type="button"
                      className="mini-del-btn"
                      onClick={() => removeSkillItem(idx)}
                      title={isKo ? '기술 카드 삭제' : 'Remove skill'}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}

                <div className="skill-card-top">
                  <EditableText
                    tag="span"
                    className={`skill-level-pill pill-${skill.level}`}
                    isEditing={isEditing}
                    value={skill.levelBadge}
                    onChange={(v) => updateSkillItem(idx, 'levelBadge', v)}
                  />
                  <EditableText
                    tag="span"
                    className="skill-period"
                    isEditing={isEditing}
                    value={skill.period}
                    onChange={(v) => updateSkillItem(idx, 'period', v)}
                  />
                </div>
                <EditableText
                  tag="h3"
                  className="skill-name"
                  isEditing={isEditing}
                  value={skill.name}
                  onChange={(v) => updateSkillItem(idx, 'name', v)}
                />
                <EditableText
                  tag="p"
                  className="skill-desc"
                  isEditing={isEditing}
                  multiline
                  value={skill.desc}
                  onChange={(v) => updateSkillItem(idx, 'desc', v)}
                />
              </article>
            );
          })}

          {isEditing && (
            <button
              type="button"
              className="card skill-add-card"
              onClick={addSkillItem}
            >
              <Plus size={20} />
              <span>{isKo ? '새 기술 카드 추가' : 'Add Skill Card'}</span>
            </button>
          )}
        </div>

        {/* 협업 및 설계 툴 그리드 */}
        <div className="card tools-panel reveal">
          <div className="card-kicker">
            <Wrench size={15} />
            <EditableText
              isEditing={isEditing}
              value={skills.toolsTitle}
              onChange={(v) => updateField('toolsTitle', v)}
            />
          </div>
          <div className="tools-grid">
            {skills.tools.map((tool, idx) => (
              <div key={idx} className="tool-chip">
                <div className="tool-chip-top">
                  <EditableText
                    tag="strong"
                    className="tool-name"
                    isEditing={isEditing}
                    value={tool.name}
                    onChange={(v) => updateTool(idx, 'name', v)}
                  />
                  {isEditing && (
                    <button
                      type="button"
                      className="mini-del-btn"
                      onClick={() => removeTool(idx)}
                      aria-label={`${tool.name} 삭제`}
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
                <EditableText
                  tag="span"
                  className="tool-role"
                  isEditing={isEditing}
                  value={tool.role}
                  onChange={(v) => updateTool(idx, 'role', v)}
                />
              </div>
            ))}

            {isEditing && (
              <button
                type="button"
                className="tool-chip tool-add-chip"
                onClick={addTool}
              >
                <Plus size={16} />
                <span>{isKo ? '툴 추가' : 'Add Tool'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
