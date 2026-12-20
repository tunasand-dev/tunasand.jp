import tailwindcss from '@tailwindcss/vite';
import tunasand from '@tunasand/sdk/astro';
import { defineConfig, envField } from 'astro/config';

/* 製品の公式サイト: ページは静的に出力し、Tunasand のホスティングが配信（アダプター = @tunasand/sdk/astro）
   資料請求の受付のルートだけ prerender = false でホスティングが実行
   オリジン: 成果物に入れない（アダプターが site を拒否）。canonical・OG・sitemap は src/config.ts の SITE_URL
   CSP: ページの meta に、埋め込んだスクリプト・CSS のハッシュと、資料請求のボット対策（Turnstile）のスクリプトと iframe だけ */
export default defineConfig({
  trailingSlash: 'never',
  // 開発とプレビューの番号: 環境変数 PORT（hostslot などが割り当てる番号）、なしは4350番
  server: { port: Number(process.env.PORT) || 4350 },
  /* CSS: すべて HTML に埋め込み（描画を停止する CSS の読み込みをなくす）
     format = file: `/pricing` → `pricing.html`（ディレクトリの index.html は末尾のスラッシュへの転送が発生） */
  build: { inlineStylesheets: 'always', format: 'file' },
  output: 'static',
  // セッションは不使用（アダプターが不可）
  session: false,
  adapter: tunasand(),
  vite: { plugins: [tailwindcss()] },
  // ボット対策のサイトの鍵（公開の値、.env）。なしはウィジェットを置かない
  env: { schema: { TURNSTILE_SITE_KEY: envField.string({ context: 'client', access: 'public', optional: true }) } },
  security: {
    csp: {
      directives: ["default-src 'self'", "img-src 'self' data:", "connect-src 'self'", "frame-src https://challenges.cloudflare.com", "object-src 'none'", "base-uri 'self'", "form-action 'self'"],
      scriptDirective: { resources: ["'self'", 'https://challenges.cloudflare.com'] },
    },
  },
});
