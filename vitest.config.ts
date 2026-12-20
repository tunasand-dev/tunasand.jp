import { TEST_EXCLUDE } from '@ryusenkei/conventions';
import { configDefaults, defineConfig } from 'vitest/config';

// テストの設定
// - TEST_EXCLUDE: エージェントの作業用の worktree（.claude/**）を収集から除外
export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, ...TEST_EXCLUDE],
  },
});
