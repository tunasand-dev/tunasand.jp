# tunasand.jp

Tunasandの公式サイト（[tunasand.jp](https://tunasand.jp)）。Tunasandのホスティングで、プロジェクト「コーポレート」のサイトとして配信する。導入先のサイトと同じく、npmに公開されたSDK（`@tunasand/sdk`）とCLI（`tunasand`）でビルドとデプロイを行う。

## 構成

| パス | 役割 | 技術 |
| --- | --- | --- |
| [`apps/site`](apps/site) | サイト本体。ページはすべて静的に出力し、Tunasandのホスティングが配信する（アダプター`@tunasand/sdk/astro`、サイトのマニフェスト`tunasand-app.json`） | Astro、Tailwind CSS v4 |
| `scripts/` | リポジトリの運用（`.env`の操作、デプロイと配信の確認） | Node.js |
| `scripts/shots/` | ヒーローの製品の画面の撮影（製品のリポジトリのチェックアウトが要る） | Node.js、playwright-core |

### apps/site

| パス | 役割 |
| --- | --- |
| `src/config.ts` | 製品名、URL（`SITE_URL`、canonical・OG・sitemapの元）、運営者、お問い合わせ先、アカウントの作成のURL |
| `src/site.ts` | 全ページに共通の文言（ヘッダー、フッター、公開のページの一覧`SITE_PAGES`） |
| `src/top.ts`、`src/pricing.ts`、`src/security.ts`、`src/partners.ts`、`src/integrations.ts`、`src/privacy.ts` | ページごとの文言と表示のデータ。料金の表は`pricing.ts`がマスタ |
| `src/integrations.json`、`public/schemas/events/` | Tunasandの公開の定義（連携のアプリの一覧と、イベントのdataのJSON Schema。URLは`https://tunasand.jp/schemas/events/<名前>.json`）。SDKの入口`@tunasand/sdk/definitions/*`から`pnpm --filter @tunasand.jp/site definitions`で写す |
| `src/styles/base.css` | 色、文字、余白の定数と共通の部品。ページに固有の図はページごとのCSS |
| `src/assets/brand/` | ロゴ（記号`mark.svg`と横組み`logo.svg`） |
| `src/assets/top/hero-kpi.png` | ヒーローの製品の画面（2880×1800）。ビルドでAVIFとWebPの2つの幅にする |
| `public/` | ファビコンとアプリのアイコン（製品と同じ記号）、OGの画像、同梱の書体（Noto Sans JPのサブセット、OFL） |

- 文言の検査: `src/public-pages.test.ts`（ページはナビとフッターから届くものだけ、文言に内部の設計の語とコードの書き方を出さない）、`scripts/lib/glyphs.test.ts`（書体のサブセットが文言の文字をすべて含む）
- CSP: ページのmetaに、埋め込んだスクリプトとCSSのハッシュだけを許す（外部のスクリプトなし）
- オリジンは成果物に入れない（アダプターが`site`を拒否する）。canonical、OG、sitemapは`SITE_URL`から作る

## コマンド

```sh
pnpm check                     # 変更の影響の範囲の型検査とテスト、prose-lint、共通ファイルの検査、依存の向き（pre-push のフックが実行）。`pnpm check --all` は全体
pnpm lint                      # 型検査、prose-lint、依存の向き、共通ファイルの検査
pnpm test                      # テスト
pnpm --filter @tunasand.jp/site dev          # 開発サーバー（4350番、PORT で変更）
pnpm --filter @tunasand.jp/site build        # apps/site/dist にビルド
pnpm --filter @tunasand.jp/site artifact     # ビルドから Tunasand の成果物（apps/site/.tunasand）を作る
pnpm --filter @tunasand.jp/site preview      # 成果物を手元で動かす（build と artifact の後）
pnpm --filter @tunasand.jp/site brand        # OG の画像を書き出す（ロゴ、見出し、製品名の変更の後）
pnpm --filter @tunasand.jp/site fonts        # 同梱の書体のサブセットを作り直す（glyphs.test.ts が失敗したとき）
pnpm --filter @tunasand.jp/site definitions  # Tunasand の公開の定義を SDK から写す（@tunasand/sdk の更新の後）
pnpm run deploy                # ルートの .env でビルドし、成果物を Tunasand へ配置（有効化するまで公開されない）
pnpm deploy:check              # 有効化の後に本番の配信を確かめる
node scripts/env.ts run <cmd>  # .env を読み込んでコマンドを実行
pnpm repo:settings             # GitHub のリポジトリの設定（squash のマージだけ）
```

- デプロイ: 手元で`pnpm check --all`を通してから行う。`.env`にサイトのIDとアップロードの鍵（`TUNASAND_APP_ID`、`TUNASAND_INSTALLATION_ID`、`TUNASAND_DEPLOY_KEY`。`.env.example`）を置く。`scripts/deploy.ts`はビルド、成果物の作成（`tunasand site build`）、配置（`tunasand site deploy`）を行う。配置は公開を替えない。Tunasandのワークスペースのsitesの画面でプレビューを確かめて有効化し、`pnpm deploy:check`で本番を確かめる（`scripts/lib/deploy-checks.ts`: ページ、`robots.txt`、`sitemap.xml`、OGの画像、JSON Schema、`www`と末尾のスラッシュの転送）。戻すときは同じ画面で前のデプロイを有効化する
- ヒーローの画面の撮影: `node scripts/env.ts run TUNASAND_REPO=<製品のリポジトリ> node --import ./scripts/shots/product.mjs scripts/shots/hero.mjs`。見本のデータ（架空の会社の取引先と案件）を手元の一時的なDBに入れ、製品を同じプロセスで動かして撮る。出力の`kpi.png`を`apps/site/src/assets/top/hero-kpi.png`に置く
- コミットメッセージは`.githooks/commit-msg`、pushの前の検査は`.githooks/pre-push`（`pnpm check`）。どちらも`pnpm install`の`prepare`で有効になる
- CI: `main`行きのreadyのPRで、toolkitの再利用可能なワークフロー（型検査、テスト、prose-lint、依存の向き、秘密値の検査、PRのタイトル）を実行する
- Dependabotは使わない（`package.json`の`"ryusenkei": { "dependabot": false }`）。依存は手元で`pnpm update`して更新する
- 依存の向き: `scripts/lib/deps-rules.ts`（`pnpm lint:deps`）

## ツール

| ファイル | 役割 |
| --- | --- |
| [`@ryusenkei/conventions`](https://www.npmjs.com/package/@ryusenkei/conventions) | `CLAUDE.md`が読む共通の規約、規約を強制するClaude Codeのフック、共通ファイルのマスタ。更新の後に`npx ryusenkei-conventions sync` |
| `mise.toml` | Node.jsのバージョン（pnpmは`package.json`の`packageManager`） |
| `.gitleaks.toml` | 秘密値の検査の設定 |
| `.editorconfig`、`.gitattributes` | 文字コード、字下げ、改行（LF） |
