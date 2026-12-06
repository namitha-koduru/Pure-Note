import React from 'react';

export function MemoryTimeline({ config, onNext, onPrev, onPhotoClick }) {
  const title = config.timelineTitle || 'Our Little Timeline';
  const subtitle = config.timelineSubtitle || 'A quiet tribute to how every year added another priceless chapter.';
  const entries = Array.isArray(config.timeline) && config.timeline.length > 0
    ? config.timeline
    : [
        {
          year: '2022',
          title: 'Where It All Began',
          description: 'That is when this whole story started. An unexpected meeting that became one of the greatest blessings.'
        },
        {
          year: '2023',
          title: 'So Many Random Conversations',
          description: 'Hours lost talking about everything and nothing. Coffee dates that lasted until dinner.'
        },
        {
          year: '2024',
          title: 'The Year of Unforgettable Moments',
          description: 'Adventures, road trips, celebrating big wins, and being there through every twist and turn.'
        },
        {
          year: '2025',
          title: 'More Memories Than We Can Count',
          description: 'Shared triumphs, quiet comforts, and knowing we have each other in our corner no matter what.'
        },
        {
          year: '2026',
          title: 'And We Are Still Making Them',
          description: 'Celebrating another milestone birthday for you, with so many bright chapters still waiting ahead.'
        }
      ];

  return (
    <section className="b3-section b3-timeline-section" aria-label="Memory timeline chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 04</span>
          <span className="badge-dot">•</span>
          <span>MILESTONES</span>
        </div>
        <h2 className="b3-page-title font-serif">{title}</h2>
        <p className="b3-page-subtitle font-handwriting">{subtitle}</p>
      </div>

      <div className="b3-timeline-container">
        <div className="b3-timeline-track" />

        {entries.map((item, idx) => {
          const isEven = idx % 2 === 0;
          const yearOrDate = item.year || item.date || `Step ${idx + 1}`;
          const imgSrc = item.image || item.url || item.src;

          return (
            <div
              key={idx}
              className={`b3-timeline-item ${isEven ? 'item-left' : 'item-right'}`}
            >
              {/* Timeline Center Node */}
              <div className="b3-timeline-node">
                <span className="node-dot">✨</span>
              </div>

              {/* Timeline Card */}
              <div className="b3-timeline-card b3-paper-card">
                <div className="b3-washi-tape top-center-sm" />
                
                <div className="b3-timeline-card-header">
                  <span className="b3-timeline-year font-serif">{yearOrDate}</span>
                  {item.tag && <span className="b3-timeline-tag">{item.tag}</span>}
                </div>

                <h3 className="b3-timeline-title font-serif">
                  {item.title || `Chapter ${idx + 1}`}
                </h3>

                {imgSrc && (
                  <div
                    className="b3-timeline-img-box cursor-pointer"
                    onClick={() => onPhotoClick && onPhotoClick(imgSrc)}
                    title="Click to enlarge"
                  >
                    <img
                      src={imgSrc}
                      alt={item.title || 'Timeline photo'}
                      className="b3-timeline-img"
                      loading="lazy"
                    />
                  </div>
                )}

                <p className="b3-timeline-desc">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          Photo Scrapbook →
        </button>
      </div>
    </section>
  );
}

export default MemoryTimeline;
