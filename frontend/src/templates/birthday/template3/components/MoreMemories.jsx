import React, { useState } from 'react';

export function MoreMemories({ config, onNext, onPrev }) {
  const heading = config.moreMemoriesHeading || "Wait... There's More.";
  const subtitle = config.moreMemoriesSubtitle || 'Because a single page could never hold all our stories.';
  
  const memories = Array.isArray(config.moreMemories) && config.moreMemories.length > 0
    ? config.moreMemories
    : [
        {
          id: 'mm_1',
          category: 'Funniest Moments',
          title: 'The Great Coffee Spill',
          detail: 'We dropped two large lattes simultaneously and ended up laughing in the rain.'
        },
        {
          id: 'mm_2',
          category: 'Best Days',
          title: 'The Unplanned Rooftop Sunset',
          detail: 'Climbing up the stairs with takeout food just in time to watch the sky turn gold and purple.'
        },
        {
          id: 'mm_3',
          category: 'Random Conversations',
          title: 'The 3 AM Philosophy Session',
          detail: 'Solving all the world\'s problems over leftover snacks and mugs of hot tea.'
        },
        {
          id: 'mm_4',
          category: 'Places We\'ve Been',
          title: 'Lost in the Old Town Alleys',
          detail: 'Taking wrong turns intentionally just to discover that cozy hidden vintage bookstore.'
        },
        {
          id: 'mm_5',
          category: 'Inside Jokes',
          title: 'The Secret Code Word',
          detail: 'That one phrase we whisper whenever someone says something ridiculous.'
        },
        {
          id: 'mm_6',
          category: 'Things We\'ll Never Forget',
          title: 'Cheering at Your Big Milestone',
          detail: 'Seeing your face light up when you received that news you had worked so hard for.'
        }
      ];

  // Extract unique categories
  const categories = ['All', ...new Set(memories.map(m => m.category || 'Special Moments'))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMemories = activeCategory === 'All'
    ? memories
    : memories.filter(m => (m.category || 'Special Moments') === activeCategory);

  const getCategoryIcon = (cat) => {
    const map = {
      'Funniest Moments': '😂',
      'Best Days': '☀️',
      'Random Conversations': '💬',
      'Places We\'ve Been': '✈️',
      'Inside Jokes': '🤫',
      'Things We\'ll Never Forget': '💫'
    };
    return map[cat] || '✨';
  };

  return (
    <section className="b3-section b3-more-memories-section" aria-label="More memories chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 09</span>
          <span className="badge-dot">•</span>
          <span>STORIES</span>
        </div>
        <h2 className="b3-page-title font-serif">{heading}</h2>
        <p className="b3-page-subtitle font-handwriting">{subtitle}</p>

        {/* Category Pill Filters */}
        <div className="b3-category-filters" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`b3-category-pill font-handwriting ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat !== 'All' && <span className="cat-icon">{getCategoryIcon(cat)} </span>}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Memory Deck */}
      <div className="b3-more-memories-grid">
        {filteredMemories.map((item, idx) => (
          <div key={item.id || idx} className="b3-more-card b3-paper-card">
            <div className="b3-washi-tape top-center-sm" />
            
            <div className="b3-more-card-header">
              <span className="b3-more-cat-tag font-handwriting">
                {getCategoryIcon(item.category)} {item.category || 'Memory'}
              </span>
              <span className="b3-more-card-num font-serif">#{idx + 1}</span>
            </div>

            <h3 className="b3-more-card-title font-serif">
              {item.title}
            </h3>

            <p className="b3-more-card-detail">
              {item.detail || item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          The Final Surprise ✨ →
        </button>
      </div>
    </section>
  );
}

export default MoreMemories;
