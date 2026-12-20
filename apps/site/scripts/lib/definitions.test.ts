import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { EVENT_SCHEMA_DIR, INTEGRATIONS_FILE, sdkDefinitions } from './definitions.ts';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const definitions = sdkDefinitions();
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8').replace(/\r\n/g, '\n');

describe.skipIf(definitions === null)('Tunasand の公開の定義', () => {
  it('サイトのイベントの JSON Schema と連携の一覧は SDK の定義と同じであること（違えば pnpm --filter @tunasand.jp/site definitions）', () => {
    const files = readdirSync(join(ROOT, EVENT_SCHEMA_DIR)).sort();
    expect(files).toEqual(Object.keys(definitions!.events).sort());
    for (const name of files) expect(read(`${EVENT_SCHEMA_DIR}/${name}`), name).toBe(definitions!.events[name]);
    expect(read(INTEGRATIONS_FILE)).toBe(definitions!.integrations);
  });
});
