/* 全ページに共通の文言: ヘッダー、フッター、アカウントの作成の導線。リンクはどのページからも届くようにルートからのパスで書く */
import { CONSOLE_LOGIN_URL } from './config.ts';
import { INTEGRATIONS, integrationPath } from './integrations.ts';
import { AGENCY_PATH, AGENCY_SLIDES_PATH } from './partners.ts';

export type Linked = Readonly<{ label: string; href: string }>;

export const SITE_NAV = [
  { label: 'AI', href: '/#ai' },
  { label: '製品', href: '/#product' },
  { label: 'セキュリティ', href: '/security' },
  { label: 'マーケット', href: '/#market' },
  { label: 'パートナー', href: '/partners' },
  { label: '料金', href: '/pricing' },
] as const satisfies readonly Linked[];

/** 公開のページ（トップと、トップのナビとフッターから届くページだけ。sitemap の一覧） */
export const SITE_PAGES: readonly string[] = ['/', '/pricing', '/partners', AGENCY_PATH, '/security', '/privacy', ...INTEGRATIONS.map((a) => integrationPath(a.name))];

/** 載せないページ（資料請求の後に URL で渡す資料）。ナビ、フッター、sitemap に出さず、検索結果にも載せない（noindex） */
export const SITE_UNLISTED_PAGES: readonly string[] = [AGENCY_SLIDES_PATH];

export const SITE_CTA = { short: 'アカウントを作成', long: 'アカウントを作成する', href: CONSOLE_LOGIN_URL } as const;

/** 部品の中の短い文言（読み上げの名前など） */
export const SITE_LABELS = { siteNav: 'サイト内', menu: 'メニュー', toTop: 'トップへ', enacted: '制定', revised: '改定', end: '以上' } as const;

export const SITE_FOOTER = {
  soon: '準備中',
  groups: [
    { title: '製品', links: [{ label: 'AIエージェントの運用', href: '/#ai' }, { label: '製品の構成', href: '/#product' }, { label: 'マーケット', href: '/#market' }, ...INTEGRATIONS.map((a) => ({ label: a.label, href: integrationPath(a.name) })), { label: '料金', href: '/pricing' }] },
    { title: 'セキュリティ', links: [{ label: 'データを守る仕組み', href: '/security' }, { label: '脆弱性の報告', href: '/security#contact' }, { label: '稼働状況' }] },
    { title: 'パートナー', links: [{ label: '導入パートナー', href: '/partners#referral' }, { label: '制作会社向けのご案内', href: AGENCY_PATH }, { label: '開発パートナー', href: '/partners#developer' }] },
    { title: '会社', links: [{ label: '運営会社', href: 'https://ryusenkei.co.jp/' }, { label: 'プライバシーポリシー', href: '/privacy' }, { label: 'お問い合わせ', href: 'mailto:hi@ryusenkei.co.jp' }] },
  ] satisfies readonly Readonly<{ title: string; links: readonly Readonly<{ label: string; href?: string }>[] }>[],
} as const;

export const NOT_FOUND = {
  title: 'ページが見つかりません',
  description: 'お探しのページは見つかりませんでした。',
  body: 'URLが変わったか、ページが削除された可能性があります。',
} as const;
