import { defineConfig } from 'oxlint';

import preset from '../../dist/oxlint.js';

export default defineConfig({ extends: [preset] });
