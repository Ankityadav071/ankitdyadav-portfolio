import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DRAFT_UNIVERSES } from '../data/portfolio';
import { useSfx } from '../utils/sfx';

export function WritersRoom() {
  const [activeId, setActiveId] = useState(DRAFT_UNIVERSES[0].id);
  const { play } = useSfx();
  const active =
    DRAFT_UNIVERSES.find((item) => item.id === activeId) ?? DRAFT_UNIVERSES[0];

  return (
    <section
      id="writers-room"
      className="no-print dot-paper-yellow border-y-[3px] border-[var(--ink)] py-20 text-[var(--ink)] md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rotate-1 rounded-full border-2 border-[var(--ink)] bg-white px-4 py-1 font-hand text-xl font-bold pop-shadow-sm">
              filmmaker &amp; scriptwriter mode
            </span>
            <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em]">
              Writers&apos; Room
            </h2>
            <p className="mt-3 max-w-[52ch] text-base font-medium text-[var(--ink)]/80">
              Co-writing two wild ideas right now — a crystal-powered universe and a zombie movie
              trilogy with my buddy filmmaker.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Draft universe dossiers"
            className="flex flex-wrap gap-3"
          >
            {DRAFT_UNIVERSES.map((universe, idx) => {
              const isSelected = universe.id === active.id;
              return (
                <button
                  key={universe.id}
                  type="button"
                  role="tab"
                  id={`tab-${universe.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${universe.id}`}
                  onClick={() => {
                    play('flip');
                    setActiveId(universe.id);
                  }}
                  className={`pop-btn cursor-pointer rounded-full border-[3px] border-[var(--ink)] px-5 py-2.5 font-display text-base font-extrabold transition-colors ${
                    isSelected
                      ? idx === 0
                        ? 'bg-[var(--cobalt)] text-white'
                        : 'bg-[var(--coral)] text-white'
                      : 'bg-white text-[var(--ink)] hover:bg-[var(--lime)]'
                  }`}
                >
                  {universe.title}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: 18, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center"
          >
            {/* Taped Polaroid artwork */}
            <div className="relative lg:col-span-6">
              <div className="pop-shadow-lg -rotate-1 rounded-3xl border-[3px] border-[var(--ink)] bg-white p-3 sm:p-4">
                <span
                  aria-hidden="true"
                  className="absolute -top-3.5 left-10 h-6 w-24 -rotate-6 border-2 border-[var(--ink)] bg-[var(--lime)]"
                />
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border-[2.5px] border-[var(--ink)] bg-[var(--ink)]">
                  <img
                    src={active.stillImage}
                    alt={active.stillAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="font-hand text-2xl font-bold text-[var(--ink)]">
                    {active.title} — {active.stage}
                  </span>
                  <span className="rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-3 py-0.5 text-xs font-extrabold">
                    {active.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Chunky screenplay notebook sheet */}
            <div className="lg:col-span-6">
              <div className="pop-shadow-lg rotate-1 rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[var(--ink)]/25 pb-4">
                  <h3 className="font-display text-3xl font-extrabold sm:text-4xl">
                    {active.title}
                  </h3>
                  <span className="rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-3 py-0.5 text-xs font-extrabold text-white">
                    Draft Locked
                  </span>
                </div>

                <div className="font-script mt-6 space-y-4 text-sm leading-relaxed text-[var(--ink)] sm:text-[15px]">
                  <p className="font-bold">{active.slugline}</p>
                  {active.actionLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                  <p className="text-right text-xs font-bold text-[var(--ink-muted)]">CUT TO:</p>
                </div>

                <div className="mt-6 rounded-2xl border-2 border-[var(--ink)] bg-[var(--sun)] p-4">
                  <p className="font-hand text-xl font-bold">{active.noteTitle}</p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink)]/90">{active.noteBody}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
