import test from 'node:test';
import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { app } from '../app.js';
import { BANK_QUESTIONS } from '../data/bank.js';

let server: ReturnType<typeof app.listen>;
let base: string;
const jsonHeaders = { 'Content-Type': 'application/json' };

function json(res: Response): Promise<any> {
  return res.json();
}

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

test.after(() => server.close());

test('daily question is deterministic and leaks no answer key', async () => {
  const first = await json(await fetch(`${base}/api/mock/daily-question`));
  const second = await json(await fetch(`${base}/api/mock/daily-question`));
  assert.equal(first.question.id, second.question.id, 'same day must return the same question');
  assert.equal(first.question.correctAnswer, undefined);
  assert.equal(first.question.explanation, undefined);
  assert.equal(first.question.math, undefined);
  assert.equal(first.question.latin, undefined);
  assert.ok(BANK_QUESTIONS.some((q) => q.id === first.question.id));
});

test('daily answer grades on the server and reveals the solution only after answering', async () => {
  const { question } = await json(await fetch(`${base}/api/mock/daily-question`));
  const bankQuestion = BANK_QUESTIONS.find((q) => q.id === question.id)!;

  const wrongChoice = (bankQuestion.correctAnswer + 1) % bankQuestion.choices.length;
  const wrong = await json(
    await fetch(`${base}/api/mock/daily-question/answer`, {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify({ questionId: question.id, choice: wrongChoice }),
    }),
  );
  assert.equal(wrong.correct, false);
  assert.equal(wrong.correctChoice, bankQuestion.choices[bankQuestion.correctAnswer]);
  assert.ok(wrong.explanation.length > 10);

  const right = await json(
    await fetch(`${base}/api/mock/daily-question/answer`, {
      method: 'POST',
      headers: jsonHeaders,
      body: JSON.stringify({ questionId: question.id, choice: bankQuestion.correctAnswer }),
    }),
  );
  assert.equal(right.correct, true);

  const missing = await fetch(`${base}/api/mock/daily-question/answer`, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify({ questionId: 'nope', choice: 0 }),
  });
  assert.equal(missing.status, 404);
});
