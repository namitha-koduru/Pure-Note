import React, { useState } from 'react';

const CHAPTER_NAMES = [
  'Welcome',
  'Birthday Wish',
  'Remember This?',
  'Our Timeline',
  'Photo Scrapbook',
  'Things I Love',
  'A Little Letter',
  'Video Message',
  'More Memories',
  'Birthday Surprise'
];

export function JourneyNavigation({ currentChapter, totalChapters, onGoToChapter, onNext, onPrev }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const formattedCurrent = String(currentChapter + 1).padStart(2, '0');
  const formattedTotal = String(totalChapters).padStart(2, '0');
  const progressPercent = ((currentChapter + 1) / totalChapters) * 100;
  const currentTitle = CHAPTER_NAMES[currentChapter] || `Chapter ${currentChapter + 1}`;

  return (
    <nav className="b3-journey-nav-bar" aria-label="Journey navigation">
      {/* Top Thin Progress Bar */}
      <div className="b3-progress-line" role="progressbar" aria-valuenow={currentChapter + 1} aria-valuemin={1} aria-valuemax={totalChapters}>
        <div className="b3-progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="b3-nav-inner">
        {/* Previous Button */}
        <button
          type="button"
          className="b3-nav-step-btn prev-btn"
          onClick={onPrev}
          disabled={currentChapter === 0}
          aria-label="Previous chapter"
        >
          ←
        </button>

        {/* Center Chapter Indicator / Menu Button */}
        <div className="b3-nav-center">
          <button
            type="button"
            className="b3-chapter-indicator-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle chapter menu"
          >
            <span className="b3-step-count font-serif">{formattedCurrent} / {formattedTotal}</span>
            <span className="b3-step-dot">•</span>
            <span className="b3-step-name font-handwriting">{currentTitle}</span>
            <span className="b3-menu-chevron">{isMenuOpen ? '▲' : '▼'}</span>
          </button>
        </div>

        {/* Next Button */}
        <button
          type="button"
          className="b3-nav-step-btn next-btn"
          onClick={onNext}
          disabled={currentChapter === totalChapters - 1}
          aria-label="Next chapter"
        >
          →
        </button>
      </div>

      {/* Dropdown / Modal Chapter Selector */}
      {isMenuOpen && (
        <>
          <div className="b3-menu-backdrop" onClick={() => setIsMenuOpen(false)} />
          <div className="b3-chapters-dropdown b3-paper-card animate-fade-in" role="menu">
            <div className="b3-dropdown-header">
              <span className="font-serif">Story Chapters</span>
              <button
                type="button"
                className="b3-close-menu-btn"
                onClick={() => setIsMenuOpen(false)}
              >
                ✕
              </button>
            </div>
            <ul className="b3-chapters-list">
              {CHAPTER_NAMES.slice(0, totalChapters).map((name, idx) => (
                <li key={idx}>
                  <button
                    type="button"
                    className={`b3-chapter-menu-item ${currentChapter === idx ? 'active' : ''}`}
                    onClick={() => {
                      onGoToChapter(idx);
                      setIsMenuOpen(false);
                    }}
                  >
                    <span className="menu-num font-serif">0{idx + 1}</span>
                    <span className="menu-name font-handwriting">{name}</span>
                    {currentChapter === idx && <span className="menu-current-dot">●</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </nav>
  );
}

export default JourneyNavigation;
