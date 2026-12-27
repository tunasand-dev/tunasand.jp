import type { Paragraph } from '@ryusenkei/web/legal';
import { PRODUCT } from './config.ts';
import INTEGRATION_ROWS from './integrations.json' with { type: 'json' };

/* 連携のアプリのページ（/integrations/<アプリの name>）
   一覧は Tunasand の公開の定義の integrations.json（scripts/definitions.ts が写す。アプリの追加でページも増える）
   外部のサービスの OAuth のブランドの確認で、ホームページから辿れる、アプリの機能とユーザーデータの扱いの説明として使う
   取得、保存、削除、第三者への提供は privacy.ts の connectedServices と同じ内容にする
   導入文はここの INTEGRATION_LEADS が持つ（マニフェストの説明は導入先の画面と AI に向けた内部の説明のため使わない） */

export type Integration = Readonly<{
  name: string;
  label: string;
  accounts: readonly Readonly<{ label: string; issuer: string; scopes: readonly string[] }>[];
  channels: readonly Readonly<{ label: string; scopes: readonly string[] }>[];
  origins: readonly string[];
}>;

export type IntegrationSection = Readonly<{ title: string; paragraphs?: readonly Paragraph[]; bullets?: readonly Paragraph[] }>;

/** 同梱のアプリのうち、外部のアカウントを接続するもの */
export const INTEGRATIONS: readonly Integration[] = INTEGRATION_ROWS;

export const integrationPath = (id: string): string => `/integrations/${id}`;

const P = PRODUCT.name;

/** 連携のページの導入文（アプリの name ごと、利用者に向けた文。アプリを足したらここにも足す） */
export const INTEGRATION_LEADS: Readonly<Record<string, readonly string[]>> = {
  google: [
    `Google連携は、${P}にGoogleのアカウントを接続して、GoogleカレンダーとGoogle Search Consoleを使えるようにするアプリです。`,
    'Googleカレンダーでは、利用者が選んだカレンダーで予約の空きを確かめ、確定した予約を予定として書き込みます。Google Search Consoleでは、利用者が選んだサイトの検索の実績を日ごとに集計し、ページのURLの検査の結果を確かめられます。',
  ],
};

const leadOf = (app: Integration): readonly string[] => {
  const lead = INTEGRATION_LEADS[app.name];
  if (!lead) throw new Error(`missing integration lead: ${app.name}`);
  return lead;
};

/** 連携のページの見出し、説明、節 */
export const integrationPage = (app: Integration) => ({
  meta: {
    title: app.label,
    description: `${P}の${app.label}でできることと、アカウントの接続で求める権限、通信先、保存と削除、接続の解除の方法を説明します。`,
  },
  intro: leadOf(app),
  sections: [
    {
      title: '接続の方法と求める権限',
      paragraphs: [
        `アカウントの接続には、OAuthを使います。${P}が求める権限は、接続したアカウントを識別するための権限と、利用者がワークスペースで追加したチャネルの機能に要る権限だけです。チャネルを追加するとき、${P}は足りない権限だけを追加で求めます。`,
      ],
      bullets: [
        ...app.accounts.map((a) => `${a.label}のアカウント（${a.issuer}）: ${a.scopes.join('、')}`),
        ...app.channels.map((c) => `${c.label}のチャネル: ${c.scopes.join('、')}`),
      ],
    },
    { title: '通信先', paragraphs: [`${P}がこのアプリで通信する外部のサービスのオリジンは、次のとおりです。`], bullets: app.origins },
    {
      title: '保存する情報と削除',
      paragraphs: [
        '認可の情報（リフレッシュトークン）は、暗号化して保存します。',
        'アカウントの接続を解除するか、アプリをアンインストールすると、認可の情報を消去し、読み取りを停止します。',
      ],
    },
    {
      title: '利用の目的と第三者への提供',
      paragraphs: [
        '接続したアカウントから取得した情報は、利用者がワークスペースで追加したチャネルの機能と、接続したアカウントの識別と表示のためにだけ利用します。広告の配信、データの販売、信用の判断、汎用のAIのモデルの学習には利用しません。',
        ['取得する情報、保存する情報、第三者への提供は、', { url: '/privacy', text: 'プライバシーポリシー' }, 'で定めています。'],
      ],
    },
    { title: '接続の解除', paragraphs: ['ワークスペースで、アカウントの接続を解除できます。'] },
  ] satisfies readonly IntegrationSection[],
});
