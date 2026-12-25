import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ClapperHero } from './components/ClapperHero';
import { ScreeningRoom } from './components/ScreeningRoom';
import { WritersRoom } from './components/WritersRoom';
import { CinephileDesk } from './components/CinephileDesk';
import { EditBay } from './components/EditBay';
import { EndCreditsCV } from './components/EndCreditsCV';

const NAV_ITEMS = [
  { href: '#screening-room', label: 'Screening' },
  { href: '#writers-room', label: 'Writers’ Room' },
  { href: '#cinephile-desk', label: 'Watchlist' },
  { href: '#edit-bay', label: 'Edit Bay' },
  { href: '#end-credits', label: 'CV' },
];

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--celluloid)] text-[var(--script-paper)]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-[var(--tungsten)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--ink)]"
        >
          Skip to content
        </a>

        {/* Subtle archival film grain */}
        <div className="film-grain" aria-hidden="true" />

        {/* Minimal top projection rail */}
        <nav
          aria-label="Primary navigation"
          className="no-print fixed top-0 right-0 left-0 z-40 border-b border-[var(--rule)] bg-[var(--celluloid)]/90 backdrop-blur-md"
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
            <a
              href="#top"
              className="font-display text-2xl font-black tracking-wide text-[var(--script-paper)] uppercase transition-colors hover:text-[var(--tungsten)]"
            >
              AY <span className="font-script text-xs font-normal text-[var(--tungsten)]">// 24FPS</span>
            </a>

            <div className="hidden items-center gap-6 md:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium text-[var(--script-paper)]/85 transition-colors hover:text-[var(--tungsten)]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="mailto:ay4304550@gmail.com"
              className="border border-[var(--rule-strong)] px-3 py-1.5 font-script text-[11px] text-[var(--tungsten)] transition-colors hover:border-[var(--tungsten)] hover:bg-[var(--tungsten)] hover:text-[var(--ink)]"
            >
              Say hello
            </a>
          </div>

          {/* Reel playback scroll progress bar */}
          <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
            <div
              className="h-full bg-[var(--tungsten)] transition-[width] duration-75"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </nav>

        <ClapperHero />

        <main id="main-content">
          <ScreeningRoom />
          <WritersRoom />
          <CinephileDesk />
          <EditBay />
          <EndCreditsCV />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
