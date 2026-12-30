import { skills } from '../data/portfolio.js';

/** Skills of one kind whose name, kind or projects contain every word of the query. */
export function search(query, kind = 'All') {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return skills.filter((skill) => {
    const text = `${skill.name} ${skill.kind} ${skill.used.join(' ')}`.toLowerCase();
    return (kind === 'All' || skill.kind === kind) && words.every((word) => text.includes(word));
  });
}
