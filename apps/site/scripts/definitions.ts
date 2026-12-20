// Tunasand の公開の定義を SDK のパッケージからサイトへ写す（@tunasand/sdk の更新の後に実行し、生成物はコミット）
//   実行: pnpm --filter @tunasand.jp/site definitions
//   イベントの JSON Schema → public/schemas/events/、連携のアプリの一覧 → src/integrations.json
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENT_SCHEMA_DIR, INTEGRATIONS_FILE, sdkDefinitions } from './lib/definitions.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const definitions = sdkDefinitions();
if (!definitions) {
  console.error('sdk_definitions_missing: この @tunasand/sdk のバージョンは公開の定義（definitions/）を持たない');
  process.exit(1);
}
const dir = join(ROOT, EVENT_SCHEMA_DIR);
mkdirSync(dir, { recursive: true });
for (const name of readdirSync(dir)) if (!Object.hasOwn(definitions.events, name)) rmSync(join(dir, name));
for (const [name, text] of Object.entries(definitions.events)) writeFileSync(join(dir, name), text);
writeFileSync(join(ROOT, INTEGRATIONS_FILE), definitions.integrations);
console.log(`definitions: ${Object.keys(definitions.events).length} event schemas, ${INTEGRATIONS_FILE}`);
