import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, RotateCcw, Sparkles } from 'lucide-react';
import { HERO_ART } from '../data/portfolio';
import { useSfx } from '../utils/sfx';
import { LiveClock } from './LiveClock';

const DRAGGABLE_STICKERS = [
  { id: 'vibecoder', text: 'VIBECODER', bg: 'bg-[var(--lime)] text-[var(--ink)]', rotate: -8, pos: 'top-8 left-[3%]' },
  { id: 'filmmaker', text: 'FILMMAKER', bg: 'bg-[var(--coral)] text-white', rotate: 7, pos: 'top-10 right-[3%]' },
  { id: 'scriptwriter', text: 'SCRIPTWRITER', bg: 'bg-[var(--sun)] text-[var(--ink)]', rotate: -5, pos: 'top-[220px] left-[2%]' },
  { id: 'handle', text: '@ankitd.yadav', bg: 'bg-[var(--cobalt)] text-white', rotate: 6, pos: 'top-[230px] right-[2%]' },
  { id: 'fps', text: '24 FPS', bg: 'bg-[var(--mint)] text-[var(--ink)]', rotate: -6, pos: 'top-[420px] left-[4%]' },
  { id: 'nosleep', text: 'NO SLEEP', bg: 'bg-[var(--grape)] text-white', rotate: 8, pos: 'top-[430px] right-[4%]' },
];

const CONFETTI_PIECES = [
  { x: -86, y: -64, r: -160, color: 'bg-[var(--lime)]', shape: 'rounded-sm' },
  { x: -58, y: -92, r: 120, color: 'bg-[var(--sun)]', shape: 'rounded-full' },
  { x: -20, y: -102, r: -90, color: 'bg-[var(--cobalt)]', shape: 'rounded-sm' },
  { x: 24, y: -96, r: 140, color: 'bg-[var(--mint)]', shape: 'rounded-full' },
  { x: 64, y: -86, r: -130, color: 'bg-[var(--grape)]', shape: 'rounded-sm' },
  { x: 92, y: -58, r: 180, color: 'bg-[var(--lime)]', shape: 'rounded-full' },
  { x: 78, y: 46, r: -110, color: 'bg-[var(--sun)]', shape: 'rounded-sm' },
  { x: -76, y: 48, r: 95, color: 'bg-[var(--cobalt)]', shape: 'rounded-full' },
];

const TAPE_ITEMS = [
  'VIBECODER',
  'FILMMAKER',
  'SCRIPTWRITER',
  'CIVIL ENGINEERING',
  'MEME EDITOR',
  'CRYSTAL VERSE',
  'ZOMBIEVERSE',
  'HAPUR, INDIA',
];

const TAPE_ITEMS_2 = [
  'OPEN FOR COLLABS',
  'NOW BUILDING DRISHYA',
  'LETTERBOXD: AnkitDyadav',
  'MOCTALE: ankitdyadav',
  '@ankitd.yadav',
];

function getVibeMessage(count: number): string {
  if (count === 0) return 'Vibe Check';
  if (count < 4) return `Vibe +${count}`;
  if (count < 9) return `Vibe +${count} · certified`;
  if (count < 15) return `Vibe +${count} · main character`;
  return `Vibe +${count} · pure cinema`;
}

