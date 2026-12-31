const $ = (i) => document.getElementById(i);
// shop
/**
 * Each fault: b is its box in percent, bad is what's wrong, why says who it stops,
 * fix is the repair, and rule is the WCAG 2.2 criterion it breaks.
 */
const F = [
  {
    k: 'logo',
    b: [3, 2.5, 25, 9],
    bad: 'The logo is a picture with no text alternative.',
    why: 'A blind visitor hears "image" and never learns whose shop they\'re in.',
    fix: "Give the picture alt text with the shop's name.",
    rule: '1.1.1 Non-text content',
    was: 'image',
    now: 'image, Fern and Fig',
  },
  {
    k: 'cart',
    b: [88, 2.5, 9, 9.5],
    bad: 'The basket button is an icon with no name.',
    why: 'A screen reader only says "button", so nobody using one can tell it leads to checkout.',
    fix: 'Add a label the code can read, such as aria-label="Basket".',
    rule: '4.1.2 Name, role, value',
    was: 'button',
    now: 'button, basket',
  },
  {
    k: 'title',
    b: [4, 18, 47, 17],
    bad: 'This looks like a heading, but the code only makes the text big.',
    why: "Many screen reader users skim a page by jumping between headings. This one isn't on the list.",
    fix: 'Mark it up as a real heading, such as h1, and style that.',
    rule: '1.3.1 Info and relationships',
    was: 'Plants that forgive you',
    now: 'heading, Plants that forgive you',
  },
  {
    k: 'faint',
    b: [4, 36, 42, 8],
    bad: 'Pale gray text on white. The contrast is about 1.4 to 1.',
    why: 'People with low vision, or anyone on a phone in the sun, will miss the free delivery.',
    fix: 'Darken the text to reach at least 4.5 to 1. The fixed version is 8.7 to 1.',
    rule: '1.4.3 Contrast (minimum)',
    was: 'Free delivery this week (faint)',
    now: 'Free delivery this week',
  },
  {
    k: 'photo',
    b: [53, 16, 44, 33],
    bad: 'The main photo has no text alternative.',
    why: 'It\'s the biggest thing on the page, and a blind visitor only hears "image".',
    fix: 'Describe it in a few words, like "a tall fern in a blue pot".',
    rule: '1.1.1 Non-text content',
    was: 'image',
    now: 'image, a tall fern in a blue pot',
  },
  {
    k: 'heart',
    b: [24, 56.3, 7.5, 7.7],
    bad: 'The heart is a button with no name.',
    why: 'A screen reader says "button" but not what it does or which plant it\'s for.',
    fix: 'Name it for the action and the plant: "Save snake plant".',
    rule: '4.1.2 Name, role, value',
    was: 'button',
    now: 'button, save snake plant',
  },
  {
    k: 'add',
    b: [70.2, 80.8, 22.6, 7.5],
    bad: "This one looks like the other two buttons, but it's only a colored box that reacts to a mouse.",
    why: "Someone using a keyboard can't reach it, so they can't buy the cactus.",
    fix: 'Use a real button element. It works with a keyboard for free.',
    rule: '2.1.1 Keyboard',
    was: 'Add to basket',
    now: 'button, add cactus to basket',
  },
  {
    k: 'mail',
    b: [4, 91.5, 52, 6.5],
    bad: 'The email box has no label, only gray example text.',
    why: 'The example disappears once you start typing, and a screen reader may never say what the box is for.',
    fix: 'Put a visible label beside it and connect the two in the code.',
    rule: '3.3.2 Labels or instructions',
    was: 'edit text',
    now: 'edit text, email address',
  },
];
const button = 'It is a real button, so it works with a keyboard and says its name.',
  plant = (name) => `This one is fine. The picture has a text alternative, and "${name}" is real text.`;
