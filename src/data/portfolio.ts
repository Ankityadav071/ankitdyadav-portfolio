import heroCinemaImg from '../assets/hero-cinema.jpg';
import posterRavenImg from '../assets/poster-raven.jpg';
import posterReviewmyxImg from '../assets/poster-reviewmyx.jpg';
import posterScriptshowImg from '../assets/poster-scriptshow.jpg';
import posterDrishyaImg from '../assets/poster-drishya.jpg';
import posterVaultImg from '../assets/poster-vault.jpg';
import posterCkpImg from '../assets/poster-ckp.jpg';
import crystalVerseImg from '../assets/crystal-verse.jpg';
import zombieverseImg from '../assets/zombieverse.jpg';
import logoRaven from '../assets/logos/raven.png';
import logoReviewmyx from '../assets/logos/reviewmyx.png';
import logoScriptshow from '../assets/logos/scriptshow.png';
import logoCkp from '../assets/logos/ckp.png';
import logoAlbumVault from '../assets/logos/album-vault.svg';

export type ProjectStatus = 'live' | 'in-progress' | 'vault' | 'archived';

export type ProjectRepo =
  | {
      name: string;
      owner: string;
      visibility: 'public';
      url: string;
    }
  | {
      name: string;
      owner: string;
      visibility: 'private';
    };

export interface Project {
  id: string;
  title: string;
  nativeTitle?: string;
  tagline: string;
  status: ProjectStatus;
  statusLabel: string;
  statusNote?: string;
  year: string;
  platform: string;
  language: string;
  role: string;
  synopsis: string;
  highlights: string[];
  liveUrl?: string;
  liveLabel?: string;
  posterImage: string;
  posterAlt: string;
  logoImage?: string;
  logoAlt?: string;
  repo: ProjectRepo;
}

export interface DraftUniverse {
  id: string;
  title: string;
  role: string;
  stage: string;
  stillImage: string;
  stillAlt: string;
  logline: string;
  slugline: string;
  actionLines: string[];
  noteTitle: string;
  noteBody: string;
  tags: string[];
}

