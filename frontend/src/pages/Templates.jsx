import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TEMPLATES } from '../templates/templateRegistry.js';

export function Templates() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = TEMPLATES.filter((tpl) => {
    const matchesOccasion = activeFilter === 'all' || tpl.occasion === activeFilter;
    const matchesSearch =
      tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tpl.occasion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesOccasion && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <main className="flex-1">
        {/* Catalog Header & Search */}
        <section className="border-b border-light-outline-variant bg-light-surface-container-low py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">38 Handcrafted Designs</span>
                <h1 className="mt-2 font-headline text-3xl sm:text-4xl md:text-5xl text-light-on-surface font-semibold">Stationery & Invitation Gallery</h1>
                <p className="mt-3 text-base md:text-lg text-light-on-surface-variant leading-relaxed">
                  Browse our complete archive of wax-sealed letters, milestone keepsakes, and interactive invitations.
                </p>
              </div>

              <div className="w-full lg:max-w-sm">
                <label className="flex flex-col gap-1.5">
                  <span className="font-bold text-xs text-light-on-surface font-label">Search catalog</span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined pointer-events-none absolute left-3 text-lg text-light-on-surface-variant">search</span>
                    <input
                      type="search"
                      placeholder="Search wedding, floral, farewell..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest py-3 pl-10 pr-4 text-sm text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-6">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: `All (${TEMPLATES.length})` },
                  { id: 'wedding', label: 'Wedding' },
                  { id: 'birthday', label: 'Birthday' },
                  { id: 'anniversary', label: 'Anniversary' },
                  { id: 'party', label: 'Party' },
                  { id: 'graduation', label: 'Graduation' },
                  { id: 'farewell', label: 'Farewell' },
                  { id: 'valentines', label: "Valentine's" },
                  { id: 'congratulations', label: 'Congratulations' },
                  { id: 'just-because', label: 'Just Because' }
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setActiveFilter(chip.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-5 py-2.5 font-bold text-xs transition-colors capitalize ${
                      activeFilter === chip.id
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:bg-light-surface-variant hover:text-light-primary'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <span className="text-xs text-light-on-surface-variant tabular-nums">Showing {filteredTemplates.length} templates</span>
            </div>
          </div>
        </section>

        {/* Template Grid */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
                {filteredTemplates.map((template) => {
                  const samplePhoto = template.defaultData?.photos?.[0] || 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80';
                  return (
                    <article
                      key={template.id}
                      className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                    >
                      <div>
                        <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                          <img src={samplePhoto} alt={template.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="p-6 pb-3">
                          <header className="mb-1 flex flex-col gap-1">
                            <span className="font-bold text-xs text-light-secondary font-label uppercase tracking-wider">{template.occasion}</span>
                            <h2 className="font-headline text-lg text-light-on-surface font-semibold">{template.name}</h2>
                          </header>
                          <p className="text-xs text-light-on-surface-variant leading-relaxed">{template.description}</p>
                        </div>
                      </div>
                      <footer className="flex items-center justify-between gap-2 border-t border-light-outline-variant px-6 py-4">
                        <Link to={`/templates/${template.id}/preview`} className="font-bold text-sm text-light-primary hover:underline">Preview</Link>
                        <Link to={`/customize/${template.id}`} className="inline-flex items-center gap-1 rounded-full bg-light-primary px-4 py-2 font-bold text-xs text-light-on-primary hover:bg-light-primary-container">Customize</Link>
                      </footer>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 text-center">
                <h3 className="font-headline text-2xl text-light-on-surface font-semibold mb-2">No templates found</h3>
                <p className="text-sm text-light-on-surface-variant mb-6">Try searching for a different keyword or selecting another occasion category.</p>
                <button
                  type="button"
                  onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
                  className="rounded-full bg-light-primary px-8 py-3 text-light-on-primary font-bold text-sm shadow-sm"
                >
                  View All Templates ✨
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Templates;
