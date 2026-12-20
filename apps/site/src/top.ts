/* トップのページの文言と表示のデータ。段の順と役割:
   ヒーロー（これは何か）、AI（その先に何ができるか）、課題（なぜ必要か）、一元化（何が変わるか）、
   仕組み（なぜ安全か）、製品（何ができるか）、マーケット（どこまで広げられるか）、パートナー（誰と進めるか）、料金、お知らせ、アカウントの作成
   料金の表示は pricing.ts */

type TitleBody = Readonly<{ title: string; body: string }>;

export const TOP_META = {
  title: 'Tunasand | Composable DXP',
  description:
    'Tunasandは、顧客、コンテンツ、取引のデータとアプリを1つの基盤で管理する業務基盤です。AIエージェントの操作を権限の範囲に限定し、すべての操作を記録して、指定した時点の状態に復元できます。',
} as const;

/** トップの部品の中の短い文言（読み上げの名前など） */
export const TOP_LABELS = { tableItem: '項目', masked: '＊＊＊＊' } as const;

export const TOP_HERO = {
  title: ['拡張自在、', '鉄壁の事業基盤。'],
  lead: ['データ、アプリ、AIエージェントを1つの基盤で運用できます。', 'どこまで拡張しても、統制と復元は基盤が担保します。'],
  secondary: { label: '製品の概要を見る', href: '#product' },
  figureAlt: 'Tunasandの分析の画面。受注の金額の目標に対する実績の推移と、受注の件数、新しい案件の達成率',
} as const;

export const TOP_AI = {
  sub: 'AIエージェントの運用',
  title: 'AIを安心して「攻め」に使える基盤',
  lead: 'AIの活用の場面は、どの業種でも珍しくありません。違いは、顧客のデータとお金に触れる業務まで任せきれるかどうかです。',
  tag: '攻め',
  head: 'よくある活用を安心して任せきる',
  guardLabel: '基盤が守ること',
  scenes: [
    {
      industry: 'オンラインスクール',
      title: '受講生の質問に24時間答える',
      body: 'AIがLINEとサイトで質問に答え、受講の進み具合に合わせて次の講座を案内します。',
      guard: { title: '本人の記録だけで答える', body: '回答に使うのは、質問した受講生本人の受講の記録だけです。ほかの受講生の情報は見えません。' },
    },
    {
      industry: '結婚式場',
      title: '打ち合わせの記録から見積もりを作る',
      body: 'AIが打ち合わせの記録と料金の表から、見積もりと案内の文面の下書きを作ります。',
      guard: { title: '送るのは担当者', body: 'AIは下書きまでを担います。新郎新婦への送付は、担当者が内容を確かめて行います。' },
    },
    {
      industry: 'フィットネスクラブ',
      title: '利用の減った会員にフォローを用意する',
      body: 'AIが来館の記録から利用の減った会員を見つけ、店舗ごとのフォローの案内を用意します。',
      guard: { title: '担当の店舗の会員だけ', body: 'AIのアカウントに担当の範囲を設定し、受け持つ店舗の会員のデータだけを扱わせます。' },
    },
    {
      industry: '不動産',
      title: '物件の情報をまとめて更新する',
      body: 'AIが管理会社の資料から物件の空き状況と賃料を読み取り、掲載のページをまとめて更新します。',
      guard: { title: '承認を経て公開する', body: '公開と一括の変更は、担当者の承認を経て反映します。誤った更新は、時点を指定して元に戻せます。' },
    },
  ],
} as const;

export const TOP_ISSUES = {
  sub: 'よくある課題',
  title: ['システムを追加するほど', '統制は難しくなる'],
  cards: [
    { title: 'SaaSを導入するたびにデータと権限が分散する', link: { label: '一元化について', href: '#unify' } },
    { title: 'AIに業務を任せたいが誤った操作が不安', link: { label: '守りの仕組みについて', href: '#structure' } },
    { title: '今のシステムから移行すると業務が止まる', link: { label: '乗り換えのセットを見る', href: '#pricing' } },
  ],
} as const;

