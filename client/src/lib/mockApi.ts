const API_BASE = '/api';

export interface MockQuestion {
  id: string;
  topic: string;
  difficulty: string;
  prompt: string;
  visual?: { kind: 'sequence' | 'matrix'; cells: string[] | string[][]; caption?: string };
  choices: string[];
  choiceVisuals?: string[];
}

export interface AttemptPayload {
  attemptId: string;
  testId: string;
  title: string;
  status: 'active' | 'submitted';
  deadline: number;
  durationMinutes: number;
  answers: Record<string, number>;
  flags: string[];
  questions: MockQuestion[];
  submittedAt: number | null;
}

export interface MockResult {
  attemptId: string;
  score: number;
  total: number;
  percentage: number;
  unanswered: number;
  perQuestion: {
    id: string;
    topic: string;
    prompt: string;
    correctAnswer: number;
    correctChoice: string;
    givenAnswer: number | null;
    givenChoice: string | null;
    isCorrect: boolean;
    explanation: string;
  }[];
  topicBreakdown: Record<string, { correct: number; total: number }>;
  startedAt: number;
  submittedAt: number;
  deadline: number;
  timedOut: boolean;
  disclaimer: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? `Request failed (${res.status})`);
  return body as T;
}

export const mockApi = {
  startAttempt: () =>
    request<{ attempt: AttemptPayload }>('/mock/attempts', { method: 'POST', body: JSON.stringify({}) }),
  getAttempt: (id: string) => request<{ attempt: AttemptPayload }>(`/mock/attempts/${id}`),
  saveAttempt: (id: string, answers: Record<string, number>, flags: string[]) =>
    request<{ ok: true }>(`/mock/attempts/${id}/answers`, { method: 'PUT', body: JSON.stringify({ answers, flags }) }),
  submitAttempt: (id: string) => request<{ result: MockResult }>(`/mock/attempts/${id}/submit`, { method: 'POST' }),
  getResult: (id: string) => request<{ result: MockResult }>(`/mock/attempts/${id}/result`),
  getDailyQuestion: () => request<{ question: MockQuestion; date: string }>('/mock/daily-question'),
  answerDailyQuestion: (questionId: string, choice: number) =>
    request<{ correct: boolean; correctChoice: string; explanation: string }>('/mock/daily-question/answer', {
      method: 'POST',
      body: JSON.stringify({ questionId, choice }),
    }),
};
