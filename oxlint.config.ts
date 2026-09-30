import { fileURLToPath } from 'node:url';

import { defineConfig } from 'oxlint';

import { createOxlintPreset } from './src/oxlint.ts';

const antiSlopSource = fileURLToPath(new URL('./src/anti-slop/index.ts', import.meta.url));

export default defineConfig({
  extends: [createOxlintPreset(antiSlopSource)],
  ignorePatterns: ['src/anti-slop/**', 'test-fixtures/**'],
});
