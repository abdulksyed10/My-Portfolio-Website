import assert from 'node:assert/strict';
import test, { afterEach, beforeEach, mock } from 'node:test';
import handler from '../api/contact.js';

const good = { name: 'Sam', email: 'sam@example.com', message: 'Hello' };
const realFetch = globalThis.fetch;
let sent;

async function post(body, method = 'POST') {
  const res = {
    setHeader() {},
    status(code) {
      this.code = code;
      return this;
    },
    json(data) {
      this.data = data;
      return this;
    },
  };
  await handler({ method, body }, res);
  return res;
}

beforeEach(() => {
  sent = [];
  process.env.RESEND_API_KEY = 'test-key';
  process.env.TO_EMAIL = 'owner@example.com';
  mock.method(console, 'error', () => {});
  globalThis.fetch = async (url, options) => {
    sent.push(JSON.parse(options.body));
    return { ok: true, status: 200 };
  };
});
afterEach(() => {
  mock.restoreAll();
  globalThis.fetch = realFetch;
});

test('sends a valid message, with replies going to the visitor', async () => {
  assert.equal((await post(good)).code, 200);
  assert.deepEqual(sent[0].to, ['owner@example.com']);
  assert.equal(sent[0].reply_to, 'sam@example.com');
  assert.match(sent[0].text, /Hello/);
});

test('rejects bad input without sending', async () => {
  const bad = [
    undefined,
    'text',
    { ...good, name: ' ' },
    { ...good, message: { a: 1 } },
    { ...good, email: 'nope' },
    { ...good, email: 'a@example.com, b@example.com' },
    { ...good, message: 'x'.repeat(5001) },
  ];
  for (const body of bad) assert.equal((await post(body)).code, 400);
  assert.equal((await post(good, 'GET')).code, 405);
  assert.equal(sent.length, 0);
});

test('drops messages that fill in the hidden field', async () => {
  assert.equal((await post({ ...good, website: 'spam' })).code, 200);
  assert.equal(sent.length, 0);
});

test('reports a failure when email is not set up or the provider refuses, without details', async () => {
  globalThis.fetch = async () => ({ ok: false, status: 403 });
  const refused = await post(good);
  assert.equal(refused.code, 502);
  assert.deepEqual(refused.data, { error: 'Email provider failed' });
  delete process.env.RESEND_API_KEY;
  assert.equal((await post(good)).code, 500);
});
