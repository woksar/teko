import { spawnSync } from 'node:child_process';

const FIXTURE_DIR = 'test-fixtures/preset';

const EXPECTED_RULES = [
  'anti-slop(require-readable-spacing)',
  'typescript(strict-boolean-expressions)',
] as const;

const result = spawnSync(
  'node_modules/.bin/oxlint',
  ['--type-aware', '-c', `${FIXTURE_DIR}/oxlint.config.ts`, `${FIXTURE_DIR}/violations.ts`],
  { encoding: 'utf8' },
);

const output = `${result.stdout}${result.stderr}`;

const missing = EXPECTED_RULES.filter((rule) => !output.includes(rule));

console.log(output);

console.log(
  missing.length === 0
    ? 'The built preset loads the plugin and reports every expected rule.'
    : `The built preset did not report: ${missing.join(', ')}.`,
);

process.exitCode = missing.length === 0 ? 0 : 1;
