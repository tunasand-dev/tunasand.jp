import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { privacyPolicy } from '@ryusenkei/web/legal';
import { describe, expect, it } from 'vitest';
import { AGENCY_PAGE } from './agency.ts';
import { INTEGRATION_LEADS, INTEGRATIONS, integrationPage, integrationPath } from './integrations.ts';
import { PARTNERS_PAGE } from './partners.ts';
import { PRICING, PRICING_PAGE } from './pricing.ts';
import { PRIVACY_DECLARATION } from './privacy.ts';
import { SECURITY_FIGURES, SECURITY_PAGE } from './security.ts';
import { NOT_FOUND, SITE_CTA, SITE_FOOTER, SITE_NAV, SITE_PAGES, SITE_UNLISTED_PAGES } from './site.ts';
import { TOP_AI, TOP_GUARD, TOP_HERO, TOP_ISSUES, TOP_JOIN, TOP_MARKET, TOP_META, TOP_PARTNERS, TOP_PRODUCT, TOP_UNIFY } from './top.ts';

/* 公式サイトの公開の範囲: トップと、トップのナビとフッターから届くページと、載せないページ（SITE_UNLISTED_PAGES）だけを置き、文言に内部の設計の語とコードの書き方を出さない */

const PAGES = join(import.meta.dirname, 'pages');

/** 文言の値をすべて集める（関数は除く） */
const texts = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : Array.isArray(value) ? value.flatMap(texts) : value !== null && typeof value === 'object' ? Object.values(value).flatMap(texts) : [];

const COPY = {
  TOP_META, TOP_HERO, TOP_AI, TOP_ISSUES, TOP_UNIFY, TOP_GUARD, TOP_PRODUCT, TOP_MARKET, TOP_PARTNERS, TOP_JOIN,
  SECURITY_PAGE, SECURITY_FIGURES, PARTNERS_PAGE, AGENCY_PAGE, PRICING, PRICING_PAGE, PRIVACY: privacyPolicy(PRIVACY_DECLARATION), SITE_NAV, SITE_CTA, SITE_FOOTER, NOT_FOUND,
  INTEGRATIONS: INTEGRATIONS.map(integrationPage),
};

/** 内部の設計の語（カーネルとコアは層の名前、ポートとマニフェストはアプリの仕組みの名前）と、コードの書き方 */
const INTERNAL = [/カーネル/, /(?<!ス)コア/, /(?<![サンスレ])ポート/, /マニフェスト/, /\b[a-z]+_[a-z_]+\b/, /'self'/];

/** 導入先の人が説明なしで読めない抽象語（内部の設計の言い回し） */
const ABSTRACT = [/関門/, /中核/, /主体/, /委任元/, /共通部分/, /会員に限る/, /権利のある/, /帰属/];

const pageFiles = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? pageFiles(join(dir, d.name)) : d.name.endsWith('.astro') ? [join(dir, d.name)] : []));

/** ページのファイルの経路（動的な経路は連携のアプリごとに展開） */
const routesOf = (path: string): string[] => {
  const route = `/${relative(PAGES, path).replaceAll('\\', '/').replace(/\.astro$/, '')}`.replace(/\/index$/, '') || '/';
  return route === '/integrations/[app]' ? INTEGRATIONS.map((a) => integrationPath(a.id)) : [route];
};

describe('公式サイトの公開の範囲', () => {
  it('ページはトップのナビかフッターから届くものと、載せないページだけであること', () => {
    const linked = new Set(['/', ...[...SITE_NAV, ...SITE_FOOTER.groups.flatMap((g) => g.links)].flatMap((l) => (l.href?.startsWith('/') ? [l.href.split('#')[0] || '/'] : []))]);
    const routes = pageFiles(PAGES).filter((p) => !p.endsWith('404.astro')).flatMap(routesOf);
    const listed = routes.filter((r) => !SITE_UNLISTED_PAGES.includes(r));
    for (const route of listed) expect(linked, route).toContain(route);
    for (const route of SITE_UNLISTED_PAGES) {
      expect(routes, route).toContain(route);
      expect(linked, route).not.toContain(route);
    }
    expect([...SITE_PAGES].sort()).toEqual(listed.sort());
  });

  it('文言に内部の設計の語とコードの書き方を出さないこと', () => {
    for (const [name, value] of Object.entries(COPY)) for (const text of texts(value)) for (const word of INTERNAL) expect(text, name).not.toMatch(word);
  });

  it('文言に説明なしで読めない抽象語を出さないこと', () => {
    for (const [name, value] of Object.entries(COPY)) for (const text of texts(value)) for (const word of ABSTRACT) expect(text, name).not.toMatch(word);
  });

  it('連携のアプリはすべて公開用の導入文を持ち、導入文にマニフェストの説明を使わないこと', () => {
    expect(INTEGRATIONS.length).toBeGreaterThan(0);
    for (const app of INTEGRATIONS) {
      expect(INTEGRATION_LEADS[app.id]?.length, app.id).toBeGreaterThan(0);
      expect(app, app.id).not.toHaveProperty('description');
    }
  });
});
