import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Pause, Play, Scissors, Sparkles } from 'lucide-react';
import { EDIT_BAY } from '../data/portfolio';

const MARQUEE_PHRASES = [
  'MEME EDITS',
  '@ankitd.yadav',
  '24 FPS CUTS',
  'PLOT TWIST',
  'SOUND DROPS',
  'SEND REELS',
];

const PAD_COLORS = [
  'bg-[var(--lime)]',
  'bg-[var(--sun)]',
  'bg-white',
  'bg-[var(--mint)]',
  'bg-[var(--cobalt)] text-white',
  'bg-[var(--grape)] text-white',
];

export function EditBay() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeBeat, setActiveBeat] = useState(0);

  return (
    <section
      id="edit-bay"
      className="no-print dot-paper-coral overflow-hidden border-b-[3px] border-[var(--ink)] py-20 text-[var(--ink)] md:py-28"
    >
      {/* Loud black & lime marquee ribbon */}
      <div className="mb-14 rotate-1 border-y-[3px] border-[var(--ink)] bg-[var(--ink)] py-3.5" aria-hidden="true">
        <div className={`marquee-track items-center gap-8 ${isPlaying ? '' : 'marquee-paused'}`}>
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
            (phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                className="font-display flex items-center gap-8 text-2xl font-extrabold whitespace-nowrap sm:text-4xl"
              >
                <span className={idx % 2 === 0 ? 'text-[var(--lime)]' : 'text-white'}>
                  {phrase}
                </span>
                <Scissors className="h-5 w-5 text-[var(--coral)]" />
              </span>
            )
          )}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block -rotate-2 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-4 py-1 font-hand text-xl font-bold pop-shadow-sm">
              instagram meme &amp; edit page
            </span>
            <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-white drop-shadow-[3px_3px_0_#111111]">
              Edit Bay
            </h2>
            <p className="mt-3 max-w-[54ch] text-base font-medium text-white/95">
              {EDIT_BAY.description}
            </p>
          </div>

          <a
            href={EDIT_BAY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pop-btn inline-flex shrink-0 items-center gap-2.5 rounded-full border-[3px] border-[var(--ink)] bg-[var(--sun)] px-6 py-3.5 text-sm font-extrabold text-[var(--ink)] hover:bg-[var(--lime)]"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
            <span>{EDIT_BAY.handle}</span>
          </a>
        </div>

        {/* Interactive meme-cut beat pad & timeline console */}
        <div className="pop-shadow-lg mt-12 rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--ink)] pb-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold">
                Cut Sequencer — tap a beat!
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
              className="pop-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-4 py-2 text-xs font-extrabold text-[var(--ink)]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>

          {/* Animated scrubber bar */}
          <div className="relative mt-6 h-4 w-full overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--chalk-soft)]">
            <span
              aria-hidden="true"
              className={`scrubber-active absolute top-0 bottom-0 w-3 rounded-full border-r-2 border-[var(--ink)] bg-[var(--coral)] ${
                isPlaying ? '' : 'scrubber-paused'
              }`}
            />
          </div>

          {/* Clickable playful beat pads */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {EDIT_BAY.markers.map((marker, idx) => {
              const isSelected = idx === activeBeat;
              return (
                <motion.button
                  key={marker.tc}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setActiveBeat(idx)}
                  className={`pop-btn cursor-pointer rounded-2xl border-[2.5px] border-[var(--ink)] p-4 text-left ${
                    PAD_COLORS[idx % PAD_COLORS.length]
                  } ${isSelected ? 'ring-4 ring-[var(--ink)]/35' : ''}`}
                >
                  <span className="block text-[11px] font-bold opacity-80 tabular-nums">
                    {marker.tc}
                  </span>
                  <span className="font-display mt-1 block text-lg font-extrabold leading-tight">
                    {marker.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
