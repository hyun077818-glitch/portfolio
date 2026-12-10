import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, CheckCircle2, FolderOpen, Layers, PlusCircle, X } from 'lucide-react';

/**
 * TiltCard
 * 마우스 위치에 따라 부드러운 3D 원근 틸트와 스포트라이트 광택이 적용되는 카드 래퍼
 */
function TiltCard({ children, className = '' }) {
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const rotateY = (px - 0.5) * 7;
    const rotateX = (0.5 - py) * 7;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
      '--spot-x': `${(px * 100).toFixed(1)}%`,
      '--spot-y': `${(py * 100).toFixed(1)}%`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg)',
    });
  };

  return (
    <div
      className={`tilt-card ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

export default function Projects({ projects }) {
  const [activeProject, setActiveProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems =
    activeFilter === 'all'
      ? projects.items
      : projects.items.filter((item) => item.filterTypes?.includes(activeFilter));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{projects.sectionTag}</span>
          <div className="projects-title-row">
            <h2 className="section-title">{projects.title}</h2>
            {projects.filters && (
              <div
                className="project-mini-filters"
                role="tablist"
                aria-label="Project category filter"
              >
                {projects.filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === f.id}
                    className={`project-mini-filter-btn ${activeFilter === f.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <p className="section-subtitle">{projects.subtitle}</p>
        </div>

        <div
          className={`projects-grid reveal ${
            filteredItems.length >= 2 ? 'projects-grid-multi' : ''
          }`}
        >
          {filteredItems.map((proj) => (
            <TiltCard key={proj.id} className="card project-featured-card">
              <div className="project-top-meta">
                <span className="project-period">{proj.period}</span>
                {proj.exhibitionBadge && (
                  <span className="exhibition-badge">
                    <Award size={13} />
                    <span>{proj.exhibitionBadge}</span>
                  </span>
                )}
              </div>

              <div className="project-header-block">
                <span className="project-category">{proj.category}</span>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-tagline">{proj.tagline}</p>
              </div>

              <div className="project-metrics-grid">
                {proj.metrics.map((m) => (
                  <div key={m.label} className="metric-box">
                    <strong className="metric-value">{m.value}</strong>
                    <span className="metric-label">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="project-role-box">
                <p>
                  <strong>{projects.teamLabel}:</strong> {proj.team}
                </p>
                <p>
                  <strong>{projects.roleLabel}:</strong> {proj.role}
                </p>
              </div>

              <div className="tag-cluster">
                {proj.techStack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActiveProject(proj)}
                >
                  <Layers size={15} />
                  <span>{projects.viewDetail}</span>
                </button>

                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>{projects.visitLive}</span>
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </TiltCard>
          ))}

          {filteredItems.length === 0 && (
            <article className="card project-empty-state fade-in">
              <div className="next-slot-icon">
                <FolderOpen size={22} />
              </div>
              <h3 className="next-slot-title">{projects.emptyFilterTitle}</h3>
              <p className="next-slot-desc">{projects.emptyFilterDesc}</p>
            </article>
          )}

          {/* 성장형 포트폴리오 확장 슬롯 안내 카드 (전체 보기 시 표시) */}
          {activeFilter === 'all' && (
            <article className="card project-next-slot">
              <div className="next-slot-icon">
                <PlusCircle size={24} />
              </div>
              <h3 className="next-slot-title">{projects.nextSlotTitle}</h3>
              <p className="next-slot-desc">{projects.nextSlotDesc}</p>
              <code className="next-slot-code">src/data/portfolioData.js</code>
            </article>
          )}
        </div>
      </div>

      {/* 상세 케이스 스터디 모달 */}
      {activeProject && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="project-category">{activeProject.category}</span>
                <h3 className="modal-title">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setActiveProject(null)}
                aria-label={projects.closeModal}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-overview">{activeProject.overview}</p>

              <div className="project-metrics-grid">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="metric-box">
                    <strong className="metric-value">{m.value}</strong>
                    <span className="metric-label">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="modal-section">
                <h4 className="modal-subtitle">{projects.contributionsTitle}</h4>
                <ul className="modal-list">
                  {activeProject.contributions.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="modal-check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h4 className="modal-subtitle">{projects.takeawayTitle}</h4>
                <p className="modal-takeaway">{activeProject.takeaway}</p>
              </div>

              <div className="tag-cluster">
                {activeProject.techStack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>{projects.visitLive}</span>
                  <ArrowUpRight size={16} />
                </a>
              )}
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setActiveProject(null)}
              >
                {projects.closeModal}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
