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

function getStatusBadgeClasses(status: ProjectStatus): string {
  switch (status) {
    case 'live':
      return 'border-[var(--tungsten)]/50 text-[var(--tungsten)] bg-[var(--tungsten-soft)]';
    case 'in-progress':
      return 'border-[var(--emerald-live)]/50 text-[#86DCA9] bg-[var(--emerald-live)]/10';
    case 'vault':
      return 'border-[var(--script-paper)]/35 text-[var(--script-paper)] bg-white/5';
    case 'archived':
      return 'border-[var(--slate-red)]/65 text-[#F6A5A5] bg-[var(--slate-red-soft)]';
  }
}

export function ScreeningRoom() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  return (
    <section
      id="screening-room"
      className="no-print border-b border-[var(--rule)] bg-[var(--celluloid)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--rule)] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-script text-xs text-[var(--tungsten)]">
              REEL 01 // SELECTED WORKS &amp; REPOS
            </p>
            <h2 className="font-display mt-2 text-[clamp(3rem,7vw,5.25rem)] leading-[0.88] font-black text-[var(--script-paper)] uppercase">
              Screening Room
            </h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[var(--muted-stock)] sm:text-base">
              Six curated builds — live web platforms, an in-progress Android cinema tracker, an
              offline encrypted vault, and one retired filmmaking archive. Private repositories are
              listed as non-clickable records.
            </p>
          </div>

          {/* Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by status"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={isActive}
                  className={`relative cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-[var(--tungsten)] text-[var(--ink)]'
                      : 'border-[var(--rule)] text-[var(--script-paper)] hover:border-[var(--rule-strong)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="screening-filter-pill"
                      className="absolute inset-0 bg-[var(--tungsten)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial film-slate grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const isFeature = filter === 'all' && index === 0;
            const spanClass = isFeature
              ? 'lg:col-span-7'
              : filter === 'all' && index === 1
                ? 'lg:col-span-5'
                : 'lg:col-span-6';
            const isArchived = project.status === 'archived';

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className={`group relative flex flex-col justify-between border border-[var(--rule-strong)] bg-[var(--bay)] ${spanClass}`}
              >
                <div>
                  <div className="sprocket-strip border-b border-[var(--rule)] opacity-55" aria-hidden="true" />
                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-script text-xs text-[var(--muted-stock)]">
                        {project.reelCode} · {project.platform}
                      </span>
                      <span
                        className={`inline-flex items-center border px-2.5 py-0.5 font-script text-[11px] ${getStatusBadgeClasses(
                          project.status
                        )}`}
                      >
                        {project.statusLabel}
                      </span>
                    </div>

                    {/* Title block */}
                    <div className="relative mt-5">
                      <h3 className="font-display text-4xl leading-[0.9] font-black text-[var(--script-paper)] uppercase sm:text-5xl">
                        {project.title}
                      </h3>
                      {project.nativeTitle && (
                        <p className="mt-1 text-base text-[var(--muted-stock)]">
                          {project.nativeTitle}
                        </p>
                      )}
                      {isArchived && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 right-0 rotate-[-8deg] border-2 border-[var(--slate-red)]/80 px-2.5 py-0.5 font-script text-[11px] font-bold text-[#F69898]"
                        >
                          DEFUNCT
                        </span>
                      )}
                    </div>

                    <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[var(--script-paper)]/85 sm:text-base">
                      {project.tagline}
                    </p>

                    {isArchived && (
                      <p className="mt-3 font-script text-xs text-[#F6A5A5]">
                        Archived snapshot — no longer maintained.
                      </p>
                    )}

                    {/* Strictly non-clickable badge for private repos, clickable for Raven-App only */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {project.repo.visibility === 'public' ? (
                        <a
                          href={project.repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[var(--emerald-live)]/45 bg-[var(--emerald-live)]/10 px-2.5 py-1 font-script text-[11px] text-[#9BE8B9] transition-colors hover:border-[var(--emerald-live)]"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {project.repo.owner}/{project.repo.name}
                          </span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex cursor-default select-text items-center gap-1.5 border border-[var(--rule)] bg-[var(--celluloid)]/90 px-2.5 py-1 font-script text-[11px] text-[var(--muted-stock)]"
                          title="Private repository — listed for reference only"
                        >
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>
                            {project.repo.owner}/{project.repo.name} · Private Repo
                          </span>
                        </span>
                      )}
                      <span className="border border-[var(--rule)] px-2.5 py-1 font-script text-[11px] text-[var(--muted-stock)]">
                        {project.language}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] bg-[var(--celluloid)]/55 px-6 py-3.5 sm:px-7">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--tungsten)] transition-colors hover:text-[var(--script-paper)]"
                  >
                    Open slate notes
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                        isArchived
                          ? 'text-[#F6A5A5] hover:text-white'
                          : 'text-[var(--script-paper)]/85 hover:text-[var(--tungsten)]'
                      }`}
                    >
                      {isArchived ? 'Archive link' : 'Live site'}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-script text-[11px] text-[var(--muted-stock)]">
                      No public build yet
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
