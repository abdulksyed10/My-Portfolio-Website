import assert from 'node:assert/strict';
import test from 'node:test';
import { answer } from '../src/client/answer.js';
import { projects, slots } from '../src/data/portfolio.js';
import { search } from '../src/client/search.js';

const cases = [
  ['What did his thesis find?', /13\.51.*1\.51/],
  ['How did he test them?', /150 public websites/],
  ['Where does he work?', /Prime Healthcare/],
  ['show me his resume', /resume as a PDF/],
  ['What did he study?', /3\.84 GPA/],
  ['where did he study', /3\.84 GPA/],
  ['Tell me about P1 Predictions', /Formula 1/],
  ['does he know dokcer', /Docker/],
  ['How do I contact him?', /abdulksyed10@gmail\.com/],
  ['how can I reach him', /abdulksyed10@gmail\.com/],
  ['Does he know Django?', /Stock predictor/],
  ['does he know kotlin', /not in the projects/],
  ['Tell me about Faultline', /neural network/],
  ['How was the study done?', /150 public websites/],
  ['Can I see his resume?', /PDF/],
  ['whats his favourite pizza', /don't have that one/],
];
for (const [question, expected] of cases) {
  test(`radio answers "${question}"`, () => assert.match(answer(question).a, expected));
}

test('skills search matches names, kinds and projects, in any case', () => {
  assert.deepEqual(
    search('pytorch').map((skill) => skill.name),
    ['PyTorch'],
  );
  assert.ok(search('p1 predictions').some((skill) => skill.name === 'Next.js'));
  assert.ok(search('', 'Languages').every((skill) => skill.kind === 'Languages'));
  assert.equal(search('cobol').length, 0);
});

const names = (query) => search(query).map((skill) => skill.name);

test('one letter finds the skills starting with it, before anything else', () => {
  assert.deepEqual(names('d').slice(0, 2).sort(), ['Django', 'Docker']);
  assert.deepEqual(names('D'), names('d'));
  for (const letter of 'abcdefghijklmnopqrstuvwxyz') {
    const starts = search('').filter((skill) => skill.name.toLowerCase().startsWith(letter)).length;
    assert.ok(
      names(letter)
        .slice(0, starts)
        .every((name) => name.toLowerCase().startsWith(letter)),
      letter,
    );
  }
});

test('an exact name comes first, and small typos still match', () => {
  assert.equal(names('java')[0], 'Java');
  assert.equal(names('sql')[0], 'SQL');
  assert.deepEqual(names('pyhton'), ['Python']);
});

test('every skill a project lists is on the scorecard', () => {
  const known = new Set(names(''));
  for (const project of projects) for (const skill of project.tech) assert.ok(known.has(skill), skill);
});

test('there are eleven positions, more projects than that, and no shared shirt numbers', () => {
  assert.equal(slots.length, 11);
  assert.ok(projects.length > 15);
  assert.equal(new Set(projects.map((project) => project.n)).size, projects.length);
});
