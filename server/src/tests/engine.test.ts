import test from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { app } from '../index.js';
import { BANK_QUESTIONS } from '../data/bank.js';

let server: ReturnType<typeof app.listen>;
let base: string;
const jsonHeaders = { 'Content-Type': 'application/json' };

// API responses are untyped at runtime in these integration tests.
function json(res: Response): Promise<any> {
  return res.json();
}

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

test.after(() => server.close());

async function startAttempt() {
  const res = await fetch(`${base}/api/mock/attempts`, { method: 'POST', headers: jsonHeaders, body: '{}' });
  assert.equal(res.status, 201);
  const { attempt } = await json(res);
  return attempt;
}

test('full flow: start, autosave, resume, submit, idempotent re-submit, result', async () => {
  const attempt = await startAttempt();
  assert.equal(attempt.questions.length, 15);
  assert.ok(attempt.deadline > Date.now());
  for (const q of attempt.questions) {
    assert.equal(q.correctAnswer, undefined);
    assert.equal(q.explanation, undefined);
    assert.equal(q.math, undefined);
    assert.equal(q.latin, undefined);
  }

  const answers = Object.fromEntries(BANK_QUESTIONS.map((q) => [q.id, q.correctAnswer]));
  const saveRes = await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/answers`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify({ answers, flags: ['fs-1'] }),
  });
  assert.equal(saveRes.status, 200);

  const resume = await json(await fetch(`${base}/api/mock/attempts/${attempt.attemptId}`));
  assert.deepEqual(resume.attempt.answers, answers, 'answers must persist for resume');
  assert.deepEqual(resume.attempt.flags, ['fs-1']);

  const submitRes = await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/submit`, { method: 'POST' });
  const { result } = await json(submitRes);
  assert.equal(result.score, 15);
  assert.equal(result.percentage, 100);
  assert.equal(result.unanswered, 0);
  assert.equal(result.timedOut, false);

  const again = await json(await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/submit`, { method: 'POST' }));
  assert.equal(again.result.score, 15, 're-submission must be idempotent');

  const fetched = await json(await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/result`));
  assert.equal(fetched.result.score, 15);

  const lateSave = await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/answers`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify({ answers: {} }),
  });
  assert.equal(lateSave.status, 409, 'saving after submission must be rejected');
});

test('partial attempt grades correctly and counts unanswered', async () => {
  const attempt = await startAttempt();
  const answers: Record<string, number> = {};
  BANK_QUESTIONS.slice(0, 5).forEach((q, i) => {
    answers[q.id] = i < 3 ? q.correctAnswer : (q.correctAnswer + 1) % q.choices.length;
  });
  await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/answers`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify({ answers, flags: [] }),
  });
  const { result } = await json(await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/submit`, { method: 'POST' }));
  assert.equal(result.score, 3);
  assert.equal(result.unanswered, 10);
  assert.equal(result.perQuestion.length, 15);
  const fs = result.topicBreakdown['figure-sequences'];
  assert.deepEqual(fs, { correct: 3, total: 5 });
});

test('unknown attempts return 404 and result before submit returns 409', async () => {
  const missing = await fetch(`${base}/api/mock/attempts/nope/result`);
  assert.equal(missing.status, 404);
  const attempt = await startAttempt();
  const early = await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/result`);
  assert.equal(early.status, 409);
});

test('invalid answer payloads are rejected', async () => {
  const attempt = await startAttempt();
  const res = await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/answers`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify({ answers: { 'fs-1': -5 } }),
  });
  assert.equal(res.status, 400);
  const res2 = await fetch(`${base}/api/mock/attempts/${attempt.attemptId}/answers`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify({ answers: { 'fs-1': 99 } }),
  });
  assert.equal(res2.status, 200, 'out-of-range choices are ignored, not trusted');
  const resumed = await json(await fetch(`${base}/api/mock/attempts/${attempt.attemptId}`));
  assert.equal(resumed.attempt.answers['fs-1'], undefined);
});
