// ヒーローの製品の画面の撮影（中立の見本: 架空の会社の取引先と案件。手元の一時的な DB だけ、本番と .env は不使用）
//   実行: README の「ヒーローの画面の撮影」（TUNASAND_REPO = 製品のリポジトリ、--import ./scripts/shots/product.mjs）
//   製品: Node のプロバイダーで同じプロセスに起動し、ワークスペースはビルドした静的な資産を同じオリジンで配信。ログインは手元の開発のログイン
//   出力: SHOT_OUT（既定は .tmp/shots）の <名前>.png（1440×900、2倍の密度）
//   ヒーローは kpi.png を apps/site/src/assets/top/hero-kpi.png に置く
//   環境変数: WS_DIR（ワークスペースのビルドの置き場所。2回目からはビルドを省く）、SHOTS（撮る画面の名前をカンマで区切る）、DEBUG（ブラウザーのエラー、画面の文字、リンク）
import '@tunasand/adapter-node/raw-imports';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { execSync } from '@ryusenkei/scripts';
import { keyRegistrations, memoryInstallations, memoryStandardApps, seedActor, testSubjectSealing, testTarget, withinSealingRequest } from '@tunasand/kernel/testing';
import { addAdminAccount, CREATE_RECORD, importsRecord, listedOperators, PROJECT_AREA, run, withSubjectSealing } from '@tunasand/kernel';
import { Rejection } from '@tunasand/kernel/interfaces';
import { CORE_TABLE_TARGETS } from '@tunasand/core';
import { installTestProjectApps, runInTestProject } from '@tunasand/core/testing';
import { collectionItem, createClock, FILES_COLLECTION } from '@tunasand/schema';
import { PRODUCT_REPO } from './product.mjs';

const OUT = process.env.SHOT_OUT ?? join(import.meta.dirname, '../../.tmp/shots');
const NOW = Date.parse('2026-12-14T01:00:00.000Z');
const DAY = 86_400_000;
const at = (days, hour = 10) => new Date(NOW - days * DAY + (hour - 10) * 3_600_000).toISOString();
const dateIn = (days) => new Date(NOW + 9 * 3_600_000 + days * DAY).toISOString().slice(0, 10);

const RealDate = Date;
let offset = NOW - RealDate.now();
class ShiftedDate extends RealDate {
  constructor(...args) {
    if (args.length === 0) super(RealDate.now() + offset);
    else if (args.length === 1) super(args[0]);
    else super(args[0], args[1], args[2] ?? 1, args[3] ?? 0, args[4] ?? 0, args[5] ?? 0, args[6] ?? 0);
  }
  static now() { return RealDate.now() + offset; }
}
globalThis.Date = ShiftedDate;

const { nodeStorage, serveNode, stringHtmlInjector } = await import('@tunasand/adapter-node');
const { createApi, devAuth } = await import('@tunasand/http');
const { isServerPath } = await import('@tunasand/contract');
const { applyMigrations, applyProjectTemplate } = await import('@tunasand/db');
const { migrationSources } = await import('@tunasand/db/node');
const { chromium } = await import('playwright-core');

