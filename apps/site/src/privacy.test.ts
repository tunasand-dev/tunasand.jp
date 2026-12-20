import { privacyPolicy } from '@ryusenkei/web/legal';
import { describe, expect, it } from 'vitest';
import { integrationPath } from './integrations.ts';
import { PRIVACY_DECLARATION } from './privacy.ts';

/* プライバシーポリシーの Google のユーザーデータの条（連携サービスの宣言から組み立てる） */

describe('プライバシーポリシー', () => {
  const doc = privacyPolicy(PRIVACY_DECLARATION);
  const google = doc.articles.find((a) => a.title === 'Google のユーザーデータの取扱い');

  it('Google のユーザーデータの条を、第三者提供の条の直前に出す', () => {
    const titles = doc.articles.map((a) => a.title);
    expect(google).toBeDefined();
    expect(titles.indexOf('個人情報等の第三者提供') - titles.indexOf(google!.title)).toBe(1);
  });

  it('Google のユーザーデータの条は、連携の説明のページと Limited Use の方針へリンクする', () => {
    const urls = [...(google?.paragraphs ?? []), ...(google?.after ?? [])].flatMap((p) => (typeof p === 'string' ? [] : p.flatMap((part) => (typeof part !== 'string' && 'url' in part ? [part.url] : []))));
    expect(urls).toContain(`https://tunasand.jp${integrationPath('google')}`);
    expect(urls).toContain('https://developers.google.com/terms/api-services-user-data-policy');
  });
});
