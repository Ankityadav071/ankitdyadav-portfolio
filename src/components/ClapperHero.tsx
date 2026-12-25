import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Film } from 'lucide-react';

const REEL_JUMPS = [
  { href: '#screening-room', code: 'REEL 01', label: 'Screening Room' },
  { href: '#writers-room', code: 'REEL 02', label: 'Writers’ Room' },
  { href: '#cinephile-desk', code: 'REEL 03', label: 'Watchlist & Music' },
  { href: '#edit-bay', code: 'REEL 04', label: 'Edit Bay' },
  { href: '#end-credits', code: 'REEL 05', label: 'Credits / CV' },
];

function formatTimecode(totalFrames: number): string {
  const fps = 24;
  const frames = totalFrames % fps;
  const totalSeconds = Math.floor(totalFrames / fps);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `01:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

export function ClapperHero() {
  const [frames, setFrames] = useState(24 * 12);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setFrames((prev) => prev + 1);
    }, 1000 / 8); // Smooth subtle editorial tick without heavy CPU churn
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header
      id="top"
      className="no-print relative overflow-hidden border-b border-[var(--rule)] bg-[var(--celluloid)] pt-20 pb-14 md:pt-24 md:pb-20"
    >
      {/* Subtle projection beam glow from top-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(229,169,59,0.5) 0%, rgba(201,59,59,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top clapperboard hinged arm */}
        <motion.div
          initial={{ rotate: -6, originX: 0, originY: 1 }}
          animate={{ rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.12 }}
          className="mb-0 overflow-hidden border border-[var(--rule-strong)] border-b-0"
          aria-hidden="true"
        >
          <div className="clapper-stripes h-7 w-full sm:h-9" />
        </motion.div>

        {/* Main 2.39:1 cinema gate slate */}
        <div className="bay-grid relative border border-[var(--rule-strong)] bg-[var(--bay)]/90 px-5 py-8 sm:px-10 sm:py-12 md:px-14 md:py-16">
          {/* Optical viewfinder corner registration brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-[var(--tungsten)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-[var(--tungsten)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-[var(--tungsten)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[var(--tungsten)]"
          />

          {/* Production metadata strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-script text-xs text-[var(--muted-stock)]">
              <span className="inline-flex items-center gap-2 text-[var(--script-paper)]">
                <span className="rec-dot h-2 w-2 rounded-full bg-[var(--slate-red)]" aria-hidden="true" />
                REC // 24 FPS
              </span>
              <span>HAPUR, INDIA</span>
              <span>SCENE 01 · TAKE 01</span>
            </div>
            <div
              className="font-script text-xs tracking-wider text-[var(--tungsten)]"
              aria-label="Timecode"
            >
              TC {formatTimecode(frames)}
            </div>
          </div>

          {/* Centerpiece poster typography (no headshot by design) */}
          <div className="py-10 md:py-14">
            <p className="font-script mb-4 text-xs text-[var(--tungsten)] sm:text-sm">
              INT. THE CUTTING ROOM — NIGHT
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(4.4rem,13vw,10.5rem)] leading-[0.86] font-black tracking-[-0.015em] text-[var(--script-paper)] uppercase"
            >
              Ankit Yadav
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid gap-6 border-t border-[var(--rule)] pt-7 md:grid-cols-12 md:items-end"
            >
              <p className="max-w-[58ch] text-base leading-relaxed text-[var(--script-paper)]/90 sm:text-lg md:col-span-8">
                Aspiring filmmaker, scriptwriter co-creating the{' '}
                <span className="font-script text-[var(--tungsten)]">Crystal Verse</span> and{' '}
                <span className="font-script text-[var(--tungsten)]">Zombieverse</span> draft
                universes, vibecoder building live web &amp; Android apps, meme editor, and Civil
                Engineering student.
              </p>
              <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
                <a
                  href="#screening-room"
                  className="inline-flex items-center gap-2 bg-[var(--tungsten)] px-5 py-3 text-sm font-semibold text-[var(--ink)] transition-transform hover:-translate-y-0.5"
                >
                  <Film className="h-4 w-4" aria-hidden="true" />
                  Enter Screening Room
                </a>
                <a
                  href="#end-credits"
                  className="inline-flex items-center gap-2 border border-[var(--rule-strong)] px-4 py-3 text-sm font-medium text-[var(--script-paper)] transition-colors hover:border-[var(--tungsten)] hover:text-[var(--tungsten)]"
                >
                  Read CV
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Perforated filmstrip quick-jump bar */}
          <div className="border-t border-[var(--rule)] pt-5">
            <div className="sprocket-strip mb-4 opacity-70" aria-hidden="true" />
            <nav aria-label="Reel jump links" className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {REEL_JUMPS.map((reel) => (
                <a
                  key={reel.href}
                  href={reel.href}
                  className="group border border-[var(--rule)] bg-[var(--celluloid)]/70 px-3 py-2.5 transition-colors hover:border-[var(--tungsten)]"
                >
                  <span className="font-script block text-[11px] text-[var(--tungsten)]">
                    {reel.code}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[var(--script-paper)] group-hover:text-[var(--tungsten)]">
                    {reel.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom production plate footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border border-t-0 border-[var(--rule-strong)] bg-[var(--celluloid)] px-5 py-2.5 font-script text-[11px] text-[var(--muted-stock)]">
          <span>DIR / DEV: ANKIT YADAV</span>
          <span>RATIO: 2.39:1 SCOPE</span>
          <span>CONTACT: ay4304550@gmail.com</span>
        </div>
      </div>
    </header>
  );
}
