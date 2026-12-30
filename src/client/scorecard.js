import { skills as S } from '../data/portfolio.js';
import { search } from './search.js';
const $ = (i) => document.getElementById(i),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kinds = ['All', ...new Set(S.map((s) => s.kind))];
let kind = 'All',
  timer;
$('kinds').innerHTML = kinds
  .map((k) => `<button type="button" aria-pressed="${k === 'All'}">${k}</button>`)
  .join('');
const digits = (n) => String(n).padStart(2, '0').split('');
const flip = (el, n) => {
  const d = digits(n),
    o = [...el.children];
  d.forEach((c, i) => {
    let t = o[i];
    if (!t) {
      t = document.createElement('i');
      el.append(t);
    }
    if (t.textContent !== c) {
      t.textContent = c;
      if (!still)
        t.animate(
          [
            { transform: 'rotateX(-90deg)' },
            { transform: 'rotateX(12deg)', offset: 0.7 },
            { transform: 'none' },
          ],
          { duration: 380, delay: i * 70, fill: 'backwards', easing: 'ease-out' },
        );
    }
  });
};
const esc = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Highlight the start of a word where there is one, as the search does.
const matchAt = (s, q) => {
  const text = s.toLowerCase(),
    word = (' ' + text).indexOf(' ' + q);
  return word >= 0 || q.length < 2 ? word : text.indexOf(q);
};
const mark = (s, q) => {
  const i = q ? matchAt(s, q) : -1;
  return i < 0
    ? esc(s)
    : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length));
};
function hits() {
  const q = $('q').value.trim().toLowerCase().replace(/\s+/g, ' ');
  return [search(q, kind), q];
}
let state = '';
function show(play = true) {
  const [r, q] = hits();
  $('rows').innerHTML = r
    .map(
      (s) =>
        `<tr><th scope="row">${mark(s.name, q)}</th><td>${s.used.map((u) => mark(u, q.length > 1 ? q : '')).join(', ') || 'Not in a project here'}</td><td class="num">${s.runs || 'DNB'}</td></tr>`,
    )
    .join('');
  $('rows').closest('table').hidden = !r.length;
  $('none').hidden = !!r.length;
  flip($('big'), r.length);
  $('called').textContent = r.length
    ? `${r.length} ${r.length === 1 ? 'skill' : 'skills'} not out`
    : 'Bowled. No skill matches that.';
  const out = !r.length,
    next = out ? 'out' : 'in';
  if (play) bowl(out);
  else if (next !== state) set(out);
  state = next;
}
function set(out) {
  $('ground').classList.toggle('out', out);
}
let anim = [];
function bowl(out) {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (still) return set(out);
    anim.forEach((a) => a.cancel());
    set(false);
    const b = $('cball');
    anim = [
      b.animate(
        out
          ? [
              { transform: 'translate(0,0)' },
              { transform: 'translate(420px,62px)', offset: 0.7, easing: 'ease-out' },
              { transform: 'translate(566px,40px)' },
            ]
          : [
              { transform: 'translate(0,0)' },
              { transform: 'translate(400px,62px)', offset: 0.45, easing: 'ease-out' },
              { transform: 'translate(500px,20px)', offset: 0.55, easing: 'cubic-bezier(.1,.6,.4,1)' },
              { transform: 'translate(120px,-190px)' },
            ],
        { duration: out ? 620 : 1150, easing: 'linear' },
      ),
    ];
    if (out) setTimeout(() => set(true), 600);
    else
      anim.push(
        $('bat').animate(
          [
            { transform: 'rotate(0)' },
            { transform: 'rotate(38deg)', offset: 0.42 },
            { transform: 'rotate(-105deg)', offset: 0.62 },
            { transform: 'rotate(0)' },
          ],
          { duration: 1150, easing: 'ease-in-out' },
        ),
      );
  }, 260);
}
$('q').oninput = () => show();
$('find').onsubmit = (e) => e.preventDefault();
$('reset').onclick = () => {
  $('q').value = '';
  kind = 'All';
  for (const b of $('kinds').children) b.ariaPressed = String(b.textContent === kind);
  show();
  $('q').focus();
};
$('kinds').onclick = (e) => {
  if (e.target.tagName !== 'BUTTON') return;
  kind = e.target.textContent;
  for (const b of $('kinds').children) b.ariaPressed = String(b === e.target);
  show();
};
show(false);
