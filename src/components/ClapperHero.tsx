import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { HERO_ART } from '../data/portfolio';

const DRAGGABLE_STICKERS = [
  { id: 'vibecoder', text: 'VIBECODER', bg: 'bg-[var(--lime)]', rotate: -8, pos: 'top-8 left-[6%]' },
  { id: 'filmmaker', text: 'FILMMAKER', bg: 'bg-[var(--coral)] text-white', rotate: 7, pos: 'top-10 right-[8%]' },
  { id: 'scriptwriter', text: 'SCRIPTWRITER', bg: 'bg-[var(--sun)]', rotate: -5, pos: 'bottom-16 left-[5%]' },
  { id: 'handle', text: '@ankitd.yadav', bg: 'bg-[var(--cobalt)] text-white', rotate: 6, pos: 'bottom-14 right-[6%]' },
];

const TAPE_ITEMS = [
  'VIBECODER',
  'FILMMAKER',
  'SCRIPTWRITER',
  'MEME EDITOR',
  'CRYSTAL VERSE',
  'ZOMBIEVERSE',
  'HAPUR, INDIA',
];

export function ClapperHero() {
  const dragBoundsRef = useRef<HTMLDivElement>(null);
  const [sparks, setSparks] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  function triggerSpark() {
    setSparks((prev) => prev + 1);
    setBurstKey((prev) => prev + 1);
  }

  return (
    <header id="top" className="no-print dot-paper relative overflow-x-clip pt-24 pb-12 sm:pt-28">
      <div
        ref={dragBoundsRef}
        className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-14 md:py-20"
      >
        {/* Draggable tossable stickers on desktop/tablet */}
        <div className="hidden lg:block" aria-hidden="true">
          {DRAGGABLE_STICKERS.map((sticker, idx) => (
            <motion.div
              key={sticker.id}
              drag
              dragConstraints={dragBoundsRef}
              dragElastic={0.18}
              whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40 }}
              whileHover={{ scale: 1.07 }}
              initial={{ opacity: 0, scale: 0.7, rotate: sticker.rotate * 1.8 }}
              animate={{ opacity: 1, scale: 1, rotate: sticker.rotate }}
              transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 + idx * 0.06 }}
              className={`pop-shadow-sm absolute z-20 cursor-grab select-none rounded-full border-[3px] border-[var(--ink)] px-5 py-2 font-display text-sm font-extrabold tracking-wide active:cursor-grabbing ${sticker.bg} ${sticker.pos}`}
            >
              {sticker.text}
            </motion.div>
          ))}
        </div>

        {/* Centerpiece bold Neo-Pop hero layout */}
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-4 py-1.5 font-hand text-xl font-bold text-[var(--ink)] pop-shadow-sm -rotate-2">
            <span>hey internet! grab &amp; toss the stickers</span>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3.6rem,11vw,8.4rem)] leading-[0.9] font-extrabold tracking-[-0.035em] text-[var(--ink)]"
          >
            I&apos;m{' '}
            <span className="inline-block -rotate-2 rounded-2xl border-[3.5px] border-[var(--ink)] bg-[var(--lime)] px-4 py-0.5 pop-shadow sm:px-6">
              Ankit
            </span>{' '}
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
            </span>
            , vibecoder shipping web &amp; Android apps, meme editor at{' '}
            <strong className="text-[var(--ink)]">@ankitd.yadav</strong>, and Civil Eng student in
            Hapur.
          </motion.p>

          {/* Playful CTA row + interactive spark counter */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#screening-room"
              className="pop-btn inline-flex items-center gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--cobalt)] px-7 py-3.5 text-sm font-bold text-white sm:text-base"
            >
              <span>See My Stuff</span>
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="#end-credits"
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
              <span>{sparks === 0 ? 'Vibe Check' : `Vibe +${sparks}`}</span>
              {burstKey > 0 && (
                <motion.span
                  key={burstKey}
                  aria-hidden="true"
                  initial={{ scale: 0.7, opacity: 1 }}
                  animate={{ scale: 2.1, opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--lime)]"
                />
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

          {/* Taped Polaroid-style cinema snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 18, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="pop-shadow-lg relative mx-auto mt-12 max-w-2xl rounded-2xl border-[3px] border-[var(--ink)] bg-white p-3 sm:p-4"
          >
            {/* Washi tape corners */}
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

      {/* Loud crossed marquee tape banners */}
      <div className="relative mt-14 space-y-3 overflow-hidden py-4" aria-hidden="true">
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
      </div>
    </header>
  );
}
