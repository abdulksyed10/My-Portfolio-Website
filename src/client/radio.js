import { leaves, linkHtml } from './link.js';
import { answer } from './answer.js';
const $ = (i) => document.getElementById(i);
const box = $('radio'),
  log = $('log'),
  open = (v) => {
    box.hidden = !v;
    $('rbtn').ariaExpanded = String(v);
    if (v) $('rq').focus();
    else $('rbtn').focus();
  };
$('rbtn').onclick = () => open(box.hidden);
$('rclose').onclick = () => open(false);
box.onkeydown = (e) => {
  if (e.key === 'Escape') open(false);
};
const say = (who, t, go) => {
  const li = document.createElement('li');
  li.className = who;
  const p = document.createElement('p');
  p.textContent = t;
  li.append(p);
  if (go) {
    li.insertAdjacentHTML('beforeend', linkHtml(go[1], go[0]));
    const a = li.querySelector('a');
    if (!leaves(go[1]))
      a.onclick = () => {
        if (innerWidth < 821) {
          box.hidden = true;
          $('rbtn').ariaExpanded = 'false';
        }
      };
  }
  log.append(li);
  log.scrollTop = log.scrollHeight;
};
const sug = (n) => {
  $('sug').innerHTML = (n || []).map((t) => `<button type="button">${t}</button>`).join('');
};
let busy;
function ask(q) {
  if (!q || busy) return;
  busy = true;
  say('me', q);
  sug([]);
  box.classList.add('talk');
  const r = answer(q);
  setTimeout(() => {
    box.classList.remove('talk');
    say('it', r.a, r.go);
    sug(r.n);
    log.scrollTop = log.scrollHeight;
    busy = false;
  }, 520);
}
$('rform').onsubmit = (e) => {
  e.preventDefault();
  ask($('rq').value.trim());
  $('rq').value = '';
};
$('sug').onclick = (e) => {
  if (e.target.tagName === 'BUTTON') {
    ask(e.target.textContent);
    $('rq').focus();
  }
};
sug(['What did his thesis find?', 'What has he built?', 'Does he know Python?']);
