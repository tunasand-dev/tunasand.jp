# CLAUDE.md

Tunasandの公式サイト（tunasand.jp）。構成・コマンドは[README.md](README.md)。

## このリポの規約

- README: 日本語
- 表示の文言: ページごとの`apps/site/src/*.ts`（`top.ts`・`pricing.ts`など）。コンポーネントに直書きしない
- 設定値: `apps/site/src/config.ts`
- 色・余白などの定数と共通の部品: `apps/site/src/styles/base.css`
- 公開の定義（`src/integrations.json`・`public/schemas/events/`）: 手で直さず、`pnpm --filter @tunasand.jp/site definitions`でSDKから写す
- 共通の規約: 下のimport（`pnpm install`の実行後に有効）

@node_modules/@ryusenkei/conventions/rules.md
@node_modules/@ryusenkei/conventions/rules-ts.md
