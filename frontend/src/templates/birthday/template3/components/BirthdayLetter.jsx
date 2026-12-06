import React, { useState } from 'react';

export function BirthdayLetter({ config, onNext, onPrev }) {
  const recipientName = config.recipientName || 'Maya';
  const senderName = config.senderName || 'Elena';
  const heading = config.letterHeading || 'A Little Letter For You 💌';
  const date = config.letterDate || config.date || 'On Your Birthday';
  
  // Normalize paragraphs
  let rawParagraphs = config.letterParagraphs;
  if (!rawParagraphs && config.message) {
    rawParagraphs = String(config.message).split(/\n\s*\n/).filter(Boolean);
  }
  if (!rawParagraphs || rawParagraphs.length === 0) {
    rawParagraphs = [
      'Dear {{recipientName}},',
      'Birthdays come around once every year, but finding someone as rare and genuine as you only happens once in a lifetime.',
      'Looking back at our journey, I am constantly reminded of how lucky I am to have you by my side. Thank you for listening when I needed to talk, for making me laugh until my stomach ached, and for being the anchor in so many unforgettable seasons.',
      'I hope this year brings you all the peace, boundless happiness, and wild success you deserve. Keep dreaming fearlessly, smiling brightly, and being the superstar you are.'
    ];
  }

  const paragraphs = rawParagraphs.map(p =>
    p.replace(/\{\{recipientName\}\}/g, recipientName)
     .replace(/\{\{senderName\}\}/g, senderName)
  );

  const signoff = config.letterSignoff || 'Always cheering for you,';

  // Envelope unfold state
  const [isOpened, setIsOpened] = useState(true);

  return (
    <section className="b3-section b3-letter-section" aria-label="Personal letter chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 07</span>
          <span className="badge-dot">•</span>
          <span>THE LETTER</span>
        </div>
        <h2 className="b3-page-title font-serif">{heading}</h2>
      </div>

      <div className="b3-letter-container">
        {/* Envelope / Paper Card */}
        <div className={`b3-letter-sheet b3-paper-card ${isOpened ? 'letter-unfolded' : ''}`}>
          {/* Top Washi Tape */}
          <div className="b3-washi-tape top-center" />

          {/* Letter Meta Header */}
          <div className="b3-letter-meta">
            <span className="b3-letter-date font-handwriting">
              📅 {date}
            </span>
            <div className="b3-wax-seal">
              <span className="wax-icon">💌</span>
            </div>
          </div>

          <div className="b3-letter-content font-serif">
            {paragraphs.map((para, idx) => (
              <p key={idx} className="b3-letter-paragraph">
                {para}
              </p>
            ))}
          </div>

          <div className="b3-letter-signoff">
            <p className="signoff-phrase font-handwriting">{signoff}</p>
            <p className="signoff-author font-serif">{senderName}</p>
            <span className="signoff-flourish">~ ♡ ~</span>
          </div>
        </div>
      </div>

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          Video Message →
        </button>
      </div>
    </section>
  );
}

export default BirthdayLetter;