export const TOP_UNIFY = {
  sub: 'SaaSを組み合わせる場合との違い',
  title: '1つの基盤で運用を一元化',
  them: { label: '複数のSaaSを組み合わせる場合', services: ['CMS', '顧客管理', 'フォーム', '会員管理', 'メール配信'], note: 'サービスごとに分かれる', count: '5' },
  us: { label: 'Tunasand', apps: ['コンテンツ', '顧客', 'フォーム', '会員サイト', 'メール'], note: '1つの基盤にまとまる', count: '1' },
  place: { label: 'データ、権限、契約の置き場所', unit: 'か所' },
  shared: [
    { icon: 'db', label: 'データ' },
    { icon: 'key', label: '権限' },
    { icon: 'bill', label: '契約' },
  ],
  rows: [
    { item: 'データ', them: 'サービスごとに分散し、二重の管理が発生', us: '顧客、コンテンツ、取引を1つの基盤で管理', badge: '正確' },
    { item: '権限', them: 'サービスごとに設定と棚卸しが必要', us: '導入先の単位でまとめて設定と棚卸し', badge: '安全' },
    { item: '操作の履歴', them: 'サービスごとに保存の期間と形式が異なる', us: '人とAIの操作をすべて記録し、時点を指定して復元', badge: '安心' },
    { item: '契約と請求', them: 'サービスごとに個別の契約と請求', us: '月額の1つの契約にまとめて請求', badge: '明快' },
  ],
} as const;

export const TOP_GUARD = {
  sub: 'データを守る仕組み',
  title: '防御・検知・封じ込め・復元の多層防御',
  lead: '完全なセキュリティは存在しません。Tunasandは、侵入や誤った操作が起きることを前提に、防御、検知、封じ込め、復元の仕組みを重ねています。',
  nav: { label: '多層防御の図', prev: '前の図', next: '次の図' },
  more: { label: 'セキュリティの詳細を見る', href: '/security' },
  slides: [
    {
      id: 'defense',
      item: '防御',
      title: 'すべての操作を1か所でチェックする',
      points: ['操作のたびに、ロールと同意から権限を判定', '個人情報は保存の時点で暗号化', '外部への送信は、送信先と項目を規則で制限'],
    },
    {
      id: 'detect',
      item: '検知',
      title: '普段と違う操作を見つけて止める',
      points: ['大量の変更と持ち出し、拒否の急増、権限の拡大を検知', 'AIとアプリの書き込みは、検知した時点で一時停止', '管理者にすぐ通知し、記録の確認と変更の取り消しへ案内'],
    },
    {
      id: 'contain',
      item: '封じ込め',
      title: '侵害の影響を1つのプロジェクトに留める',
      points: ['プロジェクトごとにデータと鍵を分離', 'アプリは隔離した環境で動かし、同意した範囲の外に出さない', '1つのプロジェクトが破られても、ほかのプロジェクトに届かない'],
    },
    {
      id: 'restore',
      item: '復元',
      title: '誤った更新も時点を指定して戻せる',
      points: ['人とAIのすべての操作を記録', '記録は、管理者も侵害したアプリも削除できない', '指定した時点の状態に、変更だけを取り消して戻す'],
    },
  ],
  detect: {
    figureTitle: 'AIエージェントの10分ごとの更新の件数が閾値を超え、システムが検知して書き込みを一時停止し、管理者に通知する流れ',
    actor: 'AIエージェント',
    unit: '10分ごとの更新の件数',
    counts: [12, 8, 20, 10, 15, 6, 18, 9, 340],
    times: ['8:40', '10:10'],
    threshold: 100,
    thresholdLabel: '閾値 100件',
    countUnit: '件',
    alert: {
      severity: '緊急',
      time: '10:14',
      title: '大量の変更を検知',
      body: 'AIエージェントが10分間に340件を更新しました。このAIエージェントの書き込みを一時停止しています。',
      status: '一時停止中',
      actions: ['記録を見る', '変更を取り消す', '一時停止を解除'],
    },
  },
  contain: {
    figureTitle: '組織とプロジェクトごとにデータと鍵が分かれ、1つのプロジェクトで侵害が起きても、影響はそのプロジェクトの中に留まる構造',
    hit: '侵害されたアプリ',
    hitNote: '侵害の影響はこのプロジェクトの中だけ',
    appNote: 'アプリはそれぞれ隔離した環境で実行',
    apps: ['アプリA', 'アプリB', 'アプリC'],
    hitApp: 2,
    safe: '影響なし',
    parts: ['データ', '鍵'],
    orgs: [
      { name: '組織A', projects: [{ name: 'Webサイト', hit: true }, { name: '会員サービス', hit: false }] },
      { name: '組織B', projects: [{ name: 'オンラインスクール', hit: false }, { name: '社内ポータル', hit: false }] },
    ],
  },
  figureTitle: '操作する人、AI、アプリのすべての操作が権限のチェックを通り、組織、プロジェクト、環境ごとに分離したデータに届く構造。外部への送信は規則で制限する',
  actorsCaption: '操作する人、AI、アプリ',
  actors: [
    { title: '導入先のメンバー', body: 'ロールの範囲で操作' },
    { title: 'AIエージェント', body: '委任された範囲で操作' },
    { title: 'アプリ', body: '同意した範囲で操作' },
    { title: '会員', body: '本人のデータだけ' },
  ],
  kernel: { title: '権限のチェック', body: 'すべての操作が通り、権限を毎回判定' },
  gates: [
    { title: '権限の判定', body: 'ロールと同意から操作ごとに判定' },
    { title: '個人情報の暗号化', body: '定義に従って保存時に暗号化' },
    { title: '操作の記録', body: '人とAIのすべての操作を記録' },
    { title: '外部への送信の制限', body: '送信先と項目を規則で限定' },
  ],
  dataCaption: 'データ',
  data: { org: '組織', project: 'プロジェクト', envs: ['本番', 'テスト'], readWrite: '読み書き' },
  records: [
    { title: '公開の記事', badge: '全員に公開' },
    { title: '会員向けの講座', badge: '受講できる会員' },
    { title: '顧客の氏名', badge: '個人情報・暗号化', masked: true },
  ],
  external: { title: '外部サービス、AIアシスタント', body: '規則で許可したデータだけを送信' },
  /** 狭い画面で図の代わりに出す層の一覧 */
  layers: [
    { title: '外部', body: '顧客、取引先、外部サービス', chips: ['エンドユーザー', '取引先の担当者', '外部サービス', 'AIアシスタント'], tone: 'out' },
    { title: 'チャネル', body: '導入先と外部の人との接点', chips: ['Webサイト', 'LINE', 'YouTube', 'ニュースレター', 'API', 'MCP'], tone: 'plain' },
    { title: 'アプリ', body: '基盤の上で動く拡張', chips: ['標準アプリ', '業種別アプリ', 'マーケットのアプリ', '自社開発のアプリ', 'AIエージェント'], tone: 'plain' },
    { title: '公開と配信', body: '公開、配信、会員の認証を担う層', chips: ['Webへの公開', '配信のAPI', '会員の認証', '会員限定のコンテンツ'], tone: 'plain' },
    { title: '権限のチェック', body: 'すべての操作が通り、権限を毎回判定', chips: ['権限の判定', '個人情報の暗号化', '外部への送信の制限', '操作の記録', 'アプリの隔離'], tone: 'kernel' },
  ],
  restore: {
    field: 'データの値',
    rewind: '10:13の状態に巻き戻す',
    restored: '復元済み',
    more: 'ほか337件',
    records: [
      { name: 'データA', ok: '120', bad: '0' },
      { name: 'データB', ok: '80', bad: '0' },
      { name: 'データC', ok: '95', bad: '0' },
    ],
    steps: [
      { time: '10:13', title: '通常の状態', body: 'すべての操作を記録', state: 'ok' },
      { time: '10:14', title: '誤った一括更新', body: 'AIエージェントが340件を誤って更新', state: 'bad' },
      { time: '10:16', title: '10:13の状態に復元', body: '340件の変更だけを取り消し', state: 'restored' },
    ],
  },
} as const;

