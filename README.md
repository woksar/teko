<p align="center">
  <img src="assets/logo.png" alt="Teko, by Rawcode Brothers" width="480">
</p>

# @rawcodebrothers/teko

_Tekó_ means "way of being, norm" in Tupi-Guarani. Teko holds the standards that every Rawcode Brothers repository shares: the lint rules, the format, the TypeScript options, and the pre-commit hook. A repository extends Teko instead of copying config files, and Dependabot brings each new rule to every repository as a pull request.

| Entry                                         | For                                             |
| --------------------------------------------- | ----------------------------------------------- |
| `@rawcodebrothers/teko/oxlint`                | The lint preset for `oxlint.config.ts`          |
| `@rawcodebrothers/teko/oxfmt`                 | The format preset for `oxfmt.config.ts`         |
| `@rawcodebrothers/teko/tsconfig/library.json` | Published packages, with `isolatedDeclarations` |
| `@rawcodebrothers/teko/tsconfig/service.json` | Bun services                                    |
| `@rawcodebrothers/teko/lefthook.yml`          | The pre-commit hook                             |

## Install

The package is private. It lives in GitHub Packages. The `.npmrc` of the repository needs:

```ini
@rawcodebrothers:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
save-exact=true
```

```sh
bun add --dev --exact @rawcodebrothers/teko oxlint oxlint-tsgolint oxfmt lefthook
```

`oxlint`, `oxlint-tsgolint`, and `oxfmt` are peer dependencies. If `bun add` puts them under `peerDependencies` with an exact version, move them back to `devDependencies`.

## Set up a repository

`oxlint.config.ts`:

```ts
import teko from '@rawcodebrothers/teko/oxlint';
import { defineConfig } from 'oxlint';

export default defineConfig({ extends: [teko] });
```

`oxfmt.config.ts`:

```ts
import teko from '@rawcodebrothers/teko/oxfmt';

export default {
  ...teko,
  ignorePatterns: [...(teko.ignorePatterns ?? []), 'src/shared/infra/database/schema.ts'],
};
```

`tsconfig.json`, for a published package:

```json
{
  "extends": "@rawcodebrothers/teko/tsconfig/library.json",
  "include": ["src"]
}
```

For a Bun service, extend `tsconfig/service.json` and add the `paths` of the repository.

`lefthook.yml`:

```yaml
extends:
  - node_modules/@rawcodebrothers/teko/presets/lefthook.yml
```

`package.json` scripts:

```json
"lint": "oxlint --type-aware --disable-nested-config",
"format": "oxfmt",
"format:check": "oxfmt --check"
```

## The rules

**Type safety.** No `any`, no non-null assertions, no unsafe assignment, member access, argument, return, or call, no floating promises, exhaustive `switch`, type-only imports, and no accumulating spread.

**No implicit conditions.** `strict-boolean-expressions` rejects a number or a string as a condition. Write `items.length > 0`, not `items.length`. An object may still be tested for presence.

**Anti-slop.** The plugin from [dmmulroy/anti-slop](https://github.com/dmmulroy/anti-slop) rejects low-evidence patterns: `unknown` or `object` parameters and returns, unsafe dictionaries, widening a known value, chained assertions, `Reflect.get` and `Reflect.apply`, module mocking in tests, and `typeof` outside type guards.

**Readable spacing.** `require-readable-spacing` asks for a blank line:

- between top-level statements,
- around a declaration that spans several lines,
- before `if`, `return`, `switch`, `try`, and loops,
- after a block.

`oxlint --fix` adds the blank lines.

**Type assertions.** Every `as` needs a comment that starts with `SAFETY:` and says why the assertion holds. `as const` needs none. This is the one kind of comment the code requires.

Root `*.config.ts` files are left out of lint: they sit outside the library `tsconfig`, so type-aware rules cannot read them.

## The vendored plugin

`src/anti-slop` is a copy of the upstream plugin at the commit in `src/anti-slop/UPSTREAM.md`. The upstream is not published on npm, and a published fork would be an unknown dependency in the lint chain of every repository. A weekly workflow opens an issue when the upstream has new commits. The copy keeps the upstream MIT license.

## Development

```sh
direnv allow
bun install
bun run format:check && bun run lint && bun run typecheck && bun run test && bun run test:anti-slop
bun run build && bun run check:preset && bun run check:package && bun run knip
```

`check:preset` runs `oxlint` with the built preset on files with known violations and expects each rule to report.

## Release

Add a changeset with `bun run changeset`. On a `chore/release-*` branch, run `bunx changeset version`, merge, and push a tag `vX.Y.Z` that matches `package.json`.
