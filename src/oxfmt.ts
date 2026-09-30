import type { OxfmtConfig } from 'oxfmt';

export const RAWCODE_FORMAT_IGNORES: readonly string[] = [
  'dist/**',
  'coverage/**',
  'CHANGELOG.md',
  '.claude/**',
];

const preset: OxfmtConfig = {
  printWidth: 100,
  singleQuote: true,
  semi: true,
  trailingComma: 'all',
  ignorePatterns: [...RAWCODE_FORMAT_IGNORES],
};

export default preset;
