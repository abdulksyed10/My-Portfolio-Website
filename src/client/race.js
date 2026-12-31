import * as T from 'three';
import { drivers } from '../data/drivers.js';
import { drive, follow } from './drive.js';
import { scorePicks, sum } from './score.js';
import { scoreRace } from './scoring.js';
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
  laps = 1,
  driving = false, // the visitor has the wheel
  view = 'top', // 'top', or the index of the driver to follow
  clock = 0,
  shift = 0,
  finished = []; // drivers who have finished, in order, when the visitor drives
const LAP = 22; // seconds
const steer = { left: false, right: false, brake: false };
const home = () => {
  const w = narrow ? 29.6 : 31,
    dist = w / 2 / Math.tan((cam.fov * Math.PI) / 360) / cam.aspect,
    up = narrow ? 0.95 : 0.8;
  const tz = narrow ? 0.2 : dist * 0.085,
    l = new T.Vector3(0, 0, tz);
  return [new T.Vector3(mx * 1.2, dist * up, dist * Math.sqrt(1 - up * up) + tz + my * 0.8), l];
};
const boardWidth = () => (narrow ? 0 : $('board').offsetWidth + 72);
/** Straight down, with the whole track in the space the board leaves free. */
const above = () => {
  const free = W - boardWidth(),
    head = narrow ? 64 : 80,
    room = H - head - (narrow ? H * 0.11 : 150),
    upp = Math.max(30 / free, 10.6 / room), // track units in one pixel
    dist = (H * upp) / 2 / Math.tan((cam.fov * Math.PI) / 360),
    x = (W / 2 - shift - free / 2) * upp,
    z = (H / 2 - (narrow ? 0 : H * 0.075) - head - room / 2) * upp;
  return [new T.Vector3(x, dist, z + dist * 0.002), new T.Vector3(x, 0, z)];
};
/** Slides the picture sideways, so what matters isn't behind the board. */
function aim(to, k) {
  shift = narrow ? 0 : shift + (to - shift) * k;
  if (narrow) cam.clearViewOffset();
  else cam.setViewOffset(W, H, shift, H * 0.075, W, H);
  cam.updateProjectionMatrix();
}
function size() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  narrow = innerWidth <= 820;
  cam.aspect = W / H;
  aim(W * 0.015, 1);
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
const watching = "Who's on the podium?";
function board() {
  $('drivers').innerHTML = D.map((d) => {
    const k = picks.indexOf(d.i),
      mark = driving ? 'You' : `P${k + 1}`;
    return `<li><button class="d" style="--c:${d.c}" data-i="${d.i}" aria-pressed="${k >= 0}"><i></i>${d.n}${k >= 0 ? `<b>${mark}</b>` : ''}</button></li>`;
  }).join('');
  const n = (driving ? 1 : 3) - picks.length;
  $('bt').textContent = driving ? 'Pick your car' : watching;
  $('bp').textContent = driving
    ? 'Steer and brake. The throttle looks after itself.'
    : 'Pick first, second and third. The drivers are made up.';
  $('go').disabled = n > 0;
  $('go').textContent = driving
    ? n
      ? 'Pick a car'
      : 'Start your engine'
    : n
      ? `Pick ${n} more`
      : 'Lock in and race';
  for (const b of $('style').children) b.ariaPressed = String((b.dataset.style === 'drive') === driving);
  $('laps').textContent = `${laps} ${laps === 1 ? 'lap' : 'laps'}`;
  $('fewer').disabled = laps === 1;
  $('more').disabled = laps === 5;
}
$('style').onclick = (e) => {
  if (!e.target.dataset.style || mode !== 'pick') return;
  driving = e.target.dataset.style === 'drive';
  picks = [];
  board();
};
for (const [id, by] of [
  ['fewer', -1],
  ['more', 1],
])
  $(id).onclick = () => {
    laps = Math.min(5, Math.max(1, laps + by));
    board();
    if ($(id).disabled) $(by > 0 ? 'fewer' : 'more').focus();
  };
