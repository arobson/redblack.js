import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      exclude: ['dist', 'node_modules', '**/*.config.*', 'test', 'src/leaf.js', 'src/index.js', 'spec']
    }
  }
});
