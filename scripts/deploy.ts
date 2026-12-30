// サイトのアプリのバージョンの公開（ローカルから実行。インストールのバージョンは替えない）
//   pnpm run deploy（`node scripts/env.ts run` が `.env` を読み込み）
//   1. ロックのとおりのインストール（`pnpm install --frozen-lockfile`）、ビルドと成果物（`apps/site` の build と artifact）
//   2. バージョンの公開（`tunasand publish --artifact --json`、資格は公開の鍵 `TUNASAND_PUBLISH_KEY`）。出力の `previews` のURLを表示
//   3. 切り替え、前のバージョンへの戻し: README の手順。切り替えの後に `pnpm deploy:check`
import { fileURLToPath } from 'node:url';
import { checkUrls, execOutputSync, execSync, formatCheckResults } from '@ryusenkei/scripts';
import { postDeployChecks, SITE_ORIGIN } from './lib/deploy-checks.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = fileURLToPath(new URL('../apps/site', import.meta.url));

/** 公開先のアプリ（組織 ryusenkei のサイト tunasand-jp-site） */
const APP = { organization: '5e9db56b-39ce-4013-983d-ebce8f046377', id: '01a291a5-5478-7c86-909a-6a613f0d6754' } as const;

/** コマンドの実行（失敗したら終了） */
function run(command: string, args: string[], options: Parameters<typeof execSync>[2] = {}): void {
  if (execSync(command, args, options) !== 0) {
    console.error(`失敗: ${command} ${args.join(' ')}`);
    process.exit(1);
  }
}

/** 切り替えの後の確認（配信の反映を待って、失敗したものだけ試し直す） */
async function check(): Promise<void> {
  const results = await checkUrls(postDeployChecks(), { attempts: 6, intervalMs: 10_000 });
  for (const line of formatCheckResults(results)) console.log(line);
  if (results.some((r) => !r.ok)) {
    console.error(`デプロイの後の確認に失敗: ${SITE_ORIGIN}`);
    process.exit(1);
  }
  console.log(`配信の確認の完了: ${SITE_ORIGIN}`);
}

if (process.argv.includes('--check')) {
  await check();
  process.exit(0);
}

if (!process.env.TUNASAND_PUBLISH_KEY) {
  console.error('未設定（.env.example を参照）: TUNASAND_PUBLISH_KEY');
  process.exit(1);
}
run('pnpm', ['install', '--frozen-lockfile'], { cwd: ROOT });
run('pnpm', ['--filter', '@tunasand.jp/site', 'run', 'build'], { cwd: ROOT });
run('pnpm', ['--filter', '@tunasand.jp/site', 'run', 'artifact'], { cwd: ROOT });
const published = execOutputSync('pnpm', ['exec', 'tunasand', 'publish', '--org', APP.organization, '--app', APP.id, '--artifact', '.tunasand', '--json', 'tunasand-app.json'], { cwd: SITE });
if (published === null) {
  console.error('失敗: tunasand publish');
  process.exit(1);
}
const { version, previews } = JSON.parse(published.trim().split('\n').at(-1) ?? '') as { version: string; previews: { installation: string; project: string; url: string }[] };
console.log(`公開の完了: バージョン ${version}（インストールは前のバージョンのまま）`);
for (const preview of previews) console.log(`プレビュー（プロジェクト ${preview.project}）: ${preview.url}`);
console.log('プレビューを確かめて切り替え、pnpm deploy:check を実行する');