const OK = [
  { k: 'nav', b: [38, 3, 42, 8], ok: 'These links are fine. Each one has real text.' },
  { k: 'shop', b: [4, 45, 26, 7.5], ok: `This one is fine. ${button}` },
  { k: 'pic1', b: [4, 56, 28.8, 24.2], ok: plant('Snake plant') },
  { k: 'pic2', b: [35.6, 56, 28.8, 24.2], ok: plant('Monstera') },
  { k: 'pic3', b: [67.2, 56, 28.8, 24.2], ok: plant('Cactus') },
  { k: 'buy1', b: [7.2, 80.8, 22.6, 7.5], ok: `This one is fine. ${button}` },
  { k: 'buy2', b: [38.6, 80.8, 22.6, 7.5], ok: `This one is fine. ${button}` },
  { k: 'join', b: [58, 91.5, 18, 6.5], ok: `This one is fine. ${button}` },
];
const names = {
  logo: 'Logo',
  cart: 'Basket icon',
  title: 'Large headline',
  faint: 'Delivery note',
  photo: 'Main photo',
  heart: 'Heart icon',
  add: 'Add to basket, third plant',
  mail: 'Email box',
  nav: 'Menu links',
  shop: 'Shop now button',
  pic1: 'First plant',
  pic2: 'Second plant',
  pic3: 'Third plant',
  buy1: 'Add to basket, first plant',
  buy2: 'Add to basket, second plant',
  join: 'Join button',
};
let fixed = false;
const found = new Set();
const leaf = (x, y, r, l, c) =>
  `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C${-l * 0.32} ${-l * 0.35} ${-l * 0.22} ${-l * 0.8} 0 ${-l}C${l * 0.22} ${-l * 0.8} ${l * 0.32} ${-l * 0.35} 0 0Z" fill="${c}"/>`;
const pot = (x, y, w, c, d) =>
  `<path d="M${x - w} ${y}H${x + w}L${x + w * 0.74} ${y + w * 1.35}H${x - w * 0.74}Z" fill="${c}"/><path d="M${x + w * 0.25} ${y}H${x + w}L${x + w * 0.74} ${y + w * 1.35}H${x + w * 0.2}Z" fill="${d}"/><rect x="${x - w * 1.12}" y="${y - w * 0.2}" width="${w * 2.24}" height="${w * 0.36}" fill="${c}"/>`;
