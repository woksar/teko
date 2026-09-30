import preset from './src/oxfmt.ts';

export default {
  ...preset,
  ignorePatterns: [...(preset.ignorePatterns ?? []), 'src/anti-slop/**', 'test-fixtures/**'],
};
