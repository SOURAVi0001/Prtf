/* ════════════════════════════════════════════════════════════
   Everything you see on the site lives here. Edit freely.
   Colours & fonts: top of src/styles/global.css
   Photos: public/img (faces = round avatars, photos = polaroids & photo stack,
   stickers = cut-out frames with a white sticker border)
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: 'Sourav',
  full: 'Sourav Pander',
  role: 'Full-Stack & AI Systems Engineer',
  location: 'India',
  email: 'souravpandr@gmail.com',
  intro: 'I build scalable web applications, backend services, and RAG-based AI systems with Python, Node.js, React 19, and LLMs.',
  github: 'https://github.com/SOURAVi0001',
  linkedin: 'https://www.linkedin.com/in/sourav-chdry',
  leetcode: 'https://leetcode.com/u/sourav_choudhary/',
  codechef: 'https://www.codechef.com/users/souravchoudhar',
  codeforces: 'https://codeforces.com/profile/one_unknown/',
  resume: '', // optional: 'resume.pdf' in /public
  avatar: 'img/sourav/3.png',
}

// quick stats under your intro
export const heroCounts = [
  { value: '1.3+', label: 'years experience' },
  { value: '10k+', label: 'users served' },
  { value: '1,000+', label: 'DSA problems' },
]

export const about = {
  // a fanned stack of photos: click it to shuffle through your roles
  photos: ['img/sourav/8.png', 'img/sourav/6.png', 'img/sourav/3.png', 'img/sourav/7.png'],
  // one role per photo, shown under it (click the stack to cycle)
  roles: ['Full-Stack Engineer', 'AI Systems Builder', 'Backend Architect', 'Competitive Programmer'],
  paragraphs: [
    "Hi! I'm Sourav Pander, a Full-Stack and AI Systems Engineer and B.Tech Computer Science Engineering graduate from IIIT Bhopal (2026) with 1.3+ years of experience.",
    'I build applications serving 10,000+ users, optimize backend latency with Redis caching and async queues, and ship production RAG and LLM-as-a-Judge evaluation pipelines.',
  ],
  stats: [
    { value: '1.3+', label: 'Years of Experience' },
    { value: '10,000+', label: 'Users Served' },
    { value: '1,000+', label: 'DSA Problems Solved' },
    { value: '1947', label: 'LeetCode Knight Peak' },
  ],
}

/* visual: 'gauge' | 'heatmap' | 'outfit' (illustrated art), or add image: 'img/...' */
export const projects = [
  {
    title: 'Quick AI',
    tag: 'AI · Career Platform',
    visual: 'gauge',
    text: 'AI-powered career platform with pdf-parse CV parsing and LLM resume generation (1.15s avg response, +38% keyword matching). Powered by 5 concurrent BullMQ/Redis workers and Socket.IO streaming with multi-provider fallbacks.',
    tech: ['React 19', 'Express', 'Redis', 'PostgreSQL', 'BullMQ', 'Socket.IO', 'Docker'],
    link: 'https://quickai.store',
    color: '#191312',
  },
  {
    title: 'Fizzi AI',
    tag: 'RAG · Career Assistant',
    visual: 'heatmap',
    text: 'FastAPI RAG service combining FAISS vector search (BGE-small-en) with asyncpg PostgreSQL queries across 10+ tables. Achieves 450ms P50 latency, 58% fewer context tokens, and 84% less hallucination via LLM-as-a-Judge.',
    tech: ['Python', 'FastAPI', 'FAISS', 'BGE', 'PostgreSQL', 'Docker'],
    link: 'https://github.com/SOURAVi0001/Quick_AI/tree/chatbot/chatbot-service',
    color: '#1F1513',
  },
  {
    title: 'Multi-Stage RAG & Eval',
    tag: 'AI Systems · Streebo',
    visual: 'outfit',
    text: 'Multi-stage RAG pipeline with intent-based query classification (99% accuracy), prompt-injection guards, and custom LLM-as-a-Judge evaluation improving retrieval, context, and answer relevance by 15%, 16%, and 20%.',
    tech: ['RAG', 'LangGraph', 'LLM-as-a-Judge', 'Hybrid Search', 'Python'],
    color: '#161211',
  },
]

