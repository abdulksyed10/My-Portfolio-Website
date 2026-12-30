import { projects as P } from '../data/portfolio.js';
const $ = (i) => document.getElementById(i),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const shapes = {
  'My formation': (p) => p.f,
  'By year': (p) => {
    const ys = [2023, 2024, 2025, 2026],
      g = P.filter((q) => q.y === p.y),
      i = g.indexOf(p);
    return [0.14 + ys.indexOf(p.y) * 0.24, g.length > 1 ? 0.2 + i * 0.2 : 0.32 + ys.indexOf(p.y) * 0.17];
  },
  'Solo or team': (p) => {
    const g = P.filter((q) => q.solo === p.solo),
      i = g.indexOf(p);
    return [p.solo ? 0.27 + (i % 2) * 0.12 - 0.06 : 0.73 + (i % 2) * 0.12 - 0.06, 0.2 + i * 0.21];
  },
  'Apps or research': (p) => {
    const g = P.filter((q) => q.kind === p.kind),
      i = g.indexOf(p);
    return [p.kind === 'App' ? 0.3 - (i % 2) * 0.12 : 0.7 + (i % 2) * 0.12, 0.2 + i * 0.2];
  },
};
const labels = {
  'By year': [
    ['2023', 0.14],
    ['2024', 0.38],
    ['2025', 0.62],
    ['2026', 0.86],
  ],
  'Solo or team': [
    ['Solo', 0.27],
    ['Team', 0.73],
  ],
  'Apps or research': [
    ['Apps', 0.26],
    ['Research', 0.74],
  ],
};
let shape = 'My formation',
  on = P[0],
  ball = { x: 0.5, y: 0.5 };
// one projection for the grass, the lines and the players
const pr = (x, y) => {
  const k = 0.66 + 0.34 * y;
  return [50 + (x - 0.5) * 96 * k, 8 + 84 * (y * 0.82 + 0.18 * y * y), k];
};
const line = (a) =>
  a
    .map(([x, y]) =>
      pr(x, y)
        .slice(0, 2)
        .map((v) => v.toFixed(2))
        .join(','),
    )
    .join(' ');
const arc = (cx, cy, rx, ry, a, b) =>
  [...Array(25)].map((_, i) => {
    const t = a + ((b - a) * i) / 24;
    return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry];
  });
const L = (a) => `<polyline points="${line(a)}"/>`;
$('grass').innerHTML =
  [...Array(10)]
    .map(
      (_, i) =>
        `<polygon fill="${i % 2 ? '#2a9d50' : '#238c45'}" points="${line([
          [-0.04, i / 10],
          [1.04, i / 10],
          [1.04, (i + 1) / 10],
          [-0.04, (i + 1) / 10],
        ])}"/>`,
    )
    .join('') +
  `<g fill="none" stroke="#fff" stroke-width=".5" vector-effect="non-scaling-stroke">${L([
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
    [0, 0],
  ])}${L([
    [0, 0.5],
    [1, 0.5],
  ])}${L(arc(0.5, 0.5, 0.14, 0.11, 0, Math.PI * 2))}${L([
    [0.24, 0],
    [0.24, 0.15],
    [0.76, 0.15],
    [0.76, 0],
  ])}${L([
    [0.24, 1],
    [0.24, 0.85],
    [0.76, 0.85],
    [0.76, 1],
  ])}${L([
    [0.38, 0],
    [0.38, 0.055],
    [0.62, 0.055],
    [0.62, 0],
  ])}${L([
    [0.38, 1],
    [0.38, 0.945],
    [0.62, 0.945],
    [0.62, 1],
  ])}</g>`;
const shirt = (p) =>
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 5 4 14l6 17 8-3v31h28V28l8 3 6-17L42 5c-3 6-17 6-20 0Z" fill="${p.id === 'fg' ? '#ffd23f' : '#fff'}"/><path d="M42 5c-2 4-6 5-10 5v49h14V28l8 3 6-17Z" fill="${p.id === 'fg' ? '#e0ae12' : '#d5e6dc'}"/><text x="32" y="45" text-anchor="middle" font-size="27" font-family="Barlow Condensed" font-weight="700" fill="#0d3b1f">${p.n}</text></svg>`;
$('squad').innerHTML = P.map(
  (p) =>
    `<li id="pl-${p.id}"><button aria-pressed="false" data-id="${p.id}">${shirt(p)}<span>${p.name}</span></button></li>`,
).join('');
function place() {
  for (const p of P) {
    const [x, y, k] = pr(...shapes[shape](p)),
      l = $('pl-' + p.id);
    l.style.cssText = `left:${x}%;top:${y}%;--k:${k};z-index:${y | 0}`;
  }
  $('zones').innerHTML = (labels[shape] || [])
    .map(([t, x]) => `<b style="left:${pr(x, 0.02)[0]}%">${t}</b>`)
    .join('');
}
let raf;
function pass(p) {
  const [tx, ty] = shapes[shape](p),
    fx = ball.x,
    fy = ball.y,
    t0 = performance.now(),
    b = $('ball');
  cancelAnimationFrame(raf);
  const d = still ? 0 : 560;
  (function f(n) {
    const t = d ? Math.min(1, (n - t0) / d) : 1,
      e = 1 - (1 - t) ** 2;
    ball = { x: fx + (tx + 0.035 - fx) * e, y: fy + (ty + 0.035 - fy) * e };
    const [x, y, k] = pr(ball.x, ball.y),
      h = Math.sin(Math.PI * t) * 13;
    b.style.left = x + '%';
    b.style.top = y + '%';
    b.firstElementChild.style.transform = `translate(-50%,calc(-100% - ${h * 0.5}cqw)) scale(${k}) rotate(${e * 720}deg)`;
    if (t < 1) raf = requestAnimationFrame(f);
  })(t0);
}
function pick(p, go = true) {
  on = p;
  for (const b of $('squad').querySelectorAll('button')) b.ariaPressed = String(b.dataset.id === p.id);
  if (go) pass(p);
  const s = document.getElementById('shot-' + p.id);
  $('card').innerHTML =
    `<div><p class="posn">${p.pos}, number ${p.n}</p><h3>${p.name}</h3><p>${p.line}</p><p class="tech">${p.tech.slice(0, 6).join(', ')}</p>${p.url ? `<a href="${p.url}">${p.url[0] === '#' ? 'Play the thesis' : 'Open the live site'}</a>` : ''}</div>`;
  if (s) {
    const c = s.content.cloneNode(true);
    $('card').append(c);
  }
}
$('squad').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) pick(P.find((p) => p.id === b.dataset.id));
};
$('shapes').innerHTML = Object.keys(shapes)
  .map((s) => `<button aria-pressed="${s === shape}">${s}</button>`)
  .join('');
$('shapes').onclick = (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  shape = e.target.textContent;
  for (const b of $('shapes').children) b.ariaPressed = String(b === e.target);
  place();
  pass(on);
};
place();
pick(P[0]);
