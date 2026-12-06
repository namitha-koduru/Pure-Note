import React, { useState, useEffect, useRef, useMemo } from 'react';
import defaultBirthday3Config from './defaultConfig.js';
import Birthday3Intro from './components/Birthday3Intro.jsx';
import Birthday3Message from './components/Birthday3Message.jsx';
import MemoryQuestion from './components/MemoryQuestion.jsx';
import MemoryTimeline from './components/MemoryTimeline.jsx';
import MemoryGallery from './components/MemoryGallery.jsx';
import LoveCards from './components/LoveCards.jsx';
import BirthdayLetter from './components/BirthdayLetter.jsx';
import VideoSection from './components/VideoSection.jsx';
import MoreMemories from './components/MoreMemories.jsx';
import FinalBirthdayMessage from './components/FinalBirthdayMessage.jsx';
import JourneyNavigation from './components/JourneyNavigation.jsx';
import PhotoLightbox from '../../../components/PhotoLightbox.jsx';
import './BirthdayTemplate3.css';

const CHAPTERS = [
  Birthday3Intro,
  Birthday3Message,
  MemoryQuestion,
  MemoryTimeline,
  MemoryGallery,
  LoveCards,
  BirthdayLetter,
  VideoSection,
  MoreMemories,
  FinalBirthdayMessage
];

/**
 * Normalizes incoming data from Customizer or Generated Wish view
 */
function normalizeData(data = {}) {
  const merged = {
    ...defaultBirthday3Config,
    ...(data.customData || {}),
    ...data
  };

  // Recipient name
  if (data.recipientName && data.recipientName.trim()) {
    merged.recipientName = data.recipientName.trim();
  }

  // Sender name
  if (data.senderName && data.senderName.trim()) {
    merged.senderName = data.senderName.trim();
  }

  // Message
  if (data.message && data.message.trim()) {
    merged.mainMessage = data.message.trim();
    merged.message = data.message.trim();
  }

  // Video URL
  if (data.videoUrl || data.customData?.videoUrl) {
    merged.videoUrl = data.videoUrl || data.customData?.videoUrl;
  }

  // Photos handling
  if (Array.isArray(data.photos) && data.photos.length > 0) {
    merged.photos = data.photos.map((p, i) => {
      if (typeof p === 'string') {
        return {
          url: p,
          caption: defaultBirthday3Config.photos[i % defaultBirthday3Config.photos.length]?.caption || `Memory ${i + 1}`,
          date: '',
          rotation: (i % 2 === 0 ? -1.5 : 1.5)
        };
      }
      return {
        url: p.url || p.src || '',
        caption: p.caption || '',
        date: p.date || '',
        rotation: p.rotation !== undefined ? p.rotation : (i % 2 === 0 ? -1.5 : 1.5)
      };
    }).filter(p => Boolean(p.url));
  }

  // Reasons handling
  if (Array.isArray(data.reasons) && data.reasons.length > 0) {
    merged.reasons = data.reasons;
  }

  // Timeline handling
  if (Array.isArray(data.timeline) && data.timeline.length > 0) {
    merged.timeline = data.timeline;
  }

  // Remember cards
  if (Array.isArray(data.customData?.rememberCards)) {
    merged.rememberCards = data.customData.rememberCards;
  }

  // More memories
  if (Array.isArray(data.customData?.moreMemories)) {
    merged.moreMemories = data.customData.moreMemories;
  }

  return merged;
}

export function BirthdayTemplate3({ data = {} }) {
  const config = useMemo(() => normalizeData(data), [data]);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState('forward'); // 'forward' | 'backward'
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Lightbox state for image clicks
  const [lightboxState, setLightboxState] = useState({ isOpen: false, index: 0, photos: [] });

  // Touch swipe handling
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);

  const totalChapters = CHAPTERS.length;

  const goToChapter = (index) => {
    if (index < 0 || index >= totalChapters || index === currentChapter) return;
    setTransitionDirection(index > currentChapter ? 'forward' : 'backward');
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentChapter(index);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 250);
  };

  const handleNext = () => {
    if (currentChapter < totalChapters - 1) {
      goToChapter(currentChapter + 1);
    }
  };

  const handlePrev = () => {
    if (currentChapter > 0) {
      goToChapter(currentChapter - 1);
    }
  };

  const handleRestart = () => {
    goToChapter(0);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Avoid capturing arrows when user is focused inside input/textarea
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentChapter]);

  // Touch Swipe handlers
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    // Detect horizontal swipe (at least 60px horizontal, with more horizontal than vertical movement)
    if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) {
        handleNext(); // Swiped left -> Next
      } else {
        handlePrev(); // Swiped right -> Prev
      }
    }
  };

  // Handle Photo Enlarge / Lightbox
  const handlePhotoClick = (photoUrl, photoIndex = 0) => {
    const galleryPhotos = (config.photos || []).map(p => ({
      url: typeof p === 'string' ? p : p.url,
      caption: typeof p === 'string' ? '' : (p.caption || '')
    }));

    // If clicked photo is not in gallery, prepend it
    let foundIdx = galleryPhotos.findIndex(p => p.url === photoUrl);
    if (foundIdx === -1) {
      galleryPhotos.unshift({ url: photoUrl, caption: 'Memory Photo' });
      foundIdx = 0;
    }

    setLightboxState({
      isOpen: true,
      index: foundIdx,
      photos: galleryPhotos
    });
  };

  // Current Active Component
  const CurrentChapterComponent = CHAPTERS[currentChapter] || CHAPTERS[0];

  return (
    <div
      className="b3-template-root"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Photo Lightbox */}
      {lightboxState.isOpen && (
        <PhotoLightbox
          photos={lightboxState.photos}
          currentIndex={lightboxState.index}
          onClose={() => setLightboxState({ isOpen: false, index: 0, photos: [] })}
          onIndexChange={(idx) => setLightboxState(prev => ({ ...prev, index: idx }))}
        />
      )}

      {/* Main Chapter Presentation Canvas */}
      <main
        className={`b3-chapter-canvas ${isTransitioning ? `transitioning-${transitionDirection}` : 'transition-active'}`}
      >
        <CurrentChapterComponent
          config={config}
          onNext={handleNext}
          onPrev={handlePrev}
          onRestart={handleRestart}
          onPhotoClick={handlePhotoClick}
          onVideoUpdate={(newUrl) => {
            config.videoUrl = newUrl;
          }}
        />
      </main>

      {/* Global Bottom Chapter Journey Navigation */}
      <JourneyNavigation
        currentChapter={currentChapter}
        totalChapters={totalChapters}
        onGoToChapter={goToChapter}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
}

export const PhotoStoryTemplate = BirthdayTemplate3;
export const ALittleJourneyTemplate = BirthdayTemplate3;
export default BirthdayTemplate3;
