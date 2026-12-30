# Animal Sounds (なきごえあて, animal-voice-quiz)

Listen to a sound and pick the animal that made it. An educational game for ages 3 and up; no reading needed.

*[日本語の README](README.md)*

▶ [Play](https://ankardo.com/play/animal-voice-quiz/) (tablet, phone in landscape, or PC; free, with no ads or sign-up; in Japanese)

<img src="https://ankardo.com/screenshots/animal-voice-quiz/01.png" width="480" alt="Animal Sounds">

## How to play

- Listen to the sound and touch the animal that made it
- Tap the speaker button to hear it again
- Press and hold the top-left button to go back to the start screen

## Development

Built from the template and assets shared by the educational games on [Ankardo](https://github.com/akabee0161/ankardo), in TypeScript with Vite.

```bash
npx npm@10 ci   # install with npm 10, the version CI uses
npm run dev     # development server
npm test        # tests
npm run build   # type check and build
```

| Path | Contents |
|---|---|
| `src/game/` | The gameplay of this game |
| `src/common/` | Code shared by the educational games (sound, screens, long press), copied from the template |
| `public/chiiku/` | Shared pictures and voices, copied from ankardo; not edited here |

GitHub Actions publishes a preview when changes are merged to `develop`, and the live version when they are merged to `main`.

## Documentation (in Japanese)

- [Development guide](docs/development.md): how it is built, and things to watch out for

## License and credits

- Voices: VOICEVOX:ずんだもん (Zundamon)
- Animal sounds: Amada44, Secretlondon (CC BY-SA 3.0), and others; see the [credits page](https://ankardo.com/play/animal-voice-quiz/credits.html) (in Japanese)
- Sources and terms of the assets: [`public/chiiku/CREDITS.md`](public/chiiku/CREDITS.md) (in Japanese)
