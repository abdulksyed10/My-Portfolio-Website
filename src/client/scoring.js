import { scorePicks, sum } from './score.js';
const $ = (i) => document.getElementById(i),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((done) => setTimeout(done, still ? 0 : ms));
const example = { picks: ['Marlow', 'Reyes', 'Okafor'], order: ['Marlow', 'Tanaka', 'Reyes'], own: false };
let race = example,
  runs = 1,
  busy = false;
const points = () => scorePicks(race.picks, race.order.slice(0, 3));
const say = (n) => `${n} ${n === 1 ? 'point' : 'points'}`;

function rows(shown = 3) {
  const won = points();
  $('calls').innerHTML = race.picks
    .map((name, i) => {
      return `<tr class="${i === shown - 1 && busy ? 'now' : ''}"><th scope="row">P${i + 1}</th><td>${name}</td><td>${race.order[i]}</td><td class="won" data-won="${i < shown ? won[i] : ''}">${i < shown ? `+${won[i]}` : '…'}</td></tr>`;
    })
    .join('');
}
function totals(mine, added) {
  $('total').textContent = mine;
  $('added').textContent = added;
}
function reset() {
  runs = 1;
  rows();
  totals(sum(points()), sum(points()));
  $('again').textContent = 'Run the scoring again';
}
/** Called when a race ends. A race with no points falls back to the example, which shows more. */
export function scoreRace(picks, order) {
  race = { picks, order, own: true };
  if (!sum(points())) race = example;
  reset();
  $('from').textContent = race.own
    ? 'From the race you just called'
    : 'Example race, since your picks scored 0';
  $('runs').textContent = `Scored once: ${say(sum(points()))}.`;
}
$('again').onclick = async () => {
  if (busy) return;
  busy = true;
  runs++;
  const won = points(),
    all = sum(won),
    before = all * (runs - 1);
  $('again').textContent = 'Scoring…';
  $('runs').textContent = `Scoring, run ${runs}…`;
  $('ledger').classList.add('busy');
  let mine = 0;
  totals(0, before);
  rows(0);
  await wait(350);
  for (let i = 0; i < 3; i++) {
    mine += won[i];
    rows(i + 1);
    totals(mine, before + mine);
    await wait(420);
  }
  busy = false;
  rows();
  $('ledger').classList.remove('busy');
  $('again').textContent = 'Run the scoring again';
  $('runs').textContent =
    `Run ${runs} replaced run ${runs - 1}, so it's still ${say(all)}. Adding each run would give ${all * runs}.`;
};
reset();
