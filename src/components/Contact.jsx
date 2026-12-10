import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { sharedData } from '../data/portfolioData';

export default function Contact({ contact, lang, copiedEmail, onCopyEmail }) {
  const resolveUrl = (key) => {
    if (key === 'blog') return sharedData.socials.blog;
    if (key === 'instagramMain') return sharedData.socials.instagramMain;
    if (key === 'instagramPhoto') return sharedData.socials.instagramPhoto;
    if (key === 'github') return sharedData.socials.githubUrl || '';
    return '';
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{contact.sectionTag}</span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </div>

        {/* 비즈니스 이메일 원클릭 복사 카드 */}
        <div className="emails-grid reveal">
          {sharedData.emails.map((email) => {
            const isCopied = copiedEmail === email.address;
            return (
              <button
                key={email.address}
                type="button"
                className={`card email-copy-card ${isCopied ? 'copied' : ''}`}
                onClick={() => onCopyEmail(email.address)}
              >
                <div className="email-card-left">
                  <span className="email-label">
                    <Mail size={13} />
                    <span>{lang === 'ko' ? email.labelKo : email.labelEn}</span>
                  </span>
                  <strong className="email-address">{email.address}</strong>
                </div>
                <span className="email-copy-pill">
                  {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{isCopied ? contact.copiedBtn : contact.copyBtn}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 운영 채널 및 SNS 아카이브 */}
        <div className="channels-wrapper reveal">
          <h3 className="channels-heading">{contact.channelsTitle}</h3>
          <div className="channels-grid">
            {contact.channels.map((ch) => {
              const url = resolveUrl(ch.key);
              const isCopyOnly = !url && ch.key === 'github';

              if (isCopyOnly) {
                const isCopied = copiedEmail === sharedData.socials.githubAccountEmail;
                return (
                  <button
                    key={ch.key}
                    type="button"
                    className="card channel-card channel-btn-card"
                    onClick={() => onCopyEmail(sharedData.socials.githubAccountEmail)}
                  >
                    <div className="channel-top">
                      <span className="channel-name">{ch.name}</span>
                      {isCopied ? <Check size={15} /> : <Copy size={15} />}
                    </div>
                    <strong className="channel-handle">{ch.handle}</strong>
                    <p className="channel-desc">{ch.desc}</p>
                  </button>
                );
              }

              return (
                <a
                  key={ch.key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card channel-card"
                >
                  <div className="channel-top">
                    <span className="channel-name">{ch.name}</span>
                    <ArrowUpRight size={16} />
                  </div>
                  <strong className="channel-handle">{ch.handle}</strong>
                  <p className="channel-desc">{ch.desc}</p>
                </a>
              );
            })}
          </div>
        </div>

        <footer className="site-footer">
          <p className="footer-brand">
            <strong>{contact.footerName}</strong> · Respect first. Ethics always. Finish strong.
          </p>
          <p className="footer-sub">{contact.footerNote}</p>
        </footer>
      </div>
    </section>
  );
}
