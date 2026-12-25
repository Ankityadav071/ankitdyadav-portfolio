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
  reelCode: string;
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
  repo: ProjectRepo;
  posterAccent: 'tungsten' | 'crimson' | 'silver' | 'emerald';
}

export interface DraftUniverse {
  id: string;
  draftLabel: string;
  title: string;
  role: string;
  stage: string;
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

export const PROJECTS: Project[] = [
  {
    id: 'raven-app',
    reelCode: 'SLATE 01',
    title: 'Raven App',
    tagline: 'A focused scriptwriting and bookwriting companion built for cinema writers and beginners.',
    status: 'live',
    statusLabel: 'Now Screening · v1.5.0-BETA',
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
    repo: {
      name: 'Raven-App',
      owner: 'Ankityadav071',
      visibility: 'public',
      url: 'https://github.com/Ankityadav071/Raven-App',
    },
    posterAccent: 'tungsten',
  },
  {
    id: 'reviewmyx',
    reelCode: 'SLATE 02',
    title: 'ReviewMyX',
    tagline: '“In love of You” — a live web project deployed on Vercel.',
    status: 'live',
    statusLabel: 'Now Screening · Live',
    year: '2026',
    platform: 'Web App',
    language: 'HTML · Web',
    role: 'Creator & Vibecoder',
    synopsis:
      'A personal deployed web experience shipping live on Vercel. Kept close as a private codebase while open for visitors to explore directly at the deployed link.',
    highlights: [
      'Live deployment hosted on Vercel',
      'Crafted through rapid vibecoding iteration',
      'Source repository intentionally kept private',
    ],
    liveUrl: 'https://reviewmyx.vercel.app/',
    liveLabel: 'Open ReviewMyX',
    repo: {
      name: 'ReviewMyX',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
    posterAccent: 'silver',
  },
  {
    id: 'scriptshow',
    reelCode: 'SLATE 03',
    title: 'ScriptShow',
    tagline: 'A new-age script showcasing platform built for presenting written works.',
    status: 'live',
    statusLabel: 'Now Screening · Live',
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
    repo: {
      name: 'scriptshow',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
    posterAccent: 'tungsten',
  },
  {
    id: 'drishya',
    reelCode: 'SLATE 04',
    title: 'Drishya',
    nativeTitle: 'दृश्य',
    tagline: 'Movie tracking and review app currently in active production.',
    status: 'in-progress',
    statusLabel: 'In Production · WIP',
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
    repo: {
      name: 'drishya',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
    posterAccent: 'emerald',
  },
  {
    id: 'album-vault',
    reelCode: 'SLATE 05',
    title: 'Album Vault',
    tagline: 'Offline-only encrypted Android photo & video album vault with zero internet permission.',
    status: 'vault',
    statusLabel: 'Encrypted Vault · Offline',
    year: '2026',
    platform: 'Android',
    language: 'Kotlin',
    role: 'Creator & Builder',
    synopsis:
      'A privacy-first local vault built in Kotlin for keeping photos and videos encrypted directly on-device. Engineered without any internet permission so nothing ever leaves the phone.',
    highlights: [
      '100% offline architecture — zero internet permission requested',
      'Encrypted local storage for photo and video albums',
      'Native Android Kotlin project (private repository)',
    ],
    repo: {
      name: 'album-vault',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
    posterAccent: 'silver',
  },
  {
    id: 'cinema-ki-pathshala',
    reelCode: 'SLATE 06',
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
    repo: {
      name: 'Cinemakipathsala',
      owner: 'Ankityadav071',
      visibility: 'private',
    },
    posterAccent: 'crimson',
  },
];

export const DRAFT_UNIVERSES: DraftUniverse[] = [
  {
    id: 'crystal-verse',
    draftLabel: 'DRAFT DOSSIER // 01',
    title: 'Crystal Verse',
    role: 'Co-writer · Draft Universe',
    stage: 'In Development — Writers’ Room',
    slugline: 'INT. WRITERS’ ROOM — LATE NIGHT',
    actionLines: [
      'An original shared universe currently taking shape across draft pages, world notes, and character sheets.',
      'No early spoilers leave the desk yet — just structure, atmosphere, and long nights refining how every scene earns its cut.',
    ],
    noteTitle: 'Co-Writer’s Margin Note',
    noteBody:
      'Co-written draft universe under active creative iteration. Logline and full synopsis will drop once the draft locks.',
    tags: ['Original Universe', 'Co-Writer', 'Worldbuilding', 'Draft Stage'],
  },
  {
    id: 'zombieverse',
    draftLabel: 'DRAFT DOSSIER // 02',
    title: 'Zombieverse',
    role: 'Co-writer · Draft Universe',
    stage: 'In Development — Writers’ Room',
    slugline: 'EXT. OPEN DRAFT — DUSK',
    actionLines: [
      'A second co-written universe exploring tension, pacing, and ensemble storytelling inside a survival canvas.',
      'Kept under wraps while story beats, arcs, and revisions continue moving from rough draft to final shooting script.',
    ],
    noteTitle: 'Co-Writer’s Margin Note',
    noteBody:
      'Co-written draft universe currently in development. Story details stay locked inside the writers’ room until ready for release.',
    tags: ['Shared Universe', 'Co-Writer', 'Screenplay Craft', 'Draft Stage'],
  },
];

export const CINEPHILE_LINKS: CinephileLink[] = [
  {
    platform: 'Letterboxd',
    handle: 'AnkitDyadav',
    url: 'https://letterboxd.com/AnkitDyadav/',
    description: 'Film diary, ratings, watchlists, and the cinema rabbit holes that fuel my writing.',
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
  { label: 'Cinema & Film Analysis', note: 'Always studying framing, pacing, and how scenes land.' },
  { label: 'Music', note: 'Soundtracks, playlists, and late-night headphones while drafting.' },
  { label: 'Screenwriting', note: 'Co-writing draft universes and shaping story beats.' },
  { label: 'Vibecoding', note: 'Turning creative ideas straight into live web and Android apps.' },
  { label: 'Meme & Video Editing', note: 'Timing cuts, rhythm, and internet humor for @ankitd.yadav.' },
  { label: 'Civil Engineering Craft', note: 'Precision, blueprints, and AutoCAD grounding the creative chaos.' },
];

export const EDIT_BAY = {
  handle: '@ankitd.yadav',
  url: 'https://instagram.com/ankitd.yadav',
  headline: 'Meme Edits & Visual Timing',
  description:
    'Where cinema obsession meets internet chaos. Short-form cuts, meme edits, rhythm experiments, and everything that keeps the editing instincts sharp between bigger projects.',
  tracks: [
    {
      name: 'V1 // PICTURE CUT',
      clips: [
        { label: 'HOOK', width: '16%', tone: 'tungsten' },
        { label: 'REACTION', width: '24%', tone: 'paper' },
        { label: 'SMASH CUT', width: '14%', tone: 'crimson' },
        { label: 'CALLBACK', width: '28%', tone: 'paper' },
        { label: 'OUTRO', width: '14%', tone: 'tungsten' },
      ],
    },
    {
      name: 'A1 // BEAT & DIALOGUE',
      clips: [
        { label: 'INTRO DROP', width: '22%', tone: 'muted' },
        { label: 'SILENCE', width: '10%', tone: 'gap' },
        { label: 'PUNCHLINE', width: '32%', tone: 'tungsten' },
        { label: 'BGM SWELL', width: '32%', tone: 'muted' },
      ],
    },
    {
      name: 'T1 // SUBTITLES & SFX',
      clips: [
        { label: 'CAPTION POP', width: '19%', tone: 'paper' },
        { label: 'WHOOSH', width: '11%', tone: 'crimson' },
        { label: 'FRAME FREEZE', width: '20%', tone: 'paper' },
        { label: 'CREDITS', width: '18%', tone: 'muted' },
      ],
    },
  ] as const,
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
  { label: 'Instagram', handle: '@ankitd.yadav', url: 'https://instagram.com/ankitd.yadav' },
  { label: 'Letterboxd', handle: 'AnkitDyadav', url: 'https://letterboxd.com/AnkitDyadav/' },
  { label: 'Moctale', handle: 'ankitdyadav', url: 'https://www.moctale.in/' },
];
