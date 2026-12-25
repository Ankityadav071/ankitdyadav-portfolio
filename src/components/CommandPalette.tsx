import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Printer,
  Search,
  Share2,
  Volume2,
  X,
} from 'lucide-react';
import { CV_PROFILE, PROJECTS } from '../data/portfolio';
import { useSfx } from '../utils/sfx';
import { useToast } from '../utils/toast';

interface PaletteAction {
  id: string;
  group: 'Jump' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  kind: 'nav' | 'project' | 'action' | 'link';
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
}

export function CommandPalette({ open, onClose, onOpenProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { enabled: sfxEnabled, toggle: toggleSfx, play } = useSfx();
  const { notify } = useToast();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [open, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jumpTo = (hash: string, title: string) => {
      onClose();
      play('pop');
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
      notify(`Jumped to ${title}`, 'sun');
    };

    const copyText = async (value: string, label: string) => {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('unavailable');
        await navigator.clipboard.writeText(value);
        play('copy');
        notify(`Copied ${label}!`, 'lime');
      } catch {
        notify(`Copy manually: ${value}`, 'coral');
      }
      onClose();
    };

    const sharePortfolio = async () => {
      const shareUrl = window.location.href.split('#')[0];
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'Ankit Yadav — Creative Portfolio',
            text: 'Check out Ankit Yadav’s portfolio — apps, draft universes, watchlist & edits!',
            url: shareUrl,
          });
          onClose();
          return;
        }
        await copyText(shareUrl, 'portfolio link');
      } catch {
        onClose();
      }
    };

    const navActions: PaletteAction[] = [
      { id: 'nav-top', group: 'Jump', label: 'Back to Top', hint: 'Hero & stickers', kind: 'nav', run: () => jumpTo('#top', 'Hero') },
      { id: 'nav-projects', group: 'Jump', label: 'My Projects', hint: '6 curated builds', kind: 'nav', run: () => jumpTo('#screening-room', 'My Projects') },
      { id: 'nav-writers', group: 'Jump', label: 'Writers’ Room', hint: 'Crystal Verse & Zombieverse', kind: 'nav', run: () => jumpTo('#writers-room', 'Writers’ Room') },
      { id: 'nav-watchlist', group: 'Jump', label: 'Watchlist & Taste', hint: 'Genres, artists, Letterboxd', kind: 'nav', run: () => jumpTo('#cinephile-desk', 'Watchlist & Taste') },
      { id: 'nav-edit', group: 'Jump', label: 'Edit Bay', hint: 'Beat sequencer & @ankitd.yadav', kind: 'nav', run: () => jumpTo('#edit-bay', 'Edit Bay') },
      { id: 'nav-cv', group: 'Jump', label: 'My CV', hint: 'Redacted public resume', kind: 'nav', run: () => jumpTo('#end-credits', 'My CV') },
    ];

    const projectActions: PaletteAction[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.statusLabel,
      kind: 'project',
      run: () => {
        onClose();
        play('flip');
        document.querySelector('#screening-room')?.scrollIntoView({ behavior: 'smooth' });
        onOpenProject(project.id);
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: 'act-sfx',
        group: 'Actions',
        label: sfxEnabled ? 'Mute Sound Effects (SFX)' : 'Turn On Sound Effects (SFX)',
        hint: 'Web Audio pops',
        kind: 'action',
        run: () => {
          toggleSfx();
          notify(sfxEnabled ? 'SFX muted' : 'SFX enabled!', sfxEnabled ? 'sun' : 'lime');
          onClose();
        },
      },
      {
        id: 'act-share',
        group: 'Actions',
        label: 'Share / Copy Portfolio Link',
        hint: 'Spread the vibe',
        kind: 'action',
        run: () => {
          void sharePortfolio();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email',
        hint: CV_PROFILE.email,
        kind: 'action',
        run: () => {
          void copyText(CV_PROFILE.email, 'email');
        },
      },
      {
        id: 'act-moctale',
        group: 'Actions',
        label: 'Copy Moctale ID',
        hint: 'ankitdyadav',
        kind: 'action',
        run: () => {
          void copyText('ankitdyadav', 'Moctale ID');
        },
      },
      {
        id: 'act-print',
        group: 'Actions',
        label: 'Print / Save Redacted CV',
        hint: 'Clean A4 PDF',
        kind: 'action',
        run: () => {
          onClose();
          window.print();
        },
      },
      {
        id: 'link-li',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'ankit-yadav-2534a1326',
        kind: 'link',
        run: () => {
          window.open('https://in.linkedin.com/in/ankit-yadav-2534a1326', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-ig',
        group: 'Actions',
        label: 'Open Instagram @ankitd.yadav',
        hint: 'Meme & edit page',
        kind: 'link',
        run: () => {
          window.open('https://instagram.com/ankitd.yadav', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-lb',
        group: 'Actions',
        label: 'Open Letterboxd AnkitDyadav',
        hint: 'Film diary',
        kind: 'link',
        run: () => {
          window.open('https://letterboxd.com/AnkitDyadav/', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...quickActions];
  }, [onClose, onOpenProject, play, notify, sfxEnabled, toggleSfx]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-[75] flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Jump Command Palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="pop-shadow-lg relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)]"
          >
            {/* Search input header */}
            <div className="flex items-center gap-3 border-b-[3px] border-[var(--ink)] bg-[var(--sun)] px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[var(--ink)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filtered[0]) {
                    e.preventDefault();
                    filtered[0].run();
                  }
                }}
                placeholder="Jump to a project, section, or action..."
                aria-label="Search quick jump commands"
                className="w-full bg-transparent text-sm font-bold text-[var(--ink)] placeholder:text-[var(--ink)]/55 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--ink)] bg-white text-[var(--ink)] hover:bg-[var(--lime)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Action list */}
            <div className="max-h-[58vh] overflow-y-auto p-3">
              {filtered.length === 0 ? (
                <p className="py-10 text-center font-hand text-2xl font-bold text-[var(--ink-muted)]">
                  nothing matches &ldquo;{query}&rdquo; — try &ldquo;drishya&rdquo; or &ldquo;cv&rdquo;!
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.run}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 border-transparent px-4 py-2.5 text-left transition-colors hover:border-[var(--ink)] hover:bg-[var(--lime)]"
                      >
                        <div className="min-w-0">
                          <span className="inline-block rounded-md border border-[var(--ink)]/30 bg-white px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-[var(--ink-muted)]">
                            {item.group}
                          </span>
                          <span className="ml-2.5 text-sm font-extrabold text-[var(--ink)]">
                            {item.label}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 text-xs font-bold text-[var(--ink-muted)]">
                          <span className="hidden sm:inline">{item.hint}</span>
                          {item.kind === 'link' ? (
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.id === 'act-sfx' ? (
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.id === 'act-print' ? (
                            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.id === 'act-share' ? (
                            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.id.startsWith('act-') ? (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t-2 border-dashed border-[var(--ink)]/20 bg-white px-5 py-2.5 text-[11px] font-bold text-[var(--ink-muted)]">
              <span>Enter to run first match</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
