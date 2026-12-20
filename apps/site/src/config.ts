/* 公式サイトの設定: 製品名・URL・運営者・お問い合わせ先・console のアカウントの作成の URL（値はここだけ）
   運営者の名称・所在地・代表者: 公開せず、請求があれば知らせる（電脳スライムのサイトの方針と同じ） */

/** 製品名・分類（ヘッダー・タイトル・説明文） */
export const PRODUCT = {
  name: 'Tunasand',
  category: 'Composable DXP',
} as const;

/** 公式サイトの URL（canonical・OG・sitemap） */
export const SITE_URL = 'https://tunasand.jp';

/** 運営者（プライバシーポリシーの個人情報取扱事業者・フッター） */
export const OPERATOR = {
  name: 'RYUSENKEI',
  url: 'https://ryusenkei.co.jp/',
  legalName: 'ご請求があれば、遅滞なくお知らせします',
  address: 'ご請求があれば、遅滞なくお知らせします',
  representative: 'ご請求があれば、遅滞なくお知らせします',
} as const;

/** console のログインの URL（アカウントの作成の導線。初めてログインするとアカウントを作成する） */
export const CONSOLE_LOGIN_URL = 'https://console.tunasand.jp/login';

/** お問い合わせの先（フッター・プライバシーポリシーの窓口） */
export const CONTACT = {
  email: 'hi@ryusenkei.co.jp',
} as const;
