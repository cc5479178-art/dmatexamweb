import type { MockResult } from './mockApi';

export interface Mistake {
  id: string;
  topic: string;
  prompt: string;
  correctChoice: string;
  givenChoice: string | null;
  explanation: string;
}

export interface StoredResult {
  attemptId: string;
  score: number;
  total: number;
  unanswered: number;
  percentage: number;
  submittedAt: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
  mistakes: Mistake[];
}

export interface Bookmark {
  id: string;
  topic: string;
  prompt: string;
  savedAt: number;
}

interface UserData {
  results: StoredResult[];
  daily: { date: string; correct: boolean }[];
  bookmarks: Bookmark[];
  dailyGoal: number;
  lastAttemptId: string | null;
}

const key = (email: string) => `dmat-student-${email}`;

function load(email: string): UserData {
  try {
    const raw = localStorage.getItem(key(email));
    if (raw) return JSON.parse(raw) as UserData;
  } catch {
    // fall through to defaults
  }
  return { results: [], daily: [], bookmarks: [], dailyGoal: 10, lastAttemptId: null };
}

function save(email: string, data: UserData) {
  localStorage.setItem(key(email), JSON.stringify(data));
}

export function dayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export function recordMockResult(email: string, r: MockResult) {
  const data = load(email);
  if (data.results.some((x) => x.attemptId === r.attemptId)) return;
  const mistakes: Mistake[] = r.perQuestion
    .filter((p) => !p.isCorrect)
    .map((p) => ({
      id: p.id,
      topic: p.topic,
      prompt: p.prompt,
      correctChoice: p.correctChoice,
      givenChoice: p.givenChoice,
      explanation: p.explanation,
    }));
  data.results.push({
    attemptId: r.attemptId,
    score: r.score,
    total: r.total,
    unanswered: r.unanswered,
    percentage: r.percentage,
    submittedAt: r.submittedAt,
    topicBreakdown: r.topicBreakdown,
    mistakes,
  });
  save(email, data);
}

export function recordDailyAnswer(email: string, correct: boolean) {
  const data = load(email);
  data.daily.push({ date: dayKey(), correct });
  save(email, data);
}

export function setLastAttempt(email: string, id: string) {
  const data = load(email);
  data.lastAttemptId = id;
  save(email, data);
}

export function getLastAttempt(email: string): string | null {
  return load(email).lastAttemptId;
}

export function setDailyGoal(email: string, goal: number) {
  const data = load(email);
  data.dailyGoal = Math.max(1, Math.min(100, goal));
  save(email, data);
}

export function isBookmarked(email: string, id: string): boolean {
  return load(email).bookmarks.some((b) => b.id === id);
}

export function toggleBookmark(email: string, bookmark: Bookmark): boolean {
  const data = load(email);
  const i = data.bookmarks.findIndex((b) => b.id === bookmark.id);
  if (i >= 0) data.bookmarks.splice(i, 1);
  else data.bookmarks.push(bookmark);
  save(email, data);
  return i < 0;
}

export function removeBookmark(email: string, id: string) {
  const data = load(email);
  data.bookmarks = data.bookmarks.filter((b) => b.id !== id);
  save(email, data);
}

export function removeMistake(email: string, id: string) {
  const data = load(email);
  data.results = data.results.map((r) => ({ ...r, mistakes: r.mistakes.filter((m) => m.id !== id) }));
  save(email, data);
}

export function getDashboardData(email: string) {
  const data = load(email);
  const mockAnswered = data.results.reduce((s, r) => s + (r.total - r.unanswered), 0);
  const answered = mockAnswered + data.daily.length;
  const correct = data.results.reduce((s, r) => s + r.score, 0) + data.daily.filter((d) => d.correct).length;

  const counts: Record<string, number> = {};
  for (const r of data.results) {
    const d = dayKey(new Date(r.submittedAt));
    counts[d] = (counts[d] ?? 0) + (r.total - r.unanswered);
  }
  for (const d of data.daily) counts[d.date] = (counts[d.date] ?? 0) + 1;

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const k = dayKey(d);
    return { key: k, label: d.toLocaleDateString('en-GB', { weekday: 'short' }), count: counts[k] ?? 0, isToday: i === 6 };
  });

  let streak = 0;
  const cursor = new Date();
  if (!counts[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  while (counts[dayKey(cursor)] > 0) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const topics: Record<string, { correct: number; total: number }> = {};
  for (const r of data.results) {
    for (const [t, b] of Object.entries(r.topicBreakdown)) {
      const acc = (topics[t] ??= { correct: 0, total: 0 });
      acc.correct += b.correct;
      acc.total += b.total;
    }
  }
  const topicList = Object.entries(topics).map(([topic, b]) => ({
    topic,
    correct: b.correct,
    total: b.total,
    percent: b.total ? Math.round((b.correct / b.total) * 100) : 0,
  }));

  return {
    questionsCompleted: answered,
    accuracy: answered ? Math.round((correct / answered) * 100) : null,
    mocksTaken: data.results.length,
    streak,
    week,
    topics: topicList,
    mistakes: data.results.flatMap((r) => r.mistakes),
    bookmarks: data.bookmarks,
    dailyGoal: data.dailyGoal,
    todayCount: counts[dayKey()] ?? 0,
    recent: data.results
      .slice(-3)
      .reverse()
      .map((r) => ({ attemptId: r.attemptId, score: r.score, total: r.total, submittedAt: r.submittedAt })),
  };
}
