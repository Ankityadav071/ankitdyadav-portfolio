import { useState } from 'react';
import { ArrowUpRight, Instagram, Pause, Play } from 'lucide-react';
import { EDIT_BAY } from '../data/portfolio';

const MARQUEE_PHRASES = [
  'Meme Edits',
  '@ankitd.yadav',
  '24 Frames',
  'Sharp Cuts',
  'Sound & Timing',
];

export function EditBay() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      id="edit-bay"
      className="no-print overflow-hidden border-t border-[var(--hairline)] bg-[var(--surface)] py-24 text-[var(--paper)] md:py-32"
    >
      {/* Monumental cinema serif marquee band */}
      <div className="mb-16 border-y border-[var(--hairline)] py-6" aria-hidden="true">
        <div className={`marquee-track items-center gap-12 ${isPlaying ? '' : 'marquee-paused'}`}>
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map(
            (phrase, idx) => (
              <span
                key={`${phrase}-${idx}`}
                className={`font-serif-display text-5xl font-light whitespace-nowrap sm:text-7xl ${
                  idx % 2 === 1 ? 'italic text-[var(--crimson)]' : 'text-[var(--paper)]'
                }`}
              >
                {phrase}
              </span>
            )
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif-display text-[clamp(3.2rem,7vw,5.4rem)] leading-[0.9] font-light tracking-[-0.02em] text-[var(--paper)]">
              Edit <span className="italic">Bay</span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed font-light text-[var(--silver)] sm:text-base">
              {EDIT_BAY.description}
            </p>
          </div>

          <a
            href={EDIT_BAY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 border-b border-[var(--paper)] pb-1.5 text-sm font-medium text-[var(--paper)] transition-colors hover:border-[var(--crimson)] hover:text-[#F48A81]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>{EDIT_BAY.handle}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Minimal razor-thin 24fps scrubber bar (replaces clunky colored blocks) */}
        <div className="mt-16">
          <div className="flex items-center justify-between gap-4 pb-5">
            <span className="inline-flex items-center gap-2.5 text-xs text-[var(--silver)]">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  isPlaying ? 'tally-dot bg-[var(--crimson)]' : 'bg-[var(--silver)]/50'
                }`}
              />
              24fps sequence ruler
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
              className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[var(--hairline-strong)] pb-0.5 text-xs font-medium text-[var(--paper)] transition-colors hover:border-[var(--crimson)] hover:text-[#F48A81]"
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

          <div className="relative py-6">
            {/* Base hairline rail */}
            <div className="relative h-px w-full bg-[var(--hairline-strong)]">
              {/* Sweeping vermilion needle */}
              <span
                aria-hidden="true"
                className={`scrubber-active absolute -top-3 h-7 w-[1.5px] bg-[var(--crimson)] ${
                  isPlaying ? '' : 'scrubber-paused'
                }`}
              />
            </div>

            {/* Cut markers */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {EDIT_BAY.markers.map((marker) => (
                <div key={marker.tc} className="border-t border-[var(--hairline)] pt-3">
                  <p className="text-xs tabular-nums text-[var(--silver)]">{marker.tc}</p>
                  <p className="font-serif-display mt-1 text-xl font-normal italic text-[var(--paper)]">
                    {marker.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
