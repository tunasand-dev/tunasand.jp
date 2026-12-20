import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from '../../src/config.ts';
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

describe('サイトのイベントの JSON Schema', () => {
  it('一覧（index.json）はほかのファイルの全部を、そのファイルの URL で載せること', () => {
    const files = readdirSync(join(ROOT, EVENT_SCHEMA_DIR)).filter((n) => n !== 'index.json').sort();
    const listed = (JSON.parse(read(`${EVENT_SCHEMA_DIR}/index.json`)) as { events: { type: string; dataschema: string }[] }).events;
    expect(listed.map((e) => `${e.type}.json`).sort()).toEqual(files);
    for (const e of listed) expect(e.dataschema).toBe(`${SITE_URL}/schemas/events/${e.type}.json`);
  });

  it('各ファイルの $id と title は、置き場所の URL と種類の名前であること', () => {
    for (const name of readdirSync(join(ROOT, EVENT_SCHEMA_DIR)).filter((n) => n !== 'index.json')) {
      const schema = JSON.parse(read(`${EVENT_SCHEMA_DIR}/${name}`)) as { $id: string; title: string };
      expect([schema.$id, schema.title], name).toEqual([`${SITE_URL}/schemas/events/${name}`, name.replace(/\.json$/, '')]);
    }
  });
});
