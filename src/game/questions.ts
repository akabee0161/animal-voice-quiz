// 1 回分（5 問）の問題を作る。鳴き声のある動物（category が animal）から、各問 3 枚。
// 答えは 5 問とも別。続けて遊ぶときの重複は避けない（記録を残さないため）。

import type { Item, ItemsFile } from '../common/assets';
import { ROUND_SIZE } from '../common/progress';

/** 1 問で出す絵の数 */
export const CHOICES = 3;

/** 鳴き声（cry/<id>.wav）がある種類。素材の一覧（items.json）の category で決める */
export const CRY_CATEGORY = 'animal';

export type Question = {
  answer: Item;
  /** answer を含む CHOICES 枚。全部別の絵で、並びは混ぜてある */
  choices: Item[];
};

function shuffle<T>(list: T[], random: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.floor(random() * (i + 1)));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** 足りないときは、何が足りないかを示す Error を投げる */
export function buildQuestions(file: ItemsFile, random: () => number = Math.random): Question[] {
  const animals = file.items.filter((item) => item.category === CRY_CATEGORY);
  if (animals.length < ROUND_SIZE) {
    throw new Error(
      `問題を作れない: 鳴き声のある動物（${CRY_CATEGORY}）が ${ROUND_SIZE} 種類未満（${animals.length} 種類）。答えを 5 問とも別にできない`,
    );
  }
  // 答えは 5 問とも別の動物。ほかの 2 枚は、答え以外の動物から選ぶ
  return shuffle(animals, random)
    .slice(0, ROUND_SIZE)
    .map((answer) => {
      const others = shuffle(
        animals.filter((item) => item !== answer),
        random,
      ).slice(0, CHOICES - 1);
      return { answer, choices: shuffle([answer, ...others], random) };
    });
}
