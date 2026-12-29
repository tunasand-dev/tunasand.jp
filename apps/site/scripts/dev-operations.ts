import type { CodeOperations } from '@tunasand/sdk/app/code';
import { fixtureDelivery } from '@tunasand/sdk/site/dev';

/* 手元の開発サーバーの操作（astro.config の tunasand の operations、ビルドには入らない）
   配信 delivery: fixtures/delivery の記録の再生（フォームの宣言。ボット対策の鍵は Turnstile のテスト用で、常に成功）
   - 受付の送信（POST）は送らずに受け付けの201
   トークンバケット: 常に許可 */

const failed = (code: string) => Object.assign(new Error(code), { name: 'OperationError', code });

/** 配信の操作の入力（@tunasand/sdk/delivery の hostedDelivery が送る値） */
type DeliveryInput = Readonly<{ method: string; path: string; headers: readonly (readonly [string, string])[]; body: string | null }>;

const recorded = fixtureDelivery(new URL('../fixtures/delivery/', import.meta.url));

export function devOperations(): CodeOperations {
  return {
    call: async (name) => {
      if (name === 'site.buckets.take') return { state: 'allowed' };
      throw failed('unknown_operation');
    },
    open: async (name, input) => {
      if (name !== 'delivery') throw failed('unknown_operation');
      const { method, path, headers, body } = input as DeliveryInput;
      if (method === 'POST') return Response.json({ ok: true, id: 'dev' }, { status: 201 });
      return recorded(path, { method, headers: [...headers] as [string, string][], ...(body !== null && { body }) });
    },
    fetch: async () => {
      throw failed('denied');
    },
    log: async (level, message) => {
      console.error(`[${level}] ${message}`);
    },
  };
}
