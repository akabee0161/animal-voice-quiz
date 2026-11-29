// タイトル画面の下に出すクレジットの 3 行。ankardo の shared-assets/chiiku/CREDITS.md に従う。
// 鳴き声（CC BY-SA 3.0 の録音を含む）を配るので、使うかどうかによらず 3 行とも出す。
// 3 行目は詳細クレジットのページ（public/credits.html）へのリンク。

import type { CreditLine } from '../common/screens';

export const CREDITS_PAGE = 'credits.html';

/** base は import.meta.env.BASE_URL（末尾に / が付く） */
export function creditLines(base: string): CreditLine[] {
  return [
    'VOICEVOX:ずんだもん',
    '鳴き声: Amada44（CC BY-SA 3.0）・Secretlondon（CC BY-SA 3.0）ほか / Wikimedia Commons・Freesound',
    { text: 'くわしい出典・ライセンス・加工', href: `${base}${CREDITS_PAGE}` },
  ];
}
