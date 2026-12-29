/* 資料請求の受付: 宣言（AGENCY_REQUEST_FORM）で検査し、接続元ごとの回数の制限の後に、コーポレートのフォームの受付へ中継する
   ボット対策のトークンの検証と回答の保存は Tunasand が行う。入力の値（個人情報）はログに出さない
   開発サーバーは、操作（scripts/dev-operations.ts）が受付と制限を代行する（Tunasand へ送らない） */
import { err, ok } from '@ryusenkei/core';
import type { RateLimiter } from '@ryusenkei/web/form/server';
import { formSubmissionHandler } from '@tunasand/sdk/site/forms';
import { tokenBuckets } from '@tunasand/sdk/site/resources';
import type { APIRoute } from 'astro';
import { AGENCY_REQUEST, AGENCY_REQUEST_FORM } from '../../agency.ts';

export const prerender = false;

const bucketLimiter: RateLimiter<'rate_limited'> = {
  async limit() {
    const { key, refillPerSec, burst } = AGENCY_REQUEST.rateLimit;
    const taken = await tokenBuckets().take(key, { perSecond: refillPerSec, burst }, 0, { scope: 'client' });
    return taken.state === 'allowed' ? ok() : err('rate_limited');
  },
};

const handler = formSubmissionHandler(AGENCY_REQUEST.collection, { forms: { [AGENCY_REQUEST.collection]: AGENCY_REQUEST_FORM }, rateLimiter: bucketLimiter });

export const POST: APIRoute = ({ request }) => handler(request);