export const TOP_PRODUCT = {
  sub: '事業の運用に必要な機能がそろう',
  title: '製品の構成',
  lead: 'Tunasandには、データの管理、アプリ、AIによる自動化まで、事業の運用に必要な機能がそろっています。',
  tabs: [
    { id: 'data', label: 'データ', cards: [{ title: 'コンテンツ', body: '記事、ページ、ファイルを構造化して管理' }, { title: '顧客', body: '顧客と会社の情報を一元管理' }, { title: 'フォーム', body: '問い合わせと申し込みを受け付け、顧客の情報に自動で紐づけ' }, { title: '計測指標', body: '閲覧、申し込み、売上の指標を集計' }] },
    { id: 'apps', label: 'アプリ', cards: [{ title: '標準アプリ', body: 'コンテンツ、顧客、フォームなど、基本の業務を標準で提供' }, { title: '業種別アプリ', body: '会員サイト、オンラインスクールなど、業種ごとの構成を一括で導入' }, { title: 'マーケット', body: 'パートナーが開発したアプリを追加' }, { title: 'チャネル', body: 'Webサイト、LINE、メール、YouTubeなどへ配信' }] },
    { id: 'ai', label: 'AI・自動化', cards: [{ title: 'AIエージェント', body: '権限の範囲内で、AIが業務を代行' }, { title: 'MCP', body: 'AIアシスタントから、基盤のデータを操作' }, { title: '承認のワークフロー', body: '公開と一括の変更を、承認してから反映' }, { title: 'Webhook', body: '外部サービスへ、イベントを自動で通知' }] },
    { id: 'dev', label: '開発者向け', cards: [{ title: 'API', body: 'すべての機能をAPIで公開' }, { title: 'SDK', body: '型付きのクライアントで、アプリを効率よく開発' }, { title: 'アプリの開発', body: '開発したアプリを、マーケットで配布・販売' }, { title: 'テスト環境', body: '本番と分けて検証し、確かめてから切り替え' }] },
  ] satisfies readonly Readonly<{ id: string; label: string; cards: readonly TitleBody[] }>[],
} as const;

