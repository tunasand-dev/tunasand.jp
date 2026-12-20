import { sitemapXml } from '@ryusenkei/web/seo';
import type { APIRoute } from 'astro';
import { SITE_URL } from '../config.ts';
import { SITE_PAGES } from '../site.ts';

/** sitemap.xml（ページは少数で固定のため、統合の機能なしで site.ts の SITE_PAGES を列挙） */
export const GET: APIRoute = () => new Response(sitemapXml(SITE_PAGES.map((loc) => ({ loc })), { origin: new URL(SITE_URL) }), { headers: { 'content-type': 'application/xml' } });
