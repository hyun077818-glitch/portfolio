import { ArrowUpRight, Compass, GraduationCap, Quote, ShieldCheck, Sparkles } from 'lucide-react';
import { sharedData } from '../data/portfolioData';

export default function About({ about }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{about.sectionTag}</span>
          <h2 className="section-title">{about.title}</h2>
        </div>

        {/* 상단: R.E.F 좌우명 카드 + 아서 C. 클라크 원문 인용구 카드 */}
        <div className="philosophy-grid reveal">
          <article className="card philosophy-card">
            <div className="card-kicker">
              <ShieldCheck size={15} />
              <span>{about.mottoTitle}</span>
            </div>
            <p className="motto-headline">“{about.mottoText}”</p>
            <p className="motto-subline">{about.mottoSub}</p>
            <div className="ref-breakdown">
              {sharedData.refAcronym.map((item) => (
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
              “{sharedData.quote.text}”
            </blockquote>
            <cite className="clarke-author">— {sharedData.quote.author}</cite>
          </article>
        </div>

        {/* 중단: 걸어온 스토리 + 핵심 프로필 요약 */}
        <div className="story-profile-grid reveal">
          <article className="card story-card">
            <h3 className="card-title">{about.storyTitle}</h3>
            <div className="story-paragraphs">
              {about.storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>

          <aside className="card facts-card">
            <div className="facts-list">
              {about.profileFacts.map((fact) => (
                <div key={fact.label} className="fact-row">
                  <span className="fact-label">{fact.label}</span>
                  <span className="fact-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* 하단: 학업·전공 설계 카드 vs 개인 취미·관심사 카드 (완전 분리) */}
        <div className="dual-track-grid reveal">
          <article className="card academic-track-card">
            <div className="card-kicker">
              <GraduationCap size={15} />
              <span>{about.majorsCard.tag}</span>
            </div>
            <h3 className="card-title">{about.majorsCard.title}</h3>
            <p className="card-desc">{about.majorsCard.desc}</p>

            <div className="academic-items">
              {about.majorsCard.items.map((item) => {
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
            <h3 className="card-title">{about.hobbiesCard.title}</h3>

            <div className="mbti-banner">
              <Sparkles size={14} />
              <span>MBTI · {about.hobbiesCard.mbti}</span>
            </div>

            <div className="hobby-groups">
              {about.hobbiesCard.groups.map((grp) => (
                <div key={grp.category} className="hobby-group">
                  <span className="hobby-category">{grp.category}</span>
                  <div className="tag-cluster">
                    {grp.items.map((hobby) => (
                      <span key={hobby} className="hobby-pill">
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
