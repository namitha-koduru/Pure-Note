import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOccasionById, OCCASIONS } from '../data/occasions.js';
import { getTemplatesByOccasion } from '../templates/templateRegistry.js';
import AnniversaryPage from './AnniversaryPage.jsx';
import TemplateNotFound from '../components/TemplateNotFound.jsx';

export function OccasionTemplates() {
  const { occasion: occasionId } = useParams();
  const occasion = getOccasionById(occasionId);

  // Dedicated bespoke luxury experience for Anniversary
  if (occasionId === 'anniversary') {
    return <AnniversaryPage />;
  }

  if (occasionId && !occasion) {
    return (
      <TemplateNotFound
        title="We couldn't find this occasion category."
        description={`The occasion "${occasionId}" is not part of our collection. Browse all designs across birthdays, weddings, celebrations, and more.`}
        suggestedAction={{ to: "/templates", label: "View All Templates ✨" }}
      />
    );
  }

  const templates = getTemplatesByOccasion(occasionId);
  const heroImage = templates[0]?.defaultData?.photos?.[0] || 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <main className="flex-1">
        {/* Occasion Editorial Banner */}
        <section className="border-b border-light-outline-variant bg-light-surface-variant py-12 md:py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-bold text-xs text-light-on-surface-variant font-label">
              <Link to="/templates" className="hover:text-light-primary">Templates</Link>
              <span aria-hidden="true">/</span>
              <span className="text-light-primary">{occasion ? occasion.name : occasionId}</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">
                  Occasion Collection · {templates.length} Suites
                </span>
                <h1 className="mt-2 font-headline text-3xl sm:text-4xl md:text-5xl text-light-on-surface font-semibold text-balance">
                  {occasion ? `${occasion.name} Invitations & Suites` : 'Occasion Collection'}
                </h1>
                <p className="mt-3 max-w-prose text-base md:text-lg text-light-on-surface-variant text-pretty leading-relaxed">
                  {occasion?.description || 'Heirloom digital suites crafted for ceremonies, itineraries, and effortless guest RSVPs.'}
                </p>

                {/* Switch Occasion Category */}
                <div className="mt-8 flex flex-wrap items-center gap-2">
                  <Link
                    to="/templates"
                    className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2 font-bold text-xs text-light-on-surface-variant hover:border-light-primary hover:text-light-primary"
                  >
                    All
                  </Link>
                  {OCCASIONS.map((occ) => (
                    <Link
                      key={occ.id}
                      to={`/templates/${occ.id}`}
                      className={`inline-flex items-center rounded-full px-5 py-2 font-bold text-xs transition-colors ${
                        occasionId === occ.id
                          ? 'bg-light-primary text-light-on-primary'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                      }`}
                    >
                      {occ.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-sm">
                  <img src={heroImage} alt={occasion?.name} className="aspect-[4/3] w-full rounded-lg object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Suites Grid */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
              {templates.map((tpl) => {
                const photo = tpl.defaultData?.photos?.[0] || heroImage;
                return (
                  <article
                    key={tpl.id}
                    className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                        <img src={photo} alt={tpl.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="p-6 pb-3">
                        <header className="mb-1 flex flex-col gap-1">
                          <span className="font-bold text-xs text-light-secondary font-label uppercase tracking-wider">{tpl.badge || 'Signature Suite'}</span>
                          <h2 className="font-headline text-lg text-light-on-surface font-semibold">{tpl.name}</h2>
                        </header>
                        <p className="text-xs text-light-on-surface-variant leading-relaxed">{tpl.description}</p>
                      </div>
                    </div>
                    <footer className="flex items-center justify-between gap-2 border-t border-light-outline-variant px-6 py-4">
                      <Link to={`/templates/${tpl.id}/preview`} className="font-bold text-sm text-light-primary hover:underline">Preview</Link>
                      <Link to={`/customize/${tpl.id}`} className="inline-flex items-center gap-1 rounded-full bg-light-primary px-4 py-2 font-bold text-xs text-light-on-primary hover:bg-light-primary-container">Customize</Link>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default OccasionTemplates;
