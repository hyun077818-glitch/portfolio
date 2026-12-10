import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  FolderOpen,
  Layers,
  Pencil,
  PlusCircle,
  Trash2,
  X,
} from 'lucide-react';
import EditableText from './EditableText';
import ProjectEditorModal from './ProjectEditorModal';

function TiltCard({ children, className = '', disableTilt = false }) {
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    if (disableTilt) return;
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
    if (disableTilt) return;
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg)',
    });
  };

  return (
    <div
      className={`tilt-card ${className}`}
      style={disableTilt ? undefined : style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

export default function Projects({
  projects,
  lang = 'ko',
  isEditing = false,
  onUpdateProjects,
  onSaveProjectItem,
  onDeleteProjectItem,
}) {
  const isKo = lang === 'ko';
  const [activeProject, setActiveProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [editorModal, setEditorModal] = useState({
    open: false,
    project: null,
    isNew: true,
  });

  const filteredItems =
    activeFilter === 'all'
      ? projects.items
      : projects.items.filter((item) => item.filterTypes?.includes(activeFilter));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setEditorModal((prev) => ({ ...prev, open: false }));
      }
    };
    if (activeProject || editorModal.open) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, editorModal.open]);

  const updateField = (key, val) => {
    onUpdateProjects?.({ ...projects, [key]: val });
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{projects.sectionTag}</span>
          <div className="projects-title-row">
            <EditableText
              tag="h2"
              className="section-title"
              isEditing={isEditing}
              value={projects.title}
              onChange={(v) => updateField('title', v)}
            />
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
          <EditableText
            tag="p"
            className="section-subtitle"
            isEditing={isEditing}
            value={projects.subtitle}
            onChange={(v) => updateField('subtitle', v)}
          />
        </div>

        <div
          className={`projects-grid reveal ${
            filteredItems.length >= 2 ? 'projects-grid-multi' : ''
          }`}
        >
          {filteredItems.map((proj) => (
            <TiltCard
              key={proj.id}
              disableTilt={isEditing}
              className="card project-featured-card"
            >
              {isEditing && (
                <div className="card-admin-bar">
                  <button
                    type="button"
                    className="card-admin-btn"
                    onClick={() =>
                      setEditorModal({ open: true, project: proj, isNew: false })
                    }
                  >
                    <Pencil size={13} />
                    <span>{isKo ? '프로젝트 편집' : 'Edit Project'}</span>
                  </button>
                  <button
                    type="button"
                    className="card-admin-btn danger"
                    onClick={() => onDeleteProjectItem?.(proj.id)}
                  >
                    <Trash2 size={13} />
                    <span>{isKo ? '삭제' : 'Delete'}</span>
                  </button>
                </div>
              )}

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

              {proj.metrics && proj.metrics.length > 0 && (
                <div className="project-metrics-grid">
                  {proj.metrics.map((m, mIdx) => (
                    <div key={`${m.label}-${mIdx}`} className="metric-box">
                      <strong className="metric-value">{m.value}</strong>
                      <span className="metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="project-role-box">
                {proj.team && (
                  <p>
                    <strong>{projects.teamLabel}:</strong> {proj.team}
                  </p>
                )}
                {proj.role && (
                  <p>
                    <strong>{projects.roleLabel}:</strong> {proj.role}
                  </p>
                )}
              </div>

              {proj.techStack && proj.techStack.length > 0 && (
                <div className="tag-cluster">
                  {proj.techStack.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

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
              {isEditing && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    setEditorModal({
                      open: true,
                      project: {
                        id: `proj-${Date.now()}`,
                        featured: true,
                        filterTypes: activeFilter !== 'all' ? [activeFilter] : [],
                        period: '',
                        category: '',
                        exhibitionBadge: '',
                        title: '',
                        tagline: '',
                        team: '',
                        role: '',
                        liveUrl: '',
                        metrics: [{ label: '', value: '' }],
                        techStack: [],
                        overview: '',
                        contributions: [''],
                        takeaway: '',
                      },
                      isNew: true,
                    })
                  }
                >
                  <PlusCircle size={16} />
                  <span>
                    {isKo
                      ? '이 카테고리에 새 프로젝트 등록'
                      : 'Add Project to This Category'}
                  </span>
                </button>
              )}
            </article>
          )}

          {/* 성장형 포트폴리오 확장 슬롯: Public에서는 안내 카드, Private 편집 모드에서는 실제 클릭형 새 프로젝트 추가 블록! */}
          {activeFilter === 'all' &&
            (isEditing ? (
              <button
                type="button"
                className="card project-next-slot project-next-slot-interactive"
                onClick={() =>
                  setEditorModal({ open: true, project: null, isNew: true })
                }
              >
                <div className="next-slot-icon">
                  <PlusCircle size={24} />
                </div>
                <h3 className="next-slot-title">
                  {isKo
                    ? '+ 새 프로젝트 직접 추가하기'
                    : '+ Click to Add New Project'}
                </h3>
                <p className="next-slot-desc">
                  {isKo
                    ? '이 블록을 클릭하면 새 실구축 프로젝트·출품작·수상작 카드를 바로 생성할 수 있습니다.'
                    : 'Click this block to create a new project, exhibition entry, or award card right away.'}
                </p>
                <span className="next-slot-action-pill">
                  {isKo ? '프로젝트 작성 창 열기' : 'Open Project Builder'}
                </span>
              </button>
            ) : (
              <article className="card project-next-slot">
                <div className="next-slot-icon">
                  <PlusCircle size={24} />
                </div>
                <h3 className="next-slot-title">{projects.nextSlotTitle}</h3>
                <p className="next-slot-desc">{projects.nextSlotDesc}</p>
              </article>
            ))}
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

              {activeProject.metrics && activeProject.metrics.length > 0 && (
                <div className="project-metrics-grid">
                  {activeProject.metrics.map((m, idx) => (
                    <div key={`${m.label}-${idx}`} className="metric-box">
                      <strong className="metric-value">{m.value}</strong>
                      <span className="metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeProject.contributions && activeProject.contributions.length > 0 && (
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
              )}

              {activeProject.takeaway && (
                <div className="modal-section">
                  <h4 className="modal-subtitle">{projects.takeawayTitle}</h4>
                  <p className="modal-takeaway">{activeProject.takeaway}</p>
                </div>
              )}

              {activeProject.techStack && activeProject.techStack.length > 0 && (
                <div className="tag-cluster">
                  {activeProject.techStack.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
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

      {/* Private 프로젝트 추가/수정 모달 */}
      {editorModal.open && (
        <ProjectEditorModal
          initialProject={editorModal.project}
          isNew={editorModal.isNew}
          lang={lang}
          onClose={() => setEditorModal({ open: false, project: null, isNew: true })}
          onSave={(savedProj, syncOtherLang) => {
            onSaveProjectItem?.(savedProj, editorModal.isNew, syncOtherLang);
            setEditorModal({ open: false, project: null, isNew: true });
          }}
        />
      )}
    </section>
  );
}
