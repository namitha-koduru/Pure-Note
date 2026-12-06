import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTemplateById } from '../templates/templateRegistry.js';
import { getWish } from '../services/api.js';
import LoadingScreen from '../components/LoadingScreen.jsx';

export function GeneratedWish() {
  const { projectId } = useParams();
  const [wish, setWish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorType, setErrorType] = useState(null);
  const [isBrokenSeal, setIsBrokenSeal] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState(null);

  useEffect(() => {
    const fetchWish = async () => {
      setLoading(true);
      try {
        const response = await getWish(projectId);
        if (response?.wish) {
          setWish(response.wish);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.warn('API error, checking localStorage:', err);
      }

      try {
        const local = localStorage.getItem(`wishly_project_${projectId}`);
        if (local) {
          setWish(JSON.parse(local));
          setLoading(false);
          return;
        }
      } catch (e) {}

      setErrorType('not-found');
      setLoading(false);
    };

    if (projectId) {
      fetchWish();
    }
  }, [projectId]);

  if (loading) {
    return <LoadingScreen title="Unsealing note..." subtitle="Preparing your keepsake experience ✨" />;
  }

  if (errorType || !wish) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-light-surface text-light-on-surface font-body p-4 text-center">
        <h1 className="font-headline text-3xl font-semibold mb-2">Note Not Found</h1>
        <p className="text-sm text-light-on-surface-variant mb-6">This keepsake link may have expired or been removed.</p>
        <Link to="/" className="rounded-full bg-light-primary px-8 py-3 text-light-on-primary font-bold text-sm shadow-sm">
          Return Home
        </Link>
      </div>
    );
  }

  const template = getTemplateById(wish.templateId);
  const recipientName = wish.recipientName || 'Clara & Julian';
  const senderName = wish.senderName || 'Elena & Marcus';
  const message = wish.message || 'Counting down the days until we raise a glass together...';
  const photos = Array.isArray(wish.photos) ? wish.photos : ['https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80'];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-surface-variant selection:text-light-primary">
      <main className="flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">

          {/* Stage 1: Wax-Sealed Envelope Arrival */}
          {!isBrokenSeal ? (
            <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-8 md:p-16 text-center shadow-sm">
              <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">A Private Keepsake For</span>
              <h1 className="mt-2 font-headline text-3xl md:text-5xl text-light-on-surface font-semibold">{recipientName}</h1>
              <p className="mt-2 text-sm text-light-on-surface-variant">Sent with warmth by {senderName}</p>

              <div className="my-10">
                <img
                  src="/hero-stationery.png"
                  alt="Sealed Pure Note cream envelope with wax seal"
                  className="mx-auto w-full max-w-md object-contain rounded-xl shadow-sm"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsBrokenSeal(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3.5 text-light-on-primary font-bold text-sm transition-colors hover:bg-light-primary-container shadow-sm"
              >
                <span className="material-symbols-outlined text-lg">drafts</span>
                <span>Break the Wax Seal</span>
              </button>
            </section>
          ) : (
            /* Stage 2: Unfolded Letter, Memories & RSVP */
            <section className="flex flex-col gap-12">
              <article className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-8 md:p-16 text-center shadow-sm">
                <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Keepsake Letter</span>
                <h2 className="mt-2 font-headline text-2xl md:text-4xl text-light-on-surface font-semibold">Dearest {recipientName},</h2>
                <p className="mx-auto mt-6 max-w-prose text-base md:text-lg text-light-on-surface-variant leading-relaxed text-pretty">
                  {message}
                </p>
                <p className="mt-8 font-headline italic text-xl text-light-primary font-semibold">
                  With all our love, {senderName}
                </p>

                <div className="mt-10 grid grid-cols-1 gap-6 border-t border-light-outline-variant pt-8 sm:grid-cols-3">
                  <div>
                    <span className="font-bold text-xs text-light-secondary font-label">Occasion</span>
                    <p className="mt-1 font-headline text-lg text-light-on-surface font-semibold capitalize">{wish.occasion}</p>
                  </div>
                  <div>
                    <span className="font-bold text-xs text-light-secondary font-label">Keepsake</span>
                    <p className="mt-1 font-headline text-lg text-light-on-surface font-semibold">Pure Note</p>
                  </div>
                  <div>
                    <span className="font-bold text-xs text-light-secondary font-label">Status</span>
                    <p className="mt-1 font-headline text-lg text-light-on-surface font-semibold">Delivered</p>
                  </div>
                </div>
              </article>

              {/* Photo Memories */}
              {photos.length > 0 && (
                <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-8">
                  <h3 className="mb-6 text-center font-headline text-2xl text-light-on-surface font-semibold">Shared Memories</h3>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {photos.map((photoUrl, idx) => (
                      <figure key={idx} className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-2 shadow-sm">
                        <img src={typeof photoUrl === 'string' ? photoUrl : photoUrl.url} alt={`Memory ${idx + 1}`} className="aspect-[4/3] w-full rounded-lg object-cover" />
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive RSVP Card */}
              <div className="rounded-2xl border border-light-outline-variant bg-light-surface-variant p-8 md:p-12 text-center shadow-sm">
                <h3 className="font-headline text-2xl text-light-on-surface font-semibold">Kindly Reply</h3>
                <p className="mt-2 text-sm text-light-on-surface-variant">Let us know if you will be joining the celebration.</p>
                
                {!rsvpStatus ? (
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setRsvpStatus('Joyfully Accepts')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3 text-light-on-primary font-bold text-sm transition-colors hover:bg-light-primary-container shadow-sm"
                    >
                      <span>Joyfully Accepts</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRsvpStatus('Regretfully Declines')}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-8 py-3 text-light-primary font-bold text-sm transition-colors hover:bg-light-surface-container-low shadow-sm"
                    >
                      <span>Regretfully Declines</span>
                    </button>
                  </div>
                ) : (
                  <div className="mt-6 p-4 rounded-xl bg-light-surface text-light-primary font-bold text-sm">
                    Thank you — your RSVP ("{rsvpStatus}") has been recorded.
                  </div>
                )}
              </div>
            </section>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface py-6 text-center">
        <p className="text-xs text-light-on-surface-variant">
          Crafted with <Link to="/" className="font-bold text-light-primary hover:underline">Pure Note</Link> · Every feeling deserves a beautiful note.
        </p>
      </footer>
    </div>
  );
}

export default GeneratedWish;
