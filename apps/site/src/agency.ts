/* 制作会社向けのご案内（/partners/agency）と、同じ中身の資料（/partners/agency/slides）の表示
   紹介報酬の率と売上の例の値は、パートナーのページ（partners.ts）から引く */
import { defineForm, type Form } from '@ryusenkei/web/form';
import { CONTACT, OPERATOR } from './config.ts';
import { PARTNERS_PAGE } from './partners.ts';

const REFERRAL_RATE = PARTNERS_PAGE.programs[0].figure;
const REVENUE = PARTNERS_PAGE.referral.revenue;
const [BUILD, CARE, REWARD] = REVENUE.parts;
const [FIRST_YEAR, LATER_YEARS] = REVENUE.bars;
const yen = (manYen: number) => (manYen === 0 ? 'なし' : `${manYen}万円`);

export const AGENCY_PAGE = {
  meta: {
    title: '制作会社向けのご案内',
    slidesTitle: '制作会社向けの資料',
    description: `会員、予約、LINEの案件を、バックエンド開発なしで受注するための、制作会社向けのTunasandのご案内。フロントエンドは従来の手法で開発し、会員管理、閲覧権限、予約管理、ホスティングはTunasandが提供します。導入パートナーは、導入先の利用料の${REFERRAL_RATE}を紹介報酬として継続して受け取れます。`,
  },
  slides: {
    refs: { pricing: '料金', source: '出典', security: 'セキュリティ' },
  },
  cover: {
    sub: '導入パートナーのご案内',
    title: ['会員、予約、LINEの案件を、', 'バックエンド開発なしで受注する'],
    lead: '制作会社のための、会員と業務データの基盤 Tunasand',
    edition: '2026年12月版',
    operator: OPERATOR.name,
  },
  issues: {
    sub: '制作会社の課題',
    title: '会員と予約を含む案件は、公開後の保守が利益を圧迫する',
    lead: 'WordPressは多くの案件に適しています。負荷が大きくなるのは、会員、有料会員、予約、LINEを含む案件です。',
    items: [
      { title: '更新の検証工数', body: '会員や予約をプラグインで追加するほど、本体とプラグインの更新のたびに検証の工数が増えます。' },
      { title: '個人情報の管理責任', body: '会員の個人情報を預かると、漏えいの対策と、インシデントの対応の責任が制作会社に残ります。' },
      { title: '開発費の増大', body: 'プラグインで要件を満たせない案件は、認証、閲覧権限、課金をスクラッチで開発することになり、見積もりが膨らみます。' },
      { title: '保守契約との不均衡', body: '保守の費用は月額で固定される一方、セキュリティの責任は続きます。' },
    ],
  },
  features: {
    sub: '提供する機能',
    title: '案件ごとに開発していた基盤の機能を、標準で提供する',
    lead: '会員、権限、予約、LINE、サイトの公開を1つの基盤で提供します。制作会社は、フロントエンドと案件固有の機能の開発に工数を集中できます。',
    items: [
      { title: '会員管理', body: '会員登録、ログイン、マイページの基盤' },
      { title: '有料会員の閲覧権限', body: 'コンテンツとコースごとの閲覧権限。Stripeで申し込みと継続課金を受け付け、支払いの画面も提供します' },
      { title: 'LINE連携', body: 'LINE公式アカウントとの連携' },
      { title: '予約管理', body: '予約の種類と担当者、空き枠の計算、日時の変更とキャンセル、カレンダーへの登録' },
      { title: 'ホスティング', body: 'ホスティング、独自ドメイン、デプロイとロールバック' },
    ],
    more: 'このほか、オンラインスクール（コース、教材、進捗、修了）、フォームの受付、WordPressとmicroCMSからのインポートを提供します。',
    ai: '公開後の運用の一部をAIエージェントに任せることもでき、公開の前に担当者の承認を必須にできます。',
  },
  stack: {
    sub: 'システム構成',
    title: ['フロントエンドは従来の手法で開発し、', 'バックエンドはTunasandに任せる'],
    lead: 'Tunasandはヘッドレスの基盤です。制作会社はサイトのフロントエンドを自社の手法で開発し、SDKとAPIで会員や予約のデータを読み書きします。導入先の担当者は、Tunasandのワークスペースで会員や予約を管理します。',
    figure: {
      label: '導入先のサイトはSDKとAPIで、導入先の担当者はワークスペースで、Tunasandの会員管理、有料会員の閲覧権限、予約管理、LINE連携、ホスティングを使う',
      site: { title: '導入先のサイト', body: 'フロントエンドは制作会社が開発する' },
      staff: { title: '導入先の担当者', body: 'ワークスペースで運用する' },
      api: 'SDKとAPI',
      base: { title: 'Tunasand', body: '会員と業務データの基盤', chips: ['会員管理', '有料会員の閲覧権限', '予約管理', 'LINE連携', 'ホスティング'] },
    },
    note: 'デザインと仕様は案件ごとに自由に設計でき、認証と権限の仕組みは開発せずに済みます。',
  },
  cases: {
    sub: '提案できる案件',
    title: ['プラグインやスクラッチで受注していた案件を、', 'Tunasandで提案する'],
    lead: '会員、課金、予約、LINEを含む案件が対象です。',
    head: ['案件', '使用する機能', '主な導入先'],
    rows: [
      ['有料会員サイト', '会員管理、有料会員の閲覧権限、継続課金', 'オンラインサロン、会員制のニュース、動画の配信'],
      ['オンラインスクール', '会員管理、コースの閲覧権限、教材と進捗の管理', '塾、講座、資格の学校'],
      ['予約サイト', '予約管理、会員管理、LINE連携', 'サロン、クリニック、士業の相談'],
      ['会員証と会員への通知', '会員管理、LINE連携', '店舗、教室、スポーツのクラブ'],
    ],
    note: '料金プランには「会員サイト」と「オンラインスクール」を用意しています。',
    link: { label: '料金を見る', href: '/pricing' },
  },
  apps: {
    sub: 'アプリ',
    title: ['業務ごとに契約していたSaaSを、', '1つの基盤にまとめる'],
    lead: 'サイトと会員に加え、販売、経理、人事のバックオフィスのアプリを同じ基盤で提供します。業務ごとのSaaSの月額の積み上がりとデータの分断を、1つのプロジェクトに集約できます。導入先への追加の提案にも、自社の業務にも使えます。',
    backOffice: 'バックオフィス',
    groups: [
      { title: 'サイトと集客', apps: ['コンテンツ', 'ブログ', 'フォーム', 'SEO', '流入経路', '分析'] },
      { title: '会員と顧客対応', apps: ['スクール', '予約', '受信箱', 'メール', 'LINE', 'メッセージ配信'] },
      { title: '販売と請求', apps: ['成約', '見積書と請求書', '入金', '契約', 'Stripeの決済'], backOffice: true },
      { title: '経理', apps: ['経費と支払い', '会計の連携'], backOffice: true },
      { title: '人事と勤怠', apps: ['スタッフ', '勤怠', 'シフト'], backOffice: true },
    ],
    note: '会計の連携は、弥生会計、freee会計、マネーフォワード クラウド会計のインポートのファイルを作成します。',
  },
  security: {
    sub: 'セキュリティとデータ',
    title: '会員の個人情報を、自社のサーバーで保有せずに済む',
    lead: '会員と業務データはTunasandの基盤に保管し、所有者は導入先です。制作会社は、導入先から付与された権限の範囲でデータを扱います。',
    items: [
      { title: '多層防御', body: '防御、検知、封じ込め、復元の4つの段階で保護します。' },
      { title: 'データの所有者', body: 'データは導入先が所有し、全データをエクスポートできます。' },
      { title: '最小権限', body: '制作会社と下請けには、導入先が必要な権限だけを付与します。' },
    ],
    link: { label: 'セキュリティのページを見る', href: '/security' },
  },
  roles: {
    sub: '契約と請求',
    title: ['契約と請求は導入先とTunasandの直接契約。', '制作会社は構築と保守に集中できる'],
    lead: '導入先はTunasandと直接契約し、利用料を支払います。制作会社は構築と保守の対価を導入先に請求し、Tunasandから紹介報酬を受け取ります。会員と業務データの所有者は導入先です。',
    figure: {
      label: `導入先は制作会社に構築と保守の対価を、Tunasandに利用料を支払う。Tunasandは制作会社に紹介報酬（利用料の${REFERRAL_RATE}）を支払う`,
      client: { title: '導入先', body: '会員と業務データの所有者' },
      agency: { title: '制作会社（導入パートナー）', body: ['構築、保守、運用の支援', '導入先から権限を受けて作業する'] },
      tunasand: { title: 'Tunasand', body: ['基盤とホスティング', '導入先と契約し、請求する'] },
      work: '構築と保守の対価',
      fee: '利用料（契約と請求）',
      reward: `紹介報酬（利用料の${REFERRAL_RATE}）`,
    },
    notes: [
      '利用料の立て替えと、請求の代行は不要です。',
      'パートナー経由の導入先に対するTunasandの直接営業は、契約で制限します。',
    ],
    link: { label: 'パートナープログラムを見る', href: '/partners#referral' },
  },
  revenue: {
    sub: '収益モデル',
    title: ['構築と保守の売上に、', '継続の紹介報酬が上乗せされる'],
    lead: `構築と保守の価格は、制作会社が導入先と決めます。Tunasandが定めるのは紹介報酬だけです。紹介報酬は導入先の利用料（税抜）の${REFERRAL_RATE}で、支援を続けている間と、支援の終了から12か月の間、毎月受け取れます。`,
    caption: '導入先1社あたりのモデルケース',
    head: ['項目', FIRST_YEAR.label.replace('（毎年）', ''), LATER_YEARS.label.replace('（毎年）', '')],
    rows: [
      [BUILD.label.replace('の対価', ''), yen(FIRST_YEAR.values[0]), yen(LATER_YEARS.values[0])],
      [`保守（月${CARE.amount.replace('/月', '')}）`, yen(FIRST_YEAR.values[1]), yen(LATER_YEARS.values[1])],
      [`${REWARD.label}（月${REWARD.amount.replace('/月', '')}）`, yen(FIRST_YEAR.values[2]), yen(LATER_YEARS.values[2])],
    ],
    total: ['合計', FIRST_YEAR.total, LATER_YEARS.total],
    scale: REVENUE.scale,
    note: '会費と初期費用はかかりません。構築と保守の金額は、制作会社が決める値の例です。',
    link: { label: 'パートナープログラムを見る', href: '/partners#referral' },
  },
  steps: {
    sub: '導入の流れ',
    title: ['無償の構築環境で開発し、', '納品時に導入先の契約へ移行する'],
    items: [
      { title: '先行受付に申し込む', body: '導入パートナーの先行受付に申し込みます。' },
      { title: '無償で構築する', body: '構築用のプロジェクトを最長2か月無償で使い、画面とデータを構築します。' },
      { title: '納品する', body: '導入先が有料プランを契約し、プロジェクトを導入先に引き渡します。' },
      { title: '保守と運用を受託する', body: '導入先からコラボレーターアクセスで権限を受け、保守と運用の支援を続けます。下請けの会社への再委託もできます。' },
      { title: '紹介報酬を受け取る', body: '導入先の利用料に応じて、紹介報酬を毎月受け取ります。' },
    ],
    note: '導入先が制作会社を変更しても、データの移行は不要です。権限を付け替えるだけで済みます。',
  },
  request: {
    sub: '制作会社向けの資料',
    title: '資料を請求する',
    lead: '資料（PDF）を、入力したメールアドレスにお送りします。収益のモデルケース、導入の流れ、アプリの一覧を含みます。',
    labels: { company: '会社名', email: '会社のメールアドレス', case_type: '多い案件の種類' },
    submit: '資料を請求する',
    sending: '送信しています',
    sent: '資料請求を受け付けました。入力したメールアドレスに資料をお送りします。',
    other: 'その他',
    choose: '選択してください',
    results: {
      invalid: '入力の内容を確かめてください。',
      rateLimited: '送信が続いたため、受け付けを止めています。時間をおいて、もう一度送信してください。',
      challenge: '送信の前の確認が完了しませんでした。もう一度送信してください。',
      unavailable: `送信できませんでした。時間をおいてもう一度送信するか、${CONTACT.email}へメールでご連絡ください。`,
    },
    noscript: `資料請求のフォームはJavaScriptを使います。メールで請求する場合は、${CONTACT.email}へご連絡ください。`,
  },
  join: {
    sub: '先行受付と問い合わせ',
    title: ['正式リリースに先立ち、', '導入パートナーを先行して受け付けています'],
    lead: '進行中の案件に適用できるか、20分ほどのオンラインの打ち合わせでご説明します。案件の個別の要件にも、その場でお答えします。',
    cta: '導入パートナーの先行受付に申し込む',
    mailSubject: 'Tunasandの導入パートナーの先行受付',
    contacts: [
      { label: '先行受付', value: 'tunasand.jp/partners', href: '/partners' },
      { label: '問い合わせ', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
      { label: '運営', value: OPERATOR.name, href: OPERATOR.url },
    ],
    roadmap: { badge: '準備中', title: '認定パートナー', body: '導入の実績と研修の修了を条件とする、認定パートナーの制度を準備しています。', href: '/partners#certified' },
  },
} as const;

/** 案件の種類の値（コーポレートのコレクション document_request の case_type）。表示は案件の例の表の行の順とその他 */
const CASE_TYPE_VALUES = ['membership', 'school', 'booking', 'member_card'] as const;

export const AGENCY_CASE_TYPES = [
  ...CASE_TYPE_VALUES.map((value, i) => ({ value, label: AGENCY_PAGE.cases.rows[i]![0] })),
  { value: 'other', label: AGENCY_PAGE.request.other },
] as const;

/** 資料請求の受付（コーポレートのコレクション。マニフェストの capabilities の submit と同じ名前）と、接続元ごとの送信の回数の制限 */
export const AGENCY_REQUEST = {
  collection: 'document_request',
  rateLimit: { key: 'document_request', refillPerSec: 5 / 60, burst: 5 },
} as const satisfies { collection: string; rateLimit: { key: string; refillPerSec: number; burst: number } };

/** 資料請求のフォームの宣言（画面とサーバーのルートの検査。項目はコレクションのフォームの定義と同じ） */
export const AGENCY_REQUEST_FIELDS = {
  company: { kind: 'text', maxLength: 100, required: true },
  email: { kind: 'email', maxLength: 254, required: true },
  case_type: { kind: 'choice', choices: AGENCY_CASE_TYPES.map((c) => c.value), required: true },
} as const satisfies Form['fields'];

export const AGENCY_REQUEST_FORM = defineForm({ fields: AGENCY_REQUEST_FIELDS });
