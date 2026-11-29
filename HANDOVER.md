# なきごえあて Handover

## 進捗
作業: 幼児向け知育ゲーム
工程:
1. 共通素材を作る（forge のコピー・21 種類の絵・声・鳴き声・copy-assets.sh）（完了）
2. なまえタッチを作って公開する（完了）
3. ひな形を作り、残りの 8 本を作って公開する ← 今ここ
段階: 実装（8 タスク中 6）
次にやること:
- 最初の PR（main 向け）を依頼者がマージし、本番に出たことを確かめる（タイトル画面の 3 行目のリンクが開くことも）
- ankardo のカタログ登録（`site/content/games/animal-voice-quiz.json`・`_redirects`・スクリーンショット）
- `develop` を作り、プレビューが Access の後ろにあることを確かめ、作業ページ（personal-work-hub）のリンク集に足す

## 今の状態

- 遊びは実装済み（`src/game/questions.ts`・`game.ts`・`credits.ts`・`src/style.css`）。決まりは `CLAUDE.md` の「このゲームの遊びの決まり」。計画は ankardo のブランチ `docs/animal-voice-quiz-plan` の docs/superpowers/plans/2026-11-28-animal-voice-quiz.md（ankardo の main に未マージ）
- 素材（`public/chiiku/`）は、ankardo の `scripts/copy-assets.sh chiiku .` で入れたもの（`--no-cry` なし。コピー元は `chiiku-assets.md`）
- 詳細クレジットのページは `public/credits.html`。いぬ・ぶたの CC BY-SA 3.0 の録音の作者・出典・ライセンス・加工を載せる
- ひな形の `showTitle` に足した「リンク付きのクレジット行」（ankardo の PR #44）を使っている