$('drivers').onclick = (e) => {
  const b = e.target.closest('.d');
  if (!b || mode !== 'pick') return;
  const i = +b.dataset.i,
    k = picks.indexOf(i);
  if (k >= 0) picks.splice(k, 1);
  else if (driving) picks = [i];
  else if (picks.length < 3) picks.push(i);
  board();
  $('drivers').querySelector(`[data-i="${i}"]`).focus();
};
// cameras
$('cams').innerHTML =
  '<button type="button" data-view="top">From above</button>' +
  D.map((d) => `<button type="button" data-view="${d.i}" style="--c:${d.c}"><i></i>${d.n}</button>`).join('');
const setView = (v) => {
  view = v;
  for (const b of $('cams').children) b.ariaPressed = String(b.dataset.view === String(v));
};
$('cams').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) setView(b.dataset.view === 'top' ? 'top' : +b.dataset.view);
};
// steering: arrow keys anywhere while driving, or the buttons
const keys = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowDown: 'brake',
  ArrowUp: '',
  ' ': 'brake',
};
const typing = (e) => e.target.closest?.('input, textarea, #radio');
const onKey = (down) => (e) => {
  if (!driving || (mode !== 'race' && mode !== 'lights') || !(e.key in keys) || typing(e)) return;
  if (e.key === ' ' && e.target.closest?.('#cams, #hold')) return;
  e.preventDefault();
  if (keys[e.key]) steer[keys[e.key]] = down;
};
addEventListener('keydown', onKey(true));
addEventListener('keyup', onKey(false));
const letGo = () => Object.keys(steer).forEach((k) => (steer[k] = false));
addEventListener('blur', letGo);
for (const b of $('pads').querySelectorAll('button')) {
  const set = (v) => () => (steer[b.dataset.steer] = v);
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    set(true)();
  };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = set(false);
  b.oncontextmenu = (e) => e.preventDefault();
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const place = (n) => ['1st', '2nd', '3rd', '4th', '5th', '6th'][n];
const tower = (done) => {
  const won =
    done && !driving
      ? scorePicks(
          picks,
          order.slice(0, 3).map((d) => d.i),
        )
      : [];
  $('tower').innerHTML = order
    .map((d, k) => {
      const p = picks.indexOf(d.i),
        got = won[p];
      const note = p < 0 ? '' : driving ? 'You' : got === undefined ? `You said P${p + 1}` : `+${got}`;
      return `<li class="${got || (driving && p === 0) ? 'hit' : ''}" style="--c:${d.c}"><span>${k + 1}</span><i></i>${d.n}${note && `<em>${note}</em>`}</li>`;
    })
    .join('');
};
const racing = (on) => {
  $('stage').classList.toggle('racing', on);
  $('tower').hidden = !on;
  $('drivers').hidden = on;
  $('setup').hidden = on;
  $('hud').hidden = !on || still;
  $('pads').hidden = !on || !driving;
  $('toscore').hidden = true;
};
function again() {
  mode = 'pick';
  picks = [];
  chase = null;
  letGo();
  racing(false);
  grid();
  board();
}
$('go').onclick = async () => {
  if (mode === 'done') return again();
  if (mode === 'race') {
    if (driving) return again();
    if (paused) hold(false);
    t0 = performance.now() - held - LAP * laps * 1000;
    return;
  }
  if (mode !== 'pick') return;
  if (paused) hold(false);
  mode = 'lights';
  order = [...D];
  racing(true);
  setView(driving ? picks[0] : 'top');
  if (narrow) $('stage').scrollIntoView();
  $('go').textContent = 'Get ready';
  $('bt').textContent = 'Lights';
  $('bp').textContent = 'Five red lights, then they go.';
  tower();
  grid();
  for (const d of D) {
    d.a = Math.random() * 0.06 - 0.03;
    d.w = Math.random() * 6;
    d.z = 0.012 + Math.random() * 0.012;
    d.skill = 0.8 + Math.random() * 0.13;
    d.v = 0;
    d.lost = 0;
  }
  finished = [];
  clock = 0;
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
  $('bp').textContent = driving
    ? 'Brake before the corners. Run wide and you lose power for a moment.'
    : `Your pick to win is ${chase.n}. Choose a car to ride along.`;
  $('go').textContent = driving ? 'Give up' : 'Skip to the result';
  t0 = performance.now() - held;
  mode = 'race';
  D.forEach((d, k) => {
    d.goal = undefined;
    d.u = START - (0.62 + k * 0.62) / LEN;
    d.off = k % 2 ? 0.17 : -0.17;
    d.t.visible = !still;
  });
  if (still) {
    prog(1);
    finish();
  }
};
function prog(t) {
  for (const d of D) {
    const e = t * t * (3 - 2 * t) * 0.35 + t * 0.65;
    d.p = e * (laps + d.a) + Math.sin(t * Math.PI) * Math.sin(t * 7 * laps + d.w) * d.z;
  }
  order = [...D].sort((a, b) => b.p - a.p);
}
/** One moment of a race with the visitor at the wheel. */
function step(dt) {
  clock += dt;
  for (const d of D) {
    if (d === chase) drive(d, { steer: steer.right - steer.left, brake: steer.brake }, dt);
    else follow(d, dt);
    d.p = d.u - START;
    if (d.p >= laps && !finished.includes(d)) finished.push(d);
  }
  // nobody drives through the car in front
  for (const d of D)
    for (const q of D) {
      const gap = (q.u - d.u) * LEN;
      if (q !== d && gap > 0 && gap < 0.62 && Math.abs(q.off - d.off) < 0.24) {
        d.v = Math.min(d.v, q.v * 0.96);
        d.u = Math.min(d.u, q.u - 0.6 / LEN);
      }
    }
  order = [...finished, ...D.filter((d) => !finished.includes(d)).sort((a, b) => b.u - a.u)];
}
const lapNow = () => {
  const p = driving ? chase.p : Math.max(...D.map((d) => d.p));
  return `Lap ${Math.min(laps, Math.max(1, Math.floor(p) + 1))} of ${laps}`;
};
function finish() {
  mode = 'done';
  letGo();
  tower(true);
  $('hud').hidden = true;
  $('pads').hidden = true;
  if (driving) {
    const k = order.indexOf(chase);
    $('bt').textContent = k ? `You finished ${place(k)}` : 'You won!';
    $('bp').textContent =
      `${clock.toFixed(1)} seconds for ${laps} ${laps === 1 ? 'lap' : 'laps'}.${k ? ` ${order[0].n} won.` : ''}`;
  } else {
    const names = (list) => list.map((d) => d.n),
      s = sum(
        scorePicks(
          picks,
          order.slice(0, 3).map((d) => d.i),
        ),
      );
    $('bt').textContent = s === 9 ? 'You called it all' : `You score ${s} of 9`;
    $('bp').textContent =
      `${order[0].n} wins. An exact place earns 3, and the wrong step of the podium earns 1.`;
    scoreRace(names(picks.map((i) => D[i])), names(order));
    $('toscore').hidden = false;
  }
  $('go').textContent = 'Race again';
}
function grid() {
  D.forEach((d, k) => {
    d.p = 0;
    d.t.visible = false;
    seat(d, START - (0.62 + k * 0.62) / LEN, k % 2 ? 0.17 : -0.17);
  });
}
const lane = (i) => ((i % 3) - 1) * 0.26;
// the car behind moves to whichever lane is free
function lanes(dt) {
  const put = driving ? [{ o: chase.off, u: chase.u }] : [];
  for (const d of order) {
    if (driving && d === chase) continue;
    const free = [-0.26, 0, 0.26]
      .map((o) => ({
        o,
        hit: put.some((q) => Math.abs(q.o - o) < 0.24 && Math.abs(q.u - d.u) * LEN < 0.8),
        c: Math.abs(o - d.goal) * 2 + Math.abs(o - d.off),
      }))
      .sort((a, b) => a.hit - b.hit || a.c - b.c)[0];
    d.goal = free.o;
    put.push({ o: free.o, u: d.u });
    d.off += (d.goal - d.off) * (1 - Math.exp(-dt * 7));
  }
}
const spot = new T.Vector3();
/** Three-letter names beside the cars, seen from above on a big screen. */
function tags(on) {
  $('tags').hidden = !on;
  if (!on) return;
  D.forEach((d, i) => {
    spot.copy(d.m.position).project(cam);
    $('tags').children[i].style.transform =
      `translate(${((spot.x + 1) / 2) * W}px, ${((1 - spot.y) / 2) * H}px) translate(-50%, -190%)`;
  });
}
$('tags').innerHTML = D.map((d) => `<b style="--c:${d.c}">${d.n.slice(0, 3).toUpperCase()}</b>`).join('');
function draw(now) {
  const real = Math.min(0.5, Math.max(0, (now - last) / 1000)),
    dt = Math.min(0.05, real);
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
    const t = driving ? 0 : Math.min(1, (now - t0) / (laps * LAP * 1000));
    if (driving) step(dt);
    else {
      prog(t);
      D.forEach((d, k) => (d.u = START - ((0.62 + k * 0.62) / LEN) * (1 - t) + d.p));
    }
    for (const d of D) d.goal ??= d.off > 0 ? 0.26 : -0.26;
    lanes(dt);
    for (const d of D) {
      seat(d, d.u, d.off);
      if (d.lost) d.m.rotateY(Math.sin(clock * 34) * 0.16);
      trail(d, d.u, d.off);
    }
    if (now - tw > 250) {
      tw = now;
      tower();
      $('bt').textContent = lapNow();
    }
    if (driving ? finished.includes(chase) : t >= 1) finish();
  }
  let a,
    b,
    fast = false,
    k = 1 - Math.exp(-real * 2.6);
  const live = mode === 'race' || mode === 'lights',
    top = live && view === 'top';
  if (live && !top) {
    const d = D[view],
      kk = view,
      mine = driving && d === chase,
      u = mode === 'race' ? d.u : START - (0.62 + kk * 0.62) / LEN,
      p = at(u - (mine ? 2.3 : 1.9) / LEN),
      q = at(u + (mine ? 1.7 : 1.1) / LEN),
      w = dip[((Math.round((u - 1.1 / LEN) * N) % N) + N) % N];
    a = p.setY(p.y + (mine ? 1.5 : 1) - (mine ? 1.05 : 0.6) * w);
    b = q.lerp(d.m.position, 0.45).setY(q.y + 0.14);
    fast = true;
    k = 1 - Math.exp(-real * 7);
  } else [a, b] = top ? above() : home();
  if (still) (([a, b] = home()), (k = 1));
  aim(live && !top ? boardWidth() / 2 : W * 0.015, k);
  ex.lerp(a, k);
  if (fast && Math.abs(ex.y - a.y) < 1.2) ex.y = a.y;
  look.lerp(b, k);
  cam.position.copy(ex);
  cam.lookAt(look);
  // cars grow a little from above, so they can still be told apart
  const grow = top ? (narrow ? 2 : 1.35) : 1;
  for (const d of D) d.m.scale.setScalar(d.m.scale.x + (0.75 * grow - d.m.scale.x) * k);
  sc.fog.near = Math.max(narrow ? 70 : 34, ex.y * 1.3);
  sc.fog.far = sc.fog.near * 2.4;
  R?.render(sc, cam);
  tags(top && !narrow);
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
function hold(v) {
  paused = v;
  if (v) pausedAt = performance.now();
  else held += performance.now() - pausedAt;
  $('pause').textContent = v ? 'Move the cars' : 'Pause the cars';
  $('hold').textContent = v ? 'Resume' : 'Pause';
}
$('pause').hidden = still;
$('pause').onclick = $('hold').onclick = () => hold(!paused);
if (still) $('setup').hidden = true;
const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
io.observe(canvas);
const ro = new ResizeObserver(size);
ro.observe(canvas);
grid();
board();
size();
if (!still)
  (function f(n) {
    if (vis && !paused) draw(n - held);
    requestAnimationFrame(f);
  })(performance.now());
