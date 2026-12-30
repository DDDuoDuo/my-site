export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  if (/^https?:\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

export const SITE = {
  name: 'Donald Liang',
  heroName: 'Yanchun (Donald) Liang',
  cnName: '梁仁隽',
  tagline: 'Language, sound, and software built for real communities.',
  role: 'Linguistics, Fieldwork & Software Systems',
  location: 'Pebble Beach, Kunming, and Hong Kong',
  github: 'https://github.com/DDDuoDuo',
  githubHandle: '@DDDuoDuo',
  // Optional: set your public email (e.g. 'donald@example.com') to show an Email button in the footer
  email: '',
  // Swap these paths easily once you drop personal photos in public/media/
  // e.g. place your headshot at public/media/portrait.jpg and set hasCustomPortrait = true
  portraitFallback: '/media/sinotibetan/fw-mountains.jpg',
  customPortraitHint: 'public/media/portrait.jpg',
  customBgHint: 'public/media/hero-bg.jpg',
  links: {
    endfieldRepo: 'https://github.com/DDDuoDuo/EndfieldHUD',
    yunnanSite: 'https://sounds-of-yunnan.aivora-x.com/en',
    sinotibetanRepo: 'https://github.com/DDDuoDuo/sino_tibetan_language_database',
    sinotibetanLive: 'http://47.113.104.70:8001/index.html',
    kspbSite: 'https://kspb.org/',
    kspbTeam: 'https://kspb.org/the-kspb-team-2/',
  },
};
