// 層の依存の向きの検査（規則 = `scripts/lib/deps-rules.ts`）
//   node scripts/deps.ts
import { runDepsCheck } from '@ryusenkei/conventions';
import { EXCEPTIONS, RULES } from './lib/deps-rules.ts';

runDepsCheck({ rules: RULES, exceptions: EXCEPTIONS, rulesFile: 'scripts/lib/deps-rules.ts' });
