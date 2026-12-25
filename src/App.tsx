import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp, Menu, Search, Volume2, VolumeX, X } from 'lucide-react';
import { ClapperHero } from './components/ClapperHero';
import { ScreeningRoom } from './components/ScreeningRoom';
import { WritersRoom } from './components/WritersRoom';
import { CinephileDesk } from './components/CinephileDesk';
import { EditBay } from './components/EditBay';
import { EndCreditsCV } from './components/EndCreditsCV';
import { CommandPalette } from './components/CommandPalette';
import { ToastHost } from './components/ToastHost';
import { playSynthSound, SfxContext, type SoundKind } from './utils/sfx';
import { ToastContext, type ToastItem, type ToastTone } from './utils/toast';

const NAV_ITEMS = [
  { href: '#screening-room', id: 'screening-room', label: 'Projects' },
  { href: '#writers-room', id: 'writers-room', label: 'Writers’ Room' },
  { href: '#cinephile-desk', id: 'cinephile-desk', label: 'Watchlist' },
  { href: '#edit-bay', id: 'edit-bay', label: 'Edit Bay' },
  { href: '#end-credits', id: 'end-credits', label: 'CV' },
];

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [requestedProjectId, setRequestedProjectId] = useState<string | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastSeq = useRef(0);

  const notify = useCallback((message: string, tone: ToastTone = 'lime') => {
    const id = ++toastSeq.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
  }, []);

  const toastValue = useMemo(() => ({ notify }), [notify]);

  const play = useCallback(
    (kind: SoundKind) => {
      if (sfxEnabled) playSynthSound(kind);
    },
    [sfxEnabled]
  );

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      if (next) playSynthSound('spark');
      notify(next ? 'SFX enabled!' : 'SFX muted', next ? 'lime' : 'sun');
      return next;
    });
  }, [notify]);

  const sfxValue = useMemo(
    () => ({ enabled: sfxEnabled, toggle: toggleSfx, play }),
    [sfxEnabled, toggleSfx, play]
  );

  const clearRequestedProject = useCallback(() => setRequestedProjectId(null), []);

  // Global Ctrl+K / Cmd+K Quick Jump shortcut
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll progress + active section scroll-spy highlight
  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      setShowTop(scrollTop > 600);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) {
          current = item.id;
        }
      }
      setActiveSection(current);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function scrollToTop() {
    play('pop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <ToastContext.Provider value={toastValue}>
      <SfxContext.Provider value={sfxValue}>
        <MotionConfig reducedMotion="user">
          <div className="relative min-h-screen bg-[var(--chalk)] text-[var(--ink)]">
            <a
              href="#main-content"
              className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:border-2 focus:border-[var(--ink)] focus:bg-[var(--lime)] focus:px-4 focus:py-2 focus:text-sm focus:font-extrabold"
            >
              Skip to content
            </a>

            {/* Floating Neo-Pop pill navigation with scroll-spy, Quick Jump & SFX */}
            <nav
              aria-label="Primary navigation"
              className="no-print fixed top-3 right-0 left-0 z-40 px-4 sm:px-6"
            >
              <div className="pop-shadow-sm mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--chalk)]/95 px-3.5 backdrop-blur-md sm:px-5">
                <a
                  href="#top"
                  onClick={() => play('pop')}
                  className="inline-flex items-center gap-1.5 font-display text-xl font-extrabold tracking-tight text-[var(--ink)]"
                >
                  <span className="inline-block h-3 w-3 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)]" />
                  <span>ANKIT.</span>
                </a>

                <div className="hidden items-center gap-1 lg:flex">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => play('pop')}
                        aria-current={isActive ? 'location' : undefined}
                        className={`rounded-full border-2 px-3.5 py-1 text-xs font-extrabold transition-colors ${
                          isActive
                            ? 'border-[var(--ink)] bg-[var(--sun)] text-[var(--ink)]'
                            : 'border-transparent text-[var(--ink)] hover:bg-[var(--sun)]/70'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      play('pop');
                      setPaletteOpen(true);
                    }}
                    aria-label="Open quick jump palette"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[var(--ink)] transition-colors hover:bg-[var(--sun)]"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">⌘K</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleSfx}
                    aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                    aria-pressed={sfxEnabled}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full border-2 border-[var(--ink)] px-2.5 py-1.5 text-[11px] font-extrabold transition-colors ${
                      sfxEnabled
                        ? 'bg-[var(--lime)] text-[var(--ink)]'
                        : 'bg-white text-[var(--ink)] hover:bg-[var(--sun)]'
                    }`}
                  >
                    {sfxEnabled ? (
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">{sfxEnabled ? 'SFX On' : 'SFX'}</span>
                  </button>

                  <a
                    href="mailto:ay4304550@gmail.com"
                    className="hidden rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-4 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[var(--lime)] hover:text-[var(--ink)] sm:inline-block"
                  >
                    Say hi
                  </a>

                  <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] text-[var(--ink)] lg:hidden"
                  >
                    {menuOpen ? (
                      <X className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Menu className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Slim scroll progress bar below pill */}
              <div
                className="mx-auto mt-1 h-1 max-w-4xl overflow-hidden rounded-full bg-transparent"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-[var(--cobalt)] transition-[width] duration-75"
                  style={{ width: `${scrollProgress * 100}%` }}
                />
              </div>

              {/* Mobile dropdown menu */}
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="pop-shadow mx-auto mt-2 max-w-sm rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-3 lg:hidden"
                  >
                    <div className="flex flex-col gap-1">
                      {NAV_ITEMS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => {
                            play('pop');
                            setMenuOpen(false);
                          }}
                          className={`rounded-2xl px-4 py-2.5 text-sm font-extrabold text-[var(--ink)] ${
                            activeSection === item.id ? 'bg-[var(--sun)]' : 'hover:bg-[var(--lime)]'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                      <a
                        href="mailto:ay4304550@gmail.com"
                        onClick={() => setMenuOpen(false)}
                        className="mt-1 rounded-2xl border-2 border-[var(--ink)] bg-[var(--coral)] px-4 py-2.5 text-center text-sm font-extrabold text-white"
                      >
                        Say hi · email me
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            <ClapperHero />

            <main id="main-content">
              <ScreeningRoom
                requestedProjectId={requestedProjectId}
                onClearRequestedProject={clearRequestedProject}
              />
              <WritersRoom />
              <CinephileDesk />
              <EditBay />
              <EndCreditsCV />
            </main>

            <CommandPalette
              open={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onOpenProject={(id) => setRequestedProjectId(id)}
            />

            <ToastHost items={toasts} />

            {/* Floating Back-to-Top sticker button */}
            <AnimatePresence>
              {showTop && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.6, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.6, y: 20 }}
                  onClick={scrollToTop}
                  aria-label="Scroll back to top"
                  className="no-print pop-btn fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-[3px] border-[var(--ink)] bg-[var(--lime)] text-[var(--ink)] hover:bg-[var(--sun)]"
                >
                  <ArrowUp className="h-5 w-5 stroke-[2.8]" aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </MotionConfig>
      </SfxContext.Provider>
    </ToastContext.Provider>
  );
}

export default App;
