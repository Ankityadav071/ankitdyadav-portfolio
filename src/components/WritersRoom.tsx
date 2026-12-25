import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DRAFT_UNIVERSES } from '../data/portfolio';

export function WritersRoom() {
  const [activeId, setActiveId] = useState(DRAFT_UNIVERSES[0].id);
  const active =
    DRAFT_UNIVERSES.find((item) => item.id === activeId) ?? DRAFT_UNIVERSES[0];

  return (
    <section
      id="writers-room"
      className="no-print bg-[var(--paper)] py-24 text-[var(--ink)] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Heading + underline dossier switcher */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--hairline-dark)] pb-10 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-serif-display text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.9] font-light tracking-[-0.02em] text-[var(--ink)]">
              Writers’ <span className="italic">Room</span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed font-normal text-[var(--ink-soft)] sm:text-base">
              Before code compiles, stories live on paper. Co-writing two original draft universes
              in development — keeping plot details sealed inside the room until the drafts lock.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Draft universe dossiers"
            className="flex flex-wrap items-center gap-8"
          >
            {DRAFT_UNIVERSES.map((universe) => {
              const isSelected = universe.id === active.id;
              return (
                <button
                  key={universe.id}
                  type="button"
                  role="tab"
                  id={`tab-${universe.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${universe.id}`}
                  onClick={() => setActiveId(universe.id)}
                  className={`relative cursor-pointer pb-2 font-serif-display text-3xl leading-none transition-colors sm:text-4xl ${
                    isSelected
                      ? 'italic text-[var(--ink)]'
                      : 'text-[var(--ink-soft)]/70 hover:text-[var(--ink)]'
                  }`}
                >
                  {universe.title}
                  {isSelected && (
                    <motion.span
                      layoutId="writers-tab-underline"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--crimson)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-width widescreen artwork + bare authentic screenplay excerpt */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16"
          >
            {/* Widescreen 16:9 mood still */}
            <div className="lg:col-span-7">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--ink)]">
                <img
                  src={active.stillImage}
                  alt={active.stillAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-4 text-xs text-[var(--ink-soft)]">
                <span>
                  {active.role} · {active.stage}
                </span>
                <span>{active.tags.join(' / ')}</span>
              </div>
            </div>

            {/* Clean unboxed screenplay page excerpt */}
            <div className="lg:col-span-5">
              <h3 className="font-serif-display text-4xl leading-none font-light text-[var(--ink)] sm:text-5xl">
                {active.title}
              </h3>

              <div className="font-script mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--ink)]">
                <p className="font-bold tracking-wide">{active.slugline}</p>
                {active.actionLines.map((line) => (
                  <p key={line} className="max-w-[52ch]">
                    {line}
                  </p>
                ))}
                <p className="pt-2 text-right text-xs font-bold tracking-wider text-[var(--ink-soft)]">
                  CUT TO:
                </p>
              </div>

              <div className="mt-10 border-t border-[var(--hairline-dark)] pt-5">
                <p className="text-xs font-medium text-[var(--crimson)]">
                  {active.noteTitle}
                </p>
                <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--ink-soft)]">
                  {active.noteBody}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
