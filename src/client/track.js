import { Vector3 } from 'three';

// One closed lap that spells ABDUL in block capitals.
// [x, y, corner radius] is a corner; {on} switches between letter surface and link road; {h} sets the road height.
const S = 2.05,
  HW = 0.42,
  DECK = 0.8,
  A = { on: 1 },
  B = { on: 0 };
const P = [
  [1.6, -1.1, 0.5],
  [1.6, -0.12, 0, A],
  [1.6, -0.02, 0, { h: 0 }],
  [1.6, 0.8, 0, { h: 1 }],
  [1.6, 1.42, 0, { h: 1 }],
  [1.6, 1.55, 0.1],
  [1.05, 2.4, 0.3],
  [0.8, 2.4, 0, { h: 0.12 }],
  [0.55, 2.4, 0.3],
  [0, 1.55, 0.1],
  [0, 1.42, 0, { h: 1 }],
  [0, 0.8, 0, { h: 1 }],
  [0, -0.02, 0, { h: 0 }],
  [0, -0.12, 0, B],
  [0, -0.55, 0.36],
  [-0.76, -0.55, 0.36],
  [-0.76, 1.15, 0.4],
  [-0.2, 1.15, 0, A],
  [1.8, 1.15, 0, B],
  [2.3, 1.15, 0, A],
  [3.93, 1.15, 0.36],
  [3.93, 2.4, 0.44],
  [3.45, 2.4, 0, { h: 0 }],
  [2.5, 2.4, 0.34],
  [2.5, 1.56, 0, { h: 1 }],
  [2.5, 0.76, 0, { h: 1 }],
  [2.5, 0, 0.34],
  [2.95, 0, 0, { h: 0 }],
  [4.36, 0, 0.5],
  [4.36, 1.36, 0, B],
  [4.36, 2.4, 0.36],
  [5.29, 2.4, 0, A],
  [6.95, 2.4, 0.8],
  [6.95, 0, 0.8],
  [5.35, 0, 0.34],
  [5.35, 0.9, 0, { h: 0 }],
  [5.35, 2.02, 0, { h: 1 }],
  [5.35, 2.52, 0, B],
  [5.35, 2.62, 0, { h: 1 }],
  [5.35, 3.04, 0.36],
  [6.9, 3.04, 0, { h: 0 }],
  [7.85, 3.04, 0.36],
  [7.85, 2.52, 0, A],
  [7.85, 0, 0.66],
  [9.45, 0, 0.66],
  [9.45, 2.52, 0, B],
  [9.45, 3.04, 0.36],
  [10.35, 3.04, 0.36],
  [10.35, 2.52, 0, A],
  [10.35, 0, 0.34],
  [11.86, 0, 0, B],
  [12.4, 0, 0.42],
  [12.4, -1.1, 0.42],
];
const N = 1800,
  { pts, on, LEN, START } = (() => {
    const n = P.length,
      raw = [],
      marks = [];
    let L = 0;
    const add = (x, y) => {
      const p = raw.at(-1);
      if (p) L += Math.hypot(x - p[0], y - p[1]);
      raw.push([x, y, L]);
    };
    P.forEach(([x, y, r, m], i) => {
      if (!r) {
        add(x, y);
        marks.push([L, m]);
        return;
      }
      const a = P[(i - 1 + n) % n],
        b = P[(i + 1) % n],
        la = Math.hypot(a[0] - x, a[1] - y),
        lb = Math.hypot(b[0] - x, b[1] - y),
        u = [(a[0] - x) / la, (a[1] - y) / la],
        v = [(b[0] - x) / lb, (b[1] - y) / lb],
        c = u[0] * v[0] + u[1] * v[1],
        an = Math.acos(c),
        t = r / Math.tan(an / 2),
        bl = Math.hypot(u[0] + v[0], u[1] + v[1]),
        d = r / Math.sin(an / 2),
        cx = x + ((u[0] + v[0]) / bl) * d,
        cy = y + ((u[1] + v[1]) / bl) * d,
        a0 = Math.atan2(y + u[1] * t - cy, x + u[0] * t - cx);
      let da = Math.atan2(y + v[1] * t - cy, x + v[0] * t - cx) - a0;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      for (let k = 0; k <= 24; k++)
        add(cx + Math.cos(a0 + (da * k) / 24) * r, cy + Math.sin(a0 + (da * k) / 24) * r);
    });
    const f = raw[0];
    add(f[0], f[1]);
    const T0 = L,
      pts = [],
      on = [];
    let q = 0;
    const hs = marks.filter((m) => 'h' in m[1]),
      os = marks.filter((m) => 'on' in m[1]);
    for (let i = 0; i < N; i++) {
      const s = (i / N) * T0;
      while (raw[q + 1][2] < s) q++;
      const a = raw[q],
        b = raw[q + 1],
        t = (s - a[2]) / (b[2] - a[2] || 1);
      let o = 0;
      for (const m of os) if (m[0] <= s) o = m[1].on;
      let h = 0;
      for (let k = 0; k < hs.length; k++) {
        const m = hs[k],
          w = hs[k + 1];
        if (m[0] <= s) {
          h = m[1].h;
          if (w && w[0] > s && w[1].h !== h) {
            const e = (s - m[0]) / (w[0] - m[0]);
            h += (w[1].h - h) * e * e * (3 - 2 * e);
          }
        }
      }
      pts.push(
        new Vector3(
          (a[0] + (b[0] - a[0]) * t - 5.82) * S,
          0.03 + h * DECK,
          -(a[1] + (b[1] - a[1]) * t - 0.97) * S,
        ),
      );
      on.push(o);
    }
    // start line on the bottom straight
    let st = 0;
    pts.forEach((p, i) => {
      if (Math.abs(p.z - (1.1 + 0.97) * S) < 0.01 && p.x > -1 && p.x < -0.9) st = i;
    });
    return { pts, on, LEN: T0 * S, START: st / N };
  })();
// where the road passes over itself
const cross = [];
for (let i = 0; i < N; i++)
  for (let j = i + 40; j < N; j++) {
    const a = pts[i],
      b = pts[j];
    if (
      Math.abs(a.y - b.y) > 0.4 &&
      (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < 0.006 &&
      !cross.some((c) => Math.abs(c.a - i) < 30 && Math.abs(c.b - j) < 30)
    )
      cross.push(a.y > b.y ? { up: i, lo: j, a: i, b: j } : { up: j, lo: i, a: i, b: j });
  }
const dip = new Float32Array(N);
for (const c of cross)
  for (let i = 0; i < N; i++) {
    const d = (Math.min(Math.abs(i - c.lo), N - Math.abs(i - c.lo)) / N) * LEN,
      e = Math.max(0, Math.min(1, (3.1 - d) / 1.9));
    dip[i] = Math.max(dip[i], e * e * (3 - 2 * e));
  }

export { S, HW, N, pts, on, LEN, START, cross, dip };
