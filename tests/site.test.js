import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = readdirSync(dist, { recursive: true }).filter((file) => file.endsWith('.html'));

for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');

  test(`${page} is finished HTML with one h1 and no skipped heading levels`, () => {
    const levels = [...html.matchAll(/<h([1-6])/g)].map((match) => Number(match[1]));
    assert.equal(levels.filter((level) => level === 1).length, 1);
    levels.forEach((level, index) => assert.ok(level <= (levels[index - 1] ?? 0) + 1));
    assert.equal(html.includes('<!--page-'), false);
  });

  test(`${page} uses each id once`, () => {
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(
      ids.filter((id, index) => ids.indexOf(id) !== index),
      [],
    );
  });

  test(`${page} opens links that leave the page in a new tab`, () => {
    for (const [link, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
      const stays = /^(\/?#|mailto:)|^\/$/.test(href);
      assert.equal(link.includes('target="_blank"'), !stays, `${href} opens in the wrong place`);
    }
  });

  test(`${page} has no placeholder text`, () => {
    assert.doesNotMatch(html, /\[ABDUL|TODO|[Ll]orem|Interface illustration/);
  });

  test(`${page} has no broken internal links or images`, () => {
    const targets = [
      ...[...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]),
      ...[...html.matchAll(/srcset="([^"]+)"/gi)].flatMap((match) =>
        match[1].split(', ').map((item) => item.split(' ')[0]),
      ),
    ];
    for (const target of targets.filter((item) => /^[/#]/.test(item))) {
      const [path, id] = target.split('#');
      const file =
        path === '' ? join(dist, page) : join(dist, path.endsWith('/') ? `${path}index.html` : path);
      assert.ok(existsSync(file), `${target} does not exist`);
      if (id) assert.ok(readFileSync(file, 'utf8').includes(`id="${id}"`), `${target} has no matching id`);
    }
  });
}

test('copy has no markup leftovers', () => {
  for (const page of pages) {
    const text = readFileSync(join(dist, page), 'utf8').replace(/<[^>]*>/g, ' ');
    assert.doesNotMatch(text, /htmlFor|className|undefined|\[object/);
  }
});
