import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { DRAFT_UNIVERSES } from '../data/portfolio';

export function WritersRoom() {
  const [activeId, setActiveId] = useState(DRAFT_UNIVERSES[0].id);
  const active =
    DRAFT_UNIVERSES.find((item) => item.id === activeId) ?? DRAFT_UNIVERSES[0];

  return (
    <section
      id="writers-room"
      className="no-print border-b border-[var(--rule)] bg-[var(--bay)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Director / Scriptwriter intro & dossier tabs */}
          <div className="lg:col-span-5">
            <p className="font-script text-xs text-[var(--tungsten)]">
              REEL 02 // FILMMAKER &amp; SCRIPTWRITER
            </p>
            <h2 className="font-display mt-2 text-[clamp(3rem,7vw,5.25rem)] leading-[0.88] font-black text-[var(--script-paper)] uppercase">
              Writers’ Room
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[var(--muted-stock)] sm:text-base">
              Before code compiles, stories start on paper. As an aspiring filmmaker and
              scriptwriter, I spend late nights shaping draft universes, rhythm, and dialogue —
              currently co-writing two original worlds in development.
            </p>

            {/* Brass-tab dossier switcher */}
            <div
              role="tablist"
              aria-label="Draft universe dossiers"
              className="mt-8 flex flex-col gap-3"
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
                    onClick={() => setActiveId(universe.id)}
                    className={`cursor-pointer border px-5 py-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[var(--tungsten)] bg-[var(--celluloid)] text-[var(--script-paper)]'
                        : 'border-[var(--rule)] bg-[var(--celluloid)]/45 text-[var(--muted-stock)] hover:border-[var(--rule-strong)] hover:text-[var(--script-paper)]'
                    }`}
                  >
                    <span className="font-script block text-[11px] text-[var(--tungsten)]">
                      {universe.draftLabel} · DRAFT 0{idx + 1}
                    </span>
                    <span className="font-display mt-1 block text-3xl leading-none font-bold uppercase">
                      {universe.title}
                    </span>
                    <span className="mt-1 block text-xs opacity-80">{universe.role}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Physical brass-brad screenplay sheet */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 12, rotate: -0.4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="script-sheet relative overflow-hidden p-6 pl-12 sm:p-10 sm:pl-20"
              >
                {/* Left binding holes & brass brads */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-3 flex flex-col justify-between py-10 sm:left-6"
                >
                  <span className="h-4 w-4 rounded-full border-2 border-[#8C6D2E] bg-[#C8A14D] shadow-inner" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[var(--bay)] shadow-inner" />
                  <span className="h-4 w-4 rounded-full border-2 border-[#8C6D2E] bg-[#C8A14D] shadow-inner" />
                </div>

                {/* Vertical margin rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-10 w-px bg-[#C93B3B]/30 sm:left-14"
                />

                {/* Screenplay header */}
                <div className="font-script flex flex-wrap items-center justify-between gap-2 border-b border-[#191519]/20 pb-3 text-[11px] text-[#51484E]">
                  <span>{active.draftLabel}</span>
                  <span>REVISION: WORKING DRAFT</span>
                </div>

                {/* Title page block */}
                <div className="mt-7">
                  <p className="font-script text-xs text-[#51484E] uppercase">{active.stage}</p>
                  <h3 className="font-display mt-1 text-5xl leading-[0.88] font-black text-[#191519] uppercase sm:text-6xl">
                    {active.title}
                  </h3>
                  <p className="font-script mt-2 flex items-center gap-2 text-xs text-[#51484E]">
                    <Feather className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{active.role}</span>
                  </p>
                </div>

                {/* Authentic Courier Prime screenplay excerpt */}
                <div className="font-script mt-8 space-y-4 text-sm leading-relaxed text-[#191519] sm:text-[15px]">
                  <p className="font-bold tracking-wide">{active.slugline}</p>
                  {active.actionLines.map((line) => (
                    <p key={line} className="max-w-[54ch]">
                      {line}
                    </p>
                  ))}
                  <p className="pt-2 text-right text-xs font-bold tracking-wider text-[#51484E]">
                    CUT TO:
                  </p>
                </div>

                {/* Margin note */}
                <div className="mt-7 border-l-2 border-[#C88A1E] bg-[#191519]/5 p-4">
                  <p className="font-script text-[11px] font-bold text-[#6E4B0A]">
                    {active.noteTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#2C252B]">{active.noteBody}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {active.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#191519]/25 px-2.5 py-1 font-script text-[11px] text-[#3B333A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
