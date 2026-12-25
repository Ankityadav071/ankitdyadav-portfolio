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
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="slate-modal-title"
    >
      {/* Clickable blurred obsidian backdrop */}
      <motion.div
        data-testid="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Full-height right-edge editorial dossier drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[var(--hairline)] bg-[var(--surface)]"
      >
        {/* Top artwork plate */}
        <div className="relative h-64 w-full shrink-0 overflow-hidden bg-[var(--void)] sm:h-72">
          <img
            src={project.posterImage}
            alt={project.posterAlt}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(15,15,18,1) 0%, rgba(15,15,18,0.3) 55%, rgba(15,15,18,0.45) 100%)',
            }}
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close production dossier"
            className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-[var(--paper)] backdrop-blur-sm transition-colors hover:bg-[var(--crimson)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="absolute right-7 bottom-5 left-7">
            <h3
              id="slate-modal-title"
              className="font-serif-display text-4xl leading-[0.94] font-light text-[var(--paper)] sm:text-5xl"
            >
              {project.title}
              {project.nativeTitle && (
                <span className="ml-3 font-sans text-xl font-normal text-[var(--silver)]">
                  {project.nativeTitle}
                </span>
              )}
            </h3>
          </div>
        </div>

        {/* Drawer body */}
        <div className="flex flex-1 flex-col p-7 sm:p-9">
          {isArchived && project.statusNote && (
            <div className="mb-6 flex items-start gap-3 border-b border-[var(--crimson)]/50 bg-[var(--crimson-soft)] p-4 text-sm text-[var(--paper)]">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F48A81]"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{project.statusNote}</p>
            </div>
          )}

          <p className="text-base leading-relaxed font-light text-[var(--paper)]/90">
            {project.synopsis}
          </p>

          {/* Clean single-axis hairline metadata */}
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-[var(--hairline)] py-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[var(--silver)]">Status</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--paper)]">
                {project.statusLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--silver)]">Role</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--paper)]">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--silver)]">Stack</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--paper)]">
                {project.language}
              </dd>
            </div>
          </dl>

          {/* Highlights */}
          <div className="mt-8">
            <h4 className="font-serif-display text-2xl font-normal text-[var(--paper)] italic">
              Highlights
            </h4>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--silver)]">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="border-b border-[var(--hairline)] pb-3 last:border-b-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions: Live URL + strict non-clickable Private Repo badge */}
          <div className="mt-auto pt-9">
            <div className="flex flex-col gap-4 border-t border-[var(--hairline)] pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors ${
                    isArchived
                      ? 'border border-[var(--crimson)] text-[#F6A199] hover:bg-[var(--crimson)] hover:text-white'
                      : 'bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--crimson)] hover:text-[var(--paper)]'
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
                  className="inline-flex items-center gap-2 border-b border-[var(--emerald-live)]/60 pb-1 text-xs font-medium text-[#9EE3B8] transition-colors hover:border-[var(--emerald-live)]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.repo.owner}/{project.repo.name}
                  </span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="inline-flex cursor-default select-text items-center gap-2 text-xs text-[var(--silver)]"
                  title="Private repository — listed for reference only"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.repo.owner}/{project.repo.name}
                  </span>
                  <span className="opacity-70">· Private Repo</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
