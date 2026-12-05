// Everything shown on the site. Facts come from the CV, LinkedIn, GitHub and the live contest profiles.
import photo from '../assets/photo.jpg';
import renten from '../assets/renten.jpg';
import tuition from '../assets/tuition.jpg';
import maite from '../assets/maite.jpg';
import shop from '../assets/shop.jpg';

export const PHOTO = photo;

export const NAME = 'Shadik Rahman';
export const FULL_NAME = 'MD. Shadikur Rahman Shadik';

/** Typed after "I build" in the hero. Keep each short enough to fit on that line. */
export const WORDS = ['React apps.', 'Flutter apps.', 'REST APIs.', 'RAG pipelines.', 'real-time apps.'];

export const LINKS = {
  email: 'rahmansadik286@gmail.com',
  phone: '+880 1817 932639',
  tel: '+8801817932639',
  /** The CV in public/; the Résumé buttons download it */
  resume: '/Shadikur-Rahman-Shadik-Resume.pdf',
  github: 'https://github.com/Shadik286',
  linkedin: 'https://www.linkedin.com/in/shadikrahman286',
  codeforces: 'https://codeforces.com/profile/sdKrhMn286',
  atcoder: 'https://atcoder.jp/users/sadik286',
  codechef: 'https://www.codechef.com/users/shadik286',
  leetcode: 'https://leetcode.com/rahmansadik286',
  hackerrank: 'https://www.hackerrank.com/rahmansadik286',
};

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'contests', label: 'Contests' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const STATS: { to: number; prefix?: string; suffix?: string; label: string }[] = [
  { to: 1577, label: 'Codeforces max rating, Specialist' },
  { to: 1853, label: 'Problems solved on Codeforces' },
  { to: 61, suffix: 'st', label: 'of 310+ teams at ICPC Asia Dhaka Regional 2025' },
  { to: 78, prefix: '3.', label: 'CGPA out of 4.00, B.Sc. in CSE' },
];

export type ProjectArt = 'shop' | 'bot';
export type Project = {
  name: string;
  badge: string;
  url: string;
  href?: string;
  img?: string;
  art?: ProjectArt;
  desc: string;
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    name: 'Renten', badge: 'Live', href: 'https://androidcontentapp.xyz/SDKRenten/', url: 'androidcontentapp.xyz/SDKRenten', img: renten,
    desc: 'Property management for landlords: units, tenants, rent and expenses in one Android app. 13 Flutter screens on a 42-endpoint API and a 23-table PostgreSQL database, with bKash subscription billing, biometric unlock, and Bangla and English.',
    tags: ['Flutter', 'Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
  },
  {
    name: 'POS system for a Wholesale Shop at Mohajan Potti, Sylhet', badge: 'Client work', url: 'Private · client project', img: shop,
    desc: 'Billing, printed receipts, stock, customer dues and owner approvals for a wholesale grocery shop in Sylhet, handed over four weeks after the first commit. Live updates over WebSockets, business rules in PL/pgSQL, and tills that keep working offline.',
    tags: ['Next.js', 'Cloudflare Workers', 'Supabase', 'WebSockets', 'Playwright'],
  },
  {
    name: 'Study mAIte', badge: 'Live', href: 'https://androidcontentapp.xyz/SDKStudyMaiteNB/', url: 'androidcontentapp.xyz/SDKStudyMaiteNB', img: maite,
    desc: 'An AI study assistant that turns lecture PDFs into editable notes, quizzes and study plans. A RAG pipeline with fastembed, pgvector and Gemini behind a FastAPI service, with a Flutter app and real progress tracking.',
    tags: ['FastAPI', 'pgvector', 'Gemini', 'Flutter', 'Docker'],
  },
  {
    name: 'TuitionBD', badge: 'Live', href: 'https://tution-mediabd.vercel.app/', url: 'tution-mediabd.vercel.app', img: tuition,
    desc: 'A two-sided tuition marketplace: guardians post jobs, verified tutors bid, and a phone number is shared only after a bid is accepted. Chat, ratings, rate limiting with IP bans, and end-to-end tests on Neon branches.',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Neon'],
  },
  {
    name: 'Researchers-Bot', badge: 'Open source', href: 'https://github.com/Shadik286/Researchers-Bot', url: 'github.com/Shadik286/Researchers-Bot', art: 'bot',
    desc: 'An academic paper discovery API that searches nine scholarly sources at once and links only to legal full text. Retries, circuit breaking and caching on plain node:http, with zero runtime dependencies.',
    tags: ['Node.js', 'TypeScript', 'REST'],
  },
];

/**
 * `text` is optional for Experience rows: a row without it shows no chevron and doesn't expand.
 * `href` makes the organisation name in an Experience row a link.
 */
export type Entry = { when: string; title: string; text?: string; href?: string };

