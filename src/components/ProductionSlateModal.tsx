import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Project } from '../data/portfolio';
import { useSfx } from '../utils/sfx';

interface ProductionSlateModalProps {
  project: Project;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  indexLabel?: string;
}

function getHeaderBg(id: string): string {
  switch (id) {
    case 'raven-app':
      return 'bg-[var(--lime)] text-[var(--ink)]';
    case 'reviewmyx':
      return 'bg-[var(--coral)] text-white';
    case 'scriptshow':
      return 'bg-[var(--sun)] text-[var(--ink)]';
    case 'drishya':
      return 'bg-[var(--mint)] text-[var(--ink)]';
    case 'album-vault':
      return 'bg-[var(--grape)] text-white';
    default:
      return 'bg-[var(--tomato)] text-white';
  }
}

export function ProductionSlateModal({
  project,
  onClose,
  onPrev,
  onNext,
  indexLabel,
}: ProductionSlateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { play } = useSfx();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && onNext) {
        onNext();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose, onPrev, onNext]);

  const isArchived = project.status === 'archived';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slate-modal-title"
    >
      <motion.div
        data-testid="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#111111]/65 backdrop-blur-sm"
      />

      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 36, scale: 0.96, rotate: -1 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="pop-shadow-lg relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] sm:rounded-3xl"
      >
        <div
          className={`flex items-start justify-between gap-4 border-b-[3px] border-[var(--ink)] p-6 ${getHeaderBg(
            project.id
          )}`}
        >
          <div className="flex items-center gap-4">
            {project.logoImage && (
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-[3px] border-[var(--ink)] bg-white p-1.5 pop-shadow-sm">
                <img
                  src={project.logoImage}
                  alt={project.logoAlt ?? `${project.title} logo`}
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-full border-2 border-[var(--ink)] bg-white px-3 py-0.5 text-xs font-extrabold text-[var(--ink)]">
                  {project.statusLabel}
                </span>
                {indexLabel && (
                  <span className="inline-block rounded-full border-2 border-[var(--ink)] bg-[var(--ink)] px-2.5 py-0.5 text-[11px] font-extrabold text-white tabular-nums">
                    {indexLabel}
                  </span>
                )}
              </div>
              <h3
                id="slate-modal-title"
                className="font-display mt-2.5 text-4xl leading-[0.92] font-extrabold sm:text-5xl"
              >
                {project.title}
                {project.nativeTitle && (
                  <span className="ml-2 text-2xl font-bold opacity-85">{project.nativeTitle}</span>
                )}
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="pop-btn inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[2.5px] border-[var(--ink)] bg-white text-[var(--ink)] hover:bg-[var(--sun)]"
          >
            <X className="h-5 w-5 stroke-[2.6]" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--ink)] pop-shadow-sm">
            <img
              src={project.posterImage}
              alt={project.posterAlt}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {isArchived && project.statusNote && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border-[2.5px] border-[var(--ink)] bg-[var(--tomato)]/15 p-4 text-sm font-medium text-[var(--ink)]">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--tomato)]" aria-hidden="true" />
              <p className="leading-relaxed">{project.statusNote}</p>
            </div>
          )}

          <p className="text-base leading-relaxed font-medium text-[var(--ink)]/90">
            {project.synopsis}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Role', value: project.role },
              { label: 'Platform', value: project.platform },
              { label: 'Stack', value: project.language },
            ].map((meta) => (
              <div
                key={meta.label}
                className="rounded-xl border-2 border-[var(--ink)] bg-white px-4 py-3"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wide text-[var(--ink-muted)]">
                  {meta.label}
                </dt>
                <dd className="mt-0.5 text-sm font-bold text-[var(--ink)]">{meta.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            <h4 className="font-hand text-2xl font-bold text-[var(--ink)]">What&apos;s inside ↓</h4>
            <ul className="mt-2 space-y-2.5 text-sm leading-relaxed font-medium text-[var(--ink)]/90">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border-2 border-[var(--ink)]/15 bg-white/80 px-3.5 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--ink)] bg-[var(--lime)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[var(--ink)]/25 pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`pop-btn inline-flex items-center gap-2 rounded-full border-[2.5px] border-[var(--ink)] px-6 py-3 text-sm font-bold ${
                  isArchived
                    ? 'bg-[var(--tomato)] text-white'
                    : 'bg-[var(--cobalt)] text-white hover:bg-[var(--lime)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{project.liveLabel ?? 'Open Live App'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {project.repo.visibility === 'public' ? (
              <a
                href={project.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-btn inline-flex items-center gap-2 rounded-full border-[2.5px] border-[var(--ink)] bg-[var(--mint)] px-4 py-2.5 text-xs font-bold text-[var(--ink)]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {project.repo.owner}/{project.repo.name}
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span
                className="inline-flex cursor-default select-text items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--chalk-soft)] px-4 py-2.5 text-xs font-bold text-[var(--ink-muted)]"
                title="Private repository — listed for reference only"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {project.repo.owner}/{project.repo.name} · Private Repo
                </span>
              </span>
            )}
          </div>

          {/* Trading-card Next / Previous project flipper */}
          {onPrev && onNext && (
            <div className="mt-6 flex items-center justify-between gap-3 border-t-2 border-[var(--ink)]/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  play('flip');
                  onPrev();
                }}
                aria-label="Previous project"
                className="pop-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-white px-4 py-2 text-xs font-extrabold text-[var(--ink)] hover:bg-[var(--sun)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <span className="hidden text-[11px] font-bold text-[var(--ink-muted)] sm:inline">
                Use ← / → arrow keys to flip cards
              </span>

              <button
                type="button"
                onClick={() => {
                  play('flip');
                  onNext();
                }}
                aria-label="Next project"
                className="pop-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-4 py-2 text-xs font-extrabold text-[var(--ink)]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
