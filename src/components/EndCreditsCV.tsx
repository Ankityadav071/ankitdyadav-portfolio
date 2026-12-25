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
    <section
      id="end-credits"
      className="print-cv-root bg-[var(--celluloid)] pt-20 pb-14 md:pt-28 md:pb-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="no-print mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-script text-xs text-[var(--tungsten)]">
              REEL 05 // CREDITS &amp; PUBLIC CV
            </p>
            <h2 className="font-display mt-2 text-[clamp(3rem,7vw,5.25rem)] leading-[0.88] font-black text-[var(--script-paper)] uppercase">
              End Credits &amp; CV
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[var(--muted-stock)]">
              Public-safe edition — personal phone number, date of birth, family details, and street
              address are intentionally redacted.
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-[var(--tungsten)] bg-[var(--tungsten-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--tungsten)] transition-colors hover:bg-[var(--tungsten)] hover:text-[var(--ink)]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save Redacted CV</span>
          </button>
        </div>

        {/* Blueprint meets screenplay CV sheet */}
        <div className="script-sheet blueprint-grid print-cv-sheet relative p-6 sm:p-10 md:p-12">
          <div className="flex flex-col justify-between gap-6 border-b-2 border-[#191519] pb-7 md:flex-row md:items-end">
            <div>
              <h3 className="font-display text-5xl leading-[0.88] font-black text-[#191519] uppercase sm:text-6xl">
                {CV_PROFILE.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#3B333A] sm:text-base">
                {CV_PROFILE.tagline}
              </p>
            </div>

            <div className="space-y-2 text-sm text-[#191519]">
              <div className="flex items-center gap-2 md:justify-end">
                <MapPin className="h-4 w-4 text-[#6E4B0A]" aria-hidden="true" />
                <span>{CV_PROFILE.location}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 md:justify-end">
                <a
                  href={`mailto:${CV_PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-script text-xs font-bold underline decoration-[#6E4B0A]/60 underline-offset-4 hover:text-[#6E4B0A] sm:text-sm"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{CV_PROFILE.email}</span>
                </a>
                <CopyButton
                  value={CV_PROFILE.email}
                  label="Copy email"
                  variant="paper"
                  className="no-print"
                />
              </div>
            </div>
          </div>

          {/* Profile summary */}
          <div className="mt-7 border-b border-[#191519]/20 pb-7">
            <h4 className="font-script text-xs font-bold text-[#6E4B0A]">PROFILE</h4>
            <p className="mt-2.5 max-w-[72ch] text-sm leading-relaxed text-[#252025] sm:text-base">
              {CV_PROFILE.summary}
            </p>
          </div>

          {/* Main 2-column body */}
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            {/* Education */}
            <div className="lg:col-span-7">
              <h4 className="font-script text-xs font-bold text-[#6E4B0A]">EDUCATION</h4>
              <ol className="mt-4 divide-y divide-[#191519]/15 border-t border-[#191519]/15">
                {EDUCATION.map((edu) => (
                  <li key={`${edu.degree}-${edu.period}`} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-base font-bold text-[#191519]">{edu.degree}</p>
                      <span className="font-script text-xs text-[#51484E]">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#3B333A]">{edu.institution}</p>
                    {edu.university && (
                      <p className="text-xs text-[#51484E]">{edu.university}</p>
                    )}
                    {(edu.score || edu.status) && (
                      <p className="font-script mt-1.5 text-xs font-bold text-[#6E4B0A]">
                        {edu.score ?? edu.status}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            {/* Skills & Languages */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h4 className="font-script text-xs font-bold text-[#6E4B0A]">
                  TECHNICAL &amp; CREATIVE SKILLS
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#252025]">
                  {SKILLS.technical.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#191519]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-script text-xs font-bold text-[#6E4B0A]">
                  PROFESSIONAL SKILLS
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SKILLS.professional.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#191519]/30 px-2.5 py-1 text-xs font-medium text-[#191519]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-script text-xs font-bold text-[#6E4B0A]">LANGUAGES</h4>
                <p className="mt-2.5 text-sm font-medium text-[#191519]">
                  {LANGUAGES.join('  /  ')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#191519]/20 pt-4 font-script text-[11px] text-[#51484E]">
            <p>
              REDACTED PUBLIC EDITION — For direct inquiries, collaborations, or full CV requests,
              reach out at {CV_PROFILE.email}.
            </p>
          </div>
        </div>

        {/* Cinema End Credits Footer */}
        <footer className="no-print mt-14 border-t border-[var(--rule)] pt-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl font-black tracking-wide text-[var(--script-paper)] uppercase">
                FIN.
              </p>
              <p className="font-script mt-1 text-xs text-[var(--muted-stock)]">
                Written, built &amp; vibecoded by Ankit Yadav · Hapur, India
              </p>
            </div>

            <nav aria-label="Social links" className="flex flex-wrap gap-x-5 gap-y-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-script text-xs text-[var(--script-paper)]/85 transition-colors hover:text-[var(--tungsten)]"
                >
                  {social.label} ({social.handle})
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </section>
  );
}
