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
  'bg-[var(--lime)]',
  'bg-[var(--sun)]',
  'bg-[var(--mint)]',
  'bg-[var(--coral)] text-white',
  'bg-[var(--cobalt)] text-white',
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
        {/* On-screen Neo-Pop Zine CV */}
        <div className="no-print mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="inline-block rotate-1 rounded-full border-2 border-[var(--ink)] bg-[var(--mint)] px-4 py-1 font-hand text-xl font-bold pop-shadow-sm">
                the serious-ish part
              </span>
              <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em]">
                My CV
              </h2>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="pop-btn inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-[3px] border-[var(--ink)] bg-[var(--lime)] px-5 py-3 text-sm font-extrabold text-[var(--ink)]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save Redacted CV</span>
            </button>
          </div>

          <div className="pop-shadow-lg rounded-3xl border-[3px] border-[var(--ink)] bg-white p-6 sm:p-10 md:p-12">
            <div className="flex flex-col justify-between gap-6 border-b-[3px] border-[var(--ink)] pb-8 md:flex-row md:items-end">
              <div>
                <h3 className="font-display text-5xl leading-[0.9] font-extrabold sm:text-6xl">
                  {CV_PROFILE.name}
                </h3>
                <p className="mt-2.5 text-sm font-bold text-[var(--ink-muted)] sm:text-base">
                  {CV_PROFILE.tagline}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2.5 md:items-end">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                  <MapPin className="h-4 w-4 text-[var(--coral)]" aria-hidden="true" />
                  {CV_PROFILE.location}
                </span>
                <div className="flex flex-wrap items-center gap-3 md:justify-end">
                  <a
                    href={`mailto:${CV_PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold underline decoration-[var(--cobalt)] decoration-2 underline-offset-4 hover:text-[var(--cobalt)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{CV_PROFILE.email}</span>
                  </a>
                  <CopyButton
                    value={CV_PROFILE.email}
                    label="Copy email"
                    variant="paper"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h4 className="inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--sun)] px-3 py-1 font-display text-sm font-extrabold">
                  Profile
                </h4>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed font-medium text-[var(--ink)]/90 sm:text-base">
                  {CV_PROFILE.summary}
                </p>

                <h4 className="mt-9 inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--lime)] px-3 py-1 font-display text-sm font-extrabold">
                  Education
                </h4>
                <ol className="mt-4 space-y-4">
                  {EDUCATION.map((edu) => (
                    <li
                      key={`${edu.degree}-${edu.period}`}
                      className="rounded-2xl border-2 border-[var(--ink)] bg-[var(--chalk)] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-base font-extrabold">{edu.degree}</p>
                        <span className="rounded-full border border-[var(--ink)] bg-white px-2.5 py-0.5 text-xs font-bold tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                        {edu.institution}
                      </p>
                      {edu.university && (
                        <p className="text-xs font-medium text-[var(--ink-muted)]">
                          {edu.university}
                        </p>
                      )}
                      {(edu.score || edu.status) && (
                        <p className="mt-2 inline-block rounded-md border border-[var(--ink)] bg-[var(--sun)] px-2 py-0.5 text-xs font-extrabold tabular-nums">
                          {edu.score ?? edu.status}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-8 lg:col-span-5">
                <div>
                  <h4 className="inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--coral)] px-3 py-1 font-display text-sm font-extrabold text-white">
                    Technical &amp; Creative Skills
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SKILLS.technical.map((skill, idx) => (
                      <span
                        key={skill}
                        className={`rounded-full border-2 border-[var(--ink)] px-3.5 py-1.5 text-xs font-extrabold ${
                          SKILL_PILLS[idx % SKILL_PILLS.length]
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--cobalt)] px-3 py-1 font-display text-sm font-extrabold text-white">
                    Professional Skills
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {SKILLS.professional.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border-2 border-[var(--ink)] bg-[var(--chalk)] px-3.5 py-1.5 text-xs font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="inline-block rounded-lg border-2 border-[var(--ink)] bg-[var(--mint)] px-3 py-1 font-display text-sm font-extrabold">
                    Languages
                  </h4>
                  <p className="mt-3 text-base font-extrabold">{LANGUAGES.join(' · ')}</p>
                </div>

                <div className="rounded-2xl border-2 border-dashed border-[var(--ink)]/35 bg-[var(--chalk)] p-4 text-xs font-medium text-[var(--ink-muted)]">
                  Public-safe edition — private personal details and direct contact identifiers are
                  intentionally redacted. Email {CV_PROFILE.email} for collaborations or full CV
                  requests.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated executive single-page A4 print resume (hidden on screen) */}
        <article className="print-resume hidden" aria-hidden="true">
          <header className="print-resume-header">
            <div>
              <h1>{CV_PROFILE.name}</h1>
              <p className="print-resume-subtitle">{CV_PROFILE.tagline}</p>
            </div>
            <div className="print-resume-contact">
              <div>{CV_PROFILE.location}</div>
              <div>{CV_PROFILE.email}</div>
              <div>github.com/Ankityadav071</div>
              <div>ankityadav071.github.io/ankitdyadav-portfolio</div>
            </div>
          </header>

          <section className="print-resume-summary">
            <h2>Profile</h2>
            <p>{CV_PROFILE.summary}</p>
          </section>

          <div className="print-resume-grid">
            <div className="print-resume-main">
              <section className="print-resume-block">
                <h2>Education</h2>
                <ul className="print-resume-list">
                  {EDUCATION.map((edu) => (
                    <li key={`print-${edu.degree}-${edu.period}`} className="print-resume-edu-item">
                      <div className="print-resume-row">
                        <strong>{edu.degree}</strong>
                        <span className="print-resume-date">{edu.period}</span>
                      </div>
                      <div className="print-resume-muted">{edu.institution}</div>
                      {edu.university && <div className="print-resume-muted">{edu.university}</div>}
                      {(edu.score || edu.status) && (
                        <div className="print-resume-score">{edu.score ?? edu.status}</div>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="print-resume-block">
                <h2>Selected Projects</h2>
                <ul className="print-resume-list">
                  {PROJECTS.map((project) => (
                    <li key={`print-${project.id}`} className="print-resume-proj-item">
                      <div className="print-resume-row">
                        <strong>
                          {project.title}
                          <span className="print-resume-tag"> — {project.statusLabel}</span>
                        </strong>
                        <span className="print-resume-date">{project.platform}</span>
                      </div>
                      <div className="print-resume-muted">{project.tagline}</div>
                      <div className="print-resume-meta">
                        {project.liveUrl && <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>}
                        {project.liveUrl && <span> · </span>}
                        <span>
                          {project.repo.visibility === 'public'
                            ? `github.com/${project.repo.owner}/${project.repo.name}`
                            : `${project.repo.owner}/${project.repo.name} (Private Repo)`}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="print-resume-side">
              <section className="print-resume-block">
                <h2>Technical &amp; Creative Skills</h2>
                <ul className="print-resume-bullets">
                  {SKILLS.technical.map((skill) => (
                    <li key={`pt-${skill}`}>{skill}</li>
                  ))}
                </ul>
              </section>

              <section className="print-resume-block">
                <h2>Professional Skills</h2>
                <ul className="print-resume-bullets">
                  {SKILLS.professional.map((skill) => (
                    <li key={`pp-${skill}`}>{skill}</li>
                  ))}
                </ul>
              </section>

              <section className="print-resume-block">
                <h2>Creative Writing</h2>
                <ul className="print-resume-list">
                  {DRAFT_UNIVERSES.map((u) => (
                    <li key={`pw-${u.id}`} className="print-resume-edu-item">
                      <strong>{u.title}</strong>
                      <div className="print-resume-muted">{u.role}</div>
                      <div className="print-resume-desc">{u.logline}</div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="print-resume-block">
                <h2>Languages</h2>
                <p className="print-resume-plain">{LANGUAGES.join(' · ')}</p>
              </section>

              <section className="print-resume-block">
                <h2>Profiles</h2>
                <ul className="print-resume-bullets">
                  {SOCIALS.map((s) => (
                    <li key={`ps-${s.label}`}>
                      <strong>{s.label}:</strong> {s.handle}
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>

          <footer className="print-resume-footer">
            Public-safe redacted CV edition — for direct inquiries or full CV requests, contact{' '}
            {CV_PROFILE.email}.
          </footer>
        </article>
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
