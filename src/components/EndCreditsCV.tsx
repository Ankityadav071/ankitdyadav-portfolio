import { Mail, MapPin, Printer } from 'lucide-react';
import {
  CV_PROFILE,
  EDUCATION,
  LANGUAGES,
  SKILLS,
  SOCIALS,
} from '../data/portfolio';
import { CopyButton } from './CopyButton';

export function EndCreditsCV() {
  function handlePrint() {
    window.print();
  }

  return (
    <>
      <section
        id="end-credits"
        className="print-cv-root bg-[var(--paper)] py-24 text-[var(--ink)] md:py-36"
      >
        <div className="print-cv-inner mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
          {/* Open full-bleed Swiss editorial CV header */}
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--ink)] pb-10 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-serif-display text-[clamp(3.4rem,8vw,6.2rem)] leading-[0.88] font-light tracking-[-0.025em] text-[var(--ink)]">
                {CV_PROFILE.name}
              </h2>
              <p className="mt-4 max-w-[60ch] text-sm font-normal text-[var(--ink-soft)] sm:text-base">
                {CV_PROFILE.tagline}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--ink)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--crimson)]" aria-hidden="true" />
                  {CV_PROFILE.location}
                </span>
                <a
                  href={`mailto:${CV_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 border-b border-[var(--ink)]/35 pb-0.5 transition-colors hover:border-[var(--crimson)] hover:text-[var(--crimson)]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CV_PROFILE.email}</span>
                </a>
              </div>

              <div className="no-print flex flex-wrap items-center gap-6 pt-1">
                <CopyButton
                  value={CV_PROFILE.email}
                  label="Copy email"
                  variant="paper"
                />
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[var(--ink)] pb-0.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--crimson)] hover:text-[var(--crimson)]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save Redacted CV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Asymmetric 2-column open layout */}
          <div className="mt-14 grid gap-16 lg:grid-cols-12">
            {/* Profile + Education */}
            <div className="lg:col-span-7">
              <h3 className="font-serif-display text-3xl font-normal italic text-[var(--ink)]">
                Profile
              </h3>
              <p className="mt-4 max-w-[66ch] text-base leading-relaxed text-[var(--ink-soft)]">
                {CV_PROFILE.summary}
              </p>

              <h3 className="font-serif-display mt-14 text-3xl font-normal italic text-[var(--ink)]">
                Education
              </h3>
              <ol className="mt-5 divide-y divide-[var(--hairline-dark)] border-t border-[var(--hairline-dark)]">
                {EDUCATION.map((edu) => (
                  <li
                    key={`${edu.degree}-${edu.period}`}
                    className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="text-xs tabular-nums text-[var(--ink-soft)] sm:col-span-3">
                      {edu.period}
                    </span>
                    <div className="sm:col-span-9">
                      <p className="text-base font-semibold text-[var(--ink)]">{edu.degree}</p>
                      <p className="mt-1 text-sm text-[var(--ink-soft)]">{edu.institution}</p>
                      {edu.university && (
                        <p className="mt-0.5 text-xs text-[var(--ink-soft)]">{edu.university}</p>
                      )}
                      {(edu.score || edu.status) && (
                        <p className="mt-2 text-xs font-medium tabular-nums text-[var(--crimson)]">
                          {edu.score ?? edu.status}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Skills & Languages */}
            <div className="space-y-12 lg:col-span-5 lg:border-l lg:border-[var(--hairline-dark)] lg:pl-12">
              <div>
                <h3 className="font-serif-display text-3xl font-normal italic text-[var(--ink)]">
                  Technical &amp; Creative Skills
                </h3>
                <ul className="mt-5 divide-y divide-[var(--hairline-dark)] border-t border-[var(--hairline-dark)] text-sm text-[var(--ink)]">
                  {SKILLS.technical.map((skill) => (
                    <li key={skill} className="py-3">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif-display text-3xl font-normal italic text-[var(--ink)]">
                  Professional Skills
                </h3>
                <ul className="mt-5 divide-y divide-[var(--hairline-dark)] border-t border-[var(--hairline-dark)] text-sm text-[var(--ink)]">
                  {SKILLS.professional.map((skill) => (
                    <li key={skill} className="py-3">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif-display text-3xl font-normal italic text-[var(--ink)]">
                  Languages
                </h3>
                <p className="mt-4 text-sm text-[var(--ink)]">{LANGUAGES.join(' · ')}</p>
              </div>

              <p className="border-t border-[var(--hairline-dark)] pt-5 text-xs leading-relaxed text-[var(--ink-soft)]">
                Public-safe edition — private personal details and direct contact identifiers are
                intentionally omitted. Reach out via {CV_PROFILE.email} for collaborations or full
                CV requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stark obsidian End Credits Footer */}
      <footer className="no-print bg-[var(--void)] py-16 text-[var(--paper)]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 sm:px-10 md:flex-row md:items-end md:px-14">
          <div>
            <p className="font-serif-display text-5xl font-light italic text-[var(--paper)] sm:text-6xl">
              Fin.
            </p>
            <p className="mt-2 text-xs text-[var(--silver)]">
              Ankit Yadav — Hapur, India
            </p>
          </div>

          <nav aria-label="Social links" className="flex flex-wrap gap-x-8 gap-y-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--silver)] transition-colors hover:text-[var(--paper)]"
              >
                {social.label} ({social.handle})
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
