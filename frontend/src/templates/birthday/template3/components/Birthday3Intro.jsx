import React from 'react';

export function Birthday3Intro({ config, onNext }) {
  const recipientName = config.recipientName || 'Birthday Star';
  const heading = config.introHeading || `Hey, ${recipientName} ✨`;
  const subtitle = config.introSubtitle || 'I made something special for you...';
  const note = config.introNote || 'Take a little time, and walk through these memories with me.';
  const buttonText = config.introButtonText || 'Start the Journey →';

  return (
    <section className="b3-section b3-intro-section" aria-label="Welcome chapter">
      {/* Subtle Floating Ambient Particles */}
      <div className="b3-floating-decorations" aria-hidden="true">
        <span className="b3-float-particle p1">✨</span>
        <span className="b3-float-particle p2">💌</span>
        <span className="b3-float-particle p3">🌟</span>
        <span className="b3-float-particle p4">🤍</span>
        <span className="b3-float-particle p5">✨</span>
        <span className="b3-float-particle p6">🎂</span>
        <span className="b3-float-particle p7">💫</span>
        <span className="b3-paper-fragment frag1" />
        <span className="b3-paper-fragment frag2" />
        <span className="b3-paper-fragment frag3" />
      </div>

      <div className="b3-intro-card b3-paper-card">
        {/* Decorative Stamp & Washi Tape */}
        <div className="b3-washi-tape top-center" />
        
        <div className="b3-stamp-badge">
          <span className="stamp-icon">🎂</span>
          <span className="stamp-text">SPECIAL EDITION</span>
        </div>

        <div className="b3-intro-content">
          <span className="b3-tagline-pill">A Little Birthday Journey</span>
          
          <h1 className="b3-intro-title font-serif">
            {heading}
          </h1>

          <div className="b3-intro-body">
            <p className="b3-intro-lead font-handwriting">
              {subtitle}
            </p>
            <p className="b3-intro-sub">
              {note}
            </p>
          </div>

          <div className="b3-intro-action">
            <button
              type="button"
              className="b3-primary-btn b3-start-journey-btn pulse-glow"
              onClick={onNext}
            >
              <span>{buttonText}</span>
            </button>
          </div>

          <div className="b3-journey-hint font-handwriting">
            10 little chapters of us • Turn up the sound if you like
          </div>
        </div>
      </div>
    </section>
  );
}

export default Birthday3Intro;
