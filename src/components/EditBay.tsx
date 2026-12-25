import { useState } from 'react';
import { ExternalLink, Instagram, Pause, Play, Scissors } from 'lucide-react';
import { EDIT_BAY } from '../data/portfolio';

function getClipClass(tone: string): string {
  switch (tone) {
    case 'tungsten':
      return 'bg-[var(--tungsten)] text-[var(--ink)]';
    case 'crimson':
      return 'bg-[var(--slate-red)] text-white';
    case 'paper':
      return 'bg-[var(--script-paper)] text-[var(--ink)]';
    case 'gap':
      return 'border border-dashed border-[var(--rule-strong)] bg-transparent text-[var(--muted-stock)]';
    default:
      return 'bg-[#3A313D] text-[var(--script-paper)]';
  }
}

const MARQUEE_ITEMS = [
  'MEME EDITS',
  '@ankitd.yadav',
  '24 FPS CUTS',
  'TIMING & RHYTHM',
  'SOUND DROPS',
  'SCREENSHOT HUMOR',
];

export function EditBay() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      id="edit-bay"
      className="no-print overflow-hidden border-b border-[var(--rule)] bg-[var(--bay)] py-20 md:py-28"
    >
      {/* Kinetic marquee banner */}
      <div className="mb-14 border-y border-[var(--rule-strong)] bg-[var(--celluloid)] py-3.5">
        <div
          className={`marquee-track items-center gap-10 ${isPlaying ? '' : 'marquee-paused'}`}
          aria-hidden="true"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (text, idx) => (
              <span
                key={`${text}-${idx}`}
                className="font-display flex items-center gap-10 text-3xl font-bold tracking-wide text-[var(--script-paper)] uppercase sm:text-4xl"
              >
                <span className={idx % 2 === 1 ? 'text-[var(--tungsten)]' : ''}>{text}</span>
                <Scissors className="h-5 w-5 text-[var(--slate-red)]" />
              </span>
            )
          )}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-script text-xs text-[var(--tungsten)]">
              REEL 04 // INSTAGRAM MEME &amp; EDIT PAGE
            </p>
            <h2 className="font-display mt-2 text-[clamp(3rem,7vw,5.25rem)] leading-[0.88] font-black text-[var(--script-paper)] uppercase">
              Edit Bay
            </h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[var(--muted-stock)] sm:text-base">
              {EDIT_BAY.description}
            </p>
          </div>

          <a
            href={EDIT_BAY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 bg-[var(--script-paper)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--tungsten)]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>{EDIT_BAY.handle}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Abstract NLE Cutting Timeline */}
        <div className="mt-10 border border-[var(--rule-strong)] bg-[var(--celluloid)]">
          {/* Timeline toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 font-script text-xs text-[var(--muted-stock)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--script-paper)]">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    isPlaying ? 'rec-dot bg-[var(--slate-red)]' : 'bg-[var(--muted-stock)]'
                  }`}
                />
                SEQUENCE: MEME_REEL_CUT
              </span>
              <span className="hidden sm:inline">24.000 FPS</span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--rule-strong)] px-3 py-1.5 font-script text-xs text-[var(--script-paper)] transition-colors hover:border-[var(--tungsten)] hover:text-[var(--tungsten)]"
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

          {/* Ruler + tracks */}
          <div className="relative overflow-x-auto px-4 py-6 sm:px-6">
            <div className="relative min-w-[540px]">
              {/* Time ruler ticks */}
              <div
                aria-hidden="true"
                className="mb-4 flex justify-between border-b border-[var(--rule)] pb-2 font-script text-[11px] text-[var(--muted-stock)]"
              >
                <span>00:00</span>
                <span>00:06</span>
                <span>00:12</span>
                <span>00:18</span>
                <span>00:24</span>
                <span>00:30</span>
              </div>

              {/* Sweeping playhead line */}
              <div
                aria-hidden="true"
                className={`playhead-active pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 bg-[var(--tungsten)] ${
                  isPlaying ? '' : 'playhead-paused'
                }`}
              >
                <span className="absolute -top-1 -left-1.5 h-3 w-3 rotate-45 bg-[var(--tungsten)]" />
              </div>

              <div className="space-y-3">
                {EDIT_BAY.tracks.map((track) => (
                  <div key={track.name} className="grid grid-cols-12 items-center gap-3">
                    <span className="col-span-3 font-script text-[11px] text-[var(--muted-stock)]">
                      {track.name}
                    </span>
                    <div className="col-span-9 flex h-10 items-center gap-1.5">
                      {track.clips.map((clip, idx) => (
                        <div
                          key={`${track.name}-${clip.label}-${idx}`}
                          style={{ width: clip.width }}
                          className={`flex h-full shrink-0 items-center overflow-hidden px-2 font-script text-[10px] font-bold tracking-wide whitespace-nowrap ${getClipClass(
                            clip.tone
                          )}`}
                        >
                          {clip.label}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
