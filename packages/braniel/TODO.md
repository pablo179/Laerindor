# Braniel — TODO

## Setup (nothing exists yet)

- [ ] Initialize `package.json` — name `@laerindor/braniel`, `private: true`, correct `main`/`types`/`exports` pointing to `dist/`
- [ ] Add `tsconfig.json` extending `@repo/typescript-config/base.json` with `rootDir: src`, `outDir: dist`, strict mode
- [ ] Add `eslint.config.mjs` extending `@repo/eslint-config/base`
- [ ] Add `.prettierrc.json` matching the monorepo config
- [ ] Create `src/index.ts` as the public barrel export
- [ ] Add scripts to `package.json`: `build`, `dev`, `check-types`, `test`, `test:watch`, `test:coverage`, `lint`, `lint:fix`, `format`, `format:check`, `clean`
- [ ] Install devDependencies: `jest`, `@types/jest`, `ts-jest`, `typescript`, `eslint`, `@repo/eslint-config`, `@repo/typescript-config`
- [ ] Add Jest config (`jest.config.ts` or in `package.json`) wired to `ts-jest`
- [ ] Register package in monorepo workspaces (verify `packages/*` glob covers `packages/braniel`)

## Modules to build (The Verdict)

### Math
- [ ] `src/math/clamp.ts` — clamp a number between min and max
- [ ] `src/math/lerp.ts` — linear interpolation
- [ ] `src/math/round.ts` — round to N decimal places
- [ ] `src/math/percentage.ts` — value-to-percentage and back

### Strings
- [ ] `src/strings/capitalize.ts` — capitalize first letter
- [ ] `src/strings/truncate.ts` — truncate with ellipsis at N chars
- [ ] `src/strings/slugify.ts` — convert string to URL-safe slug
- [ ] `src/strings/camelToKebab.ts` / `kebabToCamel.ts` — case conversion

### Transformations
- [ ] `src/transforms/pick.ts` — pick specific keys from an object
- [ ] `src/transforms/omit.ts` — omit specific keys from an object
- [ ] `src/transforms/groupBy.ts` — group array items by a key
- [ ] `src/transforms/deepMerge.ts` — deep merge two objects

### Validations
- [ ] `src/validations/isEmail.ts` — email format check
- [ ] `src/validations/isUrl.ts` — URL format check
- [ ] `src/validations/isEmpty.ts` — covers null, undefined, empty string/array/object
- [ ] `src/validations/isNumeric.ts` — string or value is a valid number

## Oath requirements per function

Every function must ship with:
- Strict TypeScript types (no `any`, no implicit returns)
- Unit tests covering happy path, edge cases, and type boundaries
- No external runtime dependencies — only `devDependencies` for tooling

## Future

- [ ] Add TSDoc comments to every exported function for IDE hover docs
- [ ] Evaluate publishing to a private registry or npm when the monorepo goes public
- [ ] Add a `CHANGELOG.md` and integrate `changesets` for versioning
