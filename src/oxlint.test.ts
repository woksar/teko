import { describe, expect, it } from 'vitest';

import preset, { ANTI_SLOP_PLUGIN, createOxlintPreset } from './oxlint.js';

describe('oxlint preset', () => {
  it('loads the anti-slop plugin from the given specifier', () => {
    const config = createOxlintPreset('./plugin.js');

    expect(config.jsPlugins).toEqual([{ name: ANTI_SLOP_PLUGIN, specifier: './plugin.js' }]);
  });

  it('points the published preset at the bundled plugin next to it', () => {
    const [plugin] = preset.jsPlugins ?? [];

    expect(plugin).toMatchObject({ name: ANTI_SLOP_PLUGIN });
    expect(JSON.stringify(plugin)).toMatch(/anti-slop\.js"/);
  });

  it('forbids implicit number and string checks', () => {
    expect(preset.rules?.['typescript/strict-boolean-expressions']).toEqual([
      'error',
      { allowString: false, allowNumber: false },
    ]);
  });

  it('requires blank lines around multi-line declarations and before conditions', () => {
    expect(preset.rules?.['anti-slop/require-readable-spacing']).toBe('error');
  });
});
