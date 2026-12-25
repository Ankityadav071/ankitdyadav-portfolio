import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  LayoutGrid,
  List,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { PROJECTS, type Project, type ProjectStatus } from '../data/portfolio';
import { useSfx } from '../utils/sfx';
import { ProductionSlateModal } from './ProductionSlateModal';

type FilterValue = 'all' | ProjectStatus;
type ViewMode = 'grid' | 'list';

interface ScreeningRoomProps {
  requestedProjectId?: string | null;
  onClearRequestedProject?: () => void;
}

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

export function ScreeningRoom({
  requestedProjectId,
  onClearRequestedProject,
}: ScreeningRoomProps = {}) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { play } = useSfx();

  useEffect(() => {
    if (!requestedProjectId) return;
    setFilter('all');
    setSelectedId(requestedProjectId);
    onClearRequestedProject?.();
  }, [requestedProjectId, onClearRequestedProject]);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  const selectedIndex = selectedId
    ? visibleProjects.findIndex((p) => p.id === selectedId)
    : -1;
  const selected: Project | null =
    selectedIndex >= 0 ? visibleProjects[selectedIndex] : null;

  function openProject(project: Project) {
    play('flip');
    setSelectedId(project.id);
  }

  function handlePrev() {
    if (visibleProjects.length < 2 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + visibleProjects.length) % visibleProjects.length;
    setSelectedId(visibleProjects[prevIdx].id);
  }

  function handleNext() {
    if (visibleProjects.length < 2 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % visibleProjects.length;
    setSelectedId(visibleProjects[nextIdx].id);
  }

  return (
    <section id="screening-room" className="no-print dot-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-block -rotate-2 rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-3.5 py-1 font-hand text-xl font-bold text-white pop-shadow-sm">
                stuff I actually shipped
              </span>
              <span className="inline-block rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold tabular-nums">
                Showing {visibleProjects.length} / {PROJECTS.length}
              </span>
            </div>
            <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-[var(--ink)]">
              My Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter pills */}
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
                    onClick={() => {
                      play('pop');
                      setFilter(item.value);
                    }}
                    aria-pressed={isActive}
                    className={`pop-btn cursor-pointer rounded-full border-[2.5px] border-[var(--ink)] px-3.5 py-1.5 text-xs font-extrabold transition-colors sm:px-4 sm:py-2 sm:text-sm ${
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

            {/* Bento Grid / Arcade Index toggle */}
            <div
              role="group"
              aria-label="Switch project view mode"
              className="inline-flex rounded-full border-[2.5px] border-[var(--ink)] bg-white p-0.5 pop-shadow-sm"
            >
              <button
                type="button"
                onClick={() => {
                  play('pop');
                  setViewMode('grid');
                }}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--ink)] text-[var(--lime)]'
                    : 'text-[var(--ink)] hover:bg-[var(--chalk-soft)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  play('pop');
                  setViewMode('list');
                }}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[var(--ink)] text-[var(--lime)]'
                    : 'text-[var(--ink)] hover:bg-[var(--chalk-soft)]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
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
                    <div className="relative p-3 pb-0">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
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
                      <div className="flex items-center gap-3.5">
                        {project.logoImage && (
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl border-[2.5px] border-[var(--ink)] bg-white p-1 pop-shadow-sm">
                            <img
                              src={project.logoImage}
                              alt={project.logoAlt ?? `${project.title} logo`}
                              className="h-full w-full rounded-xl object-contain"
                            />
                          </div>
                        )}
                        <h3 className="font-display text-3xl leading-[0.95] font-extrabold">
                          <button
                            type="button"
                            onClick={() => openProject(project)}
                            className="cursor-pointer text-left hover:underline"
                          >
                            {project.title}
                          </button>
                          {project.nativeTitle && (
                            <span className="ml-2 block text-base font-bold opacity-80 sm:inline">
                              {project.nativeTitle}
                            </span>
                          )}
                        </h3>
                      </div>

                      <p
                        className={`mt-3 text-sm leading-relaxed font-medium ${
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
                      onClick={() => openProject(project)}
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
        ) : (
          /* Snappy Neo-Pop Arcade Index List View */
          <div className="mt-10 space-y-4">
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
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.04 }}
                  className={`pop-shadow pop-press flex flex-col justify-between gap-4 rounded-2xl border-[3px] border-[var(--ink)] p-4 sm:flex-row sm:items-center sm:p-5 ${theme.bg}`}
                >
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className={`h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-[var(--ink)] ${
                        project.logoImage ? 'bg-white p-1.5' : 'bg-[var(--ink)]'
                      }`}
                    >
                      <img
                        src={project.logoImage ?? project.posterImage}
                        alt={project.logoAlt ?? project.posterAlt}
                        className={`h-full w-full ${
                          project.logoImage ? 'rounded-xl object-contain' : 'object-cover'
                        }`}
                      />
                    </button>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-2xl leading-none font-extrabold sm:text-3xl">
                          <button
                            type="button"
                            onClick={() => openProject(project)}
                            className="cursor-pointer text-left hover:underline"
                          >
                            {project.title}
                          </button>
                        </h3>
                        <span
                          className={`rounded-full border-2 border-[var(--ink)] px-2.5 py-0.5 text-[10px] font-extrabold ${theme.badge}`}
                        >
                          {isArchived ? 'DEFUNCT ✕' : project.statusLabel}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs font-medium sm:text-sm ${
                          isDarkCard ? 'text-white/90' : 'text-[var(--ink)]/85'
                        }`}
                      >
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                    {project.repo.visibility === 'public' ? (
                      <a
                        href={project.repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-[11px] font-extrabold text-[var(--ink)] hover:bg-[var(--sun)]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-[#14884E]" aria-hidden="true" />
                        <span>{project.repo.name}</span>
                      </a>
                    ) : (
                      <span className="inline-flex cursor-default items-center gap-1 rounded-full border-2 border-[var(--ink)] bg-white/90 px-3 py-1 text-[11px] font-bold text-[var(--ink)]">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Private Repo</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="pop-btn cursor-pointer rounded-full border-2 border-[var(--ink)] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[var(--ink)] hover:bg-[var(--sun)]"
                    >
                      Details →
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <ProductionSlateModal
            project={selected}
            onClose={() => setSelectedId(null)}
            onPrev={visibleProjects.length > 1 ? handlePrev : undefined}
            onNext={visibleProjects.length > 1 ? handleNext : undefined}
            indexLabel={
              visibleProjects.length > 1
                ? `${selectedIndex + 1} / ${visibleProjects.length}`
                : undefined
            }
          />
        )}
      </AnimatePresence>
    </section>
  );
}
