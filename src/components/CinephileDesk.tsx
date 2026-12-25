import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Film, Music2 } from 'lucide-react';
import {
  CINEPHILE_LINKS,
  INTERESTS,
  MOVIE_GENRES,
  MUSIC_ARTISTS,
} from '../data/portfolio';
import { useSfx } from '../utils/sfx';
import { CopyButton } from './CopyButton';

const STICKER_COLORS = [
  'bg-[var(--lime)] text-[var(--ink)] -rotate-2',
  'bg-[var(--sun)] text-[var(--ink)] rotate-2',
  'bg-[var(--coral)] text-white -rotate-1',
  'bg-[var(--mint)] text-[var(--ink)] rotate-1',
  'bg-white text-[var(--ink)] -rotate-2',
  'bg-[var(--grape)] text-white rotate-2',
];

const GENRE_COLORS = [
  'bg-[var(--coral)] text-white -rotate-1',
  'bg-[var(--ink)] text-[var(--lime)] rotate-1',
  'bg-[var(--mint)] text-[var(--ink)] -rotate-1',
];

const ARTIST_VIBES: Record<string, string> = {
  'Sai Abhyankkar': 'Instant feel-good energy & infectious hooks.',
  Anirudh: 'Big-screen adrenaline — instant edit-bay fuel.',
  'Arijit Singh': 'Classic late-night headphones & main-character feelings.',
  'The Local Train': 'Raw indie rock for long drives and script drafts.',
  Farak: 'Fresh texture in the late-night rotation.',
  Zohaan: 'Moody replay value on quiet evenings.',
  'Mann Panu': 'Chill vibes tucked inside the regular playlist.',
  '& more': 'Always digging for the next underrated track.',
};

