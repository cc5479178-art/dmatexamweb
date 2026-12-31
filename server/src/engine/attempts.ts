import { MINI_MOCK, MINI_MOCK_QUESTION_IDS, getQuestion, publicQuestions } from '../data/bank.js';

export interface Attempt {
  id: string;
  testId: string;
  status: 'active' | 'submitted';
  startedAt: number;
  deadline: number;
  answers: Record<string, number>;
  flags: string[];
  submittedAt: number | null;
  result: unknown | null;
}

// In-memory demo store. Replace with Firestore before production.
const attempts = new Map<string, Attempt>();
let counter = 0;

export function startAttempt(now = Date.now()): Attempt {
  const id = `demo-${now}-${++counter}`;
  const attempt: Attempt = {
    id,
    testId: MINI_MOCK.id,
    status: 'active',
    startedAt: now,
    deadline: now + MINI_MOCK.durationMinutes * 60 * 1000,
    answers: {},
    flags: [],
    submittedAt: null,
    result: null,
  };
  attempts.set(id, attempt);
  return attempt;
}

export function getAttempt(id: string): Attempt | undefined {
  return attempts.get(id);
}

export interface SaveAttemptResult {
  ok: boolean;
  reason?: 'not-found' | 'submitted' | 'deadline';
}

export function saveAttempt(
  id: string,
  answers: Record<string, number>,
  flags: string[],
  now = Date.now(),
): SaveAttemptResult {
  const attempt = attempts.get(id);
  if (!attempt) return { ok: false, reason: 'not-found' };
  if (attempt.status === 'submitted') return { ok: false, reason: 'submitted' };
  if (now > attempt.deadline) return { ok: false, reason: 'deadline' };
  const validIds = new Set(MINI_MOCK_QUESTION_IDS);
  const cleanAnswers: Record<string, number> = {};
  for (const [qid, choice] of Object.entries(answers)) {
    if (!validIds.has(qid)) continue;
    const question = getQuestion(qid);
    if (question && Number.isInteger(choice) && choice >= 0 && choice < question.choices.length) {
      cleanAnswers[qid] = choice;
    }
  }
  attempt.answers = { ...attempt.answers, ...cleanAnswers };
  attempt.flags = flags.filter((f) => validIds.has(f));
  return { ok: true };
}

export function submitAttempt(id: string, now = Date.now()): { ok: true; result: unknown } | { ok: false; reason: 'not-found' } {
  const attempt = attempts.get(id);
  if (!attempt) return { ok: false, reason: 'not-found' };
  if (attempt.status === 'submitted') {
    return { ok: true, result: attempt.result }; // idempotent
  }
  let score = 0;
  const perQuestion = MINI_MOCK_QUESTION_IDS.map((qid) => {
    const question = getQuestion(qid)!;
    const given = attempt.answers[qid] ?? null;
    const isCorrect = given === question.correctAnswer;
    if (isCorrect) score++;
    return {
      id: qid,
      topic: question.topic,
      prompt: question.prompt,
      correctAnswer: question.correctAnswer,
      correctChoice: question.choices[question.correctAnswer],
      givenAnswer: given,
      givenChoice: given !== null ? question.choices[given] : null,
      isCorrect,
      explanation: question.explanation,
    };
  });
  const topicBreakdown: Record<string, { correct: number; total: number }> = {};
  for (const q of MINI_MOCK_QUESTION_IDS.map((id) => getQuestion(id)!)) {
    const b = (topicBreakdown[q.topic] ??= { correct: 0, total: 0 });
    b.total++;
    if (attempt.answers[q.id] === q.correctAnswer) b.correct++;
  }
  const total = MINI_MOCK_QUESTION_IDS.length;
  attempt.status = 'submitted';
  attempt.submittedAt = now;
  attempt.result = {
    attemptId: attempt.id,
    testId: attempt.testId,
    score,
    total,
    percentage: Math.round((score / total) * 100),
    unanswered: total - Object.keys(attempt.answers).length,
    perQuestion,
    topicBreakdown,
    startedAt: attempt.startedAt,
    submittedAt: now,
    deadline: attempt.deadline,
    timedOut: now > attempt.deadline,
    disclaimer:
      'This is an original practice result, not an official dMAT score. Official dMAT scores are scaled per module and are not comparable to this raw practice score.',
  };
  return { ok: true, result: attempt.result };
}

export function attemptPayload(attempt: Attempt) {
  return {
    attemptId: attempt.id,
    testId: attempt.testId,
    title: MINI_MOCK.title,
    status: attempt.status,
    deadline: attempt.deadline,
    durationMinutes: MINI_MOCK.durationMinutes,
    answers: attempt.answers,
    flags: attempt.flags,
    questions: publicQuestions(),
    submittedAt: attempt.submittedAt,
  };
}
