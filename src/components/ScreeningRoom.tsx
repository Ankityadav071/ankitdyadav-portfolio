import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { PROJECTS, type Project, type ProjectStatus } from '../data/portfolio';
import { ProductionSlateModal } from './ProductionSlateModal';

type FilterValue = 'all' | ProjectStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'live', label: 'Live' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'vault', label: 'Vault' },
  { value: 'archived', label: 'Archived' },
];

export function ScreeningRoom() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  return (
    <section
      id="screening-room"
      className="no-print bg-[var(--void)] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Clean editorial heading + underline filter tabs (no boxed pills, no eyebrows) */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--hairline)] pb-10 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-serif-display text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.9] font-light tracking-[-0.02em] text-[var(--paper)]">
              Selected <span className="italic">Works</span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed font-light text-[var(--silver)] sm:text-base">
              Six curated web and Android builds. Public repositories open on GitHub; private
              repositories appear as non-clickable archival references.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by status"
            className="flex flex-wrap items-center gap-6"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={isActive}
                  className={`relative cursor-pointer pb-2 text-sm font-normal transition-colors ${
                    isActive
                      ? 'text-[var(--paper)]'
                      : 'text-[var(--silver)] hover:text-[var(--paper)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="works-filter-underline"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--crimson)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Staggered Criterion / A24 borderless 3:4 poster gallery */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
          {visibleProjects.map((project, index) => {
            const isArchived = project.status === 'archived';
            const staggerClass =
              filter === 'all' && index % 3 === 1 ? 'lg:mt-16' : '';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col ${staggerClass}`}
              >
                {/* Pure borderless artwork poster */}
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[var(--surface)] text-left"
                >
                  <img
                    src={project.posterImage}
                    alt={project.posterAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle bottom gradient for hover affordance */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90"
                  />

                  {isArchived && (
                    <span className="absolute top-4 left-4 bg-[var(--crimson)] px-2.5 py-1 text-[11px] font-medium tracking-wide text-[var(--paper)]">
                      Defunct Archive
                    </span>
                  )}

                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--paper)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Read dossier
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                {/* Minimal editorial film-credit caption below poster */}
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif-display text-3xl leading-[0.95] font-normal text-[var(--paper)]">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="cursor-pointer text-left transition-colors hover:text-[#F48A81]"
                      >
                        {project.title}
                      </button>
                      {project.nativeTitle && (
                        <span className="ml-2 font-sans text-sm font-normal text-[var(--silver)]">
                          {project.nativeTitle}
                        </span>
                      )}
                    </h3>
                    <span className="shrink-0 text-xs tabular-nums text-[var(--silver)]">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed font-light text-[var(--silver)]">
                    {project.tagline}
                  </p>

                  {isArchived && (
                    <p className="mt-2 text-xs text-[#F48A81]">
                      Deployed archive — no longer maintained.
                    </p>
                  )}

                  <div className="h-5" aria-hidden="true" />

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
                    {project.repo.visibility === 'public' ? (
                      <a
                        href={project.repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9EE3B8] transition-colors hover:text-[var(--paper)]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {project.repo.owner}/{project.repo.name}
                        </span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        className="inline-flex cursor-default select-text items-center gap-1.5 text-xs text-[var(--silver)]"
                        title="Private repository — non-clickable record"
                      >
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>
                          {project.repo.owner}/{project.repo.name} · Private Repo
                        </span>
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                          isArchived
                            ? 'text-[#F48A81] hover:text-[var(--paper)]'
                            : 'text-[var(--paper)] hover:text-[#F48A81]'
                        }`}
                      >
                        {isArchived ? 'Archive' : 'Visit'}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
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
