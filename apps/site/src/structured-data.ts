/* 構造化データ（JSON-LD）のノード: 運営者は全ページ、サイトと製品はトップ、料金とよくある質問は料金のページ、パンくずは下層のページ */
import { breadcrumbJsonLd, organizationJsonLd, websiteJsonLd, type JsonLd } from '@ryusenkei/web/seo';
import { OPERATOR, PRODUCT, SITE_URL } from './config.ts';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PRODUCT_ID = `${SITE_URL}/#product`;
const PRODUCT_NAME = PRODUCT.name;

export const organizationNode = (): JsonLd => organizationJsonLd({ id: ORGANIZATION_ID, name: OPERATOR.name, url: OPERATOR.url, logo: `${SITE_URL}/icon-512.png` });

export const websiteNode = (description: string): JsonLd =>
  websiteJsonLd({ name: PRODUCT_NAME, url: SITE_URL, description, inLanguage: 'ja', publisher: { '@id': ORGANIZATION_ID } });

/** 製品（SoftwareApplication）。金額のあるプランを offers に載せる（円、税込） */
export const productNode = (description: string, plans: readonly Readonly<{ name: string; priceYen: number }>[] = []): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': PRODUCT_ID,
  name: PRODUCT_NAME,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description,
  url: SITE_URL,
  publisher: { '@id': ORGANIZATION_ID },
  ...(plans.length > 0 && {
    offers: plans
      .map((p) => ({ '@type': 'Offer', name: p.name, price: String(p.priceYen), priceCurrency: 'JPY', url: `${SITE_URL}/pricing` })),
  }),
});

export const faqNode = (items: readonly Readonly<{ q: string; a: string }>[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/** 下層のページのパンくず（トップと現在のページの2段） */
export const breadcrumbNode = (name: string): JsonLd => breadcrumbJsonLd([{ name: PRODUCT_NAME, url: SITE_URL }, { name }]);