/* ----見本のプロジェクト（業種を特定しない、架空の会社の営業の記録） ---- */
const ID = { deal: '01900000-0000-7000-8000-00000000b001', company: '01900000-0000-7000-8000-00000000b002', member: '01900000-0000-7000-8000-00000000b003' };
const SCHEMA = {
  collections: [
    {
      id: ID.deal, slug: 'deal', label: '案件', roles: { title: 'title' },
      fields: [
        { key: 'title', label: '件名', type: 'text', required: 'save' },
        { key: 'company', label: '取引先', type: 'reference', to: ID.company, required: 'save' },
        { key: 'stage', label: '段階', type: 'status', options: [
          { value: 'proposal', label: '提案', category: 'todo' },
          { value: 'quote', label: '見積', category: 'in_progress' },
          { value: 'negotiation', label: '交渉', category: 'in_progress', tone: 'caution' },
          { value: 'won', label: '受注', category: 'done', tone: 'positive' },
          { value: 'lost', label: '失注', category: 'canceled', tone: 'neutral' },
        ] },
        { key: 'amount', label: '金額（円）', type: 'number', min: 0 },
        { key: 'owner', label: '担当', type: 'reference', to: ID.member },
        { key: 'close_on', label: '予定日', type: 'date' },
        { key: 'probability', label: '確度（%）', type: 'number', min: 0, max: 100 },
        { key: 'note', label: 'メモ', type: 'long_text' },
      ],
    },
    {
      id: ID.company, slug: 'company', label: '取引先', roles: { title: 'name' },
      fields: [
        { key: 'name', label: '会社名', type: 'text', required: 'save' },
        { key: 'status', label: '区分', type: 'select', options: [{ value: 'active', label: '取引中', tone: 'positive' }, { value: 'prospect', label: '見込み' }, { value: 'paused', label: '休止', tone: 'neutral' }] },
        { key: 'area', label: '所在地', type: 'text' },
        { key: 'owner', label: '担当', type: 'reference', to: ID.member },
        { key: 'next_on', label: '次の連絡日', type: 'date' },
      ],
    },
    { id: ID.member, slug: 'member', label: 'メンバー', roles: { title: 'name' }, fields: [{ key: 'name', label: '名前', type: 'text', required: 'save' }, { key: 'team', label: 'チーム', type: 'text' }] },
    FILES_COLLECTION,
  ],
};
const PROJECT = {
  settings: { id: 'sample', name: 'サンプル株式会社', timeZone: 'Asia/Tokyo' },
  schema: SCHEMA,
  body: { profile: { headings: [2, 3], marks: ['strong'], combine_marks: false, link_rels: [], plain: ['heading'], list: { ordered: true, nested: false, variants: [] }, quote: { multiple: false, cite: false }, code: { caption: false }, image: { variants: [] }, table: { head: 'required', caption: 'required' }, components: [] } },
  screens: {
    menu: [{ id: 'collections', items: [collectionItem(ID.deal), collectionItem(ID.company), collectionItem(ID.member)] }, 'files'],
    columns: { [ID.deal]: ['company', 'stage', 'amount', 'owner', 'close_on', 'updated_at'], [ID.company]: ['status', 'area', 'owner', 'next_on', 'updated_at'] },
  },
  apps: {},
  template: { roles: [{ id: 'admin', label: '管理者', permissions: { '*': { read: 'all', create: 'all', update: 'all', publish: 'all', delete: 'all' } } }] },
};

const MEMBERS = [['sato', '佐藤 美咲', '第1チーム'], ['takahashi', '高橋 健', '第1チーム'], ['suzuki', '鈴木 葵', '第2チーム'], ['tanaka', '田中 陽', '第2チーム']];
const COMPANIES = [
  ['aoba', '株式会社アオバ', 'active', '東京都', 'sato', 3], ['minato', 'ミナト株式会社', 'active', '神奈川県', 'takahashi', 6],
  ['sorano', '株式会社ソラノ', 'active', '大阪府', 'suzuki', 2], ['kaede', 'カエデ合同会社', 'prospect', '愛知県', 'tanaka', 9],
  ['haruka', '株式会社ハルカ', 'active', '福岡県', 'sato', 12], ['tsubasa', 'ツバサ株式会社', 'prospect', '東京都', 'takahashi', 5],
  ['iroha', '株式会社イロハ', 'paused', '京都府', 'suzuki', 30], ['nagi', '株式会社ナギ', 'active', '北海道', 'tanaka', 15],
];
// [スラッグ, 件名, 取引先, 段階, 金額, 担当, 予定日（今日から）, 確度, 最後の更新（何日前）]
const DEALS = [
  ['d01', '年間契約の更新', 'aoba', 'negotiation', 4_800_000, 'sato', 12, 70, 0],
  ['d02', '新しい拠点への導入', 'minato', 'quote', 2_350_000, 'takahashi', 24, 50, 1],
  ['d03', '追加のライセンス 20件', 'sorano', 'won', 960_000, 'suzuki', -3, 100, 3],
  ['d04', '初期の導入と設定の支援', 'kaede', 'proposal', 1_500_000, 'tanaka', 40, 30, 1],
  ['d05', 'サポートの延長', 'haruka', 'won', 720_000, 'sato', -8, 100, 8],
  ['d06', '利用部門の拡大', 'tsubasa', 'proposal', 3_200_000, 'takahashi', 55, 20, 2],
  ['d07', 'データの移行の支援', 'nagi', 'quote', 1_180_000, 'tanaka', 18, 60, 4],
  ['d08', '研修の実施（2回）', 'aoba', 'won', 440_000, 'sato', -15, 100, 15],
  ['d09', '連携の追加の開発', 'minato', 'negotiation', 2_900_000, 'takahashi', 9, 80, 2],
  ['d10', '年間契約の更新', 'iroha', 'lost', 1_200_000, 'suzuki', -20, 0, 20],
  ['d11', '管理の画面の改修', 'sorano', 'quote', 1_640_000, 'suzuki', 30, 50, 5],
  ['d12', '追加のライセンス 5件', 'haruka', 'proposal', 240_000, 'sato', 21, 40, 6],
  ['d13', 'サポートの延長', 'nagi', 'won', 680_000, 'tanaka', -1, 100, 1],
  ['d14', '利用者の追加', 'minato', 'won', 1_320_000, 'takahashi', -10, 100, 10],
  ['d15', '年間契約の更新', 'sorano', 'won', 1_800_000, 'suzuki', -40, 100, 40],
  ['d16', '初期の導入と設定の支援', 'haruka', 'won', 1_450_000, 'sato', -52, 100, 52],
  ['d17', '追加のライセンス 10件', 'aoba', 'won', 480_000, 'sato', -70, 100, 70],
  ['d18', '研修の実施', 'nagi', 'won', 220_000, 'tanaka', -85, 100, 85],
  ['d19', 'データの移行の支援', 'tsubasa', 'lost', 900_000, 'takahashi', -60, 0, 60],
  ['d20', '年間契約の更新', 'minato', 'won', 2_800_000, 'takahashi', -100, 100, 100],
  ['d21', '追加のライセンス 5件', 'kaede', 'won', 300_000, 'tanaka', -31, 100, 31],
  ['d22', 'サポートの延長', 'aoba', 'won', 250_000, 'sato', -35, 100, 35],
  ['d23', '管理の画面の改修', 'iroha', 'lost', 800_000, 'suzuki', -38, 0, 38],
  ['d24', '研修の実施', 'minato', 'won', 200_000, 'takahashi', -42, 100, 42],
];

