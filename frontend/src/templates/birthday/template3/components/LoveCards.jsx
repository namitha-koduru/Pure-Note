import React, { useState } from 'react';

export function LoveCards({ config, onNext, onPrev }) {
  const title = config.loveTitle || 'Just So You Know...';
  const subtitle = config.loveSubtitle || 'A few little things (out of a million) that make you so special.';
  
  // Normalize reasons / love items
  const rawReasons = Array.isArray(config.reasons) ? config.reasons : [];
  const cards = rawReasons.map((item, idx) => {
    if (typeof item === 'string') {
      return {
        id: `love_${idx}`,
        title: item,
        text: '',
        icon: ['✨', '💖', '💬', '🌟', '🤍', '🌸'][idx % 6]
      };
    }
    return {
      id: item.id || `love_${idx}`,
      title: item.title || item.thought || item.label || 'Special Reason',
      text: item.text || item.description || '',
      icon: item.icon || ['✨', '💖', '💬', '🌟', '🤍', '🌸'][idx % 6]
    };
  });

  // Interactive revealed cards tracker (set of indexes)
  const [revealedIdx, setRevealedIdx] = useState({});

  const handleCardClick = (idx) => {
    setRevealedIdx((prev) => ({
      ...prev,
      [idx]: true
    }));
  };

  const handleRevealAll = () => {
    const all = {};
    cards.forEach((_, i) => { all[i] = true; });
    setRevealedIdx(all);
  };

  return (
    <section className="b3-section b3-love-section" aria-label="Things I love about you chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 06</span>
          <span className="badge-dot">•</span>
          <span>REASONS</span>
        </div>
        <h2 className="b3-page-title font-serif">{title}</h2>
        <p className="b3-page-subtitle font-handwriting">{subtitle}</p>

        <button
          type="button"
          className="b3-reveal-all-btn font-handwriting"
          onClick={handleRevealAll}
        >
          ✨ Reveal all cards
        </button>
      </div>

      <div className="b3-love-cards-grid">
        {cards.map((card, idx) => {
          const isRevealed = Boolean(revealedIdx[idx]);

          return (
            <div
              key={card.id || idx}
              className={`b3-love-card b3-paper-card ${isRevealed ? 'is-revealed' : 'is-unopened'} cursor-pointer`}
              onClick={() => handleCardClick(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(idx);
                }
              }}
              aria-label={`Reason ${idx + 1}: ${card.title}`}
            >
              <div className="b3-washi-tape top-center-sm" />

              {!isRevealed ? (
                <div className="b3-love-card-unopened text-center">
                  <span className="unopened-number font-serif">0{idx + 1}</span>
                  <span className="unopened-sparkle">{card.icon}</span>
                  <p className="unopened-prompt font-handwriting">Tap to reveal ♡</p>
                </div>
              ) : (
                <div className="b3-love-card-content animate-fade-in">
                  <div className="b3-love-card-header">
                    <span className="b3-love-icon">{card.icon}</span>
                    <span className="b3-love-step font-serif">#0{idx + 1}</span>
                  </div>
                  <h3 className="b3-love-title font-serif">
                    {card.title}
                  </h3>
                  {card.text && (
                    <p className="b3-love-text">
                      {card.text}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          A Little Letter →
        </button>
      </div>
    </section>
  );
}

export default LoveCards;
