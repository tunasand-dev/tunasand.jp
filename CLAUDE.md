# CLAUDE.md

Tunasandの公式サイト（tunasand.jp）。構成とコマンドはREADME.md。

## 方針

- 表示の文言は、ページごとの`apps/site/src/*.ts`（`top.ts`・`pricing.ts`など）に置く。コンポーネントに直書きしない
- 設定値は`apps/site/src/config.ts`、色・余白などの定数と共通の部品は`apps/site/src/styles/base.css`に置く
- `apps/site/src/integrations.json`と`public/schemas/events/`は手で直さず、`pnpm --filter @tunasand.jp/site definitions`でSDKから写す
- 秘密値は`.env`に置き、コミットしない
- 道具は`mise.toml`で宣言し、全体の設定とPCに入っている道具に頼らない

## 書き方

- ソフトウェアの用語で書く。比喩・経緯・人名は書かない
- 和文と英数字の間にスペースを入れない
- コメントは最小限。意図は名前で表す
- 書く場合は短い文にし、列挙は箇条書きにする
- ドキュメントは常体。READMEは日本語

## Git

- コミットはConventional Commitsのタイトル1行（例: `feat: 〇〇を追加`）。本文とトレーラーは付けない
- 変更したファイルを指定してaddする（一括のaddをしない）
- force pushしない
