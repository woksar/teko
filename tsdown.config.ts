import { defineConfig } from 'tsdown';

const shared = {
  format: 'esm',
  platform: 'node',
  target: 'node22',
  sourcemap: true,
  fixedExtension: false,
  clean: false,
} as const;

export default defineConfig([
  {
    ...shared,
    entry: { oxlint: 'src/oxlint.ts', oxfmt: 'src/oxfmt.ts' },
    dts: true,
  },
  {
    ...shared,
    entry: { 'anti-slop': 'src/anti-slop/index.ts' },
    tsconfig: 'tsconfig.anti-slop.json',
    dts: false,
  },
]);
