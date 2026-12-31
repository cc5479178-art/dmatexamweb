import { Router } from 'express';
import { z } from 'zod';
import { MINI_MOCK } from '../data/bank.js';
import { attemptPayload, getAttempt, saveAttempt, startAttempt, submitAttempt } from '../engine/attempts.js';

export const mockRouter = Router();

const saveSchema = z.object({
  answers: z.record(z.string(), z.number().int().nonnegative()).default({}),
  flags: z.array(z.string()).default([]),
});

mockRouter.get('/tests', (_req, res) => {
  res.json({
    tests: [
      {
        id: MINI_MOCK.id,
        title: MINI_MOCK.title,
        description: MINI_MOCK.description,
        durationMinutes: MINI_MOCK.durationMinutes,
        questionCount: 15,
        price: 'Free',
      },
    ],
  });
});

mockRouter.post('/attempts', (req, res) => {
  const testId = z.string().optional().parse(req.body?.testId);
  if (testId && testId !== MINI_MOCK.id) {
    res.status(400).json({ error: 'Unknown test' });
    return;
  }
  const attempt = startAttempt();
  res.status(201).json({ attempt: attemptPayload(attempt) });
});

mockRouter.get('/attempts/:id', (req, res) => {
  const attempt = getAttempt(req.params.id);
  if (!attempt) {
    res.status(404).json({ error: 'Attempt not found' });
    return;
  }
  res.json({ attempt: attemptPayload(attempt) });
});

mockRouter.put('/attempts/:id/answers', (req, res) => {
  const parsed = saveSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid answers payload' });
    return;
  }
  const result = saveAttempt(req.params.id, parsed.data.answers, parsed.data.flags);
  if (!result.ok) {
    const status = result.reason === 'not-found' ? 404 : result.reason === 'submitted' ? 409 : 410;
    res.status(status).json({ error: `Cannot save answers: ${result.reason}` });
    return;
  }
  res.json({ ok: true });
});

mockRouter.post('/attempts/:id/submit', (req, res) => {
  const result = submitAttempt(req.params.id);
  if (!result.ok) {
    res.status(404).json({ error: 'Attempt not found' });
    return;
  }
  res.json({ result: result.result });
});

mockRouter.get('/attempts/:id/result', (req, res) => {
  const attempt = getAttempt(req.params.id);
  if (!attempt) {
    res.status(404).json({ error: 'Attempt not found' });
    return;
  }
  if (attempt.status !== 'submitted' || !attempt.result) {
    res.status(409).json({ error: 'Attempt not yet submitted' });
    return;
  }
  res.json({ result: attempt.result });
});
