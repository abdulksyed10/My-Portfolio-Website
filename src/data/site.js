export const site = {
  name: 'Abdul Kalam Syed',
  url: 'https://www.abdulkalamsyed.com',
  email: 'abdulksyed10@gmail.com',
  github: 'https://github.com/abdulksyed10',
  linkedin: 'https://www.linkedin.com/in/abdul-kalam-syed/',
  resume: '/Abdul-Kalam-Syed-SWE-Resume.pdf',
  source: 'https://github.com/abdulksyed10/My-Portfolio-Website',
};

/** Thesis chart 1: median IBM violations per 100 page elements, 25 public sites per builder. */
export const publicSiteRates = [
  { group: 'Traditional builders', rows: [['Wix', 1.2], ['Squarespace', 1.86]] },
  { group: 'Framer', rows: [['Framer', 13.09]] },
  { group: 'AI builders', accent: true, rows: [['Base44', 13.03], ['Lovable', 13.45], ['Manus AI', 13.74]] },
];

export const selectedWork = [
  {
    id: 'website-builder-accessibility',
    title: 'Are AI-built websites accessible?',
    text: "My master's thesis. I tested 150 public websites from six builders. Sites from AI builders had about nine times the violation rate of Wix and Squarespace sites.",
    tools: 'IBM Equal Access, WAVE, WCAG',
    chart: true,
  },
  {
    id: 'p1-predictions',
    title: 'P1 Predictions',
    text: 'A Formula 1 predictions game for fans of the P1 with Matt & Tommy podcast. Players lock in picks before first practice, then climb a season leaderboard. More than 100 people have used it.',
    tools: 'Next.js, TypeScript, Supabase (PostgreSQL)',
    image: {
      name: 'p1-how-it-works',
      alt: 'P1 Predictions page explaining the game: make your picks, submit them before first practice, then score points and move up the rankings.',
    },
  },
  {
    id: 'sharecollectibles',
    title: 'ShareCollectibles',
    text: 'A catalog for the things people collect, built for web, iOS and Android. Every entry is private until its owner shares it.',
    tools: 'React Native, Expo, TypeScript, Supabase, Cloudflare R2',
    image: {
      name: 'sharecollectibles-collection',
      alt: 'A ShareCollectibles collection with pins, a trading card and bottle caps. Each entry is marked private or public.',
      caption: 'Demo data',
    },
  },
  {
    id: 'paintflow',
    title: 'PaintFlow',
    text: 'A storefront and back office for a paint shop, covering products, stock, invoices and quotes. In development.',
    tools: 'Next.js, TypeScript, Tailwind CSS',
    image: {
      name: 'paintflow-dashboard',
      alt: "PaintFlow's back office dashboard, showing product and stock counts, the day's sales and recent invoices.",
      caption: 'Demo data',
    },
  },
];

export const earlierWork = [
  {
    title: 'Drone object detection, Cal Poly Pomona (2023 to 2024)',
    text: 'Led shape detection for the student unmanned aircraft competition team. Trained YOLOv5 in PyTorch on images taken at 90 feet.',
  },
  {
    title: 'Figma accessibility checker, UC Irvine (2024 to 2025)',
    text: 'A Figma plugin that checks designs against WCAG rules before any code is written.',
  },
  {
    title: 'PennyWise, Cal Poly Pomona (2023)',
    text: 'Backend lead on a team expense tracker: Flask API, bank connections through Plaid, hosted on AWS.',
  },
];

export const background = [
  {
    title: 'Prime Healthcare, IT Support Specialist I',
    dates: 'Full-time since September 2024; part-time June 2023 to September 2024',
    text: 'I support staff at more than 50 hospitals, across systems including Epic, Meditech and Citrix. I also built a dashboard for time zones and call tracking.',
  },
  {
    title: 'UC Irvine, M.S. in Software Engineering',
    dates: '2024 to 2026',
    text: 'GPA 3.84. Thesis defended December 2026, degree pending.',
  },
  {
    title: 'Cal Poly Pomona, B.S. in Computer Science, minor in Data Science',
    dates: '2020 to 2024',
    text: 'Summa cum laude, GPA 3.82.',
  },
];

export const tools = [
  ['Strongest', 'Python, SQL, PostgreSQL, Flask'],
  ['Built and shipped with, using AI coding tools', 'TypeScript, React, Next.js, React Native, Supabase'],
  ['Used in projects or research', 'PyTorch, scikit-learn, Pandas, AWS, Docker, WCAG auditing'],
];
