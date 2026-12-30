import * as T from 'three';
import { drivers } from '../data/drivers.js';
import { S, HW, N, pts, on, LEN, START, cross, dip } from './track.js';
const $ = (i) => document.getElementById(i),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const D = drivers.map(([n, c], i) => ({ n, c, i, p: 0 }));
const canvas = $('c');
let R;
try {
  R = new T.WebGLRenderer({ canvas, antialias: true });
} catch {
  canvas.style.background = '#2a1c4d';
}
const sc = new T.Scene();
sc.background = new T.Color('#17102b');
sc.fog = new T.Fog('#17102b', 26, 64);
const cam = new T.PerspectiveCamera(38, 1, 0.05, 200);
sc.add(new T.HemisphereLight('#a68cff', '#2a1c4d', 1.7));
const key = new T.DirectionalLight('#fff0dc', 2);
key.position.set(-8, 14, 6);
sc.add(key);
const ground = new T.Mesh(
  new T.PlaneGeometry(200, 200),
  new T.MeshStandardMaterial({ color: '#251845', roughness: 1 }),
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.06;
sc.add(ground);
const side = (i) => {
  const a = pts[(i - 1 + N) % N],
    b = pts[(i + 1) % N];
  return new T.Vector3(-(b.z - a.z), 0, b.x - a.x).normalize();
};
function ribbon(o1, o2, y, color, opt = {}) {
  const v = [],
    c = [],
    ix = [],
    K = (x) => new T.Color(x);
  let n = 0;
  for (let i = 0; i < N; i++) {
    if (opt.use && !opt.use(i)) continue;
    for (const k of [i, i + 1]) {
      const m = k % N,
        p = pts[m],
        s = side(m),
        q = K(color(i));
      for (const [o, dy] of [
        [o1, y],
        [o2, opt.y2 ?? y],
      ]) {
        v.push(p.x + s.x * o, (opt.flat ? 0 : p.y) + dy, p.z + s.z * o);
        c.push(q.r, q.g, q.b);
      }
    }
    ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    n += 4;
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  g.setIndex(ix);
  const m = new T.Mesh(
    g,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      fog: true,
      transparent: !!opt.a,
      opacity: opt.a || 1,
      depthWrite: !opt.a,
    }),
  );
  sc.add(m);
  return m;
}
const kerb = (i) => (on[i] ? (((i / 7) | 0) % 2 ? '#ff5a36' : '#ffffff') : '#8f7cc4'),
  K = HW - 0.075,
  high = (i) => pts[i].y > 0.1;
