/* 料金の表示。製品の課金はこの表示に合わせる */

/** プラン（金額は円、税込。文字列は個別の契約）。年払いは2か月分を引いた年額（月額×10） */
export type Plan = Readonly<{
  name: string;
  badge?: string;
  audience: readonly string[];
  priceYen: number | string;
  note?: string;
  specs: readonly (readonly [string, string])[];
  includes?: string;
  featured?: boolean;
}>;

export const PRICING = {
  sub: '使う分だけ月額で',
  title: '料金プラン',
  unit: { head: 'プランはプロジェクトごとの設定です。', body: 'プロジェクトは、データと会員を共有する1つのサービスの単位で、Webサイト、LINE、アプリなど複数のチャネルに配信できます。' },
  lead: '無料のプランから始められます。事業の規模に合わせてプランを選び、業種別アプリのセットで必要な構成をまとめて導入できます。',
  billing: { label: '支払いの単位', monthly: '月払い', yearly: '年払い', yearlyBadge: '2か月分お得' },
  perMonth: '円/月',
  monthlyNote: (yearlyPerMonth: string) => `年払いなら月あたり${yearlyPerMonth}円`,
  yearlyNote: (yearTotal: string) => `年額${yearTotal}円を一括で請求`,
  includesLabel: '含む機能',
  apply: 'アカウントを作成する',
  consult: '相談する',
  note: '表示の価格は税込です。上限と構成を個別に設計する大規模な利用は、エンタープライズとして相談を受け付けます。',
  tabs: [
    {
      id: 'plans',
      label: '基本のプラン',
      billing: true,
      plans: [
        { name: 'フリー', audience: ['検証と開発に。', 'まずは試したい方向け'], priceYen: 0, note: 'クレジットカードの登録なし', specs: [['メンバー', '3'], ['データ', '1,000件'], ['ファイルの保存', '1GB'], ['会員', '100人'], ['独自ドメイン', 'なし']] },
        { name: 'スターター', audience: ['独自ドメインのサイトに。', '個人と小さな事業向け'], priceYen: 550, specs: [['メンバー', '3'], ['データ', '1万件'], ['ファイルの保存', '10GB'], ['会員', '100人'], ['独自ドメイン', '1']] },
        { name: 'グロース', badge: 'おすすめ', audience: ['会員と業務を運用する', 'サービスに'], priceYen: 22000, specs: [['メンバー', '5'], ['データ', '10万件'], ['ファイルの保存', '100GB'], ['会員', '3,000人'], ['独自ドメイン', '3']], includes: '会社の管理のアプリ、カスタムロール、WordPressからのインポート', featured: true },
        { name: 'スケール', audience: ['統制と監査が必要な', '大きなサービスに'], priceYen: 88000, specs: [['メンバー', '20'], ['データ', '100万件'], ['ファイルの保存', '1TB'], ['会員', '1万人'], ['独自ドメイン', '10']], includes: '承認のワークフロー、個人情報の匿名化、SSO、有料サポート' },
      ],
    },
    {
      id: 'sets',
      label: 'プラン＋業種別アプリ',
      billing: true,
      plans: [
        { name: 'サイトの乗り換え', audience: ['レンタルサーバーやWordPressから、サイトと独自ドメインのメールをまとめて移す'], priceYen: 990, note: 'スターター550円＋アプリ440円', specs: [['プラン', 'スターター'], ['追加', 'WordPressからのインポート'], ['アプリ', 'ファイルの管理、メールの転送']] },
        { name: '会員サイト', audience: ['有料の会員とコンテンツの運用に'], priceYen: 27500, note: 'グロース22,000円＋アプリ5,500円', specs: [['プラン', 'グロース'], ['アプリ', '決済、会員'], ['会員', '3,000人']], featured: true },
        { name: 'オンラインスクール', audience: ['講座の販売と受講の管理に'], priceYen: 38500, note: 'グロース22,000円＋アプリ16,500円', specs: [['プラン', 'グロース'], ['アプリ', '講座、決済、LINE'], ['動画', '保存と再生を含む']] },
      ],
    },
  ] satisfies readonly Readonly<{ id: string; label: string; billing: boolean; plans: readonly Plan[] }>[],
} as const;

