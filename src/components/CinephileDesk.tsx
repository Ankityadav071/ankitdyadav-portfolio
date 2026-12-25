import { ExternalLink, Music2, Ticket } from 'lucide-react';
import { CINEPHILE_LINKS, INTERESTS } from '../data/portfolio';
import { CopyButton } from './CopyButton';

export function CinephileDesk() {
  return (
    <section
      id="cinephile-desk"
      className="no-print border-b border-[var(--rule)] bg-[var(--celluloid)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-b border-[var(--rule)] pb-8">
          <p className="font-script text-xs text-[var(--tungsten)]">
            REEL 03 // MOVIES, MUSIC &amp; HOBBIES
          </p>
          <h2 className="font-display mt-2 text-[clamp(3rem,7vw,5.25rem)] leading-[0.88] font-black text-[var(--script-paper)] uppercase">
            Cinephile Desk
          </h2>
          <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[var(--muted-stock)] sm:text-base">
            Movies shape how I think about pacing, sound, and silence. Find my watch logs on
            Letterboxd and Moctale — and the hobbies running in the background while I write and
            build.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Perforated admission-ticket cards for Letterboxd & Moctale */}
          <div className="space-y-5 lg:col-span-6">
            {CINEPHILE_LINKS.map((item, idx) => (
              <div
                key={item.platform}
                className="relative flex flex-col justify-between border border-[var(--rule-strong)] bg-[var(--bay)] sm:flex-row"
              >
                {/* Ticket stub left notch decoration */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -left-2.5 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--rule-strong)] bg-[var(--celluloid)]"
                />
                <div className="flex-1 p-6 pl-7">
                  <div className="flex items-center gap-2 font-script text-[11px] text-[var(--tungsten)]">
                    <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>ADMIT ONE // PASS 0{idx + 1}</span>
                  </div>
                  <h3 className="font-display mt-2 text-4xl leading-none font-black text-[var(--script-paper)] uppercase">
                    {item.platform}
                  </h3>
                  <p className="font-script mt-2 text-sm text-[var(--tungsten)]">
                    ID: <span className="select-all text-[var(--script-paper)]">{item.handle}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-stock)]">
                    {item.description}
                  </p>
                </div>

                {/* Perforated stub right panel */}
                <div className="flex flex-col justify-center gap-2.5 border-t border-dashed border-[var(--rule-strong)] bg-[var(--celluloid)]/60 p-5 sm:w-48 sm:border-t-0 sm:border-l">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[var(--tungsten)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:bg-[#f0b951]"
                  >
                    {item.ctaLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {item.copyableOnlyId && (
                    <CopyButton
                      value={item.handle}
                      label="Copy Moctale ID"
                      className="justify-center"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Soundtrack & Hobbies index */}
          <div className="border border-[var(--rule-strong)] bg-[var(--bay)] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--rule)] pb-4">
              <div className="flex items-center gap-2.5">
                <Music2 className="h-4 w-4 text-[var(--tungsten)]" aria-hidden="true" />
                <h3 className="font-script text-xs text-[var(--tungsten)]">
                  SIDE B // MUSIC &amp; HOBBIES
                </h3>
              </div>
              <span className="font-script text-[11px] text-[var(--muted-stock)]">
                OFF-CLOCK LOOP
              </span>
            </div>

            <ul className="divide-y divide-[var(--rule)]">
              {INTERESTS.map((interest) => (
                <li key={interest.label} className="py-4">
                  <p className="text-base font-semibold text-[var(--script-paper)]">
                    {interest.label}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted-stock)]">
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
