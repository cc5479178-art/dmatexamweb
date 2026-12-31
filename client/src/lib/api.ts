const API_BASE = '/api';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(body.error ?? `Request failed (${res.status})`, res.status);
  }
  return body as T;
}

export interface PublicQuestion {
  id: string;
  topic: string;
  difficulty: string;
  prompt: string;
  visual?: { kind: 'sequence' | 'matrix'; cells: string[] | string[][]; caption?: string };
  passage?: string;
  choices: string[];
  choiceVisuals?: string[];
}

export interface DiagnosticResult {
  attemptId: string;
  score: number;
  total: number;
  percentage: number;
  perQuestion: {
    id: string;
    topic: string;
    correctAnswer: number;
    givenAnswer: number | null;
    isCorrect: boolean;
    explanation: string;
  }[];
  topicBreakdown: Record<string, { correct: number; total: number }>;
  submittedAt: number;
  disclaimer: string;
}

export const api = {
  getQuestions: () => request<{ questions: PublicQuestion[]; total: number }>('/diagnostic/questions'),
  startAttempt: () =>
    request<{ attemptId: string; total: number }>('/diagnostic/attempts', { method: 'POST' }),
  submitAttempt: (attemptId: string, answers: Record<string, number>) =>
    request<{ result: DiagnosticResult }>(`/diagnostic/attempts/${attemptId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers }),
    }),
  getResult: (attemptId: string) =>
    request<{ result: DiagnosticResult }>(`/diagnostic/attempts/${attemptId}/result`),
};