ribbon(-HW, HW, 0, (i) => (on[i] ? '#f1ecff' : '#3d2e69'));
ribbon(-HW, -K, 0.006, kerb);
ribbon(K, HW, 0.006, kerb);
// paved run-off that closes the lower half of the B
{
  const x0 = 3.62,
    x1 = 4.36,
    y0 = 0.95,
    y1 = 1.355,
    m = new T.Mesh(
      new T.PlaneGeometry((x1 - x0) * S, (y1 - y0) * S),
      new T.MeshBasicMaterial({ color: '#f1ecff' }),
    );
  m.rotation.x = -Math.PI / 2;
  m.position.set(((x0 + x1) / 2 - 5.82) * S, 0.022, -((y0 + y1) / 2 - 0.97) * S);
  sc.add(m);
}
// flyovers: a deck with sides, rails, pillars, and the shade it throws on the road below
for (const e of [-1, 1]) {
  ribbon(e * (HW + 0.02), e * (HW + 0.02), 0.1, (i) => (on[i] ? '#ff5a36' : '#6d5a9e'), {
    y2: -0.13,
    use: high,
  });
}
ribbon(-HW - 0.02, HW + 0.02, -0.13, () => '#120b22', { use: high });
ribbon(-HW - 0.16, HW + 0.06, 0.042, () => '#120b22', { flat: 1, a: 0.5, use: (i) => pts[i].y > 0.3 });
for (const c of cross) {
  const u = pts[c.up],
    t = side(c.up),
    f = new T.Vector3(t.z, 0, -t.x);
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const m = new T.Mesh(
        new T.CylinderGeometry(0.05, 0.06, u.y - 0.1, 10),
        new T.MeshStandardMaterial({ color: '#a996dc' }),
      );
      m.position
        .copy(u)
        .addScaledVector(f, a * (HW + 0.17))
        .addScaledVector(t, b * (HW - 0.08))
        .setY((u.y - 0.1) / 2);
      sc.add(m);
    }
}
// start line
{
  const i = Math.round(START * N),
    p = pts[i];
  for (let a = 0; a < 8; a++)
    for (let b = 0; b < 3; b++) {
      const m = new T.Mesh(
        new T.PlaneGeometry(0.0868, 0.0868),
        new T.MeshBasicMaterial({ color: (a + b) % 2 ? '#17102b' : '#fff' }),
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(p.x + b * 0.0868, p.y + 0.012, p.z - 0.304 + a * 0.0868);
      sc.add(m);
    }
  for (let k = 0; k < 6; k++) {
    const u = pts[(i - Math.round(((0.62 + k * 0.62) / LEN) * N) + N) % N],
      z = k % 2 ? -0.17 : 0.17,
      m = new T.Mesh(new T.PlaneGeometry(0.03, 0.26), new T.MeshBasicMaterial({ color: '#fff' }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(u.x - 0.33, u.y + 0.012, u.z + z);
    sc.add(m);
  }
}
// grandstands and floodlights
const rnd = (
  (s) => () =>
    (s = (s * 16807) % 2147483647) / 2147483647
)(77);
const glowT = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
})();
const glow = (c, s, o = 1) => {
  const m = new T.Sprite(
    new T.SpriteMaterial({
      map: glowT,
      color: c,
      blending: T.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: o,
    }),
  );
  m.scale.setScalar(s);
  return m;
};
const crowd = ['#ff5a36', '#5fe0d0', '#ffd23f', '#ff8ad8', '#7ea6ff', '#fff'];
for (const [x, z, w, ry] of [
  [-5, -8.4, 7, 0],
  [4.5, -8.4, 7, 0],
  [14.3, -1, 6, -Math.PI / 2],
  [-14.8, -1, 6, Math.PI / 2],
]) {
  const g = new T.Group();
  for (let r = 0; r < 5; r++) {
    const st = new T.Mesh(
      new T.BoxGeometry(w, 0.24, 0.5),
      new T.MeshStandardMaterial({ color: r % 2 ? '#4a3585' : '#3a2869' }),
    );
    st.position.set(0, 0.12 + r * 0.24, -r * 0.5);
    g.add(st);
  }
  const n = (w * 34) | 0,
    im = new T.InstancedMesh(new T.SphereGeometry(0.07, 6, 5), new T.MeshStandardMaterial(), n),
    m = new T.Matrix4(),
    cl = new T.Color();
  for (let i = 0; i < n; i++) {
    const r = (rnd() * 5) | 0;
    m.setPosition((rnd() - 0.5) * (w - 0.2), 0.32 + r * 0.24, -r * 0.5 + (rnd() - 0.5) * 0.2);
    im.setMatrixAt(i, m);
    im.setColorAt(i, cl.set(crowd[(rnd() * 6) | 0]));
  }
  g.add(im);
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  sc.add(g);
}
for (const [x, z] of [
  [-12.5, -6.5],
  [-4, -7.4],
  [4, -7.4],
  [12.7, -6],
  [-14.6, 4.6],
  [14.6, 4.2],
]) {
  const p = new T.Mesh(
    new T.CylinderGeometry(0.035, 0.05, 3.4),
    new T.MeshStandardMaterial({ color: '#8a78bd' }),
  );
  p.position.set(x, 1.7, z);
  sc.add(p);
  const h = new T.Mesh(new T.BoxGeometry(0.8, 0.24, 0.1), new T.MeshBasicMaterial({ color: '#fff6df' }));
  h.position.set(x, 3.4, z);
  sc.add(h);
  const l = glow('#ffe9c0', 3.4, 0.75);
  l.position.set(x, 3.4, z);
  sc.add(l);
  const pool = new T.Mesh(
    new T.PlaneGeometry(9, 9),
    new T.MeshBasicMaterial({
      map: glowT,
      color: '#7a5cff',
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(x, -0.05, z);
  sc.add(pool);
}
// cars
function car(c) {
  const g = new T.Group(),
    b = new T.MeshStandardMaterial({ color: c, roughness: 0.35 }),
    k = new T.MeshStandardMaterial({ color: '#120b22', roughness: 0.6 }),
    a = (w, h, l, x, y, z, m = b) => {
      const q = new T.Mesh(new T.BoxGeometry(w, h, l), m);
      q.position.set(x, y, z);
      g.add(q);
      return q;
    };
  a(0.1, 0.06, 0.5, 0, 0.09, 0.06);
  a(0.05, 0.04, 0.26, 0, 0.075, 0.4);
  a(0.24, 0.07, 0.24, 0, 0.085, -0.06);
  a(0.32, 0.018, 0.08, 0, 0.05, 0.52);
  a(0.27, 0.02, 0.08, 0, 0.2, -0.27);
  a(0.02, 0.13, 0.1, -0.13, 0.15, -0.27);
  a(0.02, 0.13, 0.1, 0.13, 0.15, -0.27);
  a(0.06, 0.1, 0.16, 0, 0.15, -0.12);
  const he = new T.Mesh(new T.SphereGeometry(0.045, 12, 10), new T.MeshStandardMaterial({ color: '#fff' }));
  he.position.set(0, 0.155, 0.04);
  g.add(he);
  for (const [x, z] of [
    [-0.15, 0.33],
    [0.15, 0.33],
    [-0.15, -0.2],
    [0.15, -0.2],
  ]) {
    const w = new T.Mesh(new T.CylinderGeometry(0.065, 0.065, 0.075, 14), k);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, 0.065, z);
    g.add(w);
  }
  const t = glow('#ff2d14', 0.35, 0.9);
  t.position.set(0, 0.1, -0.36);
  g.add(t);
  const u = glow(c, 1.1, 0.5);
  u.position.set(0, 0.05, 0);
  g.add(u);
  g.scale.setScalar(0.75);
  return g;
}
for (const d of D) {
  d.off = 0;
  d.m = car(d.c);
  sc.add(d.m);
}
const TR = 46;
for (const d of D) {
  d.g = new T.BufferGeometry();
  d.g.setAttribute('position', new T.BufferAttribute(new Float32Array(TR * 6), 3));
  const c = [],
    q = new T.Color(d.c),
    ix = [];
  for (let i = 0; i < TR; i++) {
    const f = (1 - i / TR) ** 2;
    const m = new T.Color('#ece6ff').lerp(q, f);
    c.push(m.r, m.g, m.b, m.r, m.g, m.b);
    if (i < TR - 1) {
      const n = i * 2;
      ix.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
    }
  }
  d.g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
  d.g.setIndex(ix);
  const m = new T.Mesh(
    d.g,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.75,
      blending: T.MultiplyBlending,
      premultipliedAlpha: true,
    }),
  );
  m.material.blending = T.NormalBlending;
  m.material.vertexColors = true;
  m.frustumCulled = false;
  d.t = m;
  m.visible = false;
  sc.add(m);
}
const at = (u) => {
  const f = (((u % 1) + 1) % 1) * N,
    i = f | 0,
    t = f - i;
  return pts[i % N]
    .clone()
    .lerp(pts[(i + 1) % N], t)
    .setY(pts[i % N].y + (pts[(i + 1) % N].y - pts[i % N].y) * t + 0.008);
};
const seat = (d, u, off) => {
  const p = at(u),
    q = at(u + 0.25 / LEN),
    s = new T.Vector3(-(q.z - p.z), 0, q.x - p.x).normalize();
  p.addScaledVector(s, off);
  q.addScaledVector(s, off);
  d.m.position.copy(p);
  d.m.lookAt(q);
  return [p, s];
};
// state
let mode = 'pick',
  picks = [],
  t0 = 0,
  mx = 0,
  my = 0,
  ex = new T.Vector3(),
  look = new T.Vector3(),
  order = [...D],
  chase = null,
  W = 1,
  H = 1,
  narrow = false,
  last = 0,
  laps = 22;
const home = () => {
  const w = narrow ? 29.6 : 31,
    dist = w / 2 / Math.tan((cam.fov * Math.PI) / 360) / cam.aspect,
    up = narrow ? 0.95 : 0.8;
  const tz = narrow ? 0.2 : dist * 0.085,
    l = new T.Vector3(0, 0, tz);
  return [new T.Vector3(mx * 1.2, dist * up, dist * Math.sqrt(1 - up * up) + tz + my * 0.8), l];
};
function size() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  narrow = innerWidth <= 820;
  cam.aspect = W / H;
  if (narrow) cam.clearViewOffset();
  else cam.setViewOffset(W, H, W * 0.015, H * 0.075, W, H);
  cam.updateProjectionMatrix();
  const far = narrow ? 70 : 34;
  sc.fog.near = far;
  sc.fog.far = far * 2.4;
  if (R) {
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.setSize(W, H, false);
  }
  const [a, b] = home();
  if (mode !== 'race') {
    ex.copy(a);
    look.copy(b);
  }
  if (still) draw(performance.now());
}
function board() {
  $('drivers').innerHTML = D.map((d) => {
    const k = picks.indexOf(d.i);
    return `<li><button class="d" style="--c:${d.c}" data-i="${d.i}" aria-pressed="${k >= 0}"><i></i>${d.n}${k >= 0 ? `<b>P${k + 1}</b>` : ''}</button></li>`;
  }).join('');
  const n = 3 - picks.length;
  $('go').disabled = n > 0;
  $('go').textContent = n ? `Pick ${n} more` : 'Lock in and race';
}
$('drivers').onclick = (e) => {
  const b = e.target.closest('.d');
  if (!b || mode !== 'pick') return;
  const i = +b.dataset.i,
    k = picks.indexOf(i);
  if (k >= 0) picks.splice(k, 1);
  else if (picks.length < 3) picks.push(i);
  board();
  $('drivers').querySelector(`[data-i="${i}"]`).focus();
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const tower = (done) => {
  $('tower').innerHTML = order
    .map((d, k) => {
      const p = picks.indexOf(d.i),
        hit = done && p === k;
      return `<li class="${hit ? 'hit' : ''}" style="--c:${d.c}"><span>${k + 1}</span><i></i>${d.n}${p >= 0 ? `<em>${hit ? 'Correct' : `You said P${p + 1}`}</em>` : ''}</li>`;
    })
    .join('');
};
let pts3 = 3,
  runs = 1,
  eg = true;
$('go').onclick = async () => {
  if (mode === 'done') {
    mode = 'pick';
    picks = [];
    chase = null;
    $('stage').classList.remove('racing');
    $('tower').hidden = true;
    $('drivers').hidden = false;
    $('bt').textContent = "Who's on the podium?";
    $('bp').textContent = 'Pick first, second and third. The drivers are made up.';
    grid();
    board();
    return;
  }
  if (mode !== 'pick') return;
  if (paused) $('pause').click();
  mode = 'lights';
  $('stage').classList.add('racing');
  if (narrow) $('stage').scrollIntoView();
  $('go').disabled = true;
  $('go').textContent = 'Picks are locked';
  $('bt').textContent = 'Lights';
  $('bp').textContent = 'Five red lights, then they go.';
  $('drivers').hidden = true;
  $('tower').hidden = false;
  tower();
  for (const d of D) {
    d.a = 0.97 + Math.random() * 0.06;
    d.w = Math.random() * 6;
    d.z = 0.012 + Math.random() * 0.012;
  }
  chase = D[picks[0]];
  if (!still) {
    const l = $('lights'),
      b = [...l.children];
    l.classList.add('on');
    for (const x of b) {
      await wait(560);
      x.classList.add('lit');
    }
    await wait(700 + Math.random() * 700);
    b.forEach((x) => x.classList.remove('lit'));
    setTimeout(() => l.classList.remove('on'), 500);
  }
  $('bt').textContent = 'Lights out';
  $('bp').textContent = still
    ? 'Result, without the animation.'
    : `Riding with ${chase.n}, your pick to win.`;
  t0 = performance.now() - held;
  mode = 'race';
  for (const d of D) {
    d.goal = undefined;
    d.t.visible = !still;
  }
  if (still) {
    prog(1);
    finish();
  }
};
function prog(t) {
  for (const d of D) {
    const e = t * t * (3 - 2 * t) * 0.35 + t * 0.65;
    d.p = e * d.a + Math.sin(t * Math.PI) * Math.sin(t * 7 + d.w) * d.z;
  }
  order = [...D].sort((a, b) => b.p - a.p);
}
function finish() {
  mode = 'done';
  prog(1);
  const s = picks.filter((p, k) => order[k].i === p).length;
  tower(true);
  $('bt').textContent = s === 3 ? 'You called it all' : s ? `${s} of 3 right` : 'None right this time';
  $('bp').textContent =
    `${order[0].n} wins. You score ${s} ${s === 1 ? 'point' : 'points'}, one for each correct place.`;
  $('go').disabled = false;
  $('go').textContent = 'Race again';
  $('go').focus({ preventScroll: true });
  pts3 = s || 3;
  eg = !s;
  runs = 1;
  show();
}
const show = () => {
  $('total').textContent = pts3;
  $('runs').textContent =
    `${eg ? 'Example' : 'Your'} ${pts3 === 1 ? 'point' : 'points'} after ${runs} scoring ${runs === 1 ? 'run' : 'runs'}`;
};
$('again').onclick = () => {
  runs++;
  show();
};
function grid() {
  D.forEach((d, k) => {
    d.p = 0;
    d.t.visible = false;
    seat(d, START - (0.62 + k * 0.62) / LEN, k % 2 ? 0.17 : -0.17);
  });
}
const lane = (i) => ((i % 3) - 1) * 0.26;
// nobody drives through anybody: the car behind moves to whichever lane is free
function lanes(dt) {
  const put = [];
  for (const d of order) {
    const free = [-0.26, 0, 0.26]
      .map((o) => ({
        o,
        hit: put.some((q) => q.o === o && Math.abs(q.u - d.u) * LEN < 0.8),
        c: Math.abs(o - d.goal) * 2 + Math.abs(o - d.off),
      }))
      .sort((a, b) => a.hit - b.hit || a.c - b.c)[0];
    d.goal = free.o;
    put.push({ o: free.o, u: d.u });
    d.off += (d.goal - d.off) * (1 - Math.exp(-dt * 7));
  }
}
function draw(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  if (mode === 'pick' || mode === 'lights') {
    if (!still && mode === 'pick')
      D.forEach((d, k) => {
        const u = START + now / 60000 + k * 0.085 + ((k * k) % 5) * 0.02;
        seat(d, u, lane(k));
        trail(d, u, lane(k));
      });
    else grid();
  }
  if (mode === 'race') {
    const t = Math.min(1, (now - t0) / (laps * 1000));
    prog(t);
    D.forEach((d, k) => {
      d.u = START - ((0.62 + k * 0.62) / LEN) * (1 - t) + d.p;
      if (t === 0 || d.goal === undefined) {
        d.off = k % 2 ? 0.17 : -0.17;
        d.goal = k % 2 ? 0.26 : -0.26;
      }
    });
    lanes(dt);
    for (const d of D) {
      seat(d, d.u, d.off);
      trail(d, d.u, d.off);
    }
    if (now - tw > 250) {
      tw = now;
      tower();
    }
    if (t >= 1) finish();
  }
  let a,
    b,
    fast = false,
    k = 1 - Math.exp(-dt * 2.6);
  if ((mode === 'race' && now - t0 < laps * 1000 - 1800) || mode === 'lights') {
    const kk = D.indexOf(chase),
      t = mode === 'race' ? Math.min(1, (now - t0) / (laps * 1000)) : 0,
      u = START - ((0.62 + kk * 0.62) / LEN) * (1 - t) + chase.p,
      p = at(u - 1.9 / LEN),
      q = at(u + 1.1 / LEN),
      w = dip[((Math.round((u - 1.1 / LEN) * N) % N) + N) % N];
    a = p.setY(p.y + 1 - 0.6 * w);
    b = q.setY(q.y + 0.14);
    fast = true;
    k = 1 - Math.exp(-dt * 7);
  } else [a, b] = home();
  if (still) (([a, b] = home()), (k = 1));
  ex.lerp(a, k);
  if (fast && Math.abs(ex.y - a.y) < 1.2) ex.y = a.y;
  look.lerp(b, k);
  cam.position.copy(ex);
  cam.lookAt(look);
  R?.render(sc, cam);
}
let tw = 0;
function trail(d, u, off) {
  d.t.visible = true;
  const a = d.g.attributes.position.array;
  for (let i = 0; i < TR; i++) {
    const p = at(u - (0.3 + i * 0.11) / LEN),
      q = side(((Math.floor((u - (0.3 + i * 0.11) / LEN) * N) % N) + N) % N),
      w = 0.045;
    a.set(
      [
        p.x + q.x * (off - w),
        p.y + 0.01 + d.i * 0.0025,
        p.z + q.z * (off - w),
        p.x + q.x * (off + w),
        p.y + 0.01 + d.i * 0.0025,
        p.z + q.z * (off + w),
      ],
      i * 6,
    );
  }
  d.g.attributes.position.needsUpdate = true;
}
addEventListener('pointermove', (e) => {
  mx = (e.clientX / innerWidth) * 2 - 1;
  my = (e.clientY / innerHeight) * 2 - 1;
});
let vis = true,
  paused = false,
  pausedAt = 0,
  held = 0;
$('pause').hidden = still;
$('pause').onclick = () => {
  paused = !paused;
  if (paused) pausedAt = performance.now();
  else held += performance.now() - pausedAt;
  $('pause').textContent = paused ? 'Move the cars' : 'Pause the cars';
};
const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
io.observe(canvas);
const ro = new ResizeObserver(size);
ro.observe(canvas);
grid();
board();
size();
if (!still)
  (function f(n) {
    if (vis && !(paused && mode === 'pick')) draw(n - held);
    requestAnimationFrame(f);
  })(performance.now());