function art() {
  const g = '#1f6b3a',
    g2 = '#36934f',
    g3 = '#124526',
    t = (x, y, s, q, c = '#1c2b1d', w = 600, a = 'start') =>
      `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a}" font-family="Barlow,sans-serif">${q}</text>`;
  let fern = '';
  for (let i = 0; i < 13; i++)
    fern += leaf(522, 228, -84 + i * 14, 116 - Math.abs(i - 6) * 5, [g, g2, g3][i % 3]);
  const card = (x, i) =>
    `<rect x="${x}" y="326" width="202" height="212" fill="${['#ffe08a', '#ffc2b0', '#cfe4ff'][i]}"/>`;
  let snake = '';
  [-20, -9, 0, 9, 20].forEach(
    (r, i) => (snake += leaf(129, 420, r, 74 - Math.abs(i - 2) * 9, [g2, g, g3, g2, g][i])),
  );
  let mon = '';
  [-62, -32, 0, 32, 62].forEach((r, i) => (mon += leaf(349, 420, r, 70, [g, g2, g3, g, g2][i])));
  return `<svg class="art" viewBox="0 0 700 600" aria-hidden="true"><rect width="700" height="600" fill="#fff"/>${leaf(38, 60, -20, 34, g)}${leaf(38, 60, 28, 30, g2)}${t(60, 54, 24, 'Fern &amp; Fig', g3, 800)}${t(276, 50, 17, 'Plants')}${t(360, 50, 17, 'Pots')}${t(424, 50, 17, 'Care')}${t(490, 50, 17, 'About')}<path d="M628 36H668L662 62H634ZM637 36C637 18 659 18 659 36" fill="none" stroke="#1c2b1d" stroke-width="4"/>
${t(30, 150, 38, 'Plants that', g3, 800)}${t(30, 194, 38, 'forgive you', g3, 800)}${t(30, 248, 18, 'Free delivery this week', fixed ? '#38513d' : '#d9dedb', 600)}<rect x="30" y="273" width="176" height="42" fill="${g}"/>${t(118, 300, 18, 'Shop now', '#fff', 700, 'middle')}
<rect x="372" y="98" width="306" height="194" fill="#ffd3c2"/><circle cx="610" cy="150" r="34" fill="#fff1c9"/><rect x="372" y="262" width="306" height="30" fill="#e79c80"/>${fern}${pot(522, 226, 29, '#2c62d6', '#1c45a3')}
${card(28, 0)}${card(249, 1)}${card(470, 2)}${snake}${pot(129, 418, 24, '#e2572f', '#b03c19')}${mon}${pot(349, 418, 24, '#fff', '#d9d3cc')}<rect x="551" y="352" width="38" height="72" rx="19" fill="${g2}"/><path d="M570 352a19 19 0 0 1 19 19v53h-19Z" fill="${g}"/><path d="M552 398H538V376M588 390H604V366" stroke="${g2}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${pot(570, 420, 23, '#f3b51c', '#c98d05')}
<path d="M194 376c-22-15-17-32-6-32 4 0 6 4 6 6 0-2 2-6 6-6 11 0 16 17-6 32Z" fill="#d9200f"/>
${[
  ['Snake plant', 129],
  ['Monstera', 349],
  ['Cactus', 570],
]
  .map(
    ([n, x]) =>
      t(x, 476, 17, n, '#1c2b1d', 700, 'middle') +
      `<rect x="${x - 74}" y="488" width="148" height="38" fill="#1c2b1d"/>` +
      t(x, 513, 16, 'Add to basket', '#fff', 700, 'middle'),
  )
  .join('')}
<rect x="28" y="551" width="364" height="36" fill="#fff" stroke="#1c2b1d" stroke-width="2.500"/>${fixed ? t(28, 547, 13, 'Email address', '#1c2b1d', 700) : ''}${t(40, 575, 16, 'you@example.com', '#5b6b5d', 400)}<rect x="406" y="551" width="126" height="36" fill="#1c2b1d"/>${t(469, 575, 16, 'Join', '#fff', 700, 'middle')}</svg>`;
}
function shop() {
  const focus = document.activeElement?.dataset?.k;
  $('shop').innerHTML =
    art() +
    [...F, ...OK]
      .sort((a, b) => a.b[1] - b.b[1] || a.b[0] - b.b[0])
      .map(
        (q) =>
          `<button class="hot ${found.has(q.k) ? (q.bad && !fixed ? 'bad' : 'ok') : ''}" data-k="${q.k}" aria-label="Check: ${names[q.k]}" style="--l:${q.b[0]}%;--t:${q.b[1]}%;--w:${q.b[2]}%;--h:${q.b[3]}%"></button>`,
      )
      .join('');
  if (focus) $('shop').querySelector(`[data-k="${focus}"]`)?.focus({ preventScroll: true });
  const c = F.filter((f) => found.has(f.k)).length;
  $('n').textContent = c;
  $('hear').innerHTML = F.map(
    (f) => `<li class="${fixed ? 'now' : found.has(f.k) ? 'was' : ''}">${fixed ? f.now : f.was}</li>`,
  ).join('');
}
function say(text, details = []) {
  const lead = document.createElement('p');
  lead.textContent = text;
  const list = document.createElement('dl');
  for (const [term, detail] of details) {
    const row = document.createElement('div');
    row.append(document.createElement('dt'), document.createElement('dd'));
    row.children[0].textContent = term;
    row.children[1].textContent = detail;
    list.append(row);
  }
  $('say').replaceChildren(lead, ...(details.length ? [list] : []));
}
$('shop').onclick = (e) => {
  const k = e.target.dataset?.k;
  if (!k) return;
  const q = [...F, ...OK].find((q) => q.k === k);
  found.add(k);
  const c = F.filter((f) => found.has(f.k)).length;
  if (!q.bad) say(q.ok);
  else if (fixed) say(`Fixed. A screen reader now says "${q.now}".`);
  else
    say(q.bad, [
      ['Who it stops', q.why],
      ['The fix', q.fix],
      ['The rule', `WCAG ${q.rule}`],
      ...(c === 8 ? [['All eight found', 'Now press "Fix them all" and listen again.']] : []),
    ]);
  shop();
};
$('fix').onclick = () => {
  fixed = !fixed;
  if (fixed) F.forEach((f) => found.add(f.k));
  else found.clear();
  $('fix').textContent = fixed ? 'Break it again' : 'Fix them all';
  say(
    fixed
      ? 'All eight fixed. The shop looks nearly the same, but listen to it now.'
      : 'Broken again. Find all eight.',
  );
  shop();
};
$('speak').onclick = () => {
  try {
    const s = speechSynthesis;
    if (s.speaking) {
      s.cancel();
      $('speak').textContent = 'Hear it';
      return;
    }
    const u = new SpeechSynthesisUtterance(
      F.map((f) => (fixed ? f.now : f.was.replace(' (faint)', ''))).join('. '),
    );
    u.rate = 1.05;
    u.onend = () => ($('speak').textContent = 'Hear it');
    $('speak').textContent = 'Stop';
    s.speak(u);
  } catch {
    say("This browser can't speak the page. The list below shows what you'd hear.");
  }
};
shop();
const tiles = (id, v) => {
  const s = [...Array(100)].map((_, i) => {
    const o = (i * 37) % 100;
    return Math.max(0, Math.min(1, v - o));
  });
  $(id).innerHTML = s.map((f) => `<i style="--f:${f * 100}%"></i>`).join('');
};
tiles('g1', 13.51);
tiles('g2', 1.51);
