import { ArrowUpRight } from 'lucide-react';
import { CINEPHILE_LINKS, INTERESTS } from '../data/portfolio';
import { CopyButton } from './CopyButton';

export function CinephileDesk() {
  return (
    <section
      id="cinephile-desk"
      className="no-print bg-[var(--void)] py-24 text-[var(--paper)] md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left: Sculptural oversized links for Letterboxd & Moctale */}
          <div className="lg:col-span-6">
            <h2 className="font-serif-display text-[clamp(3.2rem,7vw,5.6rem)] leading-[0.9] font-light tracking-[-0.02em] text-[var(--paper)]">
              Watchlist <span className="italic">&amp;</span> Taste
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed font-light text-[var(--silver)] sm:text-base">
              Movies shape how I think about framing, sound, and silence. Find my film logs on
              Letterboxd and Moctale.
            </p>

            <div className="mt-12 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {CINEPHILE_LINKS.map((item) => (
                <div key={item.platform} className="py-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-serif-display text-5xl leading-none font-light text-[var(--paper)] sm:text-6xl">
                      {item.platform}
                    </h3>
                    <span className="text-sm text-[var(--silver)]">
                      ID:{' '}
                      <span className="select-all font-medium text-[var(--paper)]">
                        {item.handle}
                      </span>
                    </span>
                  </div>

                  <p className="mt-3 max-w-[48ch] text-sm leading-relaxed font-light text-[var(--silver)]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-6">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border-b border-[var(--paper)]/40 pb-0.5 text-xs font-medium text-[var(--paper)] transition-colors hover:border-[var(--crimson)] hover:text-[#F48A81]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {item.copyableOnlyId && (
                      <CopyButton value={item.handle} label="Copy Moctale ID" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Quiet poetic Music & Hobbies index */}
          <div className="lg:col-span-6 lg:pt-16">
            <h3 className="font-serif-display text-3xl font-light italic text-[var(--paper)] sm:text-4xl">
              Music, Craft &amp; Off-Clock Loop
            </h3>

            <ul className="mt-8 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
              {INTERESTS.map((interest) => (
                <li
                  key={interest.label}
                  className="grid gap-1 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <p className="text-base font-medium text-[var(--paper)] sm:col-span-5">
                    {interest.label}
                  </p>
                  <p className="text-sm leading-relaxed font-light text-[var(--silver)] sm:col-span-7">
                    {interest.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
