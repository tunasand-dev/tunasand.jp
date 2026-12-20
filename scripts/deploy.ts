// サイトの Tunasand のホスティングへの配置（ローカルから実行、公開は替えない）
//   pnpm run deploy（`node scripts/env.ts run` が `.env` を読み込み）
//   1. ビルドと成果物（`apps/site` の build と artifact）
//   2. 配置（`tunasand site deploy`、資格はアップロードの鍵 `TUNASAND_DEPLOY_KEY`）
//   3. 有効化と前のデプロイへの戻し: Tunasand のワークスペースの sites の画面。有効化の後に `pnpm deploy:check`
import { fileURLToPath } from 'node:url';
import { checkUrls, execSync, formatCheckResults } from '@ryusenkei/scripts';
import { postDeployChecks, SITE_ORIGIN, TUNASAND_API } from './lib/deploy-checks.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SITE = fileURLToPath(new URL('../apps/site', import.meta.url));

/** 配置の資格（`.env`、sites の画面の値とアップロードの鍵） */
const DEPLOY_KEYS = ['TUNASAND_APP_ID', 'TUNASAND_INSTALLATION_ID', 'TUNASAND_DEPLOY_KEY'] as const;

/** コマンドの実行（失敗したら終了） */
function run(command: string, args: string[], options: Parameters<typeof execSync>[2] = {}): void {
  if (execSync(command, args, options) !== 0) {
    console.error(`失敗: ${command} ${args.join(' ')}`);
    process.exit(1);
  }
}

/** 有効化の後の確認（配信の反映を待って、失敗したものだけ試し直す） */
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

const unset = DEPLOY_KEYS.filter((name) => !process.env[name]);
if (unset.length > 0) {
  console.error(`未設定（.env.example を参照）: ${unset.join(', ')}`);
  process.exit(1);
}
run('pnpm', ['--filter', '@tunasand.jp/site', 'run', 'build'], { cwd: ROOT });
run('pnpm', ['--filter', '@tunasand.jp/site', 'run', 'artifact'], { cwd: ROOT });
run('pnpm', ['exec', 'tunasand', 'site', 'deploy', '--artifact', '.tunasand'], { cwd: SITE, env: { ...process.env, TUNASAND_DELIVERY_URL: TUNASAND_API } });
console.log('配置の完了（未公開）。Tunasand の sites の画面でプレビューを確かめて有効化し、pnpm deploy:check を実行する');
