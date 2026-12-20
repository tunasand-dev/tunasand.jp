// ルート `.env` の操作 CLI（共通部分 = `@ryusenkei/scripts` の `envCli`）
//   run [NAME=value ...] <cmd> [...args]  .env ロード後にコマンド実行（NAME=value は追加の環境変数）
//   push [--dry-run] [--only NAME]  .env → GitHub Variables / GitHub Secrets へ配信（1つの値は --only）
//   check [--only NAME]  .env と本番の比較（値は表示しない）
//   .env: ルート・worktree で未作成なら本体のチェックアウトの .env
import { envCli } from '@ryusenkei/scripts';

await envCli({
  root: new URL('..', import.meta.url),
  // 変数ごとの配信先（配信しない変数は空配列）
  //   `.env.example` に変数を追加したらここにも定義
  targets: {
    // Tunasand のホスティング: デプロイはローカルから実行（GitHub には配信しない）
    TUNASAND_APP_ID: [],
    TUNASAND_INSTALLATION_ID: [],
    TUNASAND_DEPLOY_KEY: [],
    // 資料請求のボット対策のサイトの鍵: ビルドはローカルから実行（GitHub には配信しない）
    TURNSTILE_SITE_KEY: [],
  },
});
