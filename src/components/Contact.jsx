import { ArrowUpRight, Check, Copy, Link2, Mail } from 'lucide-react';
import EditableText from './EditableText';
import { sharedData } from '../data/portfolioData';

export default function Contact({
  contact,
  shared,
  lang,
  copiedEmail,
  onCopyEmail,
  isEditing = false,
  onUpdateContact,
  onUpdateShared,
}) {
  const emails = shared?.emails || sharedData.emails;
  const socials = shared?.socials || sharedData.socials;

  const resolveUrl = (key) => {
    if (key === 'blog') return socials.blog;
    if (key === 'instagramMain') return socials.instagramMain;
    if (key === 'instagramPhoto') return socials.instagramPhoto;
    if (key === 'github') return socials.githubUrl || '';
    return '';
  };

  const updateSocialUrl = (key, val) => {
    const field = key === 'github' ? 'githubUrl' : key;
    onUpdateShared?.({
      ...shared,
      socials: {
        ...socials,
        [field]: val,
      },
    });
  };

  const updateField = (key, val) => {
    onUpdateContact?.({ ...contact, [key]: val });
  };

  const updateChannel = (idx, key, val) => {
    const next = contact.channels.map((ch, i) =>
      i === idx ? { ...ch, [key]: val } : ch
    );
    updateField('channels', next);
  };

  const updateEmailAddress = (idx, val) => {
    const nextEmails = emails.map((em, i) =>
      i === idx ? { ...em, address: val } : em
    );
    onUpdateShared?.({ ...shared, emails: nextEmails });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">{contact.sectionTag}</span>
          <EditableText
            tag="h2"
            className="section-title"
            isEditing={isEditing}
            value={contact.title}
            onChange={(v) => updateField('title', v)}
          />
          <EditableText
            tag="p"
            className="section-subtitle"
            isEditing={isEditing}
            multiline
            value={contact.subtitle}
            onChange={(v) => updateField('subtitle', v)}
          />
        </div>

        {/* 비즈니스 이메일 원클릭 복사 카드 */}
        <div className="emails-grid reveal">
          {emails.map((email, idx) => {
            const isCopied = copiedEmail === email.address;
            if (isEditing) {
              return (
                <div key={idx} className="card email-copy-card">
                  <div className="email-card-left">
                    <span className="email-label">
                      <Mail size={13} />
                      <span>{lang === 'ko' ? email.labelKo : email.labelEn}</span>
                    </span>
                    <EditableText
                      tag="strong"
                      className="email-address"
                      isEditing={isEditing}
                      value={email.address}
                      onChange={(v) => updateEmailAddress(idx, v)}
                    />
                  </div>
                </div>
              );
            }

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
          <EditableText
            tag="h3"
            className="channels-heading"
            isEditing={isEditing}
            value={contact.channelsTitle}
            onChange={(v) => updateField('channelsTitle', v)}
          />
          <div className="channels-grid">
            {contact.channels.map((ch, idx) => {
              const url = resolveUrl(ch.key);
              const isCopyOnly = !url && ch.key === 'github';

              if (isEditing) {
                return (
                  <div key={ch.key} className="card channel-card">
                    <div className="channel-top">
                      <EditableText
                        tag="span"
                        className="channel-name"
                        isEditing={isEditing}
                        value={ch.name}
                        onChange={(v) => updateChannel(idx, 'name', v)}
                      />
                    </div>
                    <EditableText
                      tag="strong"
                      className="channel-handle"
                      isEditing={isEditing}
                      value={ch.handle}
                      onChange={(v) => updateChannel(idx, 'handle', v)}
                    />
                    <EditableText
                      tag="p"
                      className="channel-desc"
                      isEditing={isEditing}
                      value={ch.desc}
                      onChange={(v) => updateChannel(idx, 'desc', v)}
                    />
                    <div className="inline-url-edit-row">
                      <Link2 size={12} />
                      <input
                        type="url"
                        className="inline-url-input"
                        value={url}
                        onChange={(e) => updateSocialUrl(ch.key, e.target.value)}
                        placeholder={
                          ch.key === 'github'
                            ? 'GitHub 프로필 URL (비워두면 이메일 복사)'
                            : 'https://...'
                        }
                      />
                    </div>
                  </div>
                );
              }

              if (isCopyOnly) {
                const isCopied = copiedEmail === socials.githubAccountEmail;
                return (
                  <button
                    key={ch.key}
                    type="button"
                    className="card channel-card channel-btn-card"
                    onClick={() => onCopyEmail(socials.githubAccountEmail)}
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
            <strong>
              <EditableText
                isEditing={isEditing}
                value={contact.footerName}
                onChange={(v) => updateField('footerName', v)}
              />
            </strong>{' '}
            · Respect first. Ethics always. Finish strong.
          </p>
          <EditableText
            tag="p"
            className="footer-sub"
            isEditing={isEditing}
            value={contact.footerNote}
            onChange={(v) => updateField('footerNote', v)}
          />
        </footer>
      </div>
    </section>
  );
}
