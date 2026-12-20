// ブランドの画像の書き出し: ロゴ（src/assets/brand/logo.svg）とヒーローの見出しから OG の画像（public/og.png）を作る
//   実行: pnpm --filter @tunasand.jp/site brand（ロゴ・見出し・製品名の変更の後、生成物はコミット）
//   favicon とアプリのアイコン（public/）: 製品と同じ記号のファイル。製品の素材を替えたら同じファイルに置き換える
//   文字は OS 標準のゴシック。ブラウザ: システムの Edge（playwright-core）
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { PRODUCT } from '../src/config.ts';
import { TOP_HERO } from '../src/top.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const logo = readFileSync(join(ROOT, 'src/assets/brand/logo.svg'), 'utf8');

const FONT = "system-ui, -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Yu Gothic UI', Meiryo, sans-serif";
const og = `<style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  .og { box-sizing: border-box; width: 1200px; height: 630px; padding: 72px 80px; background: #fff; color: #121212; font-family: ${FONT}; display: grid; grid-template-rows: auto 1fr auto; }
  .brand svg { display: block; width: auto; height: 64px; }
  h1 { align-self: center; margin: 0; font-size: 76px; line-height: 1.3; font-weight: 700; letter-spacing: 0.01em; }
  .category { font-size: 28px; color: #5f5f63; }
</style><div class="og"><div class="brand">${logo}</div><h1>${TOP_HERO.title.join('<br>')}</h1><div class="category">${PRODUCT.category}</div></div>`;

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(`<!doctype html><meta charset="utf-8">${og}`);
writeFileSync(join(ROOT, 'public/og.png'), await page.screenshot());
await browser.close();
console.log('generated: public/og.png');
