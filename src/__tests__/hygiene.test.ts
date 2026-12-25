import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CINEPHILE_LINKS,
  CV_PROFILE,
  DRAFT_UNIVERSES,
  EDUCATION,
  PROJECTS,
} from '../data/portfolio';

const PROJECT_ROOT = process.cwd();

function collectFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      collectFiles(full, out);
    } else if (/\.(ts|tsx|js|jsx|html|css|md)$/.test(entry) && !full.includes('hygiene.test.ts')) {
      out.push(full);
    }
  }
  return out;
}

describe('Portfolio data contract', () => {
  it('includes exactly the 6 approved projects and no others', () => {
    expect(PROJECTS).toHaveLength(6);
    const repoNames = PROJECTS.map((p) => p.repo.name).sort();
    expect(repoNames).toEqual([
      'Cinemakipathsala',
      'Raven-App',
      'ReviewMyX',
      'album-vault',
      'drishya',
      'scriptshow',
    ]);
  });

  it('keeps Raven-App and album-vault public & clickable and all 4 other repos strictly private without URLs', () => {
    const publicRepos = PROJECTS.filter((p) => p.repo.visibility === 'public');
    expect(publicRepos).toHaveLength(2);
    expect(publicRepos.map((p) => p.repo)).toEqual([
      {
        name: 'Raven-App',
        owner: 'Ankityadav071',
        visibility: 'public',
        url: 'https://github.com/Ankityadav071/Raven-App',
      },
      {
        name: 'album-vault',
        owner: 'Ankityadav071',
        visibility: 'public',
        url: 'https://github.com/Ankityadav071/album-vault',
      },
    ]);

    const privateRepos = PROJECTS.filter((p) => p.repo.visibility === 'private');
    expect(privateRepos).toHaveLength(4);
    for (const p of privateRepos) {
      expect('url' in p.repo).toBe(false);
    }
  });

  it('marks Cinema Ki Pathshala as archived/defunct with an explicit disclaimer', () => {
    const ckp = PROJECTS.find((p) => p.repo.name === 'Cinemakipathsala');
    expect(ckp).toBeDefined();
    expect(ckp?.status).toBe('archived');
    expect(ckp?.liveUrl).toBe('https://cinemakipathsala.indevs.in/');
    expect(ckp?.statusNote?.toLowerCase()).toMatch(/defunct|no longer maintained|archived/);
  });

  it('includes Crystal Verse and Zombieverse draft universes as co-writer', () => {
    expect(DRAFT_UNIVERSES.map((u) => u.title)).toEqual([
      'Crystal Verse',
      'Zombieverse',
    ]);
    for (const universe of DRAFT_UNIVERSES) {
      expect(universe.role.toLowerCase()).toContain('co-writer');
    }
  });

  it('includes Letterboxd and Moctale with exact handles', () => {
    const lb = CINEPHILE_LINKS.find((l) => l.platform === 'Letterboxd');
    const mc = CINEPHILE_LINKS.find((l) => l.platform === 'Moctale');
    expect(lb?.handle).toBe('AnkitDyadav');
    expect(lb?.url).toBe('https://letterboxd.com/AnkitDyadav/');
    expect(mc?.handle).toBe('ankitdyadav');
    expect(mc?.url).toBe('https://www.moctale.in/');
  });

  it('lists Tagore Shiksha Sadan Inter College, Hapur for both Class XII and Class X', () => {
    const xii = EDUCATION.find((e) => e.degree.includes('XII'));
    const x = EDUCATION.find((e) => e.degree.includes('X') && !e.degree.includes('XII'));
    expect(xii?.institution).toContain('Tagore Shiksha Sadan Inter College, Hapur');
    expect(x?.institution).toContain('Tagore Shiksha Sadan Inter College, Hapur');
  });

  it('keeps public contact location city-level only', () => {
    expect(CV_PROFILE.location).toBe('Hapur, India');
    expect(CV_PROFILE.email).toBe('ay4304550@gmail.com');
  });
});

describe('Privacy & repo hygiene', () => {
  const disallowedFragments = [
    // Encoded redacted PII patterns (never stored plaintext in public repo)
    atob('NzkwNjcwMDM4MQ=='),
    atob('MTIgRGVjZW1iZXIgMjAwNQ=='),
    atob('RGhhbnBhbA=='),
    atob('U2hha3VudGFsYQ=='),
    atob('TmV3IFBhbm5hcHVyaQ=='),
    atob('VW5tYXJyaWVk'),
    atob('RGF0ZSBvZiBiaXJ0aA=='),
    // Encoded excluded repository names
    atob('SGlzYWFi'),
    atob('WmFuZ2V0c3U='),
    atob('U0hFRVA='),
    atob('R292VFBvcnRhbA=='),
    atob('TGV0LXMtRi1raW5nLVdyaXRl'),
    atob('dGVsZWdyYW0tbXVsdGlib3Q='),
    atob('dGVsZWdyYW0tZG93bmxvYWQtYm90'),
  ];

  it('contains zero redacted PII or excluded repo names in source, HTML, CSS, and README', () => {
    const files = [
      ...collectFiles(join(PROJECT_ROOT, 'src')),
      join(PROJECT_ROOT, 'index.html'),
      join(PROJECT_ROOT, 'README.md'),
    ];
    for (const file of files) {
      const content = readFileSync(file, 'utf-8');
      for (const fragment of disallowedFragments) {
        expect(content.toLowerCase(), `${file} leaked disallowed token`).not.toContain(
          fragment.toLowerCase()
        );
      }
    }
  });
});
