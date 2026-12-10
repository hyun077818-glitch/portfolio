import { useState } from 'react';
import { Wrench } from 'lucide-react';

export default function Skills({ skills }) {
  const [filter, setFilter] = useState('all');

  const filteredItems =
    filter === 'all' ? skills.items : skills.items.filter((item) => item.level === filter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{skills.sectionTag}</span>
          <h2 className="section-title">{skills.title}</h2>
          <p className="section-subtitle">{skills.subtitle}</p>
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
          {filteredItems.map((skill) => (
            <article key={skill.name} className={`card skill-card level-${skill.level}`}>
              <div className="skill-card-top">
                <span className={`skill-level-pill pill-${skill.level}`}>
                  {skill.levelBadge}
                </span>
                <span className="skill-period">{skill.period}</span>
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-desc">{skill.desc}</p>
            </article>
          ))}
        </div>

        {/* 협업 및 설계 툴 그리드 */}
        <div className="card tools-panel reveal">
          <div className="card-kicker">
            <Wrench size={15} />
            <span>{skills.toolsTitle}</span>
          </div>
          <div className="tools-grid">
            {skills.tools.map((tool) => (
              <div key={tool.name} className="tool-chip">
                <strong className="tool-name">{tool.name}</strong>
                <span className="tool-role">{tool.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
