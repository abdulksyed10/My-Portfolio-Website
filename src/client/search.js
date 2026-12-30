import { skills } from '../data/portfolio.js';
import { isTypo } from './spelling.js';

const short = { js: 'javascript', ts: 'typescript', postgres: 'postgresql', sklearn: 'scikit-learn' };
const wordStart = (text, query) =>
  (' ' + text.toLowerCase().replace(/[-/(]/g, ' ')).includes(' ' + query.replace(/-/g, ' '));

/** How well a skill's own name matches: 0 is best, Infinity is no match. */
function nameRank(name, query) {
  const text = name.toLowerCase();
  if (text === query || text === short[query]) return 0;
  if (text.startsWith(query)) return 1;
  if (wordStart(name, query)) return 2;
  // One letter inside a word is noise: "d" should find Docker, not Android.
  return query.length > 1 && text.includes(query) ? 3 : Infinity;
}

function rank(skill, query) {
  const byName = nameRank(skill.name, query);
  if (byName < Infinity || query.length < 2) return byName;
  if (skill.used.some((name) => wordStart(name, query))) return 4;
  return query.length > 2 && wordStart(skill.kind, query) ? 5 : Infinity;
}

const inKind = (kind) => skills.filter((skill) => kind === 'All' || skill.kind === kind);

/** Skills that match, best first: the name, then words in it, then projects, then the kind of skill. */
export function search(query, kind = 'All') {
  const text = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!text) return inKind(kind);
  const words = text.split(' ');
  const found = inKind(kind)
    .map((skill) => {
      const whole = rank(skill, text);
      return [skill, whole < Infinity ? whole : Math.max(...words.map((word) => rank(skill, word)))];
    })
    .filter(([, score]) => score < Infinity)
    .sort((a, b) => a[1] - b[1])
    .map(([skill]) => skill);
  if (found.length) return found;
  return inKind(kind).filter((skill) => isTypo(text, skill.name.toLowerCase()));
}