export interface CinephileLink {
  platform: string;
  handle: string;
  url: string;
  description: string;
  copyableOnlyId?: boolean;
  ctaLabel: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  university?: string;
  period: string;
  score?: string;
  status?: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export const HERO_ART = {
  image: heroCinemaImg,
  alt: 'Atmospheric 35mm cinema projection booth beam cutting through dust-filled darkness',
};

export const PROJECTS: Project[] = [
  {
    id: 'raven-app',
    title: 'Raven App',
    tagline: 'A focused scriptwriting and bookwriting companion built for cinema writers and beginners.',
    status: 'live',
    statusLabel: 'Live · v1.5.0-BETA',
    year: '2026',
    platform: 'Web & Android',
    language: 'HTML · TypeScript',
    role: 'Solo Creator & Builder',
    synopsis:
      'Born from love for screenwriting, Raven puts every writer’s room essential in one calm workspace — from typewriter soundscapes and focus mode to structured timelines, character rosters, and PDF export.',
    highlights: [
      'Typewriter effect with customizable soundscape & focus mode',
      'Scene Timeline & Story Timeline with date/time director notes',
      '3-Act Character Relationship map, Character Roster & Beat Relationships',
      'R Format & Fast Shortcut typing modes with RDX export/import',
      'BYOK AI Assistant (Groq, Gemini, Claude, OpenRouter, OpenAI) + PDF Master Export',
    ],
    liveUrl: 'https://ravensc.indevs.in/',
    liveLabel: 'Launch Raven App',
    posterImage: posterRavenImg,
    posterAlt: 'Vintage matte-black typewriter with ivory page and dark raven feather in moonlight',
    logoImage: logoRaven,
    logoAlt: 'Raven App official logo',
    repo: {
      name: 'Raven-App',
      owner: 'Ankityadav071',
      visibility: 'public',
      url: 'https://github.com/Ankityadav071/Raven-App',
    },
  },
  {
    id: 'reviewmyx',
    title: 'ReviewMyX',
    tagline: 'Live web experience deployed on Vercel.',
    status: 'live',
    statusLabel: 'Live',
    year: '2026',
    platform: 'Web App',
    language: 'HTML · Web',
    role: 'Creator & Vibecoder',
    synopsis:
      'A personal deployed web experience shipping live on Vercel. Kept closed as a private codebase while open for visitors to explore directly at the deployed link.',
    highlights: [
      'Live deployment hosted on Vercel',
      'Crafted through rapid vibecoding iteration',
      'Source repository intentionally kept private',
    ],
    liveUrl: 'https://reviewmyx.vercel.app/',
    liveLabel: 'Open ReviewMyX',
    posterImage: posterReviewmyxImg,
    posterAlt: 'Rain-streaked midnight window glowing with vermilion and blue city bokeh',
    logoImage: logoReviewmyx,
    logoAlt: 'ReviewMyX official logo',
    repo: {
      name: 'ReviewMyX',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
  },
  {
    id: 'scriptshow',
    title: 'ScriptShow',
    tagline: 'A new-age script showcasing platform built for presenting written works.',
    status: 'live',
    statusLabel: 'Live',
    year: '2026',
    platform: 'Web Platform',
    language: 'JavaScript',
    role: 'Creator & Builder',
    synopsis:
      'Built to give scripts and screenplays a proper stage — a modern showcasing web platform designed so written stories feel like cinema when shared.',
    highlights: [
      'Dedicated stage for showcasing original scripts and drafts',
      'Clean web presentation optimized for reading written works',
      'Live deployment at scriptshow.qzz.io',
    ],
    liveUrl: 'https://scriptshow.qzz.io/',
    liveLabel: 'Visit ScriptShow',
    posterImage: posterScriptshowImg,
    posterAlt: 'Bound screenplay resting inside a stark circular spotlight on a black stage floor',
    logoImage: logoScriptshow,
    logoAlt: 'ScriptShow official logo',
    repo: {
      name: 'scriptshow',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
  },
  {
    id: 'drishya',
    title: 'Drishya',
    nativeTitle: 'दृश्य',
    tagline: 'Movie tracking and review app currently in active production.',
    status: 'in-progress',
    statusLabel: 'In Production',
    year: '2026',
    platform: 'Android',
    language: 'Kotlin',
    role: 'Creator & Builder',
    synopsis:
      'An in-progress Android companion crafted for movie lovers to log watches, collect impressions, and track cinema journeys — actively being shaped behind the curtain.',
    highlights: [
      'Native Android build written in Kotlin',
      'Designed around film tracking and personal reviews',
      'Currently in active development (private repository)',
    ],
    posterImage: posterDrishyaImg,
    posterAlt: 'Translucent crimson 35mm film strip curling across dark obsidian glass',
    repo: {
      name: 'drishya',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
  },
  {
    id: 'album-vault',
    title: 'Album Vault',
    tagline: 'Offline-only encrypted Android photo & video album vault with zero internet permission.',
    status: 'vault',
    statusLabel: 'Open Source · v1.2.0',
    year: '2026',
    platform: 'Android',
    language: 'Kotlin · Compose',
    role: 'Solo Creator & Builder',
    synopsis:
      'A privacy-first, zero-internet-permission Android photo and video vault built with Kotlin, Jetpack Compose, and Media3 — featuring real AES-256-GCM encryption, biometric unlock, and an Apple Liquid Glass × OLED interface.',
    highlights: [
      'Zero network permissions enforced by automated Gradle manifest audits',
      'AES-256-GCM encryption & 64 KB chunked AEAD streaming (Media3) with zero temp/cache writes',
      'PIN (PBKDF2-HMAC-SHA256) + optional BIOMETRIC_STRONG unlock & FLAG_SECURE screen protection',
      'Offline .vaultbackup encrypted archives with SHA-256 verification & full album restore',
      'Signed v1.2.0 release APK on the repo’s apk-builds branch',
    ],
    posterImage: posterVaultImg,
    posterAlt: 'Brushed dark titanium vault lock dial illuminated by silver rim light',
    logoImage: logoAlbumVault,
    logoAlt: 'Album Vault official logo',
    repo: {
      name: 'album-vault',
      owner: 'Ankityadav071',
      visibility: 'public',
      url: 'https://github.com/Ankityadav071/album-vault',
    },
  },
  {
    id: 'cinema-ki-pathshala',
    title: 'Cinema Ki Pathshala',
    nativeTitle: 'सिनेमा की पाठशाला',
    tagline: 'A free filmmaking learning archive — deployed, now defunct / archived.',
    status: 'archived',
    statusLabel: 'Archived · Defunct',
    statusNote:
      'Deployed archive — defunct and no longer actively maintained. The link below stays accessible strictly as a past build snapshot.',
    year: '2026',
    platform: 'Web Archive',
    language: 'Web · PWA',
    role: 'Curator & Builder',
    synopsis:
      'Originally built as a non-commercial school of cinema for aspiring filmmakers and self-learners — organizing the filmmaking journey from idea to distribution alongside curated books, essays, channels, and scripts.',
    highlights: [
      '8-stage filmmaking roadmap: Idea, Story, Screenwriting, Storyboarding, Pre-Production, Production, Post-Production, Distribution',
      '16 curated study categories covering Directing, Cinematography, Editing, Sound, Color & Film Theory',
      'Curated YouTube essays, websites, PDFs, and offline-capable web archive layout',
    ],
    liveUrl: 'https://cinemakipathsala.indevs.in/',
    liveLabel: 'Open Defunct Archive',
    posterImage: posterCkpImg,
    posterAlt: 'Empty vintage cinema hall with burgundy velvet seats and a lone film canister in a beam of light',
    logoImage: logoCkp,
    logoAlt: 'Cinema Ki Pathshala official logo',
    repo: {
      name: 'Cinemakipathsala',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
  },
];

export const DRAFT_UNIVERSES: DraftUniverse[] = [
  {
    id: 'crystal-verse',
    title: 'Crystal Verse',
    role: 'Co-writer · Draft Universe',
    stage: 'In Development',
    stillImage: crystalVerseImg,
    stillAlt: 'Raw quartz crystal splitting a beam of light beside an open cream linen notebook on dark slate',
    logline: 'A universe where powers come from crystals of different colours and shapes.',
    slugline: 'INT. WRITERS’ ROOM — LATE NIGHT',
    actionLines: [
      'A universe where powers come from crystals of different colours and shapes.',
      'Every hue carries its own rules, geometry, and cost — currently expanding through draft notes, arcs, and character sheets.',
    ],
    noteTitle: 'Writers’ Room Note',
    noteBody:
      'Co-written draft universe in active development. More lore and full screenplay pages drop once the draft locks.',
    tags: ['Crystal Powers', 'Original Universe', 'Co-Writer'],
  },
  {
    id: 'zombieverse',
    title: 'Zombieverse',
    role: 'Co-writer · Movie Trilogy',
    stage: 'In Development',
    stillImage: zombieverseImg,
    stillAlt: 'Empty misty highway overpass fading into dusk fog with a single glowing crimson signal light',
    logline: 'A trilogy movie being created with my buddy filmmaker.',
    slugline: 'EXT. OPEN DRAFT — DUSK',
    actionLines: [
      'A trilogy movie being created with my buddy filmmaker.',
      'Three interconnected chapters mapped out for tension, pacing, and big-screen survival storytelling — currently taking shape from draft to script.',
    ],
    noteTitle: 'Writers’ Room Note',
    noteBody:
      'Co-written movie trilogy in development alongside my buddy filmmaker. Story beats stay locked inside the room until release.',
    tags: ['Movie Trilogy', 'Co-Writer', 'Buddy Filmmaker'],
  },
];

export const MOVIE_GENRES = [
  { label: 'Horror', note: 'Atmosphere, dread, and staying up past 2 AM.' },
  { label: 'Thriller', note: 'Tight pacing, twists, and zero wasted scenes.' },
  { label: 'Indie Wholesome Movies', note: 'Quiet comfort cinema that stays with you.' },
];

export const MUSIC_ARTISTS = [
  'Sai Abhyankkar',
  'Anirudh',
  'Arijit Singh',
  'The Local Train',
  'Farak',
  'Zohaan',
  'Mann Panu',
  '& more',
];

export const CINEPHILE_LINKS: CinephileLink[] = [
  {
    platform: 'Letterboxd',
    handle: 'AnkitDyadav',
    url: 'https://letterboxd.com/AnkitDyadav/',
    description: 'Film diary, ratings, and watchlists — way easier than picking just one favorite.',
    ctaLabel: 'Open Letterboxd',
  },
  {
    platform: 'Moctale',
    handle: 'ankitdyadav',
    url: 'https://www.moctale.in/',
    description: 'Indian movie & series discovery community — copy my ID below to look up my profile.',
    copyableOnlyId: true,
    ctaLabel: 'Visit Moctale',
  },
];

export const INTERESTS = [
  { label: 'Cinema & Film Analysis', note: 'Studying framing, pacing, and how a scene earns its silence.' },
  { label: 'Music', note: 'Soundtracks, indie bands, and late-night headphones while drafting.' },
  { label: 'Screenwriting', note: 'Co-writing Crystal Verse and the Zombieverse trilogy.' },
  { label: 'Vibecoding', note: 'Turning restless ideas directly into live web and Android apps.' },
  { label: 'Meme & Video Editing', note: 'Timing cuts, rhythm, and internet humor for @ankitd.yadav.' },
  { label: 'Civil Engineering Craft', note: 'Precision, blueprints, and AutoCAD grounding the creative work.' },
];

export const EDIT_BAY = {
  handle: '@ankitd.yadav',
  url: 'https://instagram.com/ankitd.yadav',
  description:
    'Where cinema obsession meets internet chaos. Short-form meme edits, sharp cut timing, and playful rhythm experiments between bigger film and code projects.',
  markers: [
    { tc: '00:00', label: 'Cold Open' },
    { tc: '00:04', label: 'Hook Cut' },
    { tc: '00:09', label: 'Silence Beat' },
    { tc: '00:14', label: 'Punchline' },
    { tc: '00:21', label: 'Callback' },
    { tc: '00:28', label: 'Fade Out' },
  ],
};

export const CV_PROFILE = {
  name: 'Ankit Yadav',
  tagline: 'B.Tech in Civil Engineering (Pursuing) · Aspiring Filmmaker · Scriptwriter · Vibecoder',
  location: 'Hapur, India',
  email: 'ay4304550@gmail.com',
  summary:
    'Civil engineering diploma holder and B.A. graduate currently pursuing a B.Tech in Civil Engineering. Combines structural precision and AutoCAD fundamentals with vibecoding, screenwriting, and visual editing — building real web & Android tools while working toward filmmaking.',
};

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Civil Engineering',
    institution: 'JMS Institute of Technology',
    period: '2025 – Present',
    status: 'Currently pursuing',
  },
  {
    degree: 'Diploma in Civil Engineering',
    institution: 'Government Polytechnic Ghaziabad',
    period: '2022 – 2025',
    score: '68.94%',
  },
  {
    degree: 'Bachelor of Arts (B.A.) — Private',
    institution: 'Chaudhary Tara Chand Janta Degree College, Hapur',
    university: 'Chaudhary Charan Singh University, Meerut',
    period: '2022 – 2025',
    score: '59.64%',
  },
  {
    degree: 'Intermediate (Class XII)',
    institution: 'Tagore Shiksha Sadan Inter College, Hapur',
    period: '2021 – 2022',
    score: '75.2%',
  },
  {
    degree: 'High School (Class X)',
    institution: 'Tagore Shiksha Sadan Inter College, Hapur',
    period: '2019 – 2020',
    score: '79.3%',
  },
];

export const SKILLS = {
  technical: [
    'AutoCAD & design tools',
    'Microsoft Office',
    'Vibecoding (Web & Android apps)',
    'Scriptwriting & story structure',
    'Video & meme editing',
  ],
  professional: [
    'Communication',
    'Time management',
    'Presentation skills',
    'Team collaboration',
  ],
};

export const LANGUAGES = ['Hindi', 'English'];

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', handle: 'Ankityadav071', url: 'https://github.com/Ankityadav071' },
  { label: 'LinkedIn', handle: 'ankit-yadav-2534a1326', url: 'https://in.linkedin.com/in/ankit-yadav-2534a1326' },
  { label: 'Instagram', handle: '@ankitd.yadav', url: 'https://instagram.com/ankitd.yadav' },
  { label: 'Letterboxd', handle: 'AnkitDyadav', url: 'https://letterboxd.com/AnkitDyadav/' },
  { label: 'Moctale', handle: 'ankitdyadav', url: 'https://www.moctale.in/' },
];
