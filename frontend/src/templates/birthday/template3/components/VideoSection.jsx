import React, { useState, useRef, useEffect } from 'react';
import { uploadVideo } from '../../../../services/api.js';

export function VideoSection({ config, onNext, onPrev, onVideoUpdate, isEditable = false }) {
  const heading = config.videoHeading || "Okay... Words aren't enough for this one.";
  const subheading = config.videoSubheading || "So here's something from me, just for you.";
  const instruction = config.videoInstruction || "Take a breath, smile, and say whatever you want. ❤️";
  const cardTitle = config.videoCardTitle || "A Message From Me To You ❤️";
  const caption = config.videoCaption || "Press play when you're ready.";
  
  // Current active video URL from config
  const [videoUrl, setVideoUrl] = useState(config.videoUrl || '');

  useEffect(() => {
    if (config.videoUrl) {
      setVideoUrl(config.videoUrl);
    }
  }, [config.videoUrl]);

  // Recording State Machine: 'idle' | 'preparing' | 'recording' | 'review' | 'uploading'
  const [mode, setMode] = useState(videoUrl ? 'playback' : 'prompt');
  const [facingMode, setFacingMode] = useState('user'); // 'user' | 'environment'
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [previewBlobUrl, setPreviewBlobUrl] = useState('');

  // Refs for media stream & recording
  const videoLiveRef = useRef(null);
  const videoPreviewRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const timerIntervalRef = useRef(null);

  // Clean up media stream on unmount
  useEffect(() => {
    return () => {
      stopMediaStream();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (previewBlobUrl && previewBlobUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewBlobUrl);
      }
    };
  }, []);

  const stopMediaStream = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  // Start Camera Preview
  const startCamera = async (facing = facingMode) => {
    setErrorMessage('');
    stopMediaStream();

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Your browser does not support camera recording.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facing,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: true
      });

      mediaStreamRef.current = stream;
      setMode('preparing');

      // Attach stream to video element
      setTimeout(() => {
        if (videoLiveRef.current) {
          videoLiveRef.current.srcObject = stream;
          videoLiveRef.current.play().catch((err) => console.warn('Live play error:', err));
        }
      }, 100);
    } catch (err) {
      console.error('Camera access error:', err);
      let userFriendly = "Could not access camera or microphone. Please ensure permissions are granted in your browser settings. ❤️";
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        userFriendly = "Camera permission was denied. Please click the camera icon in your address bar to allow access, then try again. ❤️";
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        userFriendly = "No camera device was detected on your device. ❤️";
      }
      setErrorMessage(userFriendly);
      setMode('prompt');
    }
  };

  // Switch camera (front/back on mobile)
  const handleSwitchCamera = () => {
    const nextFacing = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(nextFacing);
    startCamera(nextFacing);
  };

  // Start Recording
  const handleStartRecording = () => {
    if (!mediaStreamRef.current) return;

    recordedChunksRef.current = [];
    setTimerSeconds(0);
    setErrorMessage('');

    try {
      // Pick best supported MIME type
      let mimeType = 'video/webm;codecs=vp9,opus';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm;codecs=vp8,opus';
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/mp4';
      }
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = '';
      }

      const recorder = mimeType
        ? new MediaRecorder(mediaStreamRef.current, { mimeType })
        : new MediaRecorder(mediaStreamRef.current);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const finalType = mimeType || 'video/webm';
        const blob = new Blob(recordedChunksRef.current, { type: finalType });
        setRecordedBlob(blob);
        const blobUrl = URL.createObjectURL(blob);
        setPreviewBlobUrl(blobUrl);
        setMode('review');
        stopMediaStream();
      };

      recorder.start(500); // 500ms time slice
      mediaRecorderRef.current = recorder;
      setMode('recording');

      // Start timer
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error('Recording start error:', err);
      setErrorMessage("Could not start recording on this device. Please try again or use another browser.");
    }
  };

  // Stop Recording
  const handleStopRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  // Cancel Recording Flow
  const handleCancelRecording = () => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    stopMediaStream();
    if (previewBlobUrl && previewBlobUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewBlobUrl);
    }
    setRecordedBlob(null);
    setPreviewBlobUrl('');
    setTimerSeconds(0);
    setMode(videoUrl ? 'playback' : 'prompt');
  };

  // Retake / Record Again
  const handleRecordAgain = () => {
    if (previewBlobUrl && previewBlobUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewBlobUrl);
    }
    setRecordedBlob(null);
    setPreviewBlobUrl('');
    startCamera(facingMode);
  };

  // Use Recorded Video -> Upload to Wishly Backend / Cloudinary
  const handleUseThisVideo = async () => {
    if (!recordedBlob) return;
    setMode('uploading');
    setErrorMessage('');

    try {
      const uploadRes = await uploadVideo(recordedBlob, 'birthday');
      const savedUrl = uploadRes?.video?.url || previewBlobUrl;

      setVideoUrl(savedUrl);
      if (onVideoUpdate) {
        onVideoUpdate(savedUrl);
      }
      setMode('playback');
    } catch (err) {
      console.warn('Backend video upload failed, using local blob fallback:', err);
      // Fallback to preview blob URL so creator can still test the complete experience
      const fallbackUrl = previewBlobUrl;
      setVideoUrl(fallbackUrl);
      if (onVideoUpdate) {
        onVideoUpdate(fallbackUrl);
      }
      setMode('playback');
    }
  };

  // File Upload Alternative (for users who prefer uploading an existing video file)
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMode('uploading');
    setErrorMessage('');

    try {
      const uploadRes = await uploadVideo(file, 'birthday');
      const savedUrl = uploadRes?.video?.url || URL.createObjectURL(file);
      setVideoUrl(savedUrl);
      if (onVideoUpdate) {
        onVideoUpdate(savedUrl);
      }
      setMode('playback');
    } catch (err) {
      console.warn('File upload fallback:', err);
      const localUrl = URL.createObjectURL(file);
      setVideoUrl(localUrl);
      if (onVideoUpdate) {
        onVideoUpdate(localUrl);
      }
      setMode('playback');
    }
  };

  // Format timer MM:SS
  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <section className="b3-section b3-video-section" aria-label="Self-recorded video message chapter">
      <div className="b3-section-header text-center">
        <div className="b3-chapter-badge">
          <span>CHAPTER 08</span>
          <span className="badge-dot">•</span>
          <span>VIDEO MESSAGE</span>
        </div>
        <h2 className="b3-page-title font-serif">{heading}</h2>
        <p className="b3-page-subtitle font-handwriting">{subheading}</p>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div className="b3-error-banner animate-fade-in" role="alert">
          <span>⚠️ {errorMessage}</span>
          <button
            type="button"
            className="btn-link-sm"
            onClick={() => setErrorMessage('')}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 1. Playback Mode (When video exists or is set) */}
      {mode === 'playback' && (
        <div className="b3-video-container">
          <div className="b3-paper-card b3-video-card">
            <div className="b3-washi-tape top-center" />

            <div className="b3-video-card-header text-center">
              <span className="video-card-sparkle">🎥</span>
              <h3 className="b3-video-card-title font-serif">{cardTitle}</h3>
              <p className="b3-video-caption font-handwriting">{caption}</p>
            </div>

            <div className="b3-player-wrapper">
              {videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="b3-video-player"
                  aria-label="Personal birthday video message"
                />
              ) : (
                <div className="b3-video-demo-card">
                  <div className="demo-player-graphic">
                    <span className="demo-play-icon">▶</span>
                    <p className="font-handwriting">A special heartfelt video message is waiting here</p>
                  </div>
                </div>
              )}
            </div>

            {/* Re-record button for creator / customization */}
            <div className="b3-video-footer-actions">
              <button
                type="button"
                className="b3-text-btn font-handwriting"
                onClick={() => startCamera()}
              >
                📹 Record a new message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Prompt Mode (No video yet or creator choosing to record) */}
      {mode === 'prompt' && (
        <div className="b3-video-prompt-card b3-paper-card text-center">
          <div className="b3-washi-tape top-center" />
          
          <span className="prompt-cam-icon">📹</span>
          <h3 className="font-serif">Record Your Birthday Video</h3>
          <p className="b3-prompt-instruction font-handwriting">
            {instruction}
          </p>

          <div className="b3-prompt-actions">
            <button
              type="button"
              className="b3-primary-btn b3-record-start-btn pulse-glow"
              onClick={() => startCamera()}
            >
              <span>🔴 Open Camera & Record</span>
            </button>

            <div className="b3-upload-or-divider">
              <span>or upload a video</span>
            </div>

            <label className="b3-secondary-btn cursor-pointer b3-file-upload-label">
              <span>📁 Choose Video File</span>
              <input
                type="file"
                accept="video/*"
                className="hidden-file-input"
                onChange={handleFileUpload}
              />
            </label>
          </div>
        </div>
      )}

      {/* 3. Preparing & Recording Camera Stream Mode */}
      {(mode === 'preparing' || mode === 'recording') && (
        <div className="b3-recording-container">
          <div className="b3-camera-view-card b3-paper-card">
            <div className="b3-washi-tape top-center-sm" />

            {/* Video Viewfinder */}
            <div className="b3-viewfinder">
              <video
                ref={videoLiveRef}
                autoPlay
                muted
                playsInline
                className="b3-live-video"
              />

              {/* Live Overlay Timer */}
              {mode === 'recording' && (
                <div className="b3-recording-indicator animate-pulse">
                  <span className="rec-dot" />
                  <span className="rec-text">RECORDING</span>
                  <span className="rec-timer font-mono">{formatTimer(timerSeconds)}</span>
                </div>
              )}

              {mode === 'preparing' && (
                <div className="b3-camera-hint-overlay font-handwriting">
                  Ready when you are... ✨
                </div>
              )}
            </div>

            {/* Camera Controls */}
            <div className="b3-camera-controls">
              {mode === 'preparing' && (
                <>
                  <button
                    type="button"
                    className="b3-primary-btn b3-start-record-btn"
                    onClick={handleStartRecording}
                  >
                    <span>🔴 Start Recording</span>
                  </button>

                  <button
                    type="button"
                    className="b3-secondary-btn"
                    onClick={handleSwitchCamera}
                    title="Switch front/back camera"
                  >
                    🔄 Switch Camera
                  </button>

                  <button
                    type="button"
                    className="b3-cancel-btn"
                    onClick={handleCancelRecording}
                  >
                    Cancel
                  </button>
                </>
              )}

              {mode === 'recording' && (
                <button
                  type="button"
                  className="b3-stop-record-btn pulse-glow"
                  onClick={handleStopRecording}
                >
                  <span>⏹ Stop Recording ({formatTimer(timerSeconds)})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. Review / Preview Mode */}
      {mode === 'review' && (
        <div className="b3-review-container">
          <div className="b3-paper-card b3-review-card">
            <div className="b3-washi-tape top-center-sm" />

            <h3 className="b3-review-title font-serif text-center">Preview Your Recording</h3>
            
            <div className="b3-preview-player-wrapper">
              <video
                ref={videoPreviewRef}
                src={previewBlobUrl}
                controls
                playsInline
                className="b3-preview-video"
              />
            </div>

            <div className="b3-review-actions">
              <button
                type="button"
                className="b3-primary-btn b3-use-video-btn pulse-glow"
                onClick={handleUseThisVideo}
              >
                <span>✓ Use This Video</span>
              </button>

              <button
                type="button"
                className="b3-secondary-btn"
                onClick={handleRecordAgain}
              >
                🔄 Record Again
              </button>

              <button
                type="button"
                className="b3-cancel-btn"
                onClick={handleCancelRecording}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Uploading State */}
      {mode === 'uploading' && (
        <div className="b3-uploading-card b3-paper-card text-center animate-fade-in">
          <div className="b3-upload-spinner" />
          <h3 className="font-serif">Saving Your Video Message...</h3>
          <p className="font-handwriting">Uploading your special memory to Wishly ✨</p>
        </div>
      )}

      <div className="b3-bottom-actions">
        <button type="button" className="b3-secondary-btn" onClick={onPrev}>
          ← Back
        </button>
        <button type="button" className="b3-primary-btn" onClick={onNext}>
          More Memories →
        </button>
      </div>
    </section>
  );
}

export default VideoSection;
