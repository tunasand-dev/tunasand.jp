import type { UrlCheck } from '@ryusenkei/scripts';

/** 本番のオリジン（`apps/site/src/config.ts` の `SITE_URL` と同じ値） */
export const SITE_ORIGIN = 'https://tunasand.jp';

/** Tunasand の API（プロジェクト「コーポレート」。`tunasand site deploy` の `TUNASAND_DELIVERY_URL`） */
export const TUNASAND_API = 'https://01ma8sggrce3zr3sx080s3z5rk--api.tunasand.app/v1';

/**
 * 有効化の後の確認（`pnpm deploy:check` が `checkUrls` で実行）
 * - ページ: トップ（canonical = 末尾のスラッシュなしのトップ）・料金・セキュリティ・連携のページ・プライバシーポリシー
 * - robots.txt・sitemap（ページの URL を掲載）・OG の画像・イベントの JSON Schema の一覧
 * - URL の正規化（www の転送と Tunasand のホスティング）: www → apex、末尾のスラッシュの除去（パスとクエリを保持）
 *   apex の末尾のスラッシュ: プロキシなしの CNAME ではゾーンの転送の規則が働かず、アダプターが308を返す。プロキシありならゾーンの301
 */
export function postDeployChecks(origin: string = SITE_ORIGIN): UrlCheck[] {
  const host = new URL(origin).host;
  return [
    { url: `${origin}/`, includes: [`<link rel="canonical" href="${origin}">`] },
    { url: `${origin}/pricing`, includes: [`<link rel="canonical" href="${origin}/pricing">`] },
    { url: `${origin}/security` },
    { url: `${origin}/integrations/google` },
    { url: `${origin}/privacy` },
    { url: `${origin}/robots.txt`, includes: [`Sitemap: ${origin}/sitemap.xml`] },
    { url: `${origin}/sitemap.xml`, includes: [`<loc>${origin}/pricing</loc>`] },
    { url: `${origin}/og.png` },
    { url: `${origin}/schemas/events/index.json` },
    { url: `https://www.${host}/pricing/?from=deploy`, status: 301, location: `${origin}/pricing?from=deploy` },
    { url: `${origin}/pricing/?from=deploy`, status: [301, 308], location: `${origin}/pricing?from=deploy` },
  ];
}