export const journey = [
  {
    year: '2026',
    title: 'Full Stack Engineer',
    org: 'Streebo · Aug 2026 – Oct 2026',
    text: 'Built a multi-stage RAG pipeline with 99% intent classification accuracy, prompt-injection guards, and LLM-as-a-Judge evaluation (+15% retrieval, +16% context, +20% answer relevance).',
    photo: 'img/sourav/7.png',
    note: 'RAG & LLM evals',
  },
  {
    year: '2026',
    title: 'Software Development Intern',
    org: 'Acowale, Bangalore · Jan 2026 – May 2026',
    text: 'Implemented Redis caching & async job queues (-20% API latency). Optimized 15+ workflows with TanStack Query, TanStack Router & Zustand (-45% load time) and contributed to 17 PR reviews.',
    photo: 'img/sourav/5.png',
    note: 'scale & speed',
  },
  {
    year: '2025',
    title: 'Full-Stack Development Intern',
    org: 'KT-20, Canada (Remote) · Jan 2025 – Jul 2025',
    text: 'Improved API response times by 30% by restructuring database queries and implemented authentication using JWT and OAuth 2.0.',
    photo: 'img/sourav/4.png',
    note: 'remote engineering',
  },
  {
    year: '2022',
    title: 'B.Tech, Computer Science Engineering',
    org: 'IIIT Bhopal · Aug 2022 – Jun 2026',
    text: 'Indian Institute of Information Technology, Bhopal. Solved 1,000+ DSA problems, achieved LeetCode Knight (1947 peak), and shipped production AI systems.',
    photo: 'img/sourav/2.png',
    note: 'IIIT Bhopal',
  },
]

export const skills = [
  'Python', 'C++', 'JavaScript', 'TypeScript', 'Go',
  'React 19', 'Next.js', 'Tailwind CSS', 'TanStack Query', 'Zustand',
  'Node.js', 'Express.js', 'FastAPI', 'Socket.IO', 'BullMQ',
  'RAG', 'LangChain', 'LangGraph', 'AI Agents', 'LLM-as-a-Judge',
  'PostgreSQL', 'Redis', 'FAISS', 'Docker', 'AWS & K8s',
]

// Milestones scoreboard. brand = icon key from src/lib/brands.js
// value counts up, bar fills to value / goal
export const scoreboard = [
  { brand: 'leetcode', label: 'LeetCode Knight', note: 'peak rating · top 5% globally', value: 1947, suffix: '', goal: 2000 },
  { brand: 'leetcode', label: 'DSA Problems', note: 'solved across platforms', value: 1000, suffix: '+', goal: 1200 },
  { brand: 'codechef', label: 'CodeChef Rank', note: 'Starters 166 (Div. 3) global', value: 222, suffix: '', goal: 250 },
  { brand: 'github', label: 'Users Served', note: 'across web & AI platforms', value: 10000, suffix: '+', goal: 12000 },
]

// [title, subtitle, brand icon key from src/lib/brands.js]
export const achievements = [
  ['LeetCode Knight (1947 Peak)', 'Top 5% Globally · 1,000+ Problems', 'leetcode'],
  ['Global Rank 222', 'CodeChef Starters 166 (Div. 3)', 'codechef'],
  ['99% Intent Classification', 'Multi-Stage RAG + Prompt Guards', 'shield'],
  ['84% Less Hallucination', 'LLM-as-a-Judge · 67-Test CI Suite', 'judge'],
  ['450ms P50 RAG Latency', 'FAISS + BGE · 58% Fewer Tokens', 'mongodb'],
  ['45% Faster Frontend', 'TanStack Query, Router & Zustand', 'react'],
  ['20–30% Faster APIs', 'Redis Caching, BullMQ & SQL Tuning', 'mongodb'],
  ['1.15s Resume Generation', '5 BullMQ Workers · Oracle Cloud', 'oracle'],
]

export const contactSticker = 'img/sourav/6.png'
