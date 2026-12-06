import React from 'react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <main className="flex flex-1 items-center justify-center py-16 md:py-24">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-8 md:p-16 shadow-sm">
            <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Error 404 · Unsealed Address</span>
            <h1 className="mt-3 font-headline text-2xl sm:text-3xl md:text-4xl text-light-on-surface font-semibold text-balance">This note could not be found.</h1>
            <p className="mx-auto mt-4 max-w-prose text-sm sm:text-base text-light-on-surface-variant leading-relaxed text-pretty">
              The keepsake link may have a typo or has been retired by its sender. Return home or browse our stationery gallery to craft a new note.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3.5 text-light-on-primary font-bold text-sm transition-colors hover:bg-light-primary-container shadow-sm"
              >
                <span>Return Home</span>
              </Link>
              <Link
                to="/templates"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-8 py-3.5 text-light-primary font-bold text-sm transition-colors hover:bg-light-surface-variant shadow-sm"
              >
                <span>Browse Templates</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default NotFound;