export const EXPERIENCE: { group: string; items: Entry[] }[] = [
  {
    group: 'Work',
    items: [
      { when: 'Dec 2026 — Now', title: 'Co-founder · Doddle 3D', text: 'Design the 3D models and handle marketing.' },
      { when: 'Nov 2026 — Now', title: 'Software Engineer · DoddleSoft', href: 'https://www.doddle.software/' },
      { when: 'May 2025 — Now', title: 'Mentor, Developer Team · BDApps Sylhet Region', href: 'https://www.linkedin.com/company/bdapps/posts/?feedView=all', text: 'Guide Campus Ambassadors, She Squad leaders and developers building web and Android apps, and train them on bdApps API integration, hosting and cloud deployment.' },
      { when: 'Feb 2024 — Jan 2025', title: 'Campus Ambassador · BdApps', href: 'https://www.linkedin.com/company/bdapps/posts/?feedView=all', text: 'Promoted the bdApps platform among students and helped peers with API integration and app deployment.' },
    ],
  },
  {
    group: 'Leadership',
    items: [
      { when: 'Sep 2025 — Aug 2026', title: 'General Secretary · SEC Programming Club', href: 'https://www.facebook.com/SECProgrammingClub', text: 'Also Management Coordinator of the CSE Society at Sylhet Engineering College.' },
      { when: 'Feb 2025 — Nov 2025', title: 'Joint Secretary & CP Trainer · SEC Programming Club', href: 'https://www.facebook.com/SECProgrammingClub', text: 'Trained the intermediate group of competitive programmers.' },
      { when: 'Feb 2023 — Feb 2024', title: 'CP Trainer · SEC Programming Club', href: 'https://www.facebook.com/SECProgrammingClub', text: 'Taught beginners and organised workshops and on-site contests.' },
    ],
  },
  {
    group: 'Education',
    items: [
      { when: 'Feb 2022 — Aug 2026', title: 'B.Sc. (Engg.) in CSE · Sylhet Engineering College', text: 'Graduated with a CGPA of 3.78 out of 4.00.' },
    ],
  },
];

export const RESEARCH: Entry[] = [
  { when: 'Accepted · IEEE ICCIT 2026', title: 'TRICON-AV: Tri-Level Consistency Modelling for Audio-Visual Deepfake Detection', text: 'Accepted at the 29th International Conference on Computer and Information Technology (IEEE ICCIT 2026). My undergraduate thesis: multimodal deep learning in PyTorch, with Mashudur Rahman Mahi. Supervised by Nayan Kumar Nath and Dr. Hira Lal Gope.' },
  { when: 'Under review', title: 'GenDet-M: A Multimodal Ensemble Architecture for Detecting High-Fidelity Synthetic Videos', text: 'Co-author. Submitted to Neural Computing and Applications, Springer Nature (Q1).' },
];

export const CP_PROFILES: { site: string; handle: string; href: string; big: string; sub: string; rows: [string, string][] }[] = [
  { site: 'Codeforces', handle: '@sdKrhMn286', href: LINKS.codeforces, big: '1577', sub: 'max rating · Specialist', rows: [['Problems solved', '1,853'], ['Rated contests', '168'], ['Competing since', '2022']] },
  { site: 'AtCoder', handle: '@sadik286', href: LINKS.atcoder, big: '965', sub: 'rating · 6 Kyu', rows: [['Accepted', '284'], ['Rated contests', '45']] },
  { site: 'CodeChef', handle: '@shadik286', href: LINKS.codechef, big: '1712', sub: 'highest rating', rows: [['Stars', '3★']] },
];

/** contest, placing, field size */
export const RESULTS: [string, string, string][] = [
  ['ICPC Asia Dhaka Regional 2025', '61st', 'of 310+ teams'],
  ['Meta Hacker Cup 2023', '2,954th', 'global, Round 2'],
  ['CUET IUPC 2025', '27th', 'of 130+'],
  ['MU IUPC 2025', '29th', 'of 90+'],
  ['DUET IUPC 2025', '30th', 'of 130+'],
  ['SUST IUPC 2026', '48th', 'of 130'],
  ['AUST IUPC 2025', '50th', 'of 130+'],
  ['UU IUPC 2025', '56th', 'of 120+'],
  ['UIU IUPC 2025', '71st', 'of 160+'],
  ['BUET IUPC 2024', '91st', ''],
  ['SEC IUJPC 2022', '45th', ''],
];

export const SKILLS: [string, string[]][] = [
  ['Languages', ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'Dart']],
  ['Frontend & mobile', ['React', 'Next.js', 'Flutter', 'Tailwind CSS', 'HTML & CSS']],
  ['Backend', ['Node.js', 'FastAPI', 'NestJS', 'Prisma', 'REST APIs', 'JWT, OAuth 2.0']],
  ['Databases', ['PostgreSQL', 'MySQL', 'pgvector', 'ChromaDB', 'Supabase']],
  ['AI & ML', ['PyTorch', 'CNN, ANN', 'RAG', 'LLM APIs', 'NumPy, Pandas', 'scikit-learn']],
  ['Tools & cloud', ['Git, GitHub', 'Docker', 'Vercel', 'Cloudflare Workers', 'cPanel', 'Cloudinary']],
];

export const STATEMENT = 'I build products end to end, from the first screen to the database, and competitive programming taught me to make them correct first, then fast.';

export const ABOUT_TEXT = "I'm based in Sylhet and studied Computer Science and Engineering at Sylhet Engineering College. Alongside my own projects I mentor developers for bdApps and help run the college programming club. I'm looking for a software engineering or AI engineering role.";

export const FACTS: [string, string][] = [
  ['Based in', 'Sylhet, Bangladesh'],
  ['Interested in', 'RAG, LLM APIs, vector databases'],
  ['Speaks', 'Bangla, English'],
];
