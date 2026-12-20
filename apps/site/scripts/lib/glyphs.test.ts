import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { GLYPHS_FILE } from './fonts.ts';
import { collectGlyphs } from './glyphs.ts';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

describe('同梱の書体のサブセット', () => {
  it('公式サイトの文言の文字をすべて含む（失敗したら pnpm --filter @tunasand.jp/site fonts で作り直す）', () => {
    const covered = new Set(readFileSync(join(ROOT, GLYPHS_FILE), 'utf8').trimEnd());
    const missing = [...collectGlyphs(join(ROOT, 'src'))].filter((c) => !covered.has(c));
    expect(missing.join('')).toBe('');
  });
});
