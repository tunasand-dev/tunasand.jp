# tunasand.jp

Tunasandの公式サイト（[tunasand.jp](https://tunasand.jp)）。Tunasandのホスティングで、プロジェクト「コーポレート」のサイトとして配信する。導入先のサイトと同じく、npmに公開されたSDK（`@tunasand/sdk`）とCLI（`tunasand`）でビルドとデプロイを行う。

## 構成

| パス | 役割 | 技術 |
| --- | --- | --- |
| [`apps/site`](apps/site) | サイト本体。ページはすべて静的に出力し、Tunasandのホスティングが配信する（アダプター`@tunasand/astro`、サイトのマニフェスト`tunasand-app.json`） | Astro、Tailwind CSS v4 |
| `scripts/` | リポジトリの運用（`.env`の操作、デプロイと配信の確認） | Node.js |

### apps/site

| パス | 役割 |
| --- | --- |
| `src/config.ts` | 製品名、URL（`SITE_URL`、canonical・OG・sitemapの元）、運営者、お問い合わせ先、アカウントの作成のURL |
| `src/site.ts` | 全ページに共通の文言（ヘッダー、フッター、公開のページの一覧`SITE_PAGES`） |
| `src/top.ts`、`src/pricing.ts`、`src/security.ts`、`src/partners.ts`、`src/integrations.ts`、`src/privacy.ts` | ページごとの文言と表示のデータ。料金の表は`pricing.ts`がマスタ |
| `src/integrations.json`、`public/schemas/events/` | Tunasandの公開の定義（連携のアプリの一覧と、イベントのdataのJSON Schema。URLは`https://tunasand.jp/schemas/events/<名前>.json`）。`@tunasand/openapi`の入口`@tunasand/openapi/definitions/*`から`pnpm --filter @tunasand.jp/site definitions`で写す |
| `src/styles/base.css` | 色、文字、余白の定数と共通の部品。ページに固有の図はページごとのCSS |
| `src/assets/brand/` | ロゴ（記号`mark.svg`と横組み`logo.svg`） |
| `src/assets/top/hero-kpi.png` | ヒーローの製品の画面（2880×1800）。ビルドでAVIFとWebPの2つの幅にする |
| `public/` | ファビコンとアプリのアイコン（製品と同じ記号）、OGの画像、同梱の書体（Noto Sans JPのサブセット、OFL） |

- CSP: ページのmetaに、埋め込んだスクリプトとCSSのハッシュだけを許す（外部のスクリプトなし）
- オリジンは成果物に入れない（アダプターが`site`を拒否する）。canonical、OG、sitemapは`SITE_URL`から作る

## コマンド

```sh
pnpm lint                      # 型検査
pnpm --filter @tunasand.jp/site dev          # 開発サーバー（4350番、PORT で変更）
pnpm --filter @tunasand.jp/site build        # apps/site/dist にビルド
pnpm --filter @tunasand.jp/site artifact     # ビルドから Tunasand の成果物（apps/site/.tunasand）を作る
pnpm --filter @tunasand.jp/site preview      # 成果物を手元で動かす（build と artifact の後）
pnpm --filter @tunasand.jp/site brand        # OG の画像を書き出す（ロゴ、見出し、製品名の変更の後）
pnpm --filter @tunasand.jp/site fonts        # 同梱の書体のサブセットを作り直す（文言を変えた後）
pnpm --filter @tunasand.jp/site definitions  # Tunasand の公開の定義を @tunasand/openapi から写す（@tunasand/openapi の更新の後）
pnpm run deploy                # ルートの .env でビルドし、成果物をアプリのバージョンとして Tunasand へ公開（切り替えるまで配信は替わらない）
pnpm deploy:check              # バージョンの切り替えの後に本番の配信を確かめる
node scripts/env.ts run <cmd>  # .env を読み込んでコマンドを実行
pnpm repo:settings             # GitHub のリポジトリの設定（squash のマージだけ）
```

- デプロイ: 手元で`pnpm lint`を通してから行う。`.env`に公開の鍵（`TUNASAND_PUBLISH_KEY`。`.env.example`）を置く。公開先のアプリ（組織`ryusenkei`のサイト`tunasand-jp-site`）は`scripts/deploy.ts`の`APP`に定める。`scripts/deploy.ts`はビルド、成果物の作成（`tunasand site build`）、アプリのバージョンの公開（`tunasand app publish --server`）を行う。公開の受付は索引の`manifest_version`を使わず、バージョンは登録簿が採番するので、`artifact`の`--manifest-version`は固定の`1`とする。公開はインストールのバージョンを替えない
- 切り替え: プロジェクト「コーポレート」のインストール`01ma8tb190f7q902wagzgjc5p7`で行う。`preview_installation_version`（`POST /v0/installations/{id}/versions/{version}:preview`）のticketでプレビューを確かめ、`consent_installation`（`POST /v0/installations/{id}:consent`。versionとcapabilitiesは`preview_installations`にinstallation_idを渡して取る）で新しいバージョンに切り替え、`pnpm deploy:check`で本番を確かめる。戻すときは`restore_installation_version`で前のバージョンに戻す
- 資料請求のフォーム: `/partners/agency`のウィジェットは、コーポレートのコレクション`document_request`のフォームの定義の`bot_challenge`を、`src/pages/api/document-request/challenge.ts`が実行のときに読む。鍵はビルドに入らない。開発サーバーは`scripts/dev-operations.ts`が`fixtures/delivery`の記録（Turnstileのテスト用の鍵）を返し、Tunasandへは送らない
- CI: `main`行きのreadyのPRで、toolkitの再利用可能なワークフロー（型検査、秘密値の検査、PRのタイトル）を実行する
- Dependabotは使わない。依存は手元で`pnpm update`して更新する

## ツール

| ファイル | 役割 |
| --- | --- |
| `mise.toml` | Node.jsのバージョン（pnpmは`package.json`の`packageManager`） |
| `.gitleaks.toml` | 秘密値の検査の設定 |
| `.editorconfig`、`.gitattributes` | 文字コード、字下げ、改行（LF） |
