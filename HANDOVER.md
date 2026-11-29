# なきごえあて Handover

## 進捗
作業: 幼児向け知育ゲーム
工程:
1. 共通素材を作る（forge のコピー・21 種類の絵・声・鳴き声・copy-assets.sh）（完了）
2. なまえタッチを作って公開する（完了）
3. ひな形を作り、残りの 8 本を作って公開する ← 今ここ
段階: 実装（8 タスク中 8）
次にやること:
- 本番（タイトル画面 3 行目のリンク・鳴き声）とプレビューの受付を、依頼者が確かめる
- 作業ページ（personal-work-hub）のリンクの PR のマージを待つ

## 今の状態

- 遊びは実装済み（`src/game/questions.ts`・`game.ts`・`credits.ts`・`src/style.css`）。決まりは `CLAUDE.md` の「このゲームの遊びの決まり」。計画は ankardo のブランチ `docs/animal-voice-quiz-plan` の docs/superpowers/plans/2026-11-28-animal-voice-quiz.md（ankardo の main に未マージ）
- 素材（`public/chiiku/`）は、ankardo の `scripts/copy-assets.sh chiiku .` で入れたもの（`--no-cry` なし。コピー元は `chiiku-assets.md`）
- 詳細クレジットのページは `public/credits.html`。いぬ・ぶたの CC BY-SA 3.0 の録音の作者・出典・ライセンス・加工を載せる
- ひな形の `showTitle` に足した「リンク付きのクレジット行」（ankardo の PR #44）を使っている
