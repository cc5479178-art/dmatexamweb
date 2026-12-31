import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import handler from '../serverlessHandler.js';

function json(res: Response): Promise<any> {
  return res.json();
}

/** The exact serverless handler Vercel will invoke, exercised over HTTP. */
test('serverless catch-all handler serves the API with original URLs', async () => {
  const srv = http.createServer((req, res) => handler(req, res));
  await new Promise<void>((resolve) => srv.listen(0, resolve));
  const port = (srv.address() as AddressInfo).port;
  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(health.status, 200);
    assert.equal((await json(health)).status, 'ok');

    const tests = await fetch(`http://127.0.0.1:${port}/api/mock/tests`);
    assert.equal(tests.status, 200);
    const body = await json(tests);
    assert.equal(body.tests[0].id, 'mini-mock');

    const attemptRes = await fetch(`http://127.0.0.1:${port}/api/mock/attempts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    assert.equal(attemptRes.status, 201);
    const { attempt } = await json(attemptRes);
    assert.ok(attempt.attemptId);
    assert.equal(attempt.questions.length, 15);

    const missing = await fetch(`http://127.0.0.1:${port}/api/mock/attempts/nope`);
    assert.equal(missing.status, 404);
  } finally {
    srv.close();
  }
});
