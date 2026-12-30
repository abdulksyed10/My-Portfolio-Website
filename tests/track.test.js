import assert from 'node:assert/strict';
import test from 'node:test';
import { HW, LEN, N, cross, dip, pts } from '../src/client/track.js';

test('the lap is one closed loop with no jumps', () => {
  const step = LEN / N;
  pts.forEach((point, i) => {
    const next = pts[(i + 1) % N];
    assert.ok(point.distanceTo(next) < step * 1.5, `jump after sample ${i}`);
  });
});

test('the road crosses itself four times, always with clearance for a car', () => {
  assert.equal(cross.length, 4);
  for (const { up, lo } of cross) assert.ok(pts[up].y - pts[lo].y > 0.5);
});

test('the camera dips at every underpass', () => {
  for (const { lo } of cross) assert.ok(dip[lo] > 0.99);
});

test('stretches of road never overlap at the same height', () => {
  const nearby = Math.ceil((1.6 / LEN) * N);
  for (let i = 0; i < N; i += 3)
    for (let j = i + nearby; j < N && N - (j - i) > nearby; j += 3) {
      const [a, b] = [pts[i], pts[j]];
      if (Math.hypot(a.x - b.x, a.z - b.z) < HW)
        assert.ok(Math.abs(a.y - b.y) > 0.3, `overlap at ${i} and ${j}`);
    }
});