/* ----組み立て---- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
const work = mkdtempSync(join(tmpdir(), 'brand-hero-'));
const workspaceDir = normalize(process.env.WS_DIR ?? join(work, 'workspace'));
if (!existsSync(join(workspaceDir, 'index.html')) && execSync('pnpm', ['--filter', '@tunasand/workspace', 'exec', 'vite', 'build', '--outDir', workspaceDir, '--emptyOutDir', '--logLevel', 'warn'], { cwd: PRODUCT_REPO }) !== 0) throw new Error('workspace build failed');
const staticAsset = (pathname) => {
  const file = normalize(join(workspaceDir, decodeURIComponent(pathname)));
  const path = file.startsWith(workspaceDir) && existsSync(file) && extname(file) ? file : join(workspaceDir, 'index.html');
  return new Response(readFileSync(path), { headers: { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' } });
};
const EMAIL = 'admin@example.com';
const storage = nodeStorage(join(work, 'data'));
const TARGET = testTarget(PROJECT.settings.id);
const host = { ...testSubjectSealing(), storage, auth: devAuth(EMAIL), html: stringHtmlInjector, views: { daily: async () => [] }, installations: memoryInstallations(), standardApps: memoryStandardApps([]), operators: listedOperators(EMAIL), SITE_ORIGIN: 'https://www.example.com' };
const opened = storage.open(TARGET);
const { db } = opened;
await applyMigrations(db, migrationSources());
await applyProjectTemplate(db, PROJECT, CORE_TABLE_TARGETS);
await addAdminAccount(db, EMAIL);
const SERVED = { config: PROJECT, bundled: [], available: [] };
await runInTestProject(SERVED, () => installTestProjectApps({ db, installations: host.installations, standardApps: host.standardApps, apps: keyRegistrations(new Map()) }), TARGET);
await applyMigrations(db, migrationSources());
const cms = createApi({ projects: { resolve: () => TARGET, all: () => [TARGET], policyOf: () => ({ egress: 'unknown', synthetic: false, registryWritable: true, live: true, realData: true }) }, bundled: [] });

const SEED_TARGETS = [PROJECT_AREA, ...SCHEMA.collections.map((c) => c.id)];
const ZONED = createClock(PROJECT.settings.timeZone);
const SEED_ENV = withSubjectSealing({ ...host, ...opened }, TARGET.projectId);
const create = async (when, collection, slug, values, created = when) => {
  const done = await runInTestProject(SERVED, () => withinSealingRequest(SEED_ENV.db, () => run(seedActor(SEED_ENV, { targets: SEED_TARGETS, clock: { ...ZONED, nowIso: () => when, today: () => ZONED.today(Date.parse(when)) } }), CREATE_RECORD, { collection }, values, importsRecord({ createdAt: created }))), TARGET);
  if (done instanceof Rejection) throw new Error(`sample write refused: ${done.code} ${JSON.stringify(done.params)} ${JSON.stringify(done.extra)}`);
  return done.id;
};
const members = new Map(), companies = new Map(), deals = new Map();
for (const [i, [slug, name, team]] of MEMBERS.entries()) members.set(slug, await create(at(200 - i), ID.member, slug, { name, team }));
for (const [i, [slug, name, status, area, owner, next]] of COMPANIES.entries()) companies.set(slug, await create(at(150 - i), ID.company, slug, { name, status, area, owner: members.get(owner), next_on: dateIn(next) }));
for (const [slug, title, company, stage, amount, owner, close, probability, updated] of DEALS)
  deals.set(slug, await create(at(updated, 11 + (updated % 6)), ID.deal, slug, { title, company: companies.get(company), stage, amount, owner: members.get(owner), close_on: dateIn(close), probability, note: '先方の担当者と、導入の範囲と時期を確認した。次回は見積の条件を詰める。' }, at(updated + ((Number(slug.slice(1)) * 5) % 11) + 4, 10)));
const request = async (method, path, body) => {
  const res = await cms.fetch(new Request(`http://localhost${path}`, body === undefined ? { method } : { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }), host);
  if (!res.ok) throw new Error(`sample request failed: ${method} ${path} ${res.status} ${await res.text()}`);
  return res.json();
};
const IND = { won: '01900000-0000-7000-8000-0000000c0001', wonCount: '01900000-0000-7000-8000-0000000c0002', created: '01900000-0000-7000-8000-0000000c0003' };
await request('PATCH', '/v1/settings/indicators', {
  [IND.won]: { label: '受注の金額', unit: { suffix: '円' }, better: 'up', source: { kind: 'records', collection: ID.deal, at: 'close_on', where: { field: 'stage', values: ['won'] }, measure: { sum: 'amount' } } },
  [IND.wonCount]: { label: '受注の件数', unit: 'count', better: 'up', source: { kind: 'records', collection: ID.deal, at: 'close_on', where: { field: 'stage', values: ['won'] }, measure: 'count' } },
  [IND.created]: { label: '新しい案件', unit: 'count', better: 'up', source: { kind: 'records', collection: ID.deal, at: 'created_at', measure: 'count' } },
});
const months = ['2026-09', '2026-10', '2026-11', '2026-12'];
const target = (v) => Object.fromEntries(months.map((m) => [m, String(v)]));
await request('PATCH', '/v1/settings/kpis', { fiscal_year_start: 4, kpis: [
  { indicator: `project.${IND.won}`, kgi: true, period: 'month', targets: target(5_000_000), home: true },
  { indicator: `project.${IND.wonCount}`, period: 'month', targets: target(5), home: true },
  { indicator: `project.${IND.created}`, period: 'month', targets: target(8), home: true },
] });
await cms.rebuildAggregates(host, TARGET);
await cms.rebuildIndexes(host, TARGET);

const server = await serveNode((request) => (isServerPath(new URL(request.url).pathname) ? cms.fetch(request, host) : Promise.resolve(staticAsset(new URL(request.url).pathname))), { hostname: 'localhost' });
const browser = await chromium.launch({ channel: 'msedge' });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
  const page = await context.newPage();
  await page.clock.setFixedTime(NOW);
  if (process.env.DEBUG) { page.on('console', (m) => m.type() !== 'log' && console.log('console:', m.type(), m.text().slice(0, 300))); page.on('pageerror', (e) => console.log('pageerror:', e.message.slice(0, 300))); page.on('response', (r) => r.status() >= 400 && console.log('http', r.status(), r.url())); }
  mkdirSync(OUT, { recursive: true });
  const shoot = async (name, path, prepare) => {
    await page.goto(`${server.origin}${path}`, { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: '* { scrollbar-width: none !important; } ::-webkit-scrollbar { display: none; }' });
    await prepare?.();
    await page.waitForTimeout(800);
    if (process.env.DEBUG) console.log('links:', JSON.stringify(await page.$$eval('a[href]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))].slice(0, 40))));
    if (process.env.DEBUG) console.log('text:', (await page.locator('body').innerText()).slice(0, 300).replace(/\s+/g, ' '));
    await page.screenshot({ path: join(OUT, `${name}.png`) });
    console.log(`captured: ${name} (${path})`);
  };
  const only = process.env.SHOTS?.split(',');
  const list = [
    ['list', '/collections/deal'],
    ['edit', `/collections/deal/records/${deals.get('d01')}`],
    ['dashboard', '/dashboard'],
    ['companies', '/collections/company'],
    ['calendar', '/calendar'],
    ['history', '/history'],
  ];
  list.push(['panel', '/collections/deal', async () => { await page.getByText('年間契約の更新').first().click(); await page.waitForTimeout(800); }]);
  list.push(['kpi', '/analysis/kpi'], ['settings', '/settings'], ['schema', '/settings/collections']);
  for (const [name, path, prep] of list) if (!only || only.includes(name)) await shoot(name, path, prep).catch((e) => console.log(`failed: ${name} ${e.message}`));
} finally {
  await browser.close();
  await server.close();
  storage.close();
  rmSync(work, { recursive: true, force: true });
}
