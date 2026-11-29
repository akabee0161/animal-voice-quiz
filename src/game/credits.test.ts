import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CREDITS_PAGE, creditLines } from './credits';

describe('creditLines', () => {
  it('has the 3 lines of CREDITS.md, the last one a link to the credits page under the base', () => {
    const lines = creditLines('/play/animal-voice-quiz/');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe('VOICEVOX:ずんだもん');
    expect(lines[1]).toContain('Amada44');
    expect(lines[1]).toContain('Secretlondon');
    expect(lines[2]).toEqual({
      text: expect.any(String),
      href: `/play/animal-voice-quiz/${CREDITS_PAGE}`,
    });
  });
});

describe('public/credits.html', () => {
  const html = readFileSync(`public/${CREDITS_PAGE}`, 'utf-8');

  it('names the author, source and license URL of the two CC BY-SA recordings, and says they were edited', () => {
    expect(html).toContain('Amada44');
    expect(html).toContain('https://commons.wikimedia.org/wiki/File%3ABarking_of_a_dog.ogg');
    expect(html).toContain('Secretlondon');
    for (const n of [1, 2, 3]) {
      expect(html).toContain(`https://commons.wikimedia.org/wiki/File%3AMudchute_pig_${n}.ogg`);
    }
    expect(html.match(/CC BY-SA 3\.0/g)?.length).toBeGreaterThanOrEqual(4);
    expect(html).toContain('https://creativecommons.org/licenses/by-sa/3.0');
    expect(html).toContain('加工');
  });

  it('lists the source of every animal cry that the game plays, and VOICEVOX', () => {
    for (const name of [
      'Heismark',
      'spurioustransients',
      'alys',
      'தகவலுழவன்',
      'VOICEVOX:ずんだもん',
    ]) {
      expect(html).toContain(name);
    }
  });

  it('has a lang, a charset and a viewport so that it reads well on a phone', () => {
    expect(html).toContain('<html lang="ja">');
    expect(html).toContain('charset="UTF-8"');
    expect(html).toContain('name="viewport"');
  });
});
