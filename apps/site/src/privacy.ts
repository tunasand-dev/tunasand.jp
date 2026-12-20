/* プライバシーポリシーの宣言（条文は @ryusenkei/web/legal の privacyPolicy が組み立てる）
   運営者、保管期間、外部のサービスの既定値: @ryusenkei/company
   改定: revisions の先頭に日付を足す
   取得する情報: 公式サイトで実際に取得するものだけ（Cookie なし、フォームなし。アカウントは console のログインで作る）
   閲覧の記録: 配信（Tunasand のホスティング、Cloudflare Workers の上で動く）の観測のログ（Workers Logs、有料プランの保持は7日）
   RYUSENKEI アカウント: console のログイン（Identity Platform）。RYUSENKEI の製品の間で共通、導入先のサイトの利用者の情報とは分ける
   ログインの記録: IP と端末は鍵つきのハッシュ値。保存の日数は製品のログインの記録の保存の日数と同じ値にする。アカウントの削除で消す
   Google のユーザーデータ: 同梱のアプリ google（スコープは integrations.json）。Google の OAuth のブランドの確認で、
   取得、利用、保存、削除、第三者への提供と、API Services User Data Policy（Limited Use）の遵守を書く条が要る（connectedServices） */
import { operator, retention, services } from '@ryusenkei/company';
import type { PrivacyDeclaration } from '@ryusenkei/web/legal';
import { PRODUCT, SITE_URL } from './config.ts';
import { integrationPath } from './integrations.ts';

const ACCESS_LOG = 'アクセスの記録';
/** 閲覧の記録の条は「〜のために利用します」と続けるので「のため」を付けない。取得する情報の条の目的は「〜のため」で書く */
const ACCESS_LOG_PURPOSE = '不正なアクセスの防止と障害の調査';
const ACCOUNT = 'RYUSENKEI アカウントのメールアドレス';
const GOOGLE_DATA = 'Google 連携で取得する情報';
export const LOGIN_RECORD = 'ログインの記録（日時、ログインの方法と成否、多要素認証の種類、接続元の国と地域とネットワーク、鍵つきのハッシュ値に変換した IP アドレスと端末の情報）';

export const PRIVACY_DECLARATION = {
  subject: `${PRODUCT.name}のウェブサイト（${new URL(SITE_URL).host}）`,
  operator,
  enactedOn: '2026-11-10',
  revisions: [{ date: '2026-12-16' }, { date: '2026-12-12' }, { date: '2026-12-06' }, { date: '2026-11-30' }, { date: '2026-11-29' }, { date: '2026-11-26' }, { date: '2026-11-16' }],
  accessLog: { items: ['IP アドレス', 'ブラウザーの種類', '閲覧したページ'], purposes: [ACCESS_LOG_PURPOSE] },
  collected: [
    {
      name: ACCOUNT,
      method: 'console へのログイン',
      purposes: ['ログインと本人の確認のため', `${PRODUCT.name}・pcpalette.com・dennoslime.jp で共通のアカウントとして使うため（導入先のお客さまのサイトの利用者の情報とは結び付けません）`],
      retention: { until: 'request' },
    },
    { name: LOGIN_RECORD, method: 'console へのログイン', purposes: ['不正なログインの検出と調査のため'], retention: { days: 90, erasedOn: 'account_deletion' } },
    {
      name: GOOGLE_DATA,
      method: `${PRODUCT.name}への Google アカウントの接続`,
      purposes: ['利用者が選んだカレンダーで予約の空きを確かめ、予約を予定として書き込むため', '利用者が選んだ Search Console のプロパティの検索の実績をサイトの改善に使うため'],
      retention: { until: 'purpose' },
    },
    { name: 'お問い合わせの内容', method: 'メールでのお問い合わせ', purposes: ['お問い合わせとご依頼への対応のため'], retention: retention.inquiry },
    { name: ACCESS_LOG, method: 'サイトの閲覧', purposes: [`${ACCESS_LOG_PURPOSE}のため`], retention: { days: 7 } },
  ],
  services: [
    { ...services.cloudflareWorkers, items: [ACCOUNT, 'アクセスの記録', 'ログインの記録'] },
    { ...services.cloudflareEmail, items: [ACCOUNT] },
    { ...services.googleWorkspace, items: ['お問い合わせの内容'] },
    { ...services.identityPlatform, items: [ACCOUNT] },
  ],
  connectedServices: [
    {
      name: 'Google',
      api: 'Google API',
      method: `${PRODUCT.name}の標準のアプリ「Google 連携」への Google アカウントの接続`,
      items: [
        '利用者が選んだカレンダーの、予定のある時間帯（空きの確認のため。予定の名前と内容は読み取りません）',
        `利用者が選んだカレンダーに${PRODUCT.name}が書き込んだ予定の、ID、状態、開始と終了の日時、会議の URL`,
        'カレンダーの一覧（利用者がカレンダーを選ぶため）',
        '利用者が選んだ Search Console のプロパティの、検索の実績（クリック数、表示回数、掲載順位、ページ、検索の語句）と URL の検査の結果',
        '接続した Google アカウントの ID とメールアドレス（ID はアカウントの識別に、メールアドレスは表示に使います）',
      ],
      permission: '接続した Google アカウントの ID とメールアドレスの参照（openid、email）と、利用者がワークスペースで追加したチャネルに要る権限（カレンダーは calendar.events、calendar.events.freebusy、calendar.calendarlist.readonly、Search Console は webmasters.readonly）',
      excludes: [`${PRODUCT.name}が書き込んでいない予定の名前、説明、参加者`, '利用者が選んでいないカレンダーとプロパティ', 'Gmail、Google ドライブなどのほかの Google のサービスのデータ'],
      purposes: ['予約の空きの確認と予定の書き込み、サイトの検索の実績の集計と、接続した Google アカウントの識別と表示'],
      stored: [
        { name: '予約に結び付けた予定の ID と会議の URL', erasedWhen: '利用者が予約を削除したとき、またはプロジェクトを削除したとき' },
        { name: '日ごとに集計した検索の実績', erasedWhen: '利用者がアプリをアンインストールしたとき、またはプロジェクトを削除したとき' },
        { name: '暗号化した Google の認可の情報（リフレッシュトークン）', erasedWhen: '利用者が接続を解除したとき、またはアプリをアンインストールしたとき' },
      ],
      disconnect: ['ワークスペース', ['Google アカウントの', { url: 'https://myaccount.google.com/connections', text: 'サードパーティのアプリとサービス' }]],
      policies: [{ name: 'Google API Services User Data Policy', url: 'https://developers.google.com/terms/api-services-user-data-policy', limitedUse: true }],
      detailsUrl: `${SITE_URL}${integrationPath('google')}`,
    },
  ],
} satisfies PrivacyDeclaration;
