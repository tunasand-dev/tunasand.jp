import { absoluteUrl, robotsTxt } from '@ryusenkei/web/seo';
import type { APIRoute } from 'astro';
import { SITE_URL } from '../config.ts';

/** robots.txt: 全体を許可し、sitemap の場所を案内 */
export const GET: APIRoute = () => new Response(robotsTxt({ sitemaps: [absoluteUrl(new URL(SITE_URL), '/sitemap.xml')] }));
