import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** サイトの置き場所（サイトのルートからのパス）。JSON Schema の URL は https://tunasand.jp/schemas/events/<名前>.json */
export const EVENT_SCHEMA_DIR = 'public/schemas/events';
export const INTEGRATIONS_FILE = 'src/integrations.json';

/** Tunasand の公開の定義（SDK の入口 `@tunasand/sdk/definitions/*`）: イベントの data の JSON Schema と、連携のアプリの一覧
    入口を持たない SDK のバージョンは null */
export function sdkDefinitions(): Readonly<{ events: Readonly<Record<string, string>>; integrations: string }> | null {
  let integrations: string;
  try {
    integrations = fileURLToPath(import.meta.resolve('@tunasand/sdk/definitions/integrations.json'));
  } catch {
    return null;
  }
  const events = join(dirname(integrations), 'events');
  return {
    events: Object.fromEntries(readdirSync(events).filter((n) => n.endsWith('.json')).map((n) => [n, readFileSync(join(events, n), 'utf8')])),
    integrations: readFileSync(integrations, 'utf8'),
  };
}
