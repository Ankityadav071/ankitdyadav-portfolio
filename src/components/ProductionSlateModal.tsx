import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ExternalLink, Lock, ShieldCheck, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProductionSlateModalProps {
  project: Project;
  onClose: () => void;
}

export function ProductionSlateModal({ project, onClose }: ProductionSlateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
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
  }, [onClose]);

  const isArchived = project.status === 'archived';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slate-modal-title"
    >
      {/* Clickable backdrop */}
      <motion.div
        data-testid="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Production Slate Panel */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--rule-strong)] bg-[var(--bay)] shadow-2xl"
      >
        <div className="clapper-stripes h-4 w-full" aria-hidden="true" />

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-script text-xs text-[var(--tungsten)]">
                <span>{project.reelCode}</span>
                <span className="text-[var(--muted-stock)]">/</span>
                <span className="text-[var(--muted-stock)]">{project.year}</span>
                <span className="text-[var(--muted-stock)]">/</span>
                <span className="text-[var(--muted-stock)]">{project.platform}</span>
              </div>
              <h3
                id="slate-modal-title"
                className="font-display mt-2 text-4xl leading-none font-black text-[var(--script-paper)] uppercase sm:text-5xl"
              >
                {project.title}
                {project.nativeTitle && (
                  <span className="ml-3 text-2xl font-bold text-[var(--muted-stock)] normal-case sm:text-3xl">
                    {project.nativeTitle}
                  </span>
                )}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close production slate"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[var(--rule-strong)] text-[var(--script-paper)] transition-colors hover:border-[var(--tungsten)] hover:text-[var(--tungsten)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Honest archived/defunct disclaimer */}
          {isArchived && project.statusNote && (
            <div className="mt-5 flex items-start gap-3 border border-[var(--slate-red)]/60 bg-[var(--slate-red-soft)] p-4 text-sm text-[var(--script-paper)]">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F28282]"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{project.statusNote}</p>
            </div>
          )}

          <p className="mt-5 text-base leading-relaxed text-[var(--script-paper)]/90">
            {project.synopsis}
          </p>

          {/* Meta grid */}
          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--rule)] py-4 sm:grid-cols-3">
            <div>
              <dt className="font-script text-[11px] text-[var(--muted-stock)]">STATUS</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--script-paper)]">
                {project.statusLabel}
              </dd>
            </div>
            <div>
              <dt className="font-script text-[11px] text-[var(--muted-stock)]">ROLE</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--script-paper)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-script text-[11px] text-[var(--muted-stock)]">STACK</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--script-paper)]">
                {project.language}
              </dd>
            </div>
          </dl>

          {/* Highlights */}
          <div className="mt-6">
            <h4 className="font-script text-xs text-[var(--tungsten)]">
              PRODUCTION NOTES
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--script-paper)]/85">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--tungsten)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions: Live URL + strictly enforced Public vs Private Repo rendering */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isArchived
                      ? 'border border-[var(--slate-red)] text-[#F6B2B2] hover:bg-[var(--slate-red)] hover:text-white'
                      : 'bg-[var(--tungsten)] text-[var(--ink)] hover:bg-[#f0b951]'
                  }`}
                >
                  {project.liveLabel ?? 'Open Live App'}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.repo.visibility === 'public' ? (
                <a
                  href={project.repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--rule-strong)] px-4 py-2.5 font-script text-xs text-[var(--script-paper)] transition-colors hover:border-[var(--tungsten)] hover:text-[var(--tungsten)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--emerald-live)]" aria-hidden="true" />
                  <span>
                    {project.repo.owner}/{project.repo.name}
                  </span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="inline-flex cursor-default select-text items-center gap-2 border border-[var(--rule)] bg-[var(--celluloid)] px-3.5 py-2.5 font-script text-xs text-[var(--muted-stock)]"
                  title="Private repository — not publicly linkable"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.repo.owner}/{project.repo.name}
                  </span>
                  <span className="border-l border-[var(--rule)] pl-2 text-[var(--script-paper)]/75">
                    Private Repo
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
