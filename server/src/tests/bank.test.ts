import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK_QUESTIONS, MINI_MOCK_QUESTION_IDS, publicQuestions, type BankQuestion } from '../data/bank.js';

test('bank has 15 unique questions and valid answer keys', () => {
  assert.equal(BANK_QUESTIONS.length, 15);
  assert.equal(new Set(BANK_QUESTIONS.map((q) => q.id)).size, 15);
  assert.deepEqual(MINI_MOCK_QUESTION_IDS.length, 15);
  for (const q of BANK_QUESTIONS) {
    assert.ok(q.choices.length >= 2, `${q.id} needs choices`);
    assert.ok(q.correctAnswer >= 0 && q.correctAnswer < q.choices.length, `${q.id} answer key out of range`);
    assert.ok(q.explanation.length > 10, `${q.id} needs an explanation`);
  }
  const topics = BANK_QUESTIONS.map((q) => q.topic);
  for (const topic of ['figure-sequences', 'mathematical-equations', 'latin-squares']) {
    assert.equal(topics.filter((t) => t === topic).length, 5, `${topic} should have 5 questions`);
  }
});

test('public payload leaks no answer keys or solutions', () => {
  for (const q of publicQuestions()) {
    const record = q as Record<string, unknown>;
    for (const key of ['correctAnswer', 'explanation', 'math', 'latin']) {
      assert.equal(record[key], undefined, `${key} leaked in public payload`);
    }
  }
});

function satisfies(eq: { terms: { coeff: number; variable: string }[]; constant: number; rhs: number }, assignment: Record<string, number>) {
  const sum = eq.terms.reduce((s, t) => s + t.coeff * (assignment[t.variable] ?? 0), eq.constant);
  return sum === eq.rhs;
}

test('math questions have exactly one solution in 1..20 and the key matches it', () => {
  for (const q of BANK_QUESTIONS.filter((q) => q.math)) {
    const math = q.math!;
    const variables = Object.keys(math.solution);
    // The stored solution must satisfy every equation.
    for (const eq of math.equations) {
      assert.ok(satisfies(eq, math.solution), `${q.id} stored solution fails an equation`);
    }
    // Brute-force the full range to prove uniqueness.
    const solutions: Record<string, number>[] = [];
    const assignment: Record<string, number> = {};
    function search(i: number) {
      if (solutions.length > 1) return;
      if (i === variables.length) {
        if (math.equations.every((eq) => satisfies(eq, assignment))) {
          solutions.push({ ...assignment });
        }
        return;
      }
      const v = variables[i];
      for (let n = 1; n <= 20; n++) {
        assignment[v] = n;
        search(i + 1);
      }
    }
    search(0);
    assert.equal(solutions.length, 1, `${q.id} must have exactly one solution, found ${solutions.length}`);
    assert.deepEqual(solutions[0], math.solution, `${q.id} unique solution differs from stored solution`);
    assert.equal(q.choices[q.correctAnswer], `${math.ask} = ${math.solution[math.ask]}`, `${q.id} key text mismatch`);
  }
});

function canComplete(grid: string[][], symbols: string[], target: [number, number], forced: string): boolean {
  const g = grid.map((row) => [...row]);
  const [tr, tc] = target;
  if (g[tr][tc] !== '' && g[tr][tc] !== forced) return false;
  g[tr][tc] = forced;
  // The forced cell must not duplicate its row or column.
  if (g[tr].filter((x) => x === forced).length > 1) return false;
  if (g.some((row, r) => r !== tr && row[tc] === forced)) return false;
  const cols = g[0].length;
  function backtrack(pos: number): boolean {
    if (pos === g.length * cols) return true;
    const r = Math.floor(pos / cols);
    const c = pos % cols;
    if (g[r][c] !== '') return backtrack(pos + 1);
    for (const s of symbols) {
      if (s === forced && r === tr && c === tc) continue;
      if (!g[r].includes(s) && !g.some((row) => row[c] === s)) {
        g[r][c] = s;
        if (backtrack(pos + 1)) return true;
        g[r][c] = '';
      }
    }
    return false;
  }
  return backtrack(0);
}

test('latin square targets have exactly one possible letter across all valid completions', () => {
  for (const q of BANK_QUESTIONS.filter((q) => q.latin)) {
    const latin = q.latin!;
    const { cells, symbols, target } = latin;
    // Given cells must already be consistent.
    for (const row of cells) {
      const given = row.filter((c) => c !== '');
      assert.equal(new Set(given).size, given.length, `${q.id} has a duplicated given in a row`);
    }
    for (let c = 0; c < cells[0].length; c++) {
      const given = cells.map((row) => row[c]).filter((x) => x !== '');
      assert.equal(new Set(given).size, given.length, `${q.id} has a duplicated given in a column`);
    }
    const possible = symbols.filter((s) => canComplete(cells, symbols, target, s));
    assert.equal(possible.length, 1, `${q.id} target must have exactly one possible letter, found ${possible.join(',')}`);
    assert.equal(q.choices[q.correctAnswer], possible[0], `${q.id} answer key does not match the unique solution`);
  }
});

test('figure sequence visuals reference known shape ids', () => {
  const known = new Set([
    'circle', 'circle-filled', 'circle-dot', 'square', 'square-filled', 'square-dot', 'square-left', 'square-right',
    'triangle-up', 'triangle-up-filled', 'triangle-up-dot', 'triangle-right', 'triangle-down', 'triangle-left',
    'diamond', 'diamond-filled', 'circles-x2', 'squares-x2',
  ]);
  for (const q of BANK_QUESTIONS.filter((q) => q.topic === 'figure-sequences')) {
    const ids = [
      ...(Array.isArray(q.visual?.cells?.[0]) ? (q.visual.cells as string[][]).flat() : (q.visual?.cells as string[])),
      ...(q.choiceVisuals ?? []),
    ].filter((c) => c !== '?');
    for (const id of ids) {
      assert.ok(known.has(id), `${q.id} uses unknown shape id ${id}`);
    }
  }
});
