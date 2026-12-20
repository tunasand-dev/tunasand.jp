import { runAffectedCheck } from '@ryusenkei/conventions';

// push の前の検査: 変更の影響の範囲の型検査とテスト + このリポ固有の速い検査（全体は `pnpm check --all`）
const results = await runAffectedCheck({
  steps: () => [
    { name: 'prose-lint', command: 'pnpm', args: ['exec', 'prose-lint'] },
    { name: 'conventions', command: 'pnpm', args: ['exec', 'ryusenkei-conventions', 'check'] },
    { name: 'deps', command: 'node', args: ['scripts/deps.ts'] },
  ],
});
process.exitCode = results.every((r) => r.ok) ? 0 : 1;
