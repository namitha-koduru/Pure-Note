import React, { useEffect, useState } from 'react';

export function FinalBirthdayMessage({ config, onPrev, onRestart }) {
  const recipientName = config.recipientName || 'Maya';
  const senderName = config.senderName || 'Elena';
  const opening = config.finalOpening || 'You made it to the end...';
  const pause = config.finalPause || 'But honestly, I could keep going forever.';
  const wishHeadline = (config.finalWishHeadline || 'Happy Birthday, {{recipientName}} ❤️')
    .replace(/\{\{recipientName\}\}/g, recipientName);
  const message = config.finalMessage || "Thank you for being part of so many of my favorite memories. Here's to everything we've already experienced, and everything still waiting for us in the years to come.";
  const closingNote = config.finalClosingNote || 'More memories soon... ✨';

  // Confetti / particle animation trigger
  const [showConfetti, setShowConfetti] = useState(true);

  return (
    <section className="b3-section b3-final-section" aria-label="Final birthday surprise chapter">
      {/* Floating Celebration Particles */}
      <div className="b3-celebration-particles" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className={`b3-confetti-particle c${(i % 8) + 1}`}
            style={{
              left: `${(i * 4.2) + 2}%`,
              animationDelay: `${(i * 0.15)}s`
            }}
          >
            {['✨', '💖', '🎂', '🌟', '🎉', '🤍', '💫', '🎈'][i % 8]}
          </span>
        ))}
      </div>

      <div className="b3-paper-card b3-final-card text-center">
        <div className="b3-washi-tape top-center" />

        <div className="b3-chapter-badge">
          <span>CHAPTER 10</span>
          <span className="badge-dot">•</span>
          <span>GRAND FINALE</span>
        </div>

        <div className="b3-final-intro font-handwriting">
          <p className="b3-final-lead">{opening}</p>
          <p className="b3-final-pause">{pause}</p>
        </div>

        <div className="b3-card-divider">
          <span className="divider-icon">✨ 🎂 ✨</span>
        </div>

        <h2 className="b3-final-headline font-serif">
          {wishHeadline}
        </h2>

        <div className="b3-final-body">
          <p className="b3-final-message-text">
            {message}
          </p>
        </div>

        <div className="b3-final-signature">
          <p className="b3-signature-author font-serif">
            With endless love, {senderName}
          </p>
          <p className="b3-closing-note font-handwriting">
            {closingNote}
          </p>
        </div>

        <div className="b3-final-actions">
          <button type="button" className="b3-secondary-btn" onClick={onPrev}>
            ← Previous Chapter
          </button>
          <button
            type="button"
            className="b3-primary-btn b3-replay-btn pulse-glow"
            onClick={onRestart}
          >
            🔄 Relive The Journey
          </button>
        </div>
      </div>
    </section>
  );
}

export default FinalBirthdayMessage;
