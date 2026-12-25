import { Mail, MapPin, Printer } from 'lucide-react';
import {
  CV_PROFILE,
  DRAFT_UNIVERSES,
  EDUCATION,
  LANGUAGES,
  PROJECTS,
  SKILLS,
  SOCIALS,
} from '../data/portfolio';
import { CopyButton } from './CopyButton';

const SKILL_PILLS = [
  'bg-[var(--lime)] text-[var(--ink)]',
  'bg-[var(--sun)] text-[var(--ink)]',
  'bg-[var(--mint)] text-[var(--ink)]',
  'bg-[var(--coral)] text-white',
  'bg-[var(--cobalt)] text-white',
];

const PROJECT_BADGES = [
  'bg-[var(--lime)]',
  'bg-[var(--coral)] text-white',
  'bg-[var(--sun)]',
  'bg-[var(--mint)]',
  'bg-[var(--grape)] text-white',
  'bg-[var(--chalk-soft)]',
];

export function EndCreditsCV() {
  function handlePrint() {
    window.print();
  }

  return (
    <>
      <section
        id="end-credits"
        className="print-cv-root dot-paper py-20 text-[var(--ink)] md:py-28"
      >
        <div className="print-cv-wrap mx-auto max-w-6xl px-5 sm:px-8">
          <div className="no-print mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="inline-block rotate-1 rounded-full border-2 border-[var(--ink)] bg-[var(--mint)] px-4 py-1 font-hand text-xl font-bold pop-shadow-sm">
                the serious-ish part
              </span>
              <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em]">
                My CV
              </h2>
            </div>

            <div className="flex flex-col items-start gap-1.5 md:items-end">
              <button
                type="button"
                onClick={handlePrint}
                className="pop-btn inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--lime)] px-5 py-3 text-sm font-extrabold text-[var(--ink)]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print / Save Redacted CV</span>
              </button>
              <span className="text-[11px] font-bold text-[var(--ink-muted)]">
                Tip: enable &ldquo;Background graphics&rdquo; for full color PDF
              </span>
            </div>
          </div>

          {/* One unified colorful Neo-Pop CV card (beautiful on screen AND single-page A4 PDF) */}
          <div className="print-cv-sheet pop-shadow-lg rounded-3xl border-[3px] border-[var(--ink)] bg-white p-6 sm:p-10 md:p-12">
            {/* Vibrant header block */}
            <div className="print-cv-header flex flex-col justify-between gap-5 rounded-2xl border-[3px] border-[var(--ink)] bg-[var(--lime)] p-5 sm:p-7 md:flex-row md:items-end">
              <div>
                <h3 className="print-cv-name font-display text-5xl leading-[0.9] font-extrabold text-[var(--ink)] sm:text-6xl">
                  {CV_PROFILE.name}
                </h3>
                <p className="print-cv-tagline mt-2 text-sm font-extrabold text-[var(--ink)]/85 sm:text-base">
                  {CV_PROFILE.tagline}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2 md:items-end">
                <span className="print-cv-chip inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold text-[var(--ink)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--coral)]" aria-hidden="true" />
                  {CV_PROFILE.location}
                </span>
                <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
                  <a
                    href={`mailto:${CV_PROFILE.email}`}
                    className="print-cv-chip inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--sun)] px-3 py-1 text-xs font-extrabold text-[var(--ink)] hover:bg-white"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{CV_PROFILE.email}</span>
                  </a>
                  <CopyButton
                    value={CV_PROFILE.email}
                    label="Copy email"
                    variant="paper"
                    className="no-print"
                  />
                </div>
                <p className="hidden print:block text-[9px] font-extrabold text-[var(--ink)]/80">
                  github.com/Ankityadav071 · ankityadav071.github.io/ankitdyadav-portfolio
                </p>
              </div>
            </div>

            {/* Colorful 2-column grid (forced side-by-side in A4 print!) */}
            <div className="print-cv-grid mt-7 grid gap-8 lg:grid-cols-12">
              {/* Left main column */}
              <div className="print-cv-main space-y-6 lg:col-span-7">
                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--sun)] px-3 py-1 font-display text-sm font-extrabold">
                    Profile
                  </h4>
                  <p className="print-cv-text mt-2.5 max-w-[65ch] text-sm leading-relaxed font-medium text-[var(--ink)]/90 sm:text-base">
                    {CV_PROFILE.summary}
                  </p>
                </div>

                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--lime)] px-3 py-1 font-display text-sm font-extrabold">
                    Education
                  </h4>
                  <ol className="print-cv-edu-list mt-3 space-y-3">
                    {EDUCATION.map((edu) => (
                      <li
                        key={`${edu.degree}-${edu.period}`}
                        className="print-cv-edu-card rounded-2xl border-2 border-[var(--ink)] bg-[var(--chalk)] p-3.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="print-cv-edu-title text-sm font-extrabold sm:text-base">
                            {edu.degree}
                          </p>
                          <span className="print-cv-pill rounded-full border border-[var(--ink)] bg-white px-2.5 py-0.5 text-[11px] font-bold tabular-nums">
                            {edu.period}
                          </span>
                        </div>
                        <p className="print-cv-muted mt-0.5 text-xs font-medium text-[var(--ink-muted)] sm:text-sm">
                          {edu.institution}
                        </p>
                        {edu.university && (
                          <p className="print-cv-muted text-[11px] font-medium text-[var(--ink-muted)]">
                            {edu.university}
                          </p>
                        )}
                        {(edu.score || edu.status) && (
                          <p className="print-cv-score mt-1.5 inline-block rounded-md border border-[var(--ink)] bg-[var(--sun)] px-2 py-0.5 text-[11px] font-extrabold tabular-nums">
                            {edu.score ?? edu.status}
                          </p>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Selected Projects (compact colorful cards — shown cleanly in print too!) */}
                <div className="print-cv-projects">
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--coral)] px-3 py-1 font-display text-sm font-extrabold text-white">
                    Selected Projects
                  </h4>
                  <div className="print-cv-proj-grid mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {PROJECTS.map((project, idx) => (
                      <div
                        key={`cv-proj-${project.id}`}
                        className="print-cv-proj-card rounded-xl border-2 border-[var(--ink)] bg-[var(--chalk)] p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="print-cv-proj-title font-display text-sm font-extrabold">
                            {project.title}
                          </span>
                          <span
                            className={`print-cv-proj-badge rounded-full border border-[var(--ink)] px-2 py-0.5 text-[9px] font-extrabold ${
                              PROJECT_BADGES[idx % PROJECT_BADGES.length]
                            }`}
                          >
                            {project.repo.visibility === 'public' ? 'Public' : 'Private'}
                          </span>
                        </div>
                        <p className="print-cv-muted mt-1 text-[11px] font-medium leading-snug text-[var(--ink-muted)]">
                          {project.liveUrl
                            ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                            : `${project.platform} · ${project.language}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right sidebar column */}
              <div className="print-cv-side space-y-6 lg:col-span-5">
                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--coral)] px-3 py-1 font-display text-sm font-extrabold text-white">
                    Technical &amp; Creative Skills
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SKILLS.technical.map((skill, idx) => (
                      <span
                        key={skill}
                        className={`print-cv-skill rounded-full border-2 border-[var(--ink)] px-3 py-1 text-xs font-extrabold ${
                          SKILL_PILLS[idx % SKILL_PILLS.length]
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--cobalt)] px-3 py-1 font-display text-sm font-extrabold text-white">
                    Professional Skills
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SKILLS.professional.map((skill) => (
                      <span
                        key={skill}
                        className="print-cv-skill rounded-full border-2 border-[var(--ink)] bg-[var(--chalk)] px-3 py-1 text-xs font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--sun)] px-3 py-1 font-display text-sm font-extrabold">
                    Creative Writing
                  </h4>
                  <div className="mt-3 space-y-2.5">
                    {DRAFT_UNIVERSES.map((u, idx) => (
                      <div
                        key={`cv-write-${u.id}`}
                        className={`print-cv-write-card rounded-2xl border-2 border-[var(--ink)] p-3 ${
                          idx === 0 ? 'bg-[var(--chalk)]' : 'bg-[var(--mint)]/35'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-extrabold">{u.title}</span>
                          <span className="text-[10px] font-bold text-[var(--ink-muted)]">
                            {u.role}
                          </span>
                        </div>
                        <p className="print-cv-muted mt-1 text-[11px] font-medium leading-snug text-[var(--ink)]/85">
                          {u.logline}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--mint)] px-3 py-1 font-display text-sm font-extrabold">
                    Languages
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {LANGUAGES.map((lang) => (
                      <span
                        key={lang}
                        className="print-cv-skill rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="print-cv-label inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--grape)] px-3 py-1 font-display text-sm font-extrabold text-white">
                    Links
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {SOCIALS.map((s) => (
                      <span
                        key={`cv-social-${s.label}`}
                        className="print-cv-link rounded-full border border-[var(--ink)] bg-[var(--chalk)] px-2.5 py-0.5 text-[11px] font-bold"
                      >
                        {s.label}: {s.handle}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="print-cv-note rounded-2xl border-2 border-dashed border-[var(--ink)]/35 bg-[var(--chalk)] p-3.5 text-[11px] font-medium text-[var(--ink-muted)]">
                  Public-safe edition — private personal details and direct contact identifiers are
                  intentionally redacted. Email {CV_PROFILE.email} for collaborations or full CV
                  requests.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing kinetic marquee tape */}
      <div
        aria-hidden="true"
        className="no-print overflow-hidden border-t-[3px] border-[var(--ink)] bg-[var(--coral)] py-3"
      >
        <div className="marquee-track items-center gap-8">
          {[
            'THANKS FOR SCROLLING',
            'LET’S MAKE SOMETHING COOL',
            'ay4304550@gmail.com',
            '@ankitd.yadav',
            'THANKS FOR SCROLLING',
            'LET’S MAKE SOMETHING COOL',
            'ay4304550@gmail.com',
            '@ankitd.yadav',
          ].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="font-display flex items-center gap-8 text-xl font-extrabold whitespace-nowrap text-white sm:text-2xl"
            >
              <span>{text}</span>
              <span className="inline-block h-2.5 w-2.5 rounded-full border border-[var(--ink)] bg-[var(--lime)]" />
            </span>
          ))}
        </div>
      </div>

      {/* Joyful Neo-Pop Wrap Footer */}
      <footer className="no-print border-t-[3px] border-[var(--ink)] bg-[var(--ink)] py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-5xl leading-none font-extrabold text-[var(--lime)] sm:text-6xl">
              That&apos;s a wrap!
            </p>
            <p className="mt-2 font-hand text-2xl text-white/85">
              made with vibes, cinema &amp; way too much coffee — Ankit Yadav
            </p>
          </div>

          <nav aria-label="Social links" className="flex flex-wrap gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[var(--lime)] hover:bg-[var(--lime)] hover:text-[var(--ink)]"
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
