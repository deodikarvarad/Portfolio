import { Bot, Database, LayoutTemplate, Layers, Server, Wrench } from 'lucide-react';

/*
 * All copy shown on the site lives here, so content updates never require
 * touching component code.
 */

export const hero = {
  headline: { lead: 'Frontend Developer crafting', accent: 'modern', tail: 'web experiences.' },
  intro:
    'I build responsive, scalable web applications with React.js, Next.js and Redux Toolkit — currently shipping healthcare portals at MyCLNQ Health.',
};

export const stats = [
  { value: '2+', label: 'Years building production UIs' },
  { value: '20+', label: 'REST APIs integrated' },
  { value: '3', label: 'Featured products' },
];

export const about = {
  paragraphs: [
    'I’m a Frontend Developer with 2+ years of professional experience building responsive and scalable web applications using React.js, Next.js, JavaScript, Redux Toolkit and Tailwind CSS.',
    'Most of my work is on healthcare products: administrative portals and provider tools where a clear interface directly affects someone’s workday. I build reusable UI components, integrate REST APIs, manage complex application state and tune performance, working closely with QA, backend developers and cross-functional teams.',
    'I’m drawn to frontend engineering because it sits where product thinking meets code. I care about component architecture that scales, interfaces that stay fast, and details that make software feel considered. I also have foundational knowledge of Node.js, Express.js and MongoDB, which helps me reason about the full request lifecycle.',
  ],
  facts: [
    { label: 'Based in', value: 'Pune, India' },
    { label: 'Currently', value: 'Software Engineer – Frontend, MyCLNQ Health' },
    { label: 'Focus', value: 'React.js · Next.js · Redux Toolkit' },
    { label: 'Education', value: 'B.Tech, Information Technology (2025)' },
  ],
  principles: [
    { title: 'Reusable by default', text: 'Components designed once, composed everywhere.' },
    { title: 'Performance is a feature', text: 'Fewer re-renders, lighter bundles, faster screens.' },
    { title: 'Built with the team', text: 'Clear handoffs with QA, backend and product.' },
  ],
};

export const skillGroups = [
  {
    title: 'Frontend',
    icon: LayoutTemplate,
    skills: ['React.js', 'Next.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS'],
    featured: true,
  },
  { title: 'State Management', icon: Layers, skills: ['Redux Toolkit', 'Context API'] },
  { title: 'Backend', icon: Server, skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Middleware'] },
  { title: 'Database', icon: Database, skills: ['MongoDB', 'MongoDB Atlas', 'MySQL', 'SQL'] },
  { title: 'Tools', icon: Wrench, skills: ['Git', 'GitHub', 'Bitbucket', 'Jira', 'Postman', 'Vite', 'Vercel'] },
  {
    title: 'AI Development Tools',
    icon: Bot,
    skills: ['Claude Code', 'Cursor', 'GitHub Copilot', 'ChatGPT', 'OpenAI Codex'],
    wide: true,
  },
];

export const experience = {
  company: 'MyCLNQ Health',
  location: 'Pune, India',
  roles: [
    {
      title: 'Software Engineer – Frontend',
      period: 'Sep 2025 – Present',
      current: true,
      highlights: [
        'Developed healthcare applications and administrative portals using React.js and Next.js.',
        'Integrated 20+ REST APIs across product workflows.',
        'Implemented role-based access control and a library of reusable components.',
        'Managed application state with Redux Toolkit.',
        'Improved application performance and overall user experience.',
        'Collaborated with QA, backend developers and cross-functional teams.',
      ],
      stack: ['React.js', 'Next.js', 'Redux Toolkit', 'REST APIs', 'Tailwind CSS'],
    },
    {
      title: 'Frontend Developer Intern',
      period: 'Dec 2024 – Aug 2025',
      current: false,
      highlights: ['Joined the frontend team as an intern and moved into a full-time engineering role.'],
      stack: [],
    },
  ],
};

/*
 * Projects
 * - `links.github` / `links.live`: add URLs here and the buttons appear automatically.
 * - `image`: import a screenshot (e.g. `import shot from '../assets/projects/footyscope.jpg'`)
 *   and set `image: shot` to replace the illustrated preview with a real one.
 */
export const projects = [
  {
    id: 'fv-portals',
    title: 'FV-CMD & FV-Provider Portals',
    category: 'Healthcare · Work project at MyCLNQ Health',
    description:
      'Healthcare management portals covering doctor onboarding, appointment management and day-to-day operational workflows.',
    highlights: ['Doctor onboarding', 'Appointment management', 'Operational workflows'],
    tech: ['React.js', 'Next.js', 'Redux Toolkit', 'REST APIs'],
    preview: 'dashboard',
    image: null,
    links: { github: null, live: null },
    note: 'Proprietary — code and product are private to MyCLNQ Health.',
  },
  {
    id: 'footyscope',
    title: 'FootyScope',
    category: 'Full-stack · Personal project',
    description:
      'A full-stack football application for exploring statistics, teams, players, matches and league standings.',
    highlights: ['Statistics', 'Teams & players', 'Matches', 'League standings'],
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    preview: 'standings',
    image: null,
    links: { github: null, live: null },
    note: null,
  },
  {
    id: 'medixplore',
    title: 'Medixplore',
    category: 'Content platform · Healthcare',
    description: 'A healthcare content platform built on Next.js with content managed through Strapi CMS.',
    highlights: ['Healthcare content', 'CMS-driven pages'],
    tech: ['Next.js', 'Strapi CMS', 'Tailwind CSS'],
    preview: 'articles',
    image: null,
    links: { github: null, live: null },
    note: null,
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology – Information Technology',
    institution: 'MGM University',
    period: '2021 – 2025',
    detail: 'CGPA 7.88 / 10',
  },
];
