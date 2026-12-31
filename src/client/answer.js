// The team radio's answers: a small question matcher over a fixed set of facts. No AI model, no network.
import { projects as P, skills as S } from '../data/portfolio.js';
import { edits, isTypo } from './spelling.js';
const F = [
  {
    id: 'find',
    k: 'thesis find found finding findings result results conclusion discover learn outcome nine violation violations rate worse better ai builder builders accessible accessibility',
    a: 'Sites from AI builders had about nine times the violation rate: a median of 13.51 violations per 100 page elements, against 1.51 for Wix and Squarespace. Three kinds of mistake made up 89% of them: missing text alternatives, missing structure and low contrast.',
    go: ['Play the thesis', '#thesis'],
    n: ['How did he test them?', 'Did asking the builders help?'],
  },
  {
    id: 'how',
    k: 'method test tested testing measure measured study sample tools scan pages thesis research',
    a: 'He tested 150 public websites, 25 from each of six builders, then gave five builders the same seven business briefs with and without a request for accessibility. That came to 780 pages, scanned with IBM Equal Access and WAVE.',
    go: ['Play the thesis', '#thesis'],
    n: ['What did his thesis find?', 'What are the limits?'],
  },
  {
    id: 'ask',
    k: 'ask asking asked prompt help helped request improve improved fix brief framer base44 lovable wix manus',
    a: "Yes, most where the problem was worst. With 151 extra words asking for accessibility, Framer's rate fell 86% and Base44's fell 79%. Lovable and Wix started low, so they had less to gain.",
    go: ['Play the thesis', '#thesis'],
    n: ['What did his thesis find?'],
  },
  {
    id: 'limit',
    k: 'limit limits limitation caveat certify assistive automated weakness',
    a: 'Automated tools catch only some accessibility problems, and he did not test with people who use assistive technology. The numbers compare what the tools reported.',
    n: ['What did his thesis find?'],
  },
  {
    id: 'exp',
    k: 'experience work job career prime healthcare hospital support employment current employer working',
    a: 'He works in IT support at Prime Healthcare, which runs more than 50 hospitals. He started part-time in June 2023 and went full-time in September 2024.',
    go: ['Walk the trail', '#trail'],
    n: ['Where did he study?', 'What has he built?'],
  },
  {
    id: 'edu',
    k: 'education study studied school university degree masters master bachelor gpa uci irvine cal poly pomona graduate graduated college',
    a: 'M.S. in Software Engineering at UC Irvine, 3.84 GPA, finished in December 2026. Before that, a B.S. in Computer Science at Cal Poly Pomona, summa cum laude with a 3.82 GPA.',
    go: ['Walk the trail', '#trail'],
    n: ['What did his thesis find?', 'Where does he work?'],
  },
  {
    id: 'built',
    k: 'project projects built build made portfolio best apps show shipped',
    a: 'Start with P1 Predictions, where more than 100 fans have predicted real Formula 1 races. Then ShareCollectibles, a private catalog for collectors, and Faultline, which traces simulated outages with a neural network he wrote from scratch. The squad has 18 projects in all.',
    go: ['See the squad', '#projects'],
    n: ['Tell me about P1 Predictions', 'Tell me about ShareCollectibles'],
  },
  {
    id: 'like',
    k: 'hobby hobbies interests likes fun sport sports soccer football cricket f1 formula hiking hike outside free time person',
    a: "Formula 1, soccer, cricket and hiking. That's why you're reading this on a pit-wall radio.",
    n: ['Tell me about P1 Predictions', 'What does he know?'],
  },
  {
    id: 'contact',
    k: 'contact email reach hire hiring message talk linkedin available availability phone recruit interview salary',
    a: 'Email is best: abdulksyed10@gmail.com. Ask him directly about availability, or use the form at the finish line.',
    go: ['Go to the form', '#contact'],
    n: ['Where does he work?', 'What does he know?'],
  },
  {
    id: 'cv',
    k: 'resume cv download pdf',
    a: "Here's his resume as a PDF.",
    go: ['Open the resume', '/Abdul-Kalam-Syed-SWE-Resume.pdf'],
    n: ['What has he built?'],
  },
  {
    id: 'know',
    k: 'skills skill know knows stack technologies languages strongest strong best language tech',
    a: 'Python, SQL, PostgreSQL and Flask are his strongest. He has shipped apps in TypeScript, React, Next.js, React Native and Supabase, using AI coding tools. He has also built with Java, JavaFX and Django.',
    go: ['Search the scorecard', '#skills'],
    n: ['Does he know Docker?', 'What has he built?'],
  },
  {
    id: 'you',
    k: 'you bot chatgpt robot real who are model claude gpt',
    a: "I'm a small question matcher that runs in this page. I answer from a fixed set of facts about Abdul, so there are things I'll miss.",
    n: ['What did his thesis find?', 'What has he built?'],
  },
  {
    id: 'hi',
    k: 'hi hello hey morning evening yo',
    a: "Radio check, loud and clear. Ask me about Abdul's projects, thesis, skills or background.",
    n: ['What did his thesis find?', 'What has he built?'],
  },
];
const stop = new Set(
  'a an the is are was did do does he his him of to in on for with and or it me tell about what which where who can i that this at any has have used use abdul abduls'.split(
    ' ',
  ),
);
const tok = (s) =>
  s
    .toLowerCase()
    .replace(/[’']s\b/g, '')
    .replace(/[^a-z0-9+#. ]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^\.+|\.+$/g, ''))
    .filter(Boolean);
const df = {};
for (const f of F) for (const w of new Set(f.k.split(' '))) df[w] = (df[w] || 0) + 1;
const near = (a, b) =>
  a === b ||
  (a.length > 4 &&
    b.length > 4 &&
    (a.startsWith(b.slice(0, -1)) || b.startsWith(a.slice(0, -1)) || edits(a, b) < 2));
const alias = {
  p1: 'p1',
  predictions: 'p1',
  collectibles: 'sc',
  sharecollectibles: 'sc',
  paintflow: 'pf',
  paint: 'pf',
  pennywise: 'pw',
  expense: 'pw',
  drone: 'dr',
  yolo: 'dr',
  figma: 'fg',
  plugin: 'fg',
  faultline: 'fl',
  incident: 'fl',
  tenderlens: 'tl',
  tender: 'tl',
  kaggle: 'tl',
  kanz: 'tl',
  hackathon: 'tl',
  drivethru: 'dt',
  thru: 'dt',
  faculty: 'fs',
  nba: 'nb',
  basketball: 'nb',
  toxic: 'tx',
  stock: 'st',
  stocks: 'st',
  image: 'im',
  classifier: 'im',
  carpool: 'cp',
  todo: 'td',
};
export function answer(q) {
  const all = tok(q),
    w = all.filter((x) => !stop.has(x)),
    low = ' ' + all.join(' ') + ' ';
  const slip = (a, b) => a.length > 4 && isTypo(a, b);
  const sk =
    S.filter((s) => low.includes(' ' + s.name.toLowerCase() + ' ')).sort(
      (a, b) => b.name.length - a.name.length,
    )[0] || S.find((s) => w.some((x) => !(x in df) && slip(x, s.name.toLowerCase())));
  const pid = w.map((x) => alias[x]).find(Boolean),
    p = P.find((p) => p.id === pid);
  if (p && (!sk || /figma/i.test(sk.name)))
    return {
      a: `${p.line} Built with ${p.tech.slice(0, 5).join(', ')}.`,
      go: p.url ? ['Open it', p.url] : ['See the squad', '#projects'],
      n: ['What has he built?', 'What did his thesis find?'],
    };
  if (sk)
    return {
      a: sk.used.length
        ? `Yes. ${sk.name} is in ${sk.used.join(', ').replace(/^E/, 'e')}.`
        : `Yes, he has used ${sk.name}, though not in the projects on this page.`,
      go: ['Search the scorecard', '#skills'],
      n: ['What else does he know?', 'What has he built?'],
    };
  let best,
    score = 0;
  for (const f of F) {
    const ks = f.k.split(' ');
    let s = 0;
    for (const x of w) {
      const m = ks.find((k) => near(k, x));
      if (m) s += 1 / Math.sqrt(df[m]) + (m === x ? 0.1 : 0);
    }
    if (/\b(find|found|result)/.test(low) && f.id === 'find') s += 0.6;
    if (/ (resume|cv) /.test(low) && f.id === 'cv') s += 1;
    if (low.includes(' where ') && f.id === 'edu' && s) s += 0.3;
    if (/ (he|abdul) stud(y|ied) /.test(low) && f.id === 'edu') s += 1;
    if (s > score) {
      score = s;
      best = f;
    }
  }
  if (score >= 0.55) return best;
  if (/\b(who|abdul)\b/.test(low))
    return {
      a: 'Abdul Kalam Syed is a software engineer in Southern California. He builds full apps, researches website accessibility and works in hospital IT support.',
      n: ['What has he built?', 'What did his thesis find?'],
    };
  return {
    a: "I don't have that one. I can answer questions about Abdul's projects, thesis, skills, work and studies. For anything else, email him at abdulksyed10@gmail.com.",
    n: ['What did his thesis find?', 'What has he built?', 'What does he know?'],
  };
}
