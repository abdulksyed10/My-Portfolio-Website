import assert from 'node:assert/strict';
import test from 'node:test';
import { EDGE, TOP, drive, follow, paceAt } from '../src/client/drive.js';
import { scorePicks, sum } from '../src/client/score.js';

/** Seconds for one flying lap. */
function lap(step) {
  const car = { u: 0, v: 3, off: 0, skill: 1 };
  let time = 0;
  while (car.u < 1 && time < 200) {
    step(car, 1 / 60);
    time += 1 / 60;
    assert.ok(Math.abs(car.off) <= EDGE && car.v <= TOP);
  }
  return time;
}
const careful = (car, dt) => drive(car, { steer: 0, brake: car.v > paceAt(car.u + 0.004) }, dt);
const flatOut = (car, dt) => drive(car, { steer: 0, brake: false }, dt);

test('braking for corners beats never braking', () => {
  assert.ok(lap(careful) < lap(flatOut) * 0.95, `${lap(careful)} against ${lap(flatOut)}`);
});

test('a careful driver can beat the best computer driver, and anyone can finish', () => {
  const rival = lap((car, dt) => follow(Object.assign(car, { skill: 0.93 }), dt));
  assert.ok(lap(careful) < rival, `${lap(careful)} against ${rival}`);
  assert.ok(lap(flatOut) < 60);
});

test('exact places score 3 and podium drivers in the wrong place score 1', () => {
  assert.deepEqual(scorePicks(['A', 'B', 'C'], ['A', 'C', 'D']), [3, 0, 1]);
  assert.equal(sum(scorePicks(['A', 'B', 'C'], ['A', 'B', 'C'])), 9);
});
