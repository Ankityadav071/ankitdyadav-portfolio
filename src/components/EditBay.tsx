import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Pause, Play, Radio, Scissors, Shuffle, Sparkles } from 'lucide-react';
import { EDIT_BAY } from '../data/portfolio';
import { type SoundKind, useSfx } from '../utils/sfx';

const MARQUEE_PHRASES = [
  'MEME EDITS',
  '@ankitd.yadav',
  '24 FPS CUTS',
  'PLOT TWIST',
  'SOUND DROPS',
  'SEND REELS',
];

const PAD_META = [
  { bg: 'bg-[var(--lime)] text-[var(--ink)]', fx: 'BOOM CUT', sub: 'frame 001 slams in', tilt: -2 },
  { bg: 'bg-[var(--sun)] text-[var(--ink)]', fx: 'ZOOM 200%', sub: 'rapid push-in energy', tilt: 2 },
  { bg: 'bg-white text-[var(--ink)]', fx: 'HOLD… WAIT', sub: 'comedic dead-air beat', tilt: -1 },
  { bg: 'bg-[var(--mint)] text-[var(--ink)]', fx: 'WHIP PAN', sub: 'punchline lands clean', tilt: 3 },
  { bg: 'bg-[var(--cobalt)] text-white', fx: 'CALLBACK!', sub: 'instant crowd pop', tilt: -2 },
  { bg: 'bg-[var(--grape)] text-white', fx: 'ROLL CREDITS', sub: 'drop the bass & dip', tilt: 1 },
];

export function EditBay() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [autoJam, setAutoJam] = useState(false);
  const [tempo, setTempo] = useState<'chill' | 'hype'>('chill');
  const [activeBeat, setActiveBeat] = useState(0);
  const [hitCount, setHitCount] = useState(0);
  const { play } = useSfx();

  useEffect(() => {
    if (!autoJam) return;
    const ms = tempo === 'hype' ? 420 : 820;
    const timer = window.setInterval(() => {
      setActiveBeat((prev) => {
        const next = (prev + 1) % EDIT_BAY.markers.length;
        play(`beat${next}` as SoundKind);
        return next;
      });
      setHitCount((prev) => prev + 1);
    }, ms);
    return () => window.clearInterval(timer);
  }, [autoJam, tempo, play]);

  function triggerBeat(idx: number) {
    setActiveBeat(idx);
    setHitCount((prev) => prev + 1);
    play(`beat${idx}` as SoundKind);
  }

  function handleShuffle() {
    const others = EDIT_BAY.markers.map((_, i) => i).filter((i) => i !== activeBeat);
    const next = others[Math.floor(Math.random() * others.length)] ?? 0;
    triggerBeat(next);
  }

  const currentMarker = EDIT_BAY.markers[activeBeat] ?? EDIT_BAY.markers[0];
  const currentMeta = PAD_META[activeBeat] ?? PAD_META[0];
  const progressPct = Math.round(((activeBeat + 0.5) / EDIT_BAY.markers.length) * 100);

  return (
    <section
      id="edit-bay"
      className="no-print dot-paper-coral overflow-hidden border-b-[3px] border-[var(--ink)] py-20 text-[var(--ink)] md:py-28"
    >
      {/* Loud black & lime marquee ribbon */}
      <div
        className="mb-14 rotate-1 border-y-[3px] border-[var(--ink)] bg-[var(--ink)] py-3.5"
        aria-hidden="true"
      >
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

        {/* Playable visual beat sequencer console */}
        <div className="pop-shadow-lg mt-12 rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink)] pb-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold">
                Cut Sequencer — tap a beat!
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  play('pop');
                  setAutoJam((prev) => !prev);
                }}
                aria-pressed={autoJam}
                className={`pop-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[var(--ink)] px-3.5 py-2 text-xs font-extrabold ${
                  autoJam
                    ? 'bg-[var(--coral)] text-white'
                    : 'bg-white text-[var(--ink)] hover:bg-[var(--sun)]'
                }`}
              >
                <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{autoJam ? 'Stop Jam' : 'Auto-Jam'}</span>
              </button>

              {autoJam && (
                <button
                  type="button"
                  onClick={() => {
                    play('pop');
                    setTempo((prev) => (prev === 'chill' ? 'hype' : 'chill'));
                  }}
                  aria-label="Toggle jam tempo"
                  className="pop-btn cursor-pointer rounded-full border-2 border-[var(--ink)] bg-[var(--grape)] px-3 py-2 text-xs font-extrabold text-white"
                >
                  {tempo === 'hype' ? 'Hype 2×' : 'Chill 1×'}
                </button>
              )}

              <button
                type="button"
                onClick={handleShuffle}
                className="pop-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3.5 py-2 text-xs font-extrabold text-[var(--ink)] hover:bg-[var(--lime)]"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Random cut</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause timeline' : 'Play timeline'}
                className="pop-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-4 py-2 text-xs font-extrabold text-[var(--ink)]"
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
          </div>

          {/* Live animated reaction stage */}
          <div className="mt-6 overflow-hidden rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--ink)] p-6 text-center pop-shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeBeat}-${hitCount}`}
                initial={{ scale: 0.86, rotate: currentMeta.tilt * 2, opacity: 0 }}
                animate={{ scale: 1, rotate: currentMeta.tilt, opacity: 1 }}
                exit={{ scale: 1.08, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="flex flex-col items-center justify-center gap-2"
              >
                <span
                  className={`inline-block rounded-full border-2 border-white/25 px-3 py-0.5 text-[11px] font-extrabold tabular-nums ${currentMeta.bg}`}
                >
                  {currentMarker.tc} · {currentMarker.label}
                </span>
                <p
                  data-testid="edit-bay-stage"
                  className="font-display text-4xl leading-none font-extrabold tracking-tight text-[var(--lime)] sm:text-6xl"
                >
                  {currentMeta.fx}
                </p>
                <p className="font-hand text-2xl text-white/90">{currentMeta.sub}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Animated scrubber bar synced with Auto-Jam / paused beat */}
          <div className="relative mt-6 h-4 w-full overflow-hidden rounded-full border-2 border-[var(--ink)] bg-[var(--chalk-soft)]">
            {isPlaying && !autoJam ? (
              <span
                aria-hidden="true"
                className="scrubber-active absolute top-0 bottom-0 w-3 rounded-full border-r-2 border-[var(--ink)] bg-[var(--coral)]"
              />
            ) : (
              <span
                aria-hidden="true"
                style={{ left: `${progressPct}%` }}
                className="absolute top-0 bottom-0 w-3 -translate-x-1/2 rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] transition-[left] duration-200"
              />
            )}
          </div>

          {/* Clickable playful beat pads */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {EDIT_BAY.markers.map((marker, idx) => {
              const isSelected = idx === activeBeat;
              const meta = PAD_META[idx] ?? PAD_META[0];
              return (
                <motion.button
                  key={marker.tc}
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => triggerBeat(idx)}
                  aria-pressed={isSelected}
                  className={`pop-btn cursor-pointer rounded-2xl border-[2.5px] border-[var(--ink)] p-4 text-left ${meta.bg} ${
                    isSelected ? 'ring-4 ring-[var(--ink)]/35' : ''
                  }`}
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
