import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ClapperHero } from './components/ClapperHero';
import { ScreeningRoom } from './components/ScreeningRoom';
import { WritersRoom } from './components/WritersRoom';
import { CinephileDesk } from './components/CinephileDesk';
import { EditBay } from './components/EditBay';
import { EndCreditsCV } from './components/EndCreditsCV';

const NAV_ITEMS = [
  { href: '#screening-room', label: 'Works' },
  { href: '#writers-room', label: 'Writers’ Room' },
  { href: '#cinephile-desk', label: 'Watchlist' },
  { href: '#edit-bay', label: 'Edit Bay' },
  { href: '#end-credits', label: 'CV' },
];

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 60);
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
      <div className="relative min-h-screen bg-[var(--void)] text-[var(--paper)]">
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-[var(--crimson)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--paper)]"
        >
          Skip to content
        </a>

        <div className="film-grain" aria-hidden="true" />

        {/* Ghost-transparent floating navbar that acquires subtle film tint on scroll */}
        <nav
          aria-label="Primary navigation"
          className={`no-print fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
            scrolled
              ? 'border-b border-[var(--hairline)] bg-[var(--void)]/85 backdrop-blur-md'
              : 'bg-transparent'
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-6 sm:px-10 md:px-14">
            <a
              href="#top"
              className="font-serif-display text-2xl font-normal italic text-[var(--paper)] transition-opacity hover:opacity-80"
            >
              Ankit Yadav
            </a>

            <div className="hidden items-center gap-8 md:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-normal text-[var(--paper)]/80 transition-colors hover:text-[var(--paper)]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <a
              href="mailto:ay4304550@gmail.com"
              className="border-b border-[var(--paper)]/45 pb-0.5 text-xs font-medium text-[var(--paper)] transition-colors hover:border-[var(--crimson)] hover:text-[#F48A81]"
            >
              Contact
            </a>
          </div>

          <div className="h-px w-full bg-transparent" aria-hidden="true">
            <div
              className="h-full bg-[var(--crimson)] transition-[width] duration-75"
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
