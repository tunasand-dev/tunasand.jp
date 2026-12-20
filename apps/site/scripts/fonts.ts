// 公式サイトの書体の書き出し: Google Fonts のリポの元のフォント（OFL）から、公式サイトで使う文字だけのサブセットを WOFF2 で public/fonts/ に生成
//   実行: pnpm --filter @tunasand.jp/site fonts（文言を変えて、glyphs.test.ts が失敗したとき。生成物はコミット）
//   元のフォントはコミットを固定して取得し、node_modules/.cache/site-fonts に置く
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';
import { collectGlyphs } from './lib/glyphs.ts';
import { FONTS, GLYPHS_FILE } from './lib/fonts.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, 'public', 'fonts');
const CACHE = join(ROOT, 'node_modules', '.cache', 'site-fonts');
const GOOGLE_FONTS_COMMIT = 'cc39c4c2c304bc368c9b7c311ea2bcc6013299fe';

async function source(path: string): Promise<Buffer> {
  const file = join(CACHE, GOOGLE_FONTS_COMMIT, path);
  if (!existsSync(file)) {
    const res = await fetch(`https://raw.githubusercontent.com/google/fonts/${GOOGLE_FONTS_COMMIT}/${path.split('/').map(encodeURIComponent).join('/')}`);
    if (!res.ok) throw new Error(`font_fetch_failed: ${path} ${res.status}`);
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return readFileSync(file);
}

mkdirSync(OUT, { recursive: true });
const glyphs = collectGlyphs(join(ROOT, 'src'));
writeFileSync(join(ROOT, GLYPHS_FILE), `${glyphs}\n`);
for (const font of FONTS) {
  const text = (font as { text?: string }).text ?? glyphs;
  const woff2 = await subsetFont(await source(`${font.dir}/${font.file}`), text, { targetFormat: 'woff2', variationAxes: { wght: font.weight } });
  writeFileSync(join(OUT, `${font.slug}.woff2`), woff2);
  writeFileSync(join(OUT, `${font.slug}.LICENSE.txt`), await source(`${font.dir}/OFL.txt`));
  console.log(`${font.slug}.woff2 ${[...text].length} ${Math.round(woff2.length / 1024)}KB`);
}
