// Everything the site shows lives in content.json. The admin panel (portfolio-admin) edits it and commits it here;
// you can also edit the JSON by hand. Images and files live in public/media/<hash>/<name> and are referenced by that path.
import raw from './content.json';

/** A media path like /media/ab12cd34ef56/photo.jpg, or any URL */
type Media = string;

export type Head = { nav: string; label: string; title: string; lead?: string };

export type Project = {
  name: string;
  badge: string;
  /** Where the card links; empty for a card that is not a link */
  href: string;
  /** Shown in the mock browser bar */
  url: string;
  visual: 'image' | 'metrics' | 'terminal';
  image?: Media;
  metrics?: { caption: string; rows: { label: string; before: string; after: string }[]; footnote: string };
  terminal?: { method: string; path: string; note: string; items: string[] };
  description: string;
  tags: string[];
};

export type XpItem = { role: string; org: string; href: string; dates: string; description: string };
export type Paper = { status: string; title: string; description: string };

export type Content = {
  site: { title: string; description: string; shareTitle: string; shareDescription: string; name: string; fullName: string; monogram: string };
  links: { email: string; phone: string; github: string; linkedin: string; resume: Media };
  hero: {
    status: string;
    greeting: string;
    typedPrefix: string;
    typedWords: string[];
    /** **word** is drawn bold */
    intro: string;
    badges: { icon: 'star' | 'trophy'; label: string; href: string }[];
    primaryButton: string;
    secondaryButton: string;
    photo: Media;
    photoAlt: string;
    photoCaption: string;
  };
  stats: { value: number; prefix: string; suffix: string; label: string }[];
  work: Head & { linkLabel: string; linkHref: string; projects: Project[] };
  experience: Head & { groups: { name: string; items: XpItem[] }[] };
  research: Head & { papers: Paper[] };
  contests: Head & {
    profiles: { site: string; handle: string; href: string; value: string; caption: string; rows: { label: string; value: string }[] }[];
    results: { contest: string; rank: string; field: string }[];
  };
  skills: Head & { groups: { name: string; items: string[] }[] };
  about: Head & { statement: string; text: string; facts: { label: string; value: string }[] };
  contact: Omit<Head, 'title'> & { heading: string; lead: string; profiles: { label: string; href: string }[] };
};

export const C = raw as Content;

export const { site: SITE, links: LINKS, hero: HERO, stats: STATS, work: WORK, experience: EXPERIENCE, research: RESEARCH, contests: CONTESTS, skills: SKILLS, about: ABOUT, contact: CONTACT } = C;

/** Digits and + only, for tel: links */
export const TEL = LINKS.phone.replace(/[^\d+]/g, '');

/** Sections in page order; the order fixes their numbers (01, 02 …) and the nav. */
export const NAV = (
  [
    ['work', WORK],
    ['experience', EXPERIENCE],
    ['research', RESEARCH],
    ['contests', CONTESTS],
    ['skills', SKILLS],
    ['about', ABOUT],
    ['contact', CONTACT],
  ] as const
).map(([id, s], i) => ({ id, label: s.nav, num: String(i + 1).padStart(2, '0') }));

export const num = (id: (typeof NAV)[number]['id']) => NAV.find((n) => n.id === id)!.num;
