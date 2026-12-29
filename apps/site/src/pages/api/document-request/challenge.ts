/* 資料請求のフォームのボット対策のウィジェット: フォームの定義の bot_challenge を実行のときに返す
   定義にウィジェットがなければ null、取得の失敗は502（ページは「利用できない」の文言を表示） */
import { BOT_CHALLENGE_WIDGETS, createFormsClient } from '@tunasand/sdk/site/forms';
import type { APIRoute } from 'astro';
import { AGENCY_REQUEST } from '../../../agency.ts';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const { bot_challenge } = await createFormsClient().definition(AGENCY_REQUEST.collection);
    return Response.json(
      bot_challenge && { siteKey: bot_challenge.site_key, tokenField: bot_challenge.token_field, script: BOT_CHALLENGE_WIDGETS[bot_challenge.provider].script },
    );
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
};
