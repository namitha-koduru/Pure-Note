import React from 'react';

export function MemoryGallery({ config, onNext, onPrev, onPhotoClick }) {
  const title = config.galleryTitle || 'Some Moments I Never Want To Forget ♡';
  const subtitle = config.gallerySubtitle || 'Snapshots of real smiles, spontaneous trips, and pure happiness.';
  
  // Normalize photos input (array of strings or objects)
  const rawPhotos = Array.isArray(config.photos) ? config.photos : [];
  const photos = rawPhotos.map((p, i) => {
    if (typeof p === 'string') {
      return {
        url: p,
        caption: `Memory ${i + 1}`,
        date: '',
        rotation: (i % 2 === 0 ? -1 : 1) * ((i % 3) + 1)
      };
    }
    return {
      url: p.url || p.src || '',
      caption: p.caption || '',
      date: p.date || '',
      rotation: p.rotation !== undefined ? p.rotation : (i % 2 === 0 ? -1.5 : 1.5)
    };
  }).filter(p => Boolean(p.url));

  const rotations = [-2, 1.5, -1, 2.5, -1.8, 1.2];

  return (
    <section className="b3-section b3-gallery-section" aria-label="Photo memory gallery chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 05</span>
          <span className="badge-dot">•</span>
          <span>SCRAPBOOK</span>
        </div>
        <h2 className="b3-page-title font-serif">{title}</h2>
        <p className="b3-page-subtitle font-handwriting">{subtitle}</p>
      </div>

      {photos.length === 0 ? (
        <div className="b3-empty-state-card b3-paper-card text-center">
          <span className="empty-icon">📷</span>
          <h3 className="font-serif">This little space is waiting for memories</h3>
          <p className="font-handwriting">Add your favorite photos to see them displayed in this scrapbook gallery.</p>
        </div>
      ) : (
        <div className="b3-scrapbook-grid">
          {photos.map((item, idx) => {
            const rot = item.rotation !== undefined ? item.rotation : rotations[idx % rotations.length];
            const tapeType = (idx % 3);

            return (
              <figure
                key={idx}
                className="b3-polaroid-frame cursor-pointer"
                style={{
                  transform: `rotate(${rot}deg)`
                }}
                onClick={() => onPhotoClick && onPhotoClick(item.url, idx)}
                title="Click to view full photo"
              >
                {/* Washi Tape variations */}
                {tapeType === 0 && <div className="b3-washi-tape top-center-sm" />}
                {tapeType === 1 && <div className="b3-washi-tape top-left-sm" />}
                {tapeType === 2 && <div className="b3-washi-tape top-right-sm" />}

                <div className="b3-polaroid-img-box">
                  <img
                    src={item.url}
                    alt={item.caption || `Memory photo ${idx + 1}`}
                    className="b3-polaroid-img"
                    loading="lazy"
                  />
                  <div className="b3-polaroid-overlay">
                    <span>🔍 Enlarge</span>
                  </div>
                </div>

                <figcaption className="b3-polaroid-caption">
                  {item.caption && (
                    <p className="caption-text font-handwriting">
                      {item.caption}
                    </p>
                  )}
                  {item.date && (
                    <span className="caption-date font-handwriting">
                      ~ {item.date}
                    </span>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          Things I Love About You →
        </button>
      </div>
    </section>
  );
}

export default MemoryGallery;
