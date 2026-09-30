import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

const RULES_DIR = 'src/anti-slop/rules';

const TEST_SUFFIX = '.test.ts';

const CLI_TEST_SUFFIX = '-cli.test.ts';

const testFiles = readdirSync(RULES_DIR).filter(
  (file) => file.endsWith(TEST_SUFFIX) && !file.endsWith(CLI_TEST_SUFFIX),
);

const failed = testFiles.filter(
  (file) =>
    spawnSync(process.execPath, [`${RULES_DIR}/${file}`], { stdio: 'inherit' }).status !== 0,
);

console.log(`${testFiles.length - failed.length} of ${testFiles.length} rule test files passed.`);

process.exitCode = failed.length === 0 ? 0 : 1;
