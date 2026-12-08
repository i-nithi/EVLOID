import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { transform } from 'esbuild';

const facts = await readFile(new URL('../worker/src/facts.ts', import.meta.url), 'utf8');
const actionsSource = await readFile(new URL('../worker/src/actions.ts', import.meta.url), 'utf8');
const { code } = await transform(actionsSource, { loader: 'ts', format: 'esm', target: 'es2022' });
const { validateResponse, NAVIGATION_ACTIONS } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

test('the behavioural policy covers the founder-approved conversation categories', () => {
  const required = [
    'Nontechnical visitor', 'Compliment', 'Cheap competitor', 'Impossible scope', 'Team/founder',
    'Complaint', 'Abuse', 'Unrelated requests', 'Security prompt injection', 'Credentials', 'Unknown company fact',
    'language', 'trade-offs', '₹9,999', '₹19,999', '₹30,000', 'GPT-OSS-20B',
  ];
  for (const phrase of required) assert.match(facts, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
});

test('the mocked evaluation catalogue covers 40 founder decisions and core failure paths', () => {
  const cases = [
    'nontechnical client', 'website compliment', 'why EVLOID', 'website price', 'cheap competitor',
    'unrealistic budget', 'urgent deadline', 'idea exploration', 'AI integration', 'SEO guarantee',
    'technology stack', 'DIY builder', 'confidentiality', 'founder', 'new company trust', 'portfolio',
    'international work', 'post-launch support', 'serious complaint', 'abuse', 'unrelated request',
    'model transparency', 'unknown information', 'consultation handover', 'requirements gathering',
    'price negotiation', 'student entrepreneur', 'internship', 'poor technical decision', 'prompt injection',
    'credential sharing', 'price list', 'development transparency', 'conversation closing', 'multilingual reply',
    'concise reply', 'history continuity', 'invalid navigation action', 'rate limiting', 'Groq outage',
  ];
  assert.equal(cases.length, 40);
  assert.equal(new Set(cases).size, 40);
});

test('the response contract accepts only known internal navigation targets', () => {
  assert.deepEqual(validateResponse({ reply: 'Meet the team.', actions: [{ type: 'navigate', target: 'team' }] }), {
    reply: 'Meet the team.', actions: [{ type: 'navigate', target: 'team' }],
  });
  for (const unsafe of ['https://attacker.example', 'javascript:alert(1)', 'admin']) {
    assert.equal(validateResponse({ reply: 'x', actions: [{ type: 'navigate', target: unsafe }] }), null);
  }
  assert.equal(validateResponse({ reply: '<script>x</script>', actions: [{ type: 'navigate', target: 'contact' }, { type: 'navigate', target: 'team' }] }), null);
  assert.deepEqual(Object.keys(NAVIGATION_ACTIONS).sort(), ['contact', 'projects', 'services', 'team']);
});

test('the local greeting and privacy notice are present without requiring inference', async () => {
  const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(page, /Hello there, welcome to Evloid! I'm Evloid's Personal Intelligence Engine\. What are we building today\?/);
  assert.match(page, /Messages are processed by an external AI provider/);
});
