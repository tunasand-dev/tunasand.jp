// 層の依存の向きの規則（検査 = `scripts/deps.ts`）
// - site: サイト本体（Astro、Tunasand のホスティング）。ルートの scripts に依存しない（共通の処理は `@ryusenkei/scripts`）
// - scripts: ルートの運用スクリプト（`.env`、デプロイ）。サイトのコードに依存しない
import type { Exception, Rule } from '@ryusenkei/conventions';

export const RULES: Rule[] = [
  { name: 'site', paths: ['apps/site'], allow: [] },
  { name: 'scripts', paths: ['scripts'], allow: [] },
];

export const EXCEPTIONS: Exception[] = [];
