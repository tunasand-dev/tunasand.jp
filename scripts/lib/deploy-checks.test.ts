import { describe, expect, it } from 'vitest';
import { postDeployChecks, SITE_ORIGIN } from './deploy-checks.ts';

describe('postDeployChecks', () => {
  it('確かめる URL は本番のオリジンか www で、www の転送の先は apex（クエリを保持）であること', () => {
    const checks = postDeployChecks();
    expect(checks.every((c) => c.url.startsWith(SITE_ORIGIN) || c.url.startsWith('https://www.tunasand.jp/'))).toBe(true);
    expect(checks).toContainEqual({ url: 'https://www.tunasand.jp/pricing/?from=deploy', status: 301, location: 'https://tunasand.jp/pricing?from=deploy' });
  });

  it('転送の確認は location を指定する（転送をたどらない）こと', () => {
    for (const check of postDeployChecks().filter((c) => c.status !== undefined)) expect(check.location).toBeDefined();
  });
});
