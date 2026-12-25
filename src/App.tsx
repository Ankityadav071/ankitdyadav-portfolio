import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ClapperHero } from './components/ClapperHero';
import { ScreeningRoom } from './components/ScreeningRoom';
import { WritersRoom } from './components/WritersRoom';
import { CinephileDesk } from './components/CinephileDesk';
import { EditBay } from './components/EditBay';
import { EndCreditsCV } from './components/EndCreditsCV';

const NAV_ITEMS = [
  { href: '#screening-room', label: 'Projects' },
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
      <div className="relative min-h-screen bg-[var(--chalk)] text-[var(--ink)]">
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:border-2 focus:border-[var(--ink)] focus:bg-[var(--lime)] focus:px-4 focus:py-2 focus:text-sm focus:font-extrabold"
        >
          Skip to content
        </a>

        {/* Floating Neo-Pop pill navigation */}
        <nav
          aria-label="Primary navigation"
          className="no-print fixed top-3 right-0 left-0 z-40 px-4 sm:px-6"
        >
          <div className="pop-shadow-sm mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-full border-[3px] border-[var(--ink)] bg-[var(--chalk)]/95 px-4 backdrop-blur-md sm:px-5">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-display text-xl font-extrabold tracking-tight text-[var(--ink)]"
            >
              <span className="inline-block h-3 w-3 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)]" />
              <span>ANKIT.</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-extrabold text-[var(--ink)] transition-colors hover:bg-[var(--sun)]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="mailto:ay4304550@gmail.com"
              className="rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-4 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[var(--lime)] hover:text-[var(--ink)]"
            >
              Say hi
            </a>
          </div>

          {/* Slim lime scroll bar centered below pill */}
          <div
            className="mx-auto mt-1 h-1 max-w-4xl overflow-hidden rounded-full bg-transparent"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-[var(--cobalt)] transition-[width] duration-75"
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