export function CinephileDesk() {
  const [selectedInterest, setSelectedInterest] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState(0);
  const [selectedArtist, setSelectedArtist] = useState(0);
  const { play } = useSfx();

  const currentInterest = INTERESTS[selectedInterest];
  const currentGenre = MOVIE_GENRES[selectedGenre];
  const currentArtist = MUSIC_ARTISTS[selectedArtist];

  return (
    <section
      id="cinephile-desk"
      className="no-print dot-paper-cobalt border-b-[3px] border-[var(--ink)] py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Letterboxd, Moctale & Interactive Favorite Genres */}
          <div className="lg:col-span-6">
            <span className="inline-block -rotate-2 rounded-full border-2 border-[var(--ink)] bg-[var(--lime)] px-4 py-1 font-hand text-xl font-bold text-[var(--ink)] pop-shadow-sm">
              genres over fav lists
            </span>
            <h2 className="font-display mt-3 text-[clamp(3rem,7vw,5rem)] leading-[0.92] font-extrabold tracking-[-0.03em] text-white">
              Watchlist &amp; Taste
            </h2>

            {/* Interactive Genres card */}
            <div className="pop-shadow mt-8 rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--sun)] p-6 text-[var(--ink)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Film className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-extrabold">Favorite Movie Genres</h3>
                </div>
                <span className="font-hand text-lg font-bold text-[var(--ink)]/75">tap!</span>
              </div>
              <p className="mt-2 font-hand text-xl font-bold text-[var(--ink)]/90">
                &ldquo;It&apos;s hard to pick favorite movies in a world this huge — so here are my
                genres instead.&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {MOVIE_GENRES.map((genre, idx) => (
                  <button
                    key={genre.label}
                    type="button"
                    onClick={() => {
                      play('pop');
                      setSelectedGenre(idx);
                    }}
                    aria-pressed={idx === selectedGenre}
                    className={`pop-btn cursor-pointer rounded-full border-[2.5px] border-[var(--ink)] px-4 py-1.5 text-sm font-extrabold ${
                      GENRE_COLORS[idx % GENRE_COLORS.length]
                    } ${idx === selectedGenre ? 'ring-4 ring-white/60' : ''}`}
                  >
                    {genre.label}
                  </button>
                ))}
              </div>
              <motion.p
                key={currentGenre.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-xl border-2 border-[var(--ink)] bg-white px-3.5 py-2 text-xs font-extrabold text-[var(--ink)]"
              >
                {currentGenre.label}: {currentGenre.note}
              </motion.p>
            </div>

            <div className="mt-6 space-y-5">
              {CINEPHILE_LINKS.map((item, idx) => (
                <div
                  key={item.platform}
                  className={`pop-shadow pop-press rounded-3xl border-[3px] border-[var(--ink)] p-6 text-[var(--ink)] ${
                    idx === 0 ? 'bg-[var(--chalk)]' : 'bg-[var(--lime)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-4xl font-extrabold">{item.platform}</h3>
                    <span className="rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold">
                      ID: <span className="select-all">{item.handle}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed font-medium text-[var(--ink)]/85">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pop-btn inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[var(--coral)]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    {item.copyableOnlyId && (
                      <CopyButton value={item.handle} label="Copy Moctale ID" variant="paper" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Music Artists + Interactive Hobby Sticker Cloud */}
          <div className="space-y-6 lg:col-span-6 lg:pt-12">
            {/* Interactive Artists on Repeat card */}
            <div className="pop-shadow-lg rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-6 text-[var(--ink)] sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 font-display text-3xl font-extrabold">
                  <Music2 className="h-6 w-6 text-[var(--coral)]" aria-hidden="true" />
                  <span>Artists on Repeat</span>
                </h3>
                <span className="font-hand text-xl font-bold text-[var(--ink-muted)]">
                  tap an artist!
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {MUSIC_ARTISTS.map((artist, idx) => (
                  <motion.button
                    key={artist}
                    type="button"
                    whileHover={{ scale: 1.06, rotate: 0 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      play('pop');
                      setSelectedArtist(idx);
                    }}
                    aria-pressed={idx === selectedArtist}
                    className={`pop-btn cursor-pointer rounded-full border-[2.5px] border-[var(--ink)] px-4 py-1.5 text-sm font-extrabold ${
                      STICKER_COLORS[idx % STICKER_COLORS.length]
                    } ${idx === selectedArtist ? 'ring-4 ring-[var(--cobalt)]/45' : ''}`}
                  >
                    {artist}
                  </motion.button>
                ))}
              </div>

              <motion.div
                key={currentArtist}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl border-2 border-[var(--ink)] bg-[var(--mint)] px-4 py-3"
              >
                <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--ink)]/75">
                  Now vibing to
                </p>
                <p className="font-display mt-0.5 text-xl font-extrabold">{currentArtist}</p>
                <p className="mt-0.5 text-xs font-bold text-[var(--ink)]/85">
                  {ARTIST_VIBES[currentArtist] ?? 'Regular rotation.'}
                </p>
              </motion.div>
            </div>

            {/* Interactive Hobby Sticker Cloud */}
            <div className="pop-shadow-lg rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--chalk)] p-6 text-[var(--ink)] sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-3xl font-extrabold">Hobbies &amp; Side Quests</h3>
                <span className="font-hand text-xl font-bold text-[var(--ink-muted)]">
                  tap any sticker!
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {INTERESTS.map((interest, idx) => {
                  const isActive = idx === selectedInterest;
                  return (
                    <motion.button
                      key={interest.label}
                      type="button"
                      whileHover={{ scale: 1.06, rotate: 0 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        play('pop');
                        setSelectedInterest(idx);
                      }}
                      className={`pop-btn cursor-pointer rounded-full border-[2.5px] border-[var(--ink)] px-4 py-2 text-sm font-extrabold ${
                        STICKER_COLORS[idx % STICKER_COLORS.length]
                      } ${isActive ? 'ring-4 ring-[var(--cobalt)]/45' : ''}`}
                    >
                      {interest.label}
                    </motion.button>
                  );
                })}
              </div>

              <motion.div
                key={currentInterest.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border-[2.5px] border-[var(--ink)] bg-[var(--sun)] p-5 pop-shadow-sm"
              >
                <p className="font-display text-xl font-extrabold">{currentInterest.label}</p>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink)]/90">
                  {currentInterest.note}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
