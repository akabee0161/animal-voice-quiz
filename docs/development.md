# なきごえあての開発の手引き

遊びの細かい決まりと、作り方・確かめ方をまとめた手引き。紹介は [README](../README.md) にある。

動物の鳴き声を聞いて、3 枚の絵から鳴いた動物を選ぶ知育ゲーム（3 歳〜）。字が読めなくても遊べる。

公開先: https://ankardo.com/play/animal-voice-quiz/

## 作り方

- Vite + TypeScript + Vitest + Biome。`base` は `/play/animal-voice-quiz/`、ビルドの出力は `out/play/animal-voice-quiz/`
- `src/common/`: 知育ゲームで共通の部分（素材の一覧・音・長押し・タイトル画面・「？」・⏏・はねる動き）。ankardo の `templates/chiiku-game/` の写し（写した元は `template.md`）
- `src/game/`: このゲームの遊び
- `public/chiiku/`: 共通素材（絵・声・一覧・クレジット）。ankardo の `shared-assets/chiiku/` のコピーで、手で直さない。コピーし直すには ankardo のフォルダで `./scripts/copy-assets.sh chiiku <このリポジトリのパス> [--no-cry]`（鳴き声 `cry/` を使わないゲームは `--no-cry`）。コピー元は `chiiku-assets.md`

```sh
npx npm@10 ci   # ロックファイルは CI と同じ npm 10 で作る。`npm install` は使わない（手元の npm が違うとロックが壊れ、deploy が止まる。依存を足すときは CLAUDE.md の手順）
npm run dev     # 開発サーバ（素材を入れてから）
npm test        # Vitest
npm run lint    # Biome
npm run build   # tsc → vite build（out/ に出る）
```

## クレジット

- タイトル画面の下に 3 行出す（`src/game/credits.ts`）: VOICEVOX:ずんだもん／鳴き声の作者（CC BY-SA 3.0 の Amada44・Secretlondon ほか）／詳細クレジットのページへのリンク
- 詳細クレジットのページは `public/credits.html`（公開先は `/play/animal-voice-quiz/credits.html`）。いぬ・ぶたの CC BY-SA 3.0 の録音の作者・出典・ライセンス・加工を載せる。素材の出典と条件の正は `public/chiiku/CREDITS.md`（ankardo の `shared-assets/chiiku/CREDITS.md` のコピー）で、直すときは両方を合わせる
