import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Music2 } from 'lucide-react';
import { CINEPHILE_LINKS, INTERESTS } from '../data/portfolio';
import { useSfx } from '../utils/sfx';
import { CopyButton } from './CopyButton';

const STICKER_COLORS = [
  'bg-[var(--lime)] text-[var(--ink)] -rotate-2',
  'bg-[var(--sun)] text-[var(--ink)] rotate-2',
  'bg-[var(--coral)] text-white -rotate-1',
  'bg-[var(--mint)] text-[var(--ink)] rotate-1',
  'bg-white text-[var(--ink)] -rotate-2',
  'bg-[var(--grape)] text-white rotate-2',
];

export function CinephileDesk() {
  const [selectedInterest, setSelectedInterest] = useState(0);
  const { play } = useSfx();
  const current = INTERESTS[selectedInterest];

  return (
    <section
      id="cinephile-desk"
      className="no-print dot-paper-cobalt border-b-[3px] border-[var(--ink)] py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Bold Letterboxd & Moctale cards */}
          <div className="lg:col-span-6">
            <span className="inline-block -rotate-2 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-4 py-1 font-hand text-xl font-bold text-[var(--ink)] pop-shadow-sm">
              movies, ratings &amp; vibes
            </span>
            <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-white">
              Watchlist &amp; Taste
            </h2>

            <div className="mt-8 space-y-6">
              {CINEPHILE_LINKS.map((item, idx) => (
                <div
                  key={item.platform}
                  className={`pop-shadow pop-press rounded-3xl border-[3px] border-[var(--ink)] p-6 text-[var(--ink)] ${
                    idx === 0 ? 'bg-[var(--chalk)]' : 'bg-[var(--lime)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-4xl font-extrabold">{item.platform}</h3>
                    <span className="rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold">
                      ID: <span className="select-all">{item.handle}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed font-medium text-[var(--ink)]/85">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pop-btn inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[var(--coral)]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    {item.copyableOnlyId && (
                      <CopyButton value={item.handle} label="Copy Moctale ID" variant="paper" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive clickable Hobby Sticker Cloud */}
          <div className="lg:col-span-6 lg:pt-12">
            <div className="pop-shadow-lg rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-6 text-[var(--ink)] sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 font-display text-3xl font-extrabold">
                  <Music2 className="h-6 w-6 text-[var(--coral)]" aria-hidden="true" />
                  <span>Music &amp; Hobbies</span>
                </h3>
                <span className="font-hand text-xl font-bold text-[var(--ink-muted)]">
                  tap any sticker!
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {INTERESTS.map((interest, idx) => {
                  const isActive = idx === selectedInterest;
                  return (
                    <motion.button
                      key={interest.label}
                      type="button"
                      whileHover={{ scale: 1.06, rotate: 0 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        play('pop');
                        setSelectedInterest(idx);
                      }}
                      className={`pop-btn cursor-pointer rounded-full border-[2.5px] border-[var(--ink)] px-4 py-2 text-sm font-extrabold ${
                        STICKER_COLORS[idx % STICKER_COLORS.length]
                      } ${isActive ? 'ring-4 ring-[var(--cobalt)]/45' : ''}`}
                    >
                      {interest.label}
                    </motion.button>
                  );
                })}
              </div>

              <motion.div
                key={current.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-2xl border-[2.5px] border-[var(--ink)] bg-[var(--sun)] p-5 pop-shadow-sm"
              >
                <p className="font-display text-xl font-extrabold">{current.label}</p>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]/90">{current.note}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
