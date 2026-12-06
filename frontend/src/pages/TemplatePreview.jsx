import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getTemplateById } from '../templates/templateRegistry.js';
import { getOccasionById } from '../data/occasions.js';
import TemplateNotFound from '../components/TemplateNotFound.jsx';

export function TemplatePreview() {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const template = getTemplateById(templateId);
  const [deviceMode, setDeviceMode] = useState('desktop');

  if (!template) {
    return (
      <TemplateNotFound
        title="We couldn't find this template to preview."
        description={`The template "${templateId || 'unknown'}" does not exist or may have been updated.`}
        suggestedAction={{ to: "/templates", label: "Explore All Templates ✨" }}
      />
    );
  }

  const occasion = getOccasionById(template.occasion);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      {/* Contextual Preview Bar */}
      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link to="/templates" className="inline-flex items-center gap-1 font-bold text-sm text-light-primary hover:underline">
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              <span>Back to Gallery</span>
            </Link>
            <span className="hidden sm:inline text-light-outline-variant" aria-hidden="true">|</span>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-xs text-light-secondary font-label">Template Preview · {occasion?.name || 'Stationery'}</span>
              <h1 className="font-headline text-lg text-light-on-surface font-semibold">{template.name}</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest p-1">
              <button
                type="button"
                onClick={() => setDeviceMode('desktop')}
                className={`rounded-full px-4 py-1.5 font-bold text-xs transition-colors ${deviceMode === 'desktop' ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-primary'}`}
              >
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setDeviceMode('mobile')}
                className={`rounded-full px-4 py-1.5 font-bold text-xs transition-colors ${deviceMode === 'mobile' ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-primary'}`}
              >
                Mobile
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate(`/customize/${template.id}`)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-2.5 text-light-on-primary font-bold text-sm transition-colors hover:bg-light-primary-container shadow-sm"
            >
              <span>Customize Note</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Preview Stage */}
      <main className="flex-1 py-12 md:py-16">
        <div className={`mx-auto px-4 transition-all duration-300 ${deviceMode === 'mobile' ? 'max-w-md' : 'max-w-6xl'}`}>
          <div className="overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface shadow-md">
            <div className="bg-light-surface-container border-b border-light-outline-variant px-4 py-2 flex items-center justify-between text-xs text-light-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400"></span>
                <span className="h-3 w-3 rounded-full bg-amber-400"></span>
                <span className="h-3 w-3 rounded-full bg-green-400"></span>
              </div>
              <span className="font-mono text-xs">purenote.app/preview/{template.id}</span>
              <span className="inline-flex items-center gap-1 font-bold text-success">● LIVE</span>
            </div>

            <div className="p-4 sm:p-8 bg-light-surface">
              {React.createElement(template.component, {
                data: template.defaultData
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default TemplatePreview;
