import assert from 'node:assert/strict';
import test from 'node:test';
import { answer } from '../src/client/answer.js';
import { search } from '../src/client/search.js';

const cases = [
  ['What did his thesis find?', /13\.51.*1\.51/],
  ['How did he test them?', /150 public websites/],
  ['Where does he work?', /Prime Healthcare/],
  ['where did he study', /3\.84 GPA/],
  ['Tell me about P1 Predictions', /Formula 1/],
  ['does he know dokcer', /Docker/],
  ['How do I contact him?', /abdulksyed10@gmail\.com/],
  ['how can I reach him', /abdulksyed10@gmail\.com/],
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

test('every skill was used in at least one project', () => {
  for (const skill of search('')) assert.ok(skill.used.length > 0, skill.name);
});
