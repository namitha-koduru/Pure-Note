import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const INVITATION_COLLECTIONS = [
  {
    id: 'pressed-ivory-gold',
    occasion: 'wedding',
    title: 'Pressed Ivory & Gold',
    category: 'Wedding',
    desc: 'Botanical wax-seal reveal with ceremony timeline, dress code, and RSVP.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'blush-velvet-milestone',
    occasion: 'birthday',
    title: 'Blush Velvet Milestone',
    category: 'Birthday',
    desc: 'Warm foil border, candle wish micro-interaction, and Polaroid photo stack.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'burgundy-rose-letter',
    occasion: 'anniversary',
    title: 'Burgundy Rose Letter',
    category: 'Anniversary',
    desc: 'Chaptered love letter with shared milestone dates and memory captions.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'garden-soiree',
    occasion: 'party',
    title: 'Garden Soirée',
    category: 'Party',
    desc: 'Evening menu card, venue directions, attire notes, and instant guest RSVP.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80'
  }
];

export function Home() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [recipient, setRecipient] = useState('Elena Vance');
  const [occasionTitle, setOccasionTitle] = useState('Happy 30th Birthday');
  const [message, setMessage] = useState('Thank you for filling every ordinary afternoon with laughter, warm coffee, and quiet kindness. Here is to a decade of new adventures together.');
  const [sender, setSender] = useState('With love, Marcus');
  const [isSealed, setIsSealed] = useState(false);

  const filteredCollections = activeFilter === 'all'
    ? INVITATION_COLLECTIONS
    : INVITATION_COLLECTIONS.filter(c => c.occasion === activeFilter);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <main className="flex-1">

        {/* 1. Editorial Hero Section */}
        <section className="border-b border-light-outline-variant bg-light-surface py-12 md:py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-12">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Bespoke Digital Stationery</span>
              <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-light-on-surface text-balance font-semibold leading-tight">
                Every feeling deserves a beautiful note.
              </h1>
              <p className="max-w-prose text-base md:text-lg text-light-on-surface-variant text-pretty leading-relaxed">
                Craft interactive keepsakes with archival paper textures, personal photographs, and wax-sealed envelopes—shared as a private web experience your loved ones will treasure.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#personalize-preview"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3.5 text-light-on-primary font-bold text-sm transition-colors hover:bg-light-primary-container shadow-sm"
                >
                  <span className="material-symbols-outlined text-lg">auto_awesome</span>
                  <span>Start Personalizing</span>
                </a>
                <Link
                  to="/templates"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-8 py-3.5 text-light-primary font-bold text-sm transition-colors hover:bg-light-surface-variant shadow-sm"
                >
                  <span>Explore 35+ Templates</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-6 sm:p-8 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
                  <span className="font-mono text-xs text-light-on-surface-variant">purenote.app/w/clara-and-julian</span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-light-surface-variant px-3 py-1 font-bold text-xs text-light-primary">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    <span>Wax-Sealed Keepsake</span>
                  </span>
                </div>
                <div className="overflow-hidden rounded-xl bg-light-surface-container-lowest p-4 shadow-inner">
                  <img
                    src="/hero-stationery.png"
                    alt="Pure Note wax-sealed envelope keepsake"
                    className="mx-auto w-full max-w-md object-contain rounded-lg"
                  />
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-4">
                  <p className="font-headline text-lg text-light-on-surface font-semibold">For Clara & Julian — Autumn in Tuscany</p>
                  <Link
                    to="/w/clara-and-julian"
                    className="inline-flex items-center gap-1 font-bold text-sm text-light-primary hover:underline"
                  >
                    <span>Try Live Preview</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Occasion Categories */}
        <section id="occasions" className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Milestones & Celebrations</span>
                <h2 className="mt-2 font-headline text-2xl sm:text-3xl md:text-4xl text-light-on-surface font-semibold">Browse by Occasion</h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                Each collection is thoughtfully paced for the moment—from formal wedding suites to intimate birthday letters.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 items-stretch">
              {[
                { name: 'Wedding', count: '12 suites', slug: 'wedding' },
                { name: 'Birthday', count: '9 keepsakes', slug: 'birthday' },
                { name: 'Anniversary', count: '8 letters', slug: 'anniversary' },
                { name: 'Party', count: '5 invites', slug: 'party' },
                { name: 'Get-Together', count: '4 gatherings', slug: 'get-together' }
              ].map((occ) => (
                <Link
                  key={occ.slug}
                  to={`/templates/${occ.slug}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6 transition-all duration-200 hover:border-light-primary hover:bg-light-surface-container-lowest hover:shadow-sm"
                >
                  <div>
                    <h3 className="font-headline text-lg text-light-on-surface group-hover:text-light-primary font-semibold">{occ.name}</h3>
                    <p className="text-xs text-light-on-surface-variant mt-0.5">{occ.count}</p>
                  </div>
                  <span className="material-symbols-outlined text-light-primary transition-transform duration-200 group-hover:translate-x-1">arrow_forward</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Curated Invitation Collections */}
        <section id="collections" className="border-y border-light-outline-variant bg-light-surface-container-low py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Curated Gallery</span>
                <h2 className="mt-2 font-headline text-2xl sm:text-3xl md:text-4xl text-light-on-surface font-semibold">
                  Signature Invitation Collections
                </h2>
              </div>

              {/* Occasion Filter Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {['all', 'wedding', 'birthday', 'anniversary', 'party'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={`inline-flex items-center gap-1 rounded-full px-5 py-2.5 font-bold text-xs transition-colors capitalize ${
                      activeFilter === cat
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                    }`}
                  >
                    {cat === 'all' ? 'All Collections' : cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
              {filteredCollections.map((item) => (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="p-6 pb-3">
                      <header className="mb-1 flex flex-col gap-1">
                        <span className="font-bold text-xs text-light-secondary font-label uppercase tracking-wider">{item.category}</span>
                        <h3 className="font-headline text-lg text-light-on-surface font-semibold">{item.title}</h3>
                      </header>
                      <p className="text-xs text-light-on-surface-variant leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <footer className="flex items-center justify-between gap-2 border-t border-light-outline-variant px-6 py-4">
                    <Link to={`/templates/${item.id}/preview`} className="font-bold text-sm text-light-primary hover:underline">Preview</Link>
                    <Link to={`/customize/${item.id}`} className="inline-flex items-center gap-1 rounded-full bg-light-primary px-4 py-2 font-bold text-xs text-light-on-primary hover:bg-light-primary-container">Customize</Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Personalization Preview */}
        <section id="personalize-preview" className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Live Studio Teaser</span>
              <h2 className="mt-2 font-headline text-2xl sm:text-3xl md:text-4xl text-light-on-surface font-semibold">
                Personalize a Note in Real Time
              </h2>
              <p className="mt-3 text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                Edit the recipient, message, and paper finish below to preview how your keepsake unfolds for the person receiving it.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
              {/* Left: Controls */}
              <div className="flex flex-col justify-between gap-6 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-6 sm:p-8 lg:col-span-5 shadow-sm">
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-bold text-xs text-light-on-surface font-label">Recipient name</span>
                    <input
                      type="text"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 text-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-bold text-xs text-light-on-surface font-label">Occasion title</span>
                    <input
                      type="text"
                      value={occasionTitle}
                      onChange={(e) => setOccasionTitle(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 text-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-bold text-xs text-light-on-surface font-label">Your heartfelt note</span>
                    <textarea
                      rows="4"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 text-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-bold text-xs text-light-on-surface font-label">Signed by</span>
                    <input
                      type="text"
                      value={sender}
                      onChange={(e) => setSender(e.target.value)}
                      className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 text-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-6">
                  <button
                    type="button"
                    onClick={() => setIsSealed(!isSealed)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-6 py-3 text-light-primary font-bold text-sm transition-colors hover:bg-light-surface-variant shadow-sm"
                  >
                    <span className="material-symbols-outlined text-lg">drafts</span>
                    <span>{isSealed ? 'Open Keepsake Letter' : 'Preview Sealed Envelope'}</span>
                  </button>
                  <Link
                    to="/templates"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary font-bold text-sm transition-colors hover:bg-light-primary-container shadow-sm"
                  >
                    <span>Open Full Studio</span>
                  </Link>
                </div>
              </div>

              {/* Right: Live Canvas */}
              <div className="flex flex-col justify-center rounded-2xl border border-light-outline-variant bg-light-surface-variant p-6 sm:p-8 lg:col-span-7">
                {!isSealed ? (
                  <div className="mx-auto w-full max-w-xl rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-8 sm:p-12 shadow-sm">
                    <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
                      <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">Pure Note Keepsake</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary font-headline text-xs">PN</span>
                    </div>

                    <div className="py-12 text-center">
                      <p className="font-bold text-xs uppercase tracking-widest text-light-primary font-label">{occasionTitle || 'Special Note'}</p>
                      <h3 className="mt-2 font-headline text-2xl sm:text-3xl text-light-on-surface font-semibold">Dearest {recipient},</h3>
                      <p className="mx-auto mt-6 max-w-prose text-base text-light-on-surface-variant leading-relaxed">
                        {message}
                      </p>
                      <p className="mt-8 font-headline italic text-xl text-light-primary font-semibold">
                        {sender}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-light-outline-variant pt-4">
                      <span className="font-mono text-xs text-light-on-surface-variant">purenote.app/w/preview</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-bold text-xs text-light-secondary">
                        <span className="material-symbols-outlined text-sm">favorite</span>
                        <span>Save Keepsake</span>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mx-auto w-full max-w-xl rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-12 text-center shadow-sm">
                    <img src="/hero-stationery.png" alt="Sealed envelope" className="mx-auto w-64 object-contain mb-4 rounded-lg" />
                    <p className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">A Private Note Awaits</p>
                    <h3 className="mt-1 font-headline text-xl text-light-on-surface font-semibold">For {recipient}</h3>
                    <p className="mt-1 text-xs text-light-on-surface-variant">Tap the toggle to reveal your letter.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 5. How It Works Guide */}
        <section id="how-it-works" className="border-t border-light-outline-variant bg-light-surface-container-low py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-xl">
              <span className="font-bold text-xs uppercase tracking-widest text-light-secondary font-label">The Experience</span>
              <h2 className="mt-2 font-headline text-2xl sm:text-3xl md:text-4xl text-light-on-surface font-semibold">
                From Blank Paper to Cherished Keepsake
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
              {[
                { icon: 'collections_bookmark', title: 'Choose Your Stationery', desc: 'Explore 35+ handcrafted templates tailored to weddings, birthdays, anniversaries, and intimate gatherings.' },
                { icon: 'edit_note', title: 'Write & Curate Memories', desc: 'Add recipient names, heartfelt letters, event details, and photo galleries with real-time studio preview.' },
                { icon: 'mark_email_read', title: 'Seal & Share the Link', desc: 'Publish a private keepsake URL so your recipient can break the wax seal, explore memories, and RSVP.' }
              ].map((step, idx) => (
                <div key={idx} className="flex h-full flex-col gap-3 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-8 shadow-sm">
                  <span className="material-symbols-outlined text-3xl text-light-primary">{step.icon}</span>
                  <h3 className="font-headline text-xl text-light-on-surface font-semibold">{step.title}</h3>
                  <p className="text-sm text-light-on-surface-variant leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Home;
