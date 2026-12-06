import React, { useState } from 'react';

export function MemoryQuestion({ config, onNext, onPrev, onPhotoClick }) {
  const title = config.rememberTitle || 'Remember This?';
  const subtitle = config.rememberSubtitle || 'Some moments are etched into our hearts forever.';
  const cards = Array.isArray(config.rememberCards) && config.rememberCards.length > 0
    ? config.rememberCards
    : [
        {
          id: 'rem_1',
          title: 'That Unstoppable Laughter',
          date: 'Summer 2023',
          image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&auto=format&fit=crop&q=80',
          shortDescription: 'Remember when we laughed for absolutely no reason that day until our stomachs hurt?',
          fullStory: 'We were sitting by the fountain waiting for the rain to stop, and one silly joke spiraled into thirty minutes of non-stop tears of joy. People were looking at us like we were crazy, but it was pure magic.'
        }
      ];

  // Track expanded cards state (set of IDs)
  const [expandedCards, setExpandedCards] = useState({});

  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section className="b3-section b3-remember-section" aria-label="Remember this chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 03</span>
          <span className="badge-dot">•</span>
          <span>MEMORIES</span>
        </div>
        <h2 className="b3-page-title font-serif">{title}</h2>
        <p className="b3-page-subtitle font-handwriting">{subtitle}</p>
      </div>

      <div className="b3-remember-grid">
        {cards.map((card, index) => {
          const isExpanded = Boolean(expandedCards[card.id || index]);
          const imgSrc = card.image || card.url || card.src;

          return (
            <article
              key={card.id || index}
              className={`b3-remember-card b3-paper-card ${isExpanded ? 'is-expanded' : ''}`}
            >
              <div className="b3-washi-tape top-center-sm" />

              {/* Memory Photo / Polaroid Frame */}
              {imgSrc ? (
                <div
                  className="b3-remember-img-wrapper cursor-pointer"
                  onClick={() => onPhotoClick && onPhotoClick(imgSrc)}
                  title="Click to enlarge"
                >
                  <img
                    src={imgSrc}
                    alt={card.title || 'Memory snapshot'}
                    className="b3-remember-img"
                    loading="lazy"
                  />
                  <div className="b3-img-zoom-hint">🔍 View Photo</div>
                </div>
              ) : (
                <div className="b3-empty-photo-placeholder">
                  <span>📸 A cherished memory</span>
                </div>
              )}

              <div className="b3-remember-info">
                {card.date && (
                  <span className="b3-memory-date font-handwriting">
                    🗓️ {card.date}
                  </span>
                )}
                <h3 className="b3-memory-title font-serif">
                  {card.title || 'Special Moment'}
                </h3>
                
                <p className="b3-memory-short">
                  “{card.shortDescription || card.description || 'Remember this wonderful day?'}”
                </p>

                {/* Expanded Full Story Section */}
                <div
                  className={`b3-memory-story-reveal ${isExpanded ? 'reveal-open' : 'reveal-closed'}`}
                  aria-hidden={!isExpanded}
                >
                  <div className="b3-story-inner">
                    <span className="b3-story-label font-handwriting">The Story Behind It 💌</span>
                    <p className="b3-story-text">
                      {card.fullStory || card.story || 'Every second of this day made an indelible memory that will stay with us forever.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="b3-tell-more-btn font-handwriting"
                  onClick={() => toggleExpand(card.id || index)}
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? 'Hide story ↑' : 'Tell me more →'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          View Our Timeline →
        </button>
      </div>
    </section>
  );
}

export default MemoryQuestion;