export const TOP_MARKET = {
  sub: 'アプリを追加して事業を拡張',
  title: 'マーケット',
  lead: '標準アプリ、業種別アプリ、パートナーのアプリ、自社で開発したアプリを、同じ基盤の上で組み合わせられます。追加したアプリも、基盤の権限と操作の記録の下で動きます。',
  columns: [
    { title: '標準アプリ', body: 'すべてのプロジェクトに最初から入る', apps: [{ icon: 'doc', title: 'コンテンツ', body: '記事、ページ、ファイルを構造化して管理', badge: '標準で搭載' }, { icon: 'user', title: '顧客', body: '個人と会社の情報を一元管理', badge: '標準で搭載' }, { icon: 'form', title: 'フォーム', body: '問い合わせと申し込みを受け付け', badge: '標準で搭載' }] },
    { title: '業種別アプリ', body: '業種に必要な構成を一括で導入', apps: [{ icon: 'card', title: '会員サイト', body: '有料会員の管理とコンテンツの公開', badge: 'セットで提供' }, { icon: 'cap', title: 'オンラインスクール', body: '講座の販売と受講の管理', badge: 'セットで提供' }, { icon: 'site', title: 'サイトの乗り換え', body: 'レンタルサーバーとWordPressからの乗り換え', badge: 'セットで提供' }] },
    { title: 'パートナーのアプリ', body: '開発パートナーがマーケットで提供', apps: [{ icon: 'cal', title: '業務の拡張', body: '予約、在庫、請求など業務ごとのアプリ', badge: '月額' }, { icon: 'ai', title: 'AIの活用', body: 'AIエージェントによる点検や分析', badge: '従量' }, { icon: 'chat', title: 'チャネルの連携', body: 'LINE、メール、動画への配信', badge: '月額' }] },
    { title: '自社開発のアプリ', body: '自社の業務に合わせてSDKで開発', apps: [{ icon: 'code', title: '業務アプリ', body: '自社だけに配布する専用の画面', badge: '無料で配布' }, { icon: 'plug', title: '外部サービスの連携', body: 'APIとWebhookで既存のシステムと接続', badge: '無料で配布' }] },
  ],
  featuredBadge: '標準で搭載',
  base: { title: 'Tunasandの基盤', body: '権限の判定、操作の記録、個人情報の保護を、すべてのアプリに共通で適用' },
} as const;

export const TOP_PARTNERS = {
  sub: '基盤の上で事業を広げる',
  title: 'パートナーとして参加',
  cards: [
    { audience: '制作会社・代理店向け', title: '導入パートナー', body: '導入先の業務環境をTunasandで構築・運用。紹介した導入先の利用料の20%を、継続して受け取れます。', href: '/partners#referral' },
    { audience: 'アプリの開発会社向け', title: '開発パートナー', body: 'アプリを開発してマーケットで販売。累計の売上1,000万円までは手数料5%です（決済の手数料は別）。', href: '/partners#developer' },
    { audience: 'エンジニア向け', title: '開発者', body: 'API、SDK、MCPで、Tunasandの上にアプリや外部サービスとの連携を開発できます。', href: '/partners#developers' },
  ],
  more: '詳しく見る',
  cta: { label: 'パートナープログラムを見る', href: '/partners' },
} as const;

/** お知らせ（新しい順）。空のときは空の表示 */
export const TOP_NEWS = {
  title: 'お知らせ',
  empty: 'お知らせはまだありません。',
  items: [] as readonly Readonly<{ date: string; kind: string; title: string }>[],
} as const;

export const TOP_JOIN = {
  title: ['アカウントを作成して', 'すぐに利用を開始'],
  body: 'アカウントを作成すると、組織とプロジェクトを作成できます。無料のプランから始められます。',
} as const;
