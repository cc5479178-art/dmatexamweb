import { Router } from 'express';
import { z } from 'zod';
import { DIAGNOSTIC_QUESTIONS, publicQuestions } from '../data/questions.js';

export const diagnosticRouter = Router();

// In-memory attempt store — demo mode only. Replace with Firestore in production.
interface Attempt {
  id: string;
  answers: Record<string, number>;
  submitted: boolean;
  score: number | null;
  startedAt: number;
  submittedAt: number | null;
}

const attempts = new Map<string, Attempt>();
let counter = 0;

const submitSchema = z.object({
  attemptId: z.string().min(1),
  answers: z.record(z.string(), z.number().int().nonnegative()),
});

diagnosticRouter.get('/questions', (_req, res) => {
  res.json({ questions: publicQuestions(), total: DIAGNOSTIC_QUESTIONS.length });
});

diagnosticRouter.post('/attempts', (_req, res) => {
  const id = `demo-${Date.now()}-${++counter}`;
  attempts.set(id, { id, answers: {}, submitted: false, score: null, startedAt: Date.now(), submittedAt: null });
  res.status(201).json({ attemptId: id, total: DIAGNOSTIC_QUESTIONS.length });
});

diagnosticRouter.post('/attempts/:id/submit', (req, res) => {
  const parsed = submitSchema.safeParse({ attemptId: req.params.id, answers: req.body.answers });
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid submission', details: parsed.error.issues });
    return;
  }
  const attempt = attempts.get(req.params.id);
  if (!attempt) {
    res.status(404).json({ error: 'Attempt not found' });
    return;
  }
  // Idempotent: a submitted attempt returns its existing result.
  if (attempt.submitted) {
    res.json({ result: buildResult(attempt) });
    return;
  }
  let score = 0;
  const breakdown: Record<string, { correct: number; total: number }> = {};
  for (const q of DIAGNOSTIC_QUESTIONS) {
    const given = attempt.answers[q.id] ?? parsed.data.answers[q.id];
    const isCorrect = given === q.correctAnswer;
    if (isCorrect) score++;
    const b = (breakdown[q.topic] ??= { correct: 0, total: 0 });
    b.total++;
    if (isCorrect) b.correct++;
  }
  attempt.answers = parsed.data.answers;
  attempt.submitted = true;
  attempt.score = score;
  attempt.submittedAt = Date.now();
  res.json({ result: buildResult(attempt, breakdown) });
});

diagnosticRouter.get('/attempts/:id/result', (req, res) => {
  const attempt = attempts.get(req.params.id);
  if (!attempt) {
    res.status(404).json({ error: 'Attempt not found' });
    return;
  }
  if (!attempt.submitted) {
    res.status(409).json({ error: 'Attempt not yet submitted' });
    return;
  }
  res.json({ result: buildResult(attempt) });
});

function buildResult(
  attempt: Attempt,
  breakdown?: Record<string, { correct: number; total: number }>,
) {
  const perQuestion = DIAGNOSTIC_QUESTIONS.map((q) => {
    const given = attempt.answers[q.id];
    return {
      id: q.id,
      topic: q.topic,
      correctAnswer: q.correctAnswer,
      givenAnswer: given ?? null,
      isCorrect: given === q.correctAnswer,
      explanation: q.explanation,
    };
  });
  const topicBreakdown: Record<string, { correct: number; total: number }> = {};
  for (const q of DIAGNOSTIC_QUESTIONS) {
    const b = (topicBreakdown[q.topic] ??= { correct: 0, total: 0 });
    b.total++;
    if (attempt.answers[q.id] === q.correctAnswer) b.correct++;
  }
  return {
    attemptId: attempt.id,
    score: attempt.score,
    total: DIAGNOSTIC_QUESTIONS.length,
    percentage: Math.round(((attempt.score ?? 0) / DIAGNOSTIC_QUESTIONS.length) * 100),
    perQuestion,
    topicBreakdown,
    submittedAt: attempt.submittedAt,
    disclaimer:
      'This is an original practice diagnostic, not an official dMAT examination. Scores are raw practice scores and are not official scaled dMAT scores.',
  };
}