/** 構造化データの offers に載せる、金額のあるプラン */
export const PRICING_OFFERS: readonly Readonly<{ name: string; priceYen: number }>[] = PRICING.tabs
  .flatMap((t): readonly Plan[] => t.plans)
  .flatMap((p) => (typeof p.priceYen === 'number' ? [{ name: p.name, priceYen: p.priceYen }] : []));

/** トップの料金の段から料金のページへ */
export const PRICING_DETAIL_LINK = { label: '料金の詳細を見る', href: '/pricing' } as const;

/** 料金のページ（/pricing） */
export const PRICING_PAGE = {
  meta: {
    title: '料金プラン',
    description: 'Tunasandの料金プラン。フリー0円、スターター550円、グロース22,000円、スケール88,000円（月額、税込）。プランはプロジェクトごとの設定です。含む量と上限、従量課金の単価、業種別アプリ、サポートの料金を掲載しています。年払いは2か月分を割引します。',
  },
  hero: {
    sub: '使う分だけ月額で',
    title: '料金',
    lead: '無料のプランから始められます。含む量を超えた分は従量で請求し、追加するアプリは月額で請求します。',
    enterprise: { label: '大規模な利用はエンタープライズで相談を受け付けます', href: '#enterprise' },
  },
  compare: {
    sub: 'プランの違い',
    title: '機能と上限の比較',
    lead: 'プランはプロジェクトごとの設定です。有料のプランは含む量を超えた分を従量で請求し、フリーは上限で止まります。データの件数は従量にせず上限とします。',
    plans: ['フリー', 'スターター', 'グロース', 'スケール'],
    overHead: '超過の料金（税込）',
    overNone: '上限',
    groups: [
      {
        title: '含む量と上限',
        rows: [
          { label: 'メンバー', note: '管理の画面で編集する人。閲覧と申請だけの人は数えない', cells: ['3', '3', '5', '20'], over: '1人ごとに2,200円/月' },
          { label: '会員', note: 'サイトやアプリにログインする人', cells: ['100人', '100人', '3,000人', '1万人'], over: '1,000人ごとに2,200円/月', overNote: '1万人を超えた分は1,100円/月' },
          { label: 'コレクションの数', note: '記事、商品、講座などのデータの種類', cells: ['無制限', '無制限', '無制限', '無制限'] },
          { label: 'データの件数', note: '記事、顧客、申し込みなど', cells: ['1,000件', '1万件', '10万件', '100万件'] },
          { label: 'ファイルの保存容量', note: '画像、PDF、資料など', cells: ['1GB', '10GB', '100GB', '1TB'], over: '100GBごとに550円/月' },
          { label: '1ファイルのサイズ', cells: ['10MB', '100MB', '500MB', '1GB'] },
          { label: 'データの転送量', cells: ['無制限', '無制限', '無制限', '無制限'] },
          { label: 'APIの呼び出し', note: 'キャッシュから返した分は数えない。AIからの操作を含む', cells: ['10万回/月', '100万回/月', '1,000万回/月', '5,000万回/月'], over: '100万回ごとに550円' },
          { label: 'Webhookの送信', note: 'データの変更を外部のサービスへ通知する回数', cells: ['1万回/月', '10万回/月', '100万回/月', '500万回/月'], over: '100万回ごとに1,100円' },
          { label: '画像のリサイズ', note: '表示の大きさと形式に合わせて作る画像の種類の数', cells: ['1,000種類/月', '5,000種類/月', '5万種類/月', '20万種類/月'], over: '1,000種類ごとに220円' },
          { label: '動画の保存', cells: [false, false, '従量', '従量'], over: '1,000分ごとに2,200円/月' },
          { label: '動画の再生', note: '視聴された分数', cells: [false, false, '従量', '従量'], over: '1,000分ごとに550円' },
          { label: '独自ドメイン', cells: ['なし', '1', '3', '10'], over: '1つごとに1,100円/月' },
          { label: 'APIキー', cells: ['1', '3', '10', '20'] },
          { label: 'Webhookの送信先', cells: ['1', '3', '20', '50'] },
        ],
      },
      {
        title: 'AI',
        rows: [
          { label: 'AIからの操作（MCPの接続）', note: 'ClaudeやChatGPTを自分のアカウントにつなぎ、自分の権限の範囲で操作する', cells: [true, true, true, true] },
          { label: 'エージェントのアカウント', note: '人の代わりに業務を担う、AI専用のアカウント', cells: [false, '0', '0', '0'], over: '1つごとに1,100円/月' },
          { label: 'AIの権限の細かい設定', cells: [false, false, false, true] },
        ],
      },
      {
        title: '標準アプリ',
        rows: [
          { label: 'コンテンツ', cells: [true, true, true, true] },
          { label: '顧客', cells: [true, true, true, true] },
          { label: 'フォーム', cells: [true, true, true, true] },
          { label: 'コンテンツの閲覧の計測', cells: [true, true, true, true] },
          { label: 'OGP画像の生成', cells: [true, true, true, true] },
          { label: '会社の管理', cells: [false, false, true, true] },
          { label: 'マーケットからのアプリの追加', cells: [false, true, true, true], over: 'アプリごとの月額' },
        ],
      },
      {
        title: 'コンテンツ',
        rows: [
          { label: 'ノーコードでのデータの項目の設計', cells: [true, true, true, true] },
          { label: 'プレビューと予約公開', cells: [true, true, true, true] },
          { label: 'CSVのインポートと書き出し', cells: [true, true, true, true] },
          { label: 'WordPressからのインポート', cells: [false, false, true, true] },
          { label: '承認のワークフロー', cells: [false, false, false, true] },
        ],
      },
      {
        title: '会員',
        rows: [
          { label: '会員のログイン', cells: [true, true, true, true] },
          { label: '会員限定のコンテンツ', cells: [true, true, true, true] },
          { label: '会員の登録の項目の追加', cells: [false, true, true, true] },
        ],
      },
      {
        title: 'データの保護',
        rows: [
          { label: '操作の履歴を残す期間', cells: ['30日', '30日', '90日', '1年'] },
          { label: 'データを過去の時点に戻せる期間', cells: ['7日', '7日', '30日', '90日'] },
          { label: '権限の管理（カスタムロール）', cells: [false, false, true, true] },
          { label: '環境の数', note: '本番とテスト環境の合計。テスト環境で作り込んで確かめてから、本番に切り替えられる', cells: ['1', '1', '2', '4'] },
          { label: 'テスト環境の個人情報の匿名化', note: '本番のコピーから作るときに、個人情報を置き換える', cells: [false, false, false, true] },
          { label: '操作の履歴の長期の保持と書き出し', cells: [false, false, false, true] },
          { label: '個人情報の削除の証跡', cells: [false, false, false, true] },
        ],
      },
      {
        title: '認証とアクセス',
        rows: [
          { label: '2要素認証', cells: [true, true, true, true] },
          { label: '2要素認証の必須化', cells: [false, false, false, true] },
          { label: 'シングルサインオン（SAML）', cells: [false, false, false, true] },
        ],
      },
      {
        title: 'サポート',
        rows: [
          { label: 'ドキュメントとAIの案内', cells: [true, true, true, true] },
          { label: '障害の報告の受け付け', cells: [true, true, true, true] },
          { label: '導入パートナーの紹介', cells: [true, true, true, true] },
          { label: '有料サポート', cells: [false, 'オプション', 'オプション', true], over: '11,000円/月' },
        ],
      },
      {
        title: '支払い',
        rows: [
          { label: 'クレジットカード', cells: [false, true, true, true] },
          { label: '年払い（2か月分お得）', cells: [false, true, true, true] },
          { label: '請求書', cells: [false, false, false, true] },
        ],
      },
    ] satisfies readonly Readonly<{ title: string; rows: readonly Readonly<{ label: string; note?: string; cells: readonly (string | boolean)[]; over?: string; overNote?: string }>[] }>[],
    yes: '含む',
    no: '含まない',
    enterprise: {
      title: 'エンタープライズ',
      body: '上限と構成を個別に設計します。スケールの機能に加え、SLA、IPアドレスの制限、セキュリティのチェックシートへの回答、専任の窓口を含みます。',
      cta: '相談する',
      mailSubject: 'エンタープライズの相談',
    },
  },
  support: {
    sub: 'サポート',
    title: 'セルフでの運用と有料サポート',
    cards: [
      { title: 'セルフでの運用', price: 'すべてのプラン', body: 'ドキュメント、AIの案内、障害の報告の受け付けで、導入先が自分で運用できます。' },
      { title: '有料サポート', price: '11,000円/月', body: '製品の使い方と障害について、人が対応します。スケールとエンタープライズは料金に含みます。' },
      { title: '導入パートナー', price: '個別', body: '構築、移行、運用の代行は、導入パートナーが請け負います。' },
    ],
  },
  faq: {
    title: 'よくある質問',
    items: [
      { q: '表示の価格は税込ですか。', a: 'はい。表示の価格はすべて税込です。' },
      { q: 'プロジェクトとは何ですか。どう分けますか。', a: 'データと会員を共有する1つのサービスの単位です。同じ会員とデータを使うWebサイト、LINE、スマホのアプリは、1つのプロジェクトから配信します。データと会員を分けたい事業やブランドは、プロジェクトを分けます。プランはプロジェクトごとの設定です。' },
      { q: 'テスト環境とは何ですか。', a: '本番とは別のデータで、データの項目の変更やインポートを試せる環境です。テスト環境で作業を済ませて確かめてから、本番をその環境に切り替えます。切り替えた後も、前の環境に戻せます。' },
      { q: 'AIの利用に料金はかかりますか。', a: 'ClaudeやChatGPTを自分のアカウントにつなぐMCPの接続は、すべてのプランで追加の料金なく使えます。推論の費用は、利用するAIのサービスの契約で支払います。人の代わりに業務を担うエージェントのアカウントは、1つごとに月額で請求します。' },
      { q: 'メンバーと会員の違いは何ですか。', a: 'メンバーは、管理の画面にログインしてデータを編集する人です。閲覧と申請だけの人はメンバーに数えません。会員は、導入先のサイトやアプリにログインする人です。' },
      { q: 'データの転送量が無制限なのはなぜですか。', a: '転送量に費用がかからない配信の基盤を使っているためです。ほかの導入先に影響する極端な利用は、個別に相談します。' },
      { q: '年払いにするといくらになりますか。', a: '2か月分を引いた年額（月額の10か月分）を一括で請求します。月あたりの金額は、料金の表の年払いの切り替えで確かめられます。' },
      { q: 'プランに含む量を超えるとどうなりますか。', a: '超過の料金がある項目は、超えた分を翌月に請求します。データの件数とファイルの保存容量は上限で、超えると新しい作成とアップロードを止めます。どの場合も、サイトの配信は止めません。' },
      { q: '業種別アプリの料金はどう決まりますか。', a: 'プランの料金に、業種に必要なアプリの料金を足した額です。サイトの乗り換えはスターターに440円、会員サイトはグロースに5,500円、オンラインスクールはグロースに16,500円を足します。' },
      { q: '途中でプランを変えられますか。', a: 'いつでも変えられます。上のプランへ移っても、プロジェクトとデータはそのまま使えます。' },
      { q: '初期費用はかかりますか。', a: 'かかりません。構築と移行を導入パートナーに依頼する場合は、導入パートナーが見積もります。' },
      { q: 'エンタープライズとは何ですか。', a: '上限と構成を個別に設計する契約です。SLA、IPアドレスの制限、セキュリティのチェックシートへの回答、専任の窓口を含みます。' },
      { q: '構築や移行を頼めますか。', a: 'Tunasandのサポートは製品の使い方と障害が対象です。構築、移行、運用の代行は導入パートナーが請け負います。' },
    ],
  },
} as const;
