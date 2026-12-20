// 製品の画面の撮影の準備: 製品のパッケージ（@tunasand/* と playwright-core）を、製品のリポジトリのチェックアウトから読む
//   node --import ./scripts/shots/product.mjs <撮影のスクリプト>。TUNASAND_REPO = 依存をインストールした製品のリポジトリ
//   製品の手元の実行は公開の SDK にないため、製品のリポジトリが要る
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

if (!process.env.TUNASAND_REPO) throw new Error('TUNASAND_REPO_unset');
export const PRODUCT_REPO = resolve(process.env.TUNASAND_REPO);

const PARENT = pathToFileURL(join(PRODUCT_REPO, 'apps/api/package.json')).href;
const FROM_PRODUCT = /^(?:@tunasand\/|playwright-core$)/;

registerHooks({
  resolve: (specifier, context, next) => next(specifier, FROM_PRODUCT.test(specifier) ? { ...context, parentURL: PARENT } : context),
});
