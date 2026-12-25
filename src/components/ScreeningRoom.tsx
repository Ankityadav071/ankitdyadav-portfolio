import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { PROJECTS, type Project, type ProjectStatus } from '../data/portfolio';
import { ProductionSlateModal } from './ProductionSlateModal';

type FilterValue = 'all' | ProjectStatus;

const FILTERS: { value: FilterValue; label: string; color: string }[] = [
  { value: 'all', label: 'All', color: 'bg-[var(--lime)]' },
  { value: 'live', label: 'Live', color: 'bg-[var(--cobalt)] text-white' },
  { value: 'in-progress', label: 'In Progress', color: 'bg-[var(--mint)]' },
  { value: 'vault', label: 'Vault', color: 'bg-[var(--grape)] text-white' },
  { value: 'archived', label: 'Archived', color: 'bg-[var(--tomato)] text-white' },
];

const CARD_THEME: Record<string, { bg: string; badge: string; tilt: string }> = {
  'raven-app': { bg: 'bg-[var(--lime)]', badge: 'bg-white', tilt: 'lg:-rotate-1' },
  reviewmyx: { bg: 'bg-[var(--coral)] text-white', badge: 'bg-[var(--sun)] text-[var(--ink)]', tilt: 'lg:rotate-1' },
  scriptshow: { bg: 'bg-[var(--sun)]', badge: 'bg-white', tilt: 'lg:-rotate-0.5' },
  drishya: { bg: 'bg-[var(--mint)]', badge: 'bg-white', tilt: 'lg:rotate-1' },
  'album-vault': { bg: 'bg-[var(--grape)] text-white', badge: 'bg-[var(--lime)] text-[var(--ink)]', tilt: 'lg:-rotate-1' },
  'cinema-ki-pathshala': { bg: 'bg-[var(--chalk-soft)]', badge: 'bg-[var(--tomato)] text-white', tilt: 'lg:rotate-1' },
};

export function ScreeningRoom() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  return (
    <section id="screening-room" className="no-print dot-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block -rotate-2 rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-3.5 py-1 font-hand text-xl font-bold text-white pop-shadow-sm">
              stuff I actually shipped
            </span>
            <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-[var(--ink)]">
              My Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by status"
            className="flex flex-wrap gap-2.5"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={isActive}
                  className={`pop-btn cursor-pointer rounded-full border-[2.5px] border-[var(--ink)] px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                    isActive
                      ? item.color
                      : 'bg-white text-[var(--ink)] hover:bg-[var(--chalk-soft)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => {
            const theme = CARD_THEME[project.id] ?? {
              bg: 'bg-white',
              badge: 'bg-[var(--lime)]',
              tilt: '',
            };
            const isArchived = project.status === 'archived';
            const isDarkCard =
              project.id === 'reviewmyx' || project.id === 'album-vault';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className={`pop-shadow pop-press flex flex-col justify-between overflow-hidden rounded-3xl border-[3px] border-[var(--ink)] ${theme.bg} ${theme.tilt}`}
              >
                <div>
                  {/* Framed cinema still */}
                  <div className="relative p-3 pb-0">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border-[2.5px] border-[var(--ink)] bg-[var(--ink)]"
                    >
                      <img
                        src={project.posterImage}
                        alt={project.posterAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    <span
                      className={`absolute top-5 right-5 rotate-3 rounded-full border-2 border-[var(--ink)] px-3 py-0.5 text-[11px] font-extrabold pop-shadow-sm ${theme.badge}`}
                    >
                      {isArchived ? 'DEFUNCT ✕' : project.statusLabel}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-3xl leading-[0.95] font-extrabold">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="cursor-pointer text-left hover:underline"
                      >
                        {project.title}
                      </button>
                      {project.nativeTitle && (
                        <span className="ml-2 text-base font-bold opacity-80">
                          {project.nativeTitle}
                        </span>
                      )}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed font-medium ${
                        isDarkCard ? 'text-white/90' : 'text-[var(--ink)]/85'
                      }`}
                    >
                      {project.tagline}
                    </p>

                    {isArchived && (
                      <p className="mt-2 inline-block rounded-md border border-[var(--ink)] bg-[var(--tomato)] px-2 py-0.5 text-xs font-bold text-white">
                        Archived snapshot — no longer maintained.
                      </p>
                    )}

                    <div className="mt-4">
                      {project.repo.visibility === 'public' ? (
                        <a
                          href={project.repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-[11px] font-extrabold text-[var(--ink)] hover:bg-[var(--sun)]"
                        >
                          <ShieldCheck className="h-3.5 w-3.5 text-[#14884E]" aria-hidden="true" />
                          <span>
                            {project.repo.owner}/{project.repo.name}
                          </span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex cursor-default select-text items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-white/90 px-3 py-1 text-[11px] font-bold text-[var(--ink)]"
                          title="Private repository — non-clickable record"
                        >
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>
                            {project.repo.owner}/{project.repo.name} · Private Repo
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t-[2.5px] border-[var(--ink)] bg-white/90 px-5 py-3 text-[var(--ink)]">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-extrabold hover:text-[var(--cobalt)]"
                  >
                    <span>Open details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                        isArchived
                          ? 'text-[var(--tomato)] hover:underline'
                          : 'text-[var(--cobalt)] hover:underline'
                      }`}
                    >
                      <span>{isArchived ? 'Archive link' : 'Live site'}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-bold text-[var(--ink-muted)]">
                      In dev
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProductionSlateModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
