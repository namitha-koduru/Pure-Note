import React from 'react';

export function Birthday3Message({ config, onNext, onPrev }) {
  const recipientName = config.recipientName || 'Maya';
  const senderName = config.senderName || 'Someone Special';
  const headline = (config.birthdayHeadline || 'Happy Birthday, {{recipientName}} ♡')
    .replace(/\{\{recipientName\}\}/g, recipientName);
  const subheading = config.birthdaySubheading || 'Another year. Another collection of memories. And somehow, still so many more to make.';
  const message = config.mainMessage || config.message || 'From the quiet little moments to the wild adventures, every single memory with you has made life brighter. You bring warmth, effortless laughter, and genuine kindness wherever you go.';
  const signature = (config.senderSignature || 'With love, {{senderName}}')
    .replace(/\{\{senderName\}\}/g, senderName);

  return (
    <section className="b3-section b3-message-section" aria-label="Birthday message chapter">
      <div className="b3-paper-card b3-message-card">
        {/* Decorative Tape & Corner Flourish */}
        <div className="b3-washi-tape top-left" />
        <div className="b3-washi-tape top-right" />
        
        <div className="b3-chapter-badge">
          <span>CHAPTER 02</span>
          <span className="badge-dot">•</span>
          <span>THE WISH</span>
        </div>

        <div className="b3-message-header text-center">
          <h2 className="b3-page-title font-serif">
            {headline}
          </h2>
          <p className="b3-message-subheading font-handwriting">
            {subheading}
          </p>
        </div>

        <div className="b3-card-divider">
          <span className="divider-icon">✨ 🎂 ✨</span>
        </div>

        <div className="b3-message-body">
          <p className="b3-main-text">
            {message}
          </p>
        </div>

        <div className="b3-signature-box">
          <p className="b3-signature-text font-handwriting">
            {signature}
          </p>
          <span className="b3-signature-heart">♡</span>
        </div>

        <div className="b3-inline-nav">
          <button type="button" className="b3-secondary-btn" onClick={onPrev}>
            ← Back
          </button>
          <button type="button" className="b3-primary-btn" onClick={onNext}>
            Remember This? →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Birthday3Message;
