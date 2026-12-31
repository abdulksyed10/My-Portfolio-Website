import { trail as K } from '../data/portfolio.js';
const $ = (i) => document.getElementById(i),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  NS = 'http://www.w3.org/2000/svg';
const W = 3600,
  H = 760,
  rnd = (
    (s) => () =>
      (s = (s * 16807) % 2147483647) / 2147483647
  )(41);
const way = [
  [-900, 640],
  [120, 640],
  [420, 590],
  [760, 610],
  [1080, 540],
  [1400, 560],
  [1720, 470],
  [1960, 380],
  [2120, 300],
  [2230, 318],
  [2360, 410],
  [2540, 430],
  [2760, 360],
  [2980, 330],
  [3200, 230],
  [3420, 150],
  [3600, 120],
  [3680, 175],
  [3900, 330],
  [4700, 420],
];
const smooth = (p) => {
  let d = `M${p[0]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i],
      b = p[i],
      c = p[i + 1],
      e = p[i + 2] || c;
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
};
const d = smooth(way),
  ridge = (base, amp, n) => {
    const p = [];
    for (let i = -3; i <= n + 3; i++)
      p.push([(i * W) / n, base - (i % 2 ? amp * (0.6 + rnd() * 0.5) : amp * 0.12 * rnd())]);
    return p;
  };
const peaks = (base, amp, n, c, s, snow) => {
  const p = ridge(base, amp, n);
  let o = '';
  for (let i = 1; i < p.length - 1; i += 1)
    if (p[i][1] < p[i - 1][1] && p[i][1] < p[i + 1][1]) {
      const [a, b, e] = [p[i - 1], p[i], p[i + 1]],
        w = (e[0] - a[0]) * 0.2;
      o += `<path d="M${a[0] - w} ${H}L${a}L${b}L${e}L${e[0] + w} ${H}Z" fill="${c}"/><path d="M${b}L${e}L${e[0] + w} ${H}L${b[0] - 20} ${H}L${b[0] + 26} ${b[1] + (H - b[1]) * 0.45}L${b[0] - 10} ${b[1] + (H - b[1]) * 0.2}Z" fill="${s}"/>`;
      if (snow) {
        const h = 46,
          u = ((b[0] - a[0]) / (a[1] - b[1])) * h,
          v = ((e[0] - b[0]) / (e[1] - b[1])) * h;
        o += `<path d="M${b}L${b[0] + v} ${b[1] + h}L${b[0] + v * 0.4} ${b[1] + h * 0.75}L${b[0]} ${b[1] + h * 1.25}L${b[0] - u * 0.45} ${b[1] + h * 0.8}L${b[0] - u} ${b[1] + h}Z" fill="#fff3ea"/>`;
      }
    }
  return o;
};
const tree = (x, y, s, c, k) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-14" width="8" height="18" fill="#3b1f35"/><path d="M0-112 26-62H14L36-34H20L44-8H-44L-20-34H-36L-14-62H-26Z" fill="${c}"/><path d="M0-112 26-62H14L36-34H20L44-8H4Z" fill="${k}"/></g>`;
$('far').innerHTML = peaks(560, 330, 16, '#c46a8d', '#a9507a', 1);
$('mid').innerHTML = peaks(650, 250, 22, '#8a3d6c', '#6f2c5b');
$('near').innerHTML =
  `<path d="${d}V${H + 40}H-900Z" fill="#4a1d47"/><path d="${d}" fill="none" stroke="#ffe3b8" stroke-width="9" stroke-dasharray="26 17" stroke-linecap="round" id="path"/>`;
const path = $('path'),
  len = path.getTotalLength(),
  atX = (x) => {
    let a = 0,
      b = len;
    for (let i = 0; i < 22; i++) {
      const m = (a + b) / 2;
      path.getPointAtLength(m).x < x ? (a = m) : (b = m);
    }
    return path.getPointAtLength(a);
  },
  X = (t) => 120 + t * 3480;
{
  let s = '';
  for (let i = 0; i < 58; i++) {
    const x = -500 + rnd() * 4700;
    if (K.some((k) => Math.abs(X(k.t) - x) < 85)) continue;
    const p = atX(x);
    s += tree(x, p.y + 18 + rnd() * 50, 0.55 + rnd() * 0.7, '#2c5a4c', '#1e4238');
  }
  s += K.map((k) => {
    const x = X(k.t) + (k.title.includes('ummit') ? 44 : 74),
      y = atX(x).y;
    return `<g transform="translate(${x} ${y})">${k.title.includes('ummit') ? '<path d="M-4 0V-122H4V0Z" fill="#fff3ea"/><path d="M4-122 66-104 4-82Z" fill="#ff5a36"/>' : '<path d="M-4 0V-74H4V0Z" fill="#c98a5a"/><path d="M-36-78H28L42-65 28-52H-36Z" fill="#e8ab74"/>'}</g>`;
  }).join('');
  $('near').insertAdjacentHTML('beforeend', s);
}
$('near').append($('hiker'));
let cur = 0,
  goal = 0,
  step = 0,
  last = 0;
const sky = [
    ['#ffb27a', '#ffe0b0'],
    ['#ff9d8c', '#ffd5a8'],
    ['#e77aa0', '#ffc19a'],
    ['#b48ad6', '#ffb39c'],
  ],
  mix = (a, b, t) => `color-mix(in srgb,${b} ${(t * 100) | 0}%,${a})`;
function put() {
  const v = $('hike').viewBox.baseVal,
    x = X(cur),
    p = atX(x),
    q = atX(x + 8),
    cx = x - v.width * (innerWidth > 820 ? 0.6 : 0.5),
    cy = Math.min(0, p.y - (innerWidth > 820 ? 340 : 470));
  $('near').setAttribute('transform', `translate(${-cx} ${-cy})`);
  $('mid').setAttribute('transform', `translate(${-cx * 0.45} ${-cy * 0.5})`);
  $('far').setAttribute('transform', `translate(${-cx * 0.2} ${-cy * 0.25})`);
  $('sun').setAttribute('transform', `translate(0 ${cur * 170})`);
  const sw = Math.sin(step) * 24 * (Math.abs(goal - cur) > 0.002 ? 1 : 0.35);
  $('hiker').setAttribute('transform', `translate(${x} ${p.y}) rotate(${Math.atan2(q.y - p.y, 8) * 20})`);
  $('leg1').setAttribute('transform', `rotate(${sw} 0 -34)`);
  $('leg2').setAttribute('transform', `rotate(${-sw} 0 -34)`);
  const s = cur * (sky.length - 1),
    i = Math.min(s | 0, sky.length - 2);
  $('sk1').style.stopColor = mix(sky[i][0], sky[i + 1][0], s - i);
  $('sk2').style.stopColor = mix(sky[i][1], sky[i + 1][1], s - i);
}
let idx = 0;
/** Long stops scroll inside the card, so the keyboard has to reach it. */
function scrolls() {
  const post = $('post'),
    long = post.scrollHeight > post.clientHeight + 2;
  post.classList.toggle('long', long);
  if (long) post.tabIndex = 0;
  else post.removeAttribute('tabindex');
}
document.fonts.ready.then(scrolls);
function go(i) {
  idx = Math.max(0, Math.min(K.length - 1, i));
  const k = K[idx];
  goal = k.t;
  $('when').textContent = k.when;
  $('stop').textContent = k.title;
  $('what').textContent = k.text;
  $('details').innerHTML = (k.more || []).map((line) => `<li>${line}</li>`).join('');
  $('post').scrollTop = 0;
  scrolls();
  $('back').disabled = !idx;
  $('fwd').disabled = idx === K.length - 1;
  for (const [j, b] of [...$('stops').children].entries()) b.firstChild.ariaPressed = String(j === idx);
  if (still) {
    cur = goal;
    put();
  }
}
$('stops').innerHTML = K.map(
  (k, i) =>
    `<li style="--a:${k.t * 100}%;--b:${i * 25}%"><button aria-pressed="false" aria-label="${k.when}: ${k.title}"></button></li>`,
).join('');
$('stops').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) go([...$('stops').children].indexOf(b.parentNode));
};
$('back').onclick = () => {
  go(idx - 1);
  if (!idx) $('fwd').focus();
};
$('fwd').onclick = () => {
  go(idx + 1);
  if (idx === K.length - 1) $('back').focus();
};
const fit = () => {
  const r = $('hike').getBoundingClientRect(),
    w = Math.max(520, (760 * r.width) / r.height);
  $('hike').setAttribute('viewBox', `0 0 ${w} 760`);
  scrolls();
  put();
};
const ro = new ResizeObserver(fit);
ro.observe($('hike'));
go(0);
fit();
let vis = false;
const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
io.observe($('hike'));
if (!still)
  (function f(n) {
    const dt = Math.min(0.05, (n - last) / 1000);
    last = n;
    if (vis) {
      const g = goal - cur;
      if (Math.abs(g) > 0.0005) {
        cur += Math.sign(g) * Math.min(Math.abs(g), dt * Math.max(0.12, Math.abs(g) * 0.9));
        step += dt * 11;
        put();
      } else {
        step += dt * 1.6;
        put();
      }
    }
    requestAnimationFrame(f);
  })(0);
