import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { type ItemsFile, parseItems } from '../common/assets';
import { ROUND_SIZE } from '../common/progress';
import { CHOICES, CRY_CATEGORY, buildQuestions } from './questions';
import { ITEMS_21, seeded } from './test-helpers';

// 素材が入っていれば実物の一覧で、無ければ同じ偏りの 21 種類で確かめる
const REAL_PATH = 'public/chiiku/items.json';
const HAS_REAL = existsSync(REAL_PATH);
const FILE: ItemsFile = HAS_REAL
  ? parseItems(JSON.parse(readFileSync(REAL_PATH, 'utf-8')))
  : ITEMS_21;

function animals(n: number): ItemsFile {
  return {
    categories: [{ key: CRY_CATEGORY, label: CRY_CATEGORY }],
    items: Array.from({ length: n }, (_, i) => ({
      id: `a${i}`,
      category: CRY_CATEGORY,
      label: `a${i}`,
      kana: `a${i}`,
      reading: `a${i}`,
    })),
  };
}

describe('buildQuestions', () => {
  it('makes 5 questions of 3 different animals, and the 5 answers are all different', () => {
    for (let seed = 0; seed < 200; seed++) {
      const questions = buildQuestions(FILE, seeded(seed));
      expect(questions).toHaveLength(ROUND_SIZE);
      expect(new Set(questions.map((q) => q.answer.id)).size).toBe(ROUND_SIZE);
      for (const q of questions) {
        expect(q.choices).toHaveLength(CHOICES);
        expect(new Set(q.choices.map((c) => c.id)).size).toBe(CHOICES);
        expect(q.choices).toContain(q.answer);
        for (const c of q.choices) expect(c.category).toBe(CRY_CATEGORY);
      }
    }
  });

  it('puts the answer in every position over many rounds', () => {
    const positions = new Set<number>();
    for (let seed = 0; seed < 200; seed++) {
      for (const q of buildQuestions(FILE, seeded(seed)))
        positions.add(q.choices.indexOf(q.answer));
    }
    expect([...positions].sort()).toEqual([0, 1, 2]);
  });

  it('uses every animal as an answer over many rounds', () => {
    const answers = new Set<string>();
    for (let seed = 0; seed < 200; seed++) {
      for (const q of buildQuestions(FILE, seeded(seed))) answers.add(q.answer.id);
    }
    const all = FILE.items.filter((i) => i.category === CRY_CATEGORY).map((i) => i.id);
    expect([...answers].sort()).toEqual([...all].sort());
  });

  it('works with exactly 5 animals, and throws a message saying what is missing with 4', () => {
    expect(buildQuestions(animals(ROUND_SIZE), seeded(1))).toHaveLength(ROUND_SIZE);
    expect(() => buildQuestions(animals(ROUND_SIZE - 1))).toThrow(/動物.*5 種類未満（4 種類）/);
  });

  it('ignores items that are not animals (no cry)', () => {
    const file = animals(ROUND_SIZE);
    file.items.push({ id: 'tomato', category: 'vegetable', label: 't', kana: 't', reading: 't' });
    for (let seed = 0; seed < 50; seed++) {
      for (const q of buildQuestions(file, seeded(seed))) {
        expect(q.choices.map((c) => c.id)).not.toContain('tomato');
      }
    }
  });

  // 素材が入っていないとき（CI 以外）は飛ばす。CI=true では素材の入れ忘れも失敗にする（assets.test.ts と同じ）
  it.skipIf(!HAS_REAL && !process.env.CI)('has a cry file for every animal in items.json', () => {
    const missing = FILE.items
      .filter((item) => item.category === CRY_CATEGORY)
      .filter((item) => !existsSync(`public/chiiku/cry/${item.id}.wav`))
      .map((item) => item.id);
    expect(missing, `cry/<id>.wav が無い動物: ${missing.join(', ')}`).toEqual([]);
  });
});
