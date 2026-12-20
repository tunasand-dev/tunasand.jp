import { loadDefaultJapaneseParser } from 'budoux';

/* 日本語の折り返し: 文節の境目に <wbr> を入れ、CSS の word-break: keep-all で境目でだけ折り返す
   スタイル: styles/base.css の .doc
   理由: 幅の調整だけでは、単語の途中で折れる（CSS の auto-phrase は対応のブラウザが限られる）
   計算: ビルドのときに BudouX で（ブラウザに JS を送らない） */

const parser = loadDefaultJapaneseParser();

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 文節の境目に <wbr> を挟んだ HTML（文字は HTML のエスケープ済み） */
export const phrasesHtml = (text: string): string => parser.parse(text).map(escapeHtml).join('<wbr>');
