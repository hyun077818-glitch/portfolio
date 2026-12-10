import { useState } from 'react';
import { ArrowUpRight, Award, Flag, GraduationCap, MapPin, Target } from 'lucide-react';

export default function Timeline({ journey }) {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{journey.sectionTag}</span>
          <h2 className="section-title">{journey.title}</h2>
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
            {journey.educationList.map((edu) => (
              <article key={edu.title} className="card timeline-card">
                <div className="timeline-meta">
                  <span className="timeline-period">
                    <GraduationCap size={14} />
                    <span>{edu.period}</span>
                  </span>
                  <span className="timeline-place">
                    <MapPin size={13} />
                    <span>{edu.place}</span>
                  </span>
                </div>
                <div className="timeline-edu-body">
                  <div className="timeline-edu-main">
                    <h3 className="timeline-title">{edu.title}</h3>
                    <p className="timeline-detail">{edu.detail}</p>
                    {edu.tags && (
                      <div className="tag-cluster">
                        {edu.tags.map((t) => (
                          <span key={t} className="tech-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {edu.links && edu.links.length > 0 && (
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
                </div>
              </article>
            ))}
          </div>
        )}

        {/* 탭 2: 동아리 · 전시 · 현장 */}
        {activeTab === 'activities' && (
          <div className="timeline-stack fade-in">
            {journey.activitiesList.map((act) => (
              <article key={act.title} className="card timeline-card">
                <div className="timeline-meta">
                  <span className="activity-badge">{act.badge}</span>
                  <span className="timeline-period-plain">{act.period}</span>
                </div>
                <h3 className="timeline-title">{act.title}</h3>
                <p className="timeline-detail">{act.detail}</p>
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
                <span>{journey.certifications.earnedTitle}</span>
              </div>
              <div className="cert-items">
                {journey.certifications.earned.map((cert) => (
                  <div key={cert.name} className="cert-item">
                    <span className="cert-category">{cert.category}</span>
                    <h4 className="cert-name">{cert.name}</h4>
                    <p className="cert-note">{cert.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card roadmap-column">
              <div className="card-kicker">
                <Target size={15} />
                <span>{journey.certifications.roadmapTitle}</span>
              </div>
              <div className="roadmap-items">
                {journey.certifications.roadmap.map((goal) => (
                  <div key={goal.step} className="roadmap-item">
                    <div className="roadmap-step-row">
                      <Flag size={13} />
                      <span className="roadmap-step">{goal.step}</span>
                    </div>
                    <h4 className="roadmap-title">{goal.title}</h4>
                    <p className="roadmap-desc">{goal.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
