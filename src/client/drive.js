import { HW, LEN, N, pts } from './track.js';

/** Units are track units and seconds. The road is about 0.84 units wide. */
export const TOP = 7.6,
  EDGE = HW - 0.15;
const ACCEL = 5.5,
  BRAKE = 15,
  GRIP = 13,
  SLIDE = 0.09,
  STEER = 1.5,
  LOST = 0.3; // seconds without power after running wide
const ds = LEN / N;
const wrap = (i) => ((i % N) + N) % N;
const heading = pts.map((p, i) => Math.atan2(pts[wrap(i + 1)].z - p.z, pts[wrap(i + 1)].x - p.x));

/** How sharply the road turns at each point. Positive turns right. */
const bend = pts.map((_, i) => {
  const turn = heading[wrap(i + 5)] - heading[wrap(i - 5)];
  return Math.atan2(Math.sin(turn), Math.cos(turn)) / (10 * ds);
});

/** The fastest a car can go at each point and still make every corner ahead. */
const pace = bend.map((k) => Math.min(TOP, Math.sqrt(GRIP / Math.max(0.001, Math.abs(k)))));
for (let i = 2 * N; i > 0; i--)
  pace[wrap(i - 1)] = Math.min(pace[wrap(i - 1)], Math.sqrt(pace[wrap(i)] ** 2 + 2 * BRAKE * 0.7 * ds));
for (let i = 0; i < 2 * N; i++)
  pace[wrap(i + 1)] = Math.min(pace[wrap(i + 1)], Math.sqrt(pace[wrap(i)] ** 2 + 2 * ACCEL * ds));

const index = (u) => wrap(Math.floor(u * N));
export const paceAt = (u) => pace[index(u)];

/** A computer driver: follows the ideal pace, scaled by skill. */
export function follow(car, dt) {
  car.v = Math.min(car.v + ACCEL * dt, paceAt(car.u) * car.skill);
  car.u += (car.v * dt) / LEN;
}

/** The visitor's car. The throttle is automatic: too fast into a corner and it runs wide, hits the kerb and loses power for a moment. */
export function drive(car, { steer, brake }, dt) {
  const k = bend[index(car.u)],
    slide = Math.max(0, car.v * car.v * Math.abs(k) - GRIP) * SLIDE;
  car.lost = Math.max(0, (car.lost || 0) - dt);
  if (brake) car.v = Math.max(1.2, car.v - BRAKE * dt);
  else if (!car.lost) car.v = Math.min(TOP, car.v + ACCEL * dt);
  car.off += (steer * STEER * Math.min(1, car.v / 3) - Math.sign(k) * slide) * dt;
  car.wide = Math.abs(car.off) > EDGE;
  if (car.wide) {
    car.off = Math.sign(car.off) * EDGE;
    if (!car.lost && car.v > 2) {
      car.v *= 0.4;
      car.lost = LOST;
    }
  }
  // The inside line is shorter.
  car.u += (car.v * dt) / (LEN * Math.max(0.6, 1 - car.off * k));
}
