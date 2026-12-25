import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_ART } from '../data/portfolio';

export function ClapperHero() {
  return (
    <header
      id="top"
      className="no-print relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[var(--void)]"
    >
      {/* Full-bleed theatrical projection booth photograph with slow Ken Burns drift */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={HERO_ART.image}
          alt=""
          className="hero-drift h-full w-full object-cover object-[70%_center]"
        />
        {/* Seamless obsidian vignette melting into left typography and next section */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(7,7,8,0.92) 0%, rgba(7,7,8,0.68) 42%, rgba(7,7,8,0.18) 76%, rgba(7,7,8,0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(7,7,8,1) 0%, rgba(7,7,8,0.52) 26%, rgba(7,7,8,0.08) 65%, rgba(7,7,8,0.58) 100%)',
          }}
        />
      </div>

      {/* Bottom-aligned monumental auteur title sequence */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-12 sm:px-10 md:px-14 md:pb-16 lg:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[clamp(4.2rem,12.5vw,10.8rem)] leading-[0.86] font-light tracking-[-0.025em] text-[var(--paper)]"
        >
          Ankit{' '}
          <span className="italic font-normal text-[var(--paper)]">Yadav</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col justify-between gap-8 border-t border-[var(--hairline)] pt-6 md:flex-row md:items-end"
        >
          <p className="max-w-[54ch] text-base leading-relaxed font-light text-[var(--paper)]/85 sm:text-lg">
            Aspiring filmmaker and scriptwriter co-creating{' '}
            <em className="font-serif-display text-xl italic text-[var(--paper)]">
              Crystal Verse
            </em>{' '}
            and{' '}
            <em className="font-serif-display text-xl italic text-[var(--paper)]">
              Zombieverse
            </em>
            . Vibecoder shipping web and Android apps, meme editor at{' '}
            <span className="text-[var(--paper)]">@ankitd.yadav</span>, and Civil Engineering
            student in Hapur, India.
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-7">
            <a
              href="#screening-room"
              className="group inline-flex items-center gap-2 border-b border-[var(--paper)] pb-1.5 text-sm font-medium text-[var(--paper)] transition-colors hover:border-[var(--crimson)] hover:text-[#F48A81]"
            >
              <span>Selected Works</span>
            </a>
            <a
              href="#end-credits"
              className="inline-flex items-center gap-1.5 text-sm font-normal text-[var(--silver)] transition-colors hover:text-[var(--paper)]"
            >
              <span>Curriculum Vitae</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