export function ClapperHero() {
  const dragBoundsRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [sparks, setSparks] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [stickerEpoch, setStickerEpoch] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(min-width: 1024px)').matches
      : false
  );
  const { play } = useSfx();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const polaroidY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const polaroidRotate = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => {
      setIsDesktop(mq.matches);
      setStickerEpoch((prev) => prev + 1);
      setHasDragged(false);
    };
    handleChange();
    mq.addEventListener?.('change', handleChange);
    return () => mq.removeEventListener?.('change', handleChange);
  }, []);

  function triggerSpark() {
    setSparks((prev) => prev + 1);
    setBurstKey((prev) => prev + 1);
    play('spark');
  }

  function resetStickers() {
    setStickerEpoch((prev) => prev + 1);
    setHasDragged(false);
    play('pop');
  }

  return (
    <header
      id="top"
      ref={heroRef}
      className="no-print dot-paper relative overflow-x-clip pt-24 pb-8 sm:pt-28"
    >
      <div
        ref={dragBoundsRef}
        className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14 md:py-16"
      >
        {/* 6 Draggable tossable stickers mounted cleanly on desktop only */}
        {isDesktop && (
          <div aria-hidden="true">
            {DRAGGABLE_STICKERS.map((sticker, idx) => (
              <motion.div
                key={`${sticker.id}-${stickerEpoch}`}
                drag
                dragConstraints={dragBoundsRef}
                dragElastic={0.18}
                onDragStart={() => {
                  setHasDragged(true);
                  play('pop');
                }}
                whileDrag={{ scale: 1.14, rotate: 0, zIndex: 40 }}
                whileHover={{ scale: 1.08 }}
                initial={{ opacity: 0, scale: 0.65, rotate: sticker.rotate * 1.8 }}
                animate={{ opacity: 1, scale: 1, rotate: sticker.rotate }}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 20,
                  delay: 0.08 + idx * 0.05,
                }}
                className={`pop-shadow-sm absolute z-20 cursor-grab select-none rounded-full border-[3px] border-[var(--ink)] px-4 py-2 font-display text-sm font-extrabold tracking-wide active:cursor-grabbing ${sticker.bg} ${sticker.pos}`}
              >
                {sticker.text}
              </motion.div>
            ))}
          </div>
        )}

        {/* Centerpiece bold Neo-Pop hero layout */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Live "Now Building" badge + Live Hapur Clock + sticker hint */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--mint)] px-3.5 py-1 text-xs font-extrabold text-[var(--ink)] pop-shadow-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full border border-[var(--ink)] bg-[var(--coral)]"
              />
              Currently building Drishya (Kotlin)
            </span>
            <LiveClock />
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3.5 py-1 font-hand text-lg font-bold text-[var(--ink)] pop-shadow-sm -rotate-1">
              <span>grab &amp; toss the stickers</span>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <AnimatePresence>
              {hasDragged && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={resetStickers}
                  className="pop-btn inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold text-[var(--ink)] hover:bg-[var(--lime)]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset stickers</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.6rem,11vw,8.4rem)] leading-[0.9] font-extrabold tracking-[-0.035em] text-[var(--ink)]"
          >
            I&apos;m{' '}
            <motion.span
              whileHover={{ rotate: 3, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="inline-block -rotate-2 cursor-default rounded-2xl border-[3.5px] border-[var(--ink)] bg-[var(--lime)] px-4 py-0.5 pop-shadow sm:px-6"
            >
              Ankit
            </motion.span>{' '}
            Yadav
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mx-auto mt-7 max-w-[58ch] text-base leading-relaxed font-medium text-[var(--ink-muted)] sm:text-xl"
          >
            Aspiring filmmaker, scriptwriter co-creating{' '}
            <span className="rounded-md bg-[var(--sun)]/75 px-1.5 font-bold text-[var(--ink)]">
              Crystal Verse
            </span>{' '}
            &amp;{' '}
            <span className="rounded-md bg-[var(--coral)]/25 px-1.5 font-bold text-[var(--ink)]">
              Zombieverse
            </span>, vibecoder shipping web &amp; Android apps, meme editor at{' '}
            <strong className="text-[var(--ink)]">@ankitd.yadav</strong>, and Civil Eng student in
            Hapur.
          </motion.p>

          {/* Playful CTA row + interactive confetti Vibe Check */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#screening-room"
              onClick={() => play('pop')}
              className="pop-btn inline-flex items-center gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--cobalt)] px-7 py-3.5 text-sm font-bold text-white sm:text-base"
            >
              <span>See My Stuff</span>
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="#end-credits"
              onClick={() => play('pop')}
              className="pop-btn inline-flex items-center gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--chalk)] px-6 py-3.5 text-sm font-bold text-[var(--ink)] sm:text-base"
            >
              <span>Read My CV</span>
            </a>

            <button
              type="button"
              onClick={triggerSpark}
              className="pop-btn relative inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--coral)] px-5 py-3.5 text-sm font-bold text-white"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{getVibeMessage(sparks)}</span>
              {burstKey > 0 && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <motion.span
                    key={`ring-${burstKey}`}
                    initial={{ scale: 0.7, opacity: 1 }}
                    animate={{ scale: 2.1, opacity: 0 }}
                    transition={{ duration: 0.55 }}
                    className="absolute inset-0 rounded-full border-2 border-[var(--lime)]"
                  />
                  {CONFETTI_PIECES.map((piece, i) => (
                    <motion.span
                      key={`c-${burstKey}-${i}`}
                      initial={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                      animate={{
                        x: piece.x,
                        y: piece.y,
                        scale: 0.4,
                        rotate: piece.r,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className={`absolute h-3 w-3 border border-[var(--ink)] ${piece.color} ${piece.shape}`}
                    />
                  ))}
                </span>
              )}
            </button>
          </div>

          {/* Mobile non-absolute sticker pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 lg:hidden">
            {DRAGGABLE_STICKERS.map((s) => (
              <span
                key={s.id}
                className={`rounded-full border-2 border-[var(--ink)] px-3.5 py-1 font-display text-xs font-extrabold ${s.bg}`}
              >
                {s.text}
              </span>
            ))}
          </div>

          {/* Taped Polaroid-style cinema snapshot with subtle scroll-linked parallax */}
          <motion.div
            style={{ y: polaroidY, rotate: polaroidRotate }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="pop-shadow-lg relative mx-auto mt-12 max-w-2xl rounded-2xl border-[3px] border-[var(--ink)] bg-white p-3 sm:p-4"
          >
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-8 h-6 w-24 -rotate-6 border-2 border-[var(--ink)] bg-[var(--lime)]/90"
            />
            <span
              aria-hidden="true"
              className="absolute -top-3.5 right-8 h-6 w-24 rotate-6 border-2 border-[var(--ink)] bg-[var(--coral)]/90"
            />
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border-2 border-[var(--ink)] bg-[var(--ink)]">
              <img
                src={HERO_ART.image}
                alt={HERO_ART.alt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 font-hand text-xl font-bold text-[var(--ink)]">
              <span>late night cinema brain</span>
              <span className="rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3 py-0.5 font-display text-xs font-extrabold">
                24 FPS
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Double crossed kinetic marquee tape ribbons */}
      <div className="relative mt-14 space-y-2 overflow-hidden py-5" aria-hidden="true">
        <div className="-rotate-1 border-y-[3px] border-[var(--ink)] bg-[var(--lime)] py-3">
          <div className="marquee-track items-center gap-8">
            {[...TAPE_ITEMS, ...TAPE_ITEMS, ...TAPE_ITEMS, ...TAPE_ITEMS].map((item, idx) => (
              <span
                key={`a-${item}-${idx}`}
                className="font-display flex items-center gap-8 text-2xl font-extrabold tracking-wide whitespace-nowrap text-[var(--ink)] sm:text-3xl"
              >
                <span>{item}</span>
                <span className="inline-block h-3 w-3 rotate-45 bg-[var(--ink)]" />
              </span>
            ))}
          </div>
        </div>

        <div className="rotate-1 border-y-[3px] border-[var(--ink)] bg-[var(--ink)] py-2.5">
          <div className="marquee-track marquee-reverse items-center gap-8">
            {[...TAPE_ITEMS_2, ...TAPE_ITEMS_2, ...TAPE_ITEMS_2, ...TAPE_ITEMS_2].map(
              (item, idx) => (
                <span
                  key={`b-${item}-${idx}`}
                  className="font-display flex items-center gap-8 text-lg font-extrabold tracking-wider whitespace-nowrap text-[var(--chalk)] sm:text-xl"
                >
                  <span className={idx % 2 === 0 ? 'text-[var(--sun)]' : 'text-[var(--coral)]'}>
                    {item}
                  </span>
                  <span className="inline-block h-2 w-2 rounded-full bg-[var(--lime)]" />
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
