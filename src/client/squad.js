import { linkHtml } from './link.js';
import { projects as P, slots } from '../data/portfolio.js';
const $ = (i) => document.getElementById(i),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId = (id) => P.find((p) => p.id === id);
// ids in slot order on the pitch, then the substitutes
const lineup = P.slice(0, slots.length).map((p) => p.id);
const bench = P.slice(slots.length).map((p) => p.id);

/** Sorts the eleven into labelled columns, two players wide where there are only a few groups. */
const columns = (names, groupOf) => ({
  labels: () => names().map((name, i, all) => [name, (i + 0.5) / all.length]),
  at(p) {
    const all = names(),
      col = all.indexOf(groupOf(p)),
      group = lineup.map(byId).filter((q) => groupOf(q) === groupOf(p)),
      i = group.indexOf(p),
      wide = all.length < 4 && group.length > 3 ? 2 : 1,
      rows = Math.ceil(group.length / wide),
      row = Math.floor(i / wide),
      gap = Math.min(0.25, 0.8 / Math.max(1, rows - 1));
    const side = wide === 2 ? ((i % 2) - 0.5) * (0.56 / all.length) : 0;
    const drop = wide === 2 ? (i % 2) * gap * 0.5 : (col % 2) * 0.12;
    return [(col + 0.5) / all.length + side, 0.11 + row * gap + drop];
  },
});
const present = (groupOf) => () => [...new Set(lineup.map((id) => groupOf(byId(id))))].sort();
const year = (p) => String(p.y);
const crew = (p) => (p.team ? 'Team' : 'Solo');
const shapes = {
  'My formation': { labels: () => [], at: (p) => slots[lineup.indexOf(p.id)].slice(1) },
  'By year': columns(present(year), year),
  'Solo or team': columns(present(crew), crew),
  'By field': columns(
    present((p) => p.field),
    (p) => p.field,
  ),
};
let shape = 'My formation',
  on = P[0],
  starter = P[0], // the last player picked on the pitch, who makes way for a substitute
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
const shirt = (p, main, shade) =>
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 5 4 14l6 17 8-3v31h28V28l8 3 6-17L42 5c-3 6-17 6-20 0Z" fill="${main}"/><path d="M42 5c-2 4-6 5-10 5v49h14V28l8 3 6-17Z" fill="${shade}"/><text x="32" y="45" text-anchor="middle" font-size="27" font-family="Barlow Condensed" font-weight="700" fill="#0d3b1f">${p.n}</text></svg>`;
const player = (id, main, shade) => {
  const p = byId(id);
  return `<button type="button" aria-pressed="${p === on}" data-id="${id}">${shirt(p, main, shade)}<span>${p.name}</span></button>`;
};
function render() {
  $('squad').innerHTML = lineup
    .map((id, i) => {
      const keeper = i === slots.length - 1;
      return `<li data-id="${id}">${player(id, keeper ? '#ffd23f' : '#fff', keeper ? '#e0ae12' : '#d5e6dc')}</li>`;
    })
    .join('');
  $('bench').innerHTML = bench.map((id) => `<li>${player(id, '#ffb49f', '#f0937a')}</li>`).join('');
  place();
}
function place() {
  for (const li of $('squad').children) {
    const [x, y, k] = pr(...shapes[shape].at(byId(li.dataset.id)));
    li.style.cssText = `left:${x}%;top:${y}%;--k:${k};z-index:${y | 0}`;
  }
  $('zones').innerHTML = shapes[shape]
    .labels()
    .map(([name, x]) => `<b style="left:${pr(x, 0.02)[0]}%">${name}</b>`)
    .join('');
}
let raf;
function pass(p) {
  const [tx, ty] = shapes[shape].at(p),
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
const link = (p) => {
  if (!p.url) return '';
  const text =
    p.url[0] === '#'
      ? 'Play the thesis'
      : p.url.includes('github.com')
        ? 'See the code'
        : 'Open the live site';
  return linkHtml(p.url, text);
};
function pick(p, go = true) {
  on = p;
  const slot = lineup.indexOf(p.id),
    playing = slot >= 0;
  if (playing) starter = p;
  for (const b of document.querySelectorAll('#squad button, #bench button'))
    b.ariaPressed = String(b.dataset.id === p.id);
  if (go && playing) pass(p);
  $('card').innerHTML =
    `<div><p class="posn">${playing ? slots[slot][0] : 'On the bench'}, number ${p.n}</p><h3>${p.name}</h3><p>${p.line}</p><p class="tech">${p.tech.slice(0, 7).join(', ')}</p><div class="acts">${link(p)}${playing ? '' : `<button type="button" id="sub">Bring on for ${starter.name}</button>`}</div></div>`;
  const shot = $('shot-' + p.id);
  if (shot) $('card').append(shot.content.cloneNode(true));
}
const choose = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  pick(byId(b.dataset.id));
  // On a phone, or from the bench, the card can be off screen.
  $('card').scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
};
$('squad').onclick = choose;
$('bench').onclick = choose;
$('card').onclick = (e) => {
  const thumb = e.target.closest('.thumbs button'),
    shot = e.target.closest('.shot');
  if (thumb) {
    const all = [...thumb.parentElement.children];
    all.forEach((b) => (b.ariaPressed = String(b === thumb)));
    $('card')
      .querySelectorAll('.shot')
      .forEach((b, i) => (b.hidden = all[i] !== thumb));
  }
  if (shot) {
    const from = shot.querySelector('img');
    $('zoomimg').src = from.src;
    $('zoomimg').alt = from.alt.replace(' Open larger.', '');
    $('zoom').showModal();
  }
  if (e.target.id !== 'sub') return;
  const slot = lineup.indexOf(starter.id),
    seat = bench.indexOf(on.id);
  [lineup[slot], bench[seat]] = [on.id, starter.id];
  render();
  pick(on);
  $('squad').querySelector(`button[data-id="${on.id}"]`).focus({ preventScroll: true });
};
$('zoom').onclick = (e) => e.target === $('zoom') && $('zoom').close();
$('shapes').innerHTML = Object.keys(shapes)
  .map((s) => `<button type="button" aria-pressed="${s === shape}">${s}</button>`)
  .join('');
$('shapes').onclick = (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  shape = e.target.textContent;
  for (const b of $('shapes').children) b.ariaPressed = String(b === e.target);
  place();
  pass(starter);
};
render();
pick(P[0]);
