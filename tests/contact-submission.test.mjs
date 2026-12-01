import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { transform } from 'esbuild';
const source = await readFile(new URL('../static/ts/contactSubmission.ts', import.meta.url), 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm', target: 'es2022' });
const { submitInquiry } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const inquiry = { name: 'Example Client', email: 'client@example.test', project_type: 'Web Applications', description: 'A sample project brief for testing.' };

test('posts all fields, reply-to and spam check to Web3Forms', async t => {
  const previousFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = previousFetch; });
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://api.web3forms.com/submit');
    assert.equal(options.method, 'POST');
    const body = JSON.parse(options.body);
    assert.deepEqual(body, { access_key: 'test-key', subject: 'New Project Inquiry | Pseudocode', from_name: 'Pseudocode', ...inquiry, replyto: inquiry.email, botcheck: false });
    return { ok: true, json: async () => ({ success: true }) };
  };
  await submitInquiry('test-key', inquiry, false);
});

test('rejects API errors and failed responses', async t => {
  const previousFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = previousFetch; });
  globalThis.fetch = async () => ({ ok: false, json: async () => ({ success: false }) });
  await assert.rejects(submitInquiry('test-key', inquiry, false));
  globalThis.fetch = async () => { throw new Error('network down'); };
  await assert.rejects(submitInquiry('test-key', inquiry, false));
  await assert.rejects(submitInquiry('', inquiry, false));
});

test('passes a filled honeypot to the spam filter', async t => {
  const previousFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = previousFetch; });
  globalThis.fetch = async (_url, options) => {
    assert.equal(JSON.parse(options.body).botcheck, true);
    return { ok: true, json: async () => ({ success: true }) };
  };
  await submitInquiry('test-key', inquiry, true);
});
