import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { copyright } from '@ryusenkei/company';

const SOURCE_EXTENSIONS = ['.ts', '.astro', '.css'] as const satisfies readonly string[];
const PRINTABLE_ASCII = Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCodePoint(0x20 + i)).join('');

/** 公式サイトの src の文言と、外から入る文言（著作権の表示）で使う文字。ASCII の印字できる文字はすべて含める。結果はコードポイントの順 */
export function collectGlyphs(srcDir: string): string {
  const chars = new Set(PRINTABLE_ASCII + copyright().text);
  for (const entry of readdirSync(srcDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || entry.name.endsWith('.test.ts') || !SOURCE_EXTENSIONS.some((e) => entry.name.endsWith(e))) continue;
    for (const c of readFileSync(join(entry.parentPath, entry.name), 'utf8')) {
      if (c.codePointAt(0)! > 0x7f && !/\s/u.test(c)) chars.add(c);
    }
  }
  return [...chars].sort((a, b) => a.codePointAt(0)! - b.codePointAt(0)!).join('');
}
