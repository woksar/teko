import { fileURLToPath } from 'node:url';

import type { OxlintConfig } from 'oxlint';

type RuleMap = NonNullable<OxlintConfig['rules']>;

export const ANTI_SLOP_PLUGIN = 'anti-slop';

export const RAWCODE_LINT_IGNORES: readonly string[] = ['dist/**', 'coverage/**', '*.config.ts'];

export const TYPE_SAFETY_RULES: RuleMap = {
  'typescript/no-explicit-any': 'error',
  'typescript/no-non-null-assertion': 'error',
  'typescript/no-unsafe-assignment': 'error',
  'typescript/no-unsafe-member-access': 'error',
  'typescript/no-unsafe-argument': 'error',
  'typescript/no-unsafe-return': 'error',
  'typescript/no-unsafe-call': 'error',
  'typescript/no-floating-promises': 'error',
  'typescript/no-misused-promises': 'error',
  'typescript/switch-exhaustiveness-check': 'error',
  'typescript/consistent-type-imports': 'error',
  'typescript/strict-boolean-expressions': ['error', { allowString: false, allowNumber: false }],
  'oxc/no-accumulating-spread': 'error',
};

export const ANTI_SLOP_RULES: RuleMap = {
  'anti-slop/no-array-filter-map': 'error',
  'anti-slop/no-reduce-accumulator-copy': 'error',
  'anti-slop/no-chained-type-assertions': 'error',
  'anti-slop/no-conditional-empty-object-spread': 'error',
  'anti-slop/no-known-value-widening': 'error',
  'anti-slop/no-module-mocking': 'error',
  'anti-slop/no-object-parameters': 'error',
  'anti-slop/no-reflect-apply': 'error',
  'anti-slop/no-reflect-get': 'error',
  'anti-slop/no-runtime-typeof': ['error', { allowInTypeGuards: true }],
  'anti-slop/no-shape-in-symbol-names': 'error',
  'anti-slop/no-unknown-parameters': 'error',
  'anti-slop/no-unknown-returns': 'error',
  'anti-slop/no-unknown-type-aliases': 'error',
  'anti-slop/no-unsafe-dictionary-type': 'error',
  'anti-slop/no-widen-then-assert': 'error',
  'anti-slop/require-readable-spacing': 'error',
  'anti-slop/require-safety-comment-for-type-assertion': 'error',
};

export function createOxlintPreset(antiSlopSpecifier: string): OxlintConfig {
  return {
    jsPlugins: [{ name: ANTI_SLOP_PLUGIN, specifier: antiSlopSpecifier }],
    ignorePatterns: [...RAWCODE_LINT_IGNORES],
    rules: { ...TYPE_SAFETY_RULES, ...ANTI_SLOP_RULES },
  };
}

const preset: OxlintConfig = createOxlintPreset(
  fileURLToPath(new URL('./anti-slop.js', import.meta.url)),
);

export default preset;
