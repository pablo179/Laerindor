# Laerindor — TODO

## Fixes

- [ ] Remove the backtick typo in `About.md` tools list (`eslint\`` → `ESLint`) — already fixed in translation
- [ ] `scripts/enforce-yarn.cjs` has a broken `process.stderr.write` call — `process,` is a comma instead of `.` causing a syntax error on non-yarn installs

## Improvements

- [ ] Add a root `README.md` with a quick-start guide: how to clone, install, run dev, build, commit
- [ ] Consolidate `type-check` and `check-types` scripts — both run `turbo run check-types`; pick one name and remove the other
- [ ] Add `"cz-conventional-changelog"` to `devDependencies` explicitly — it is installed transitively but should be declared
- [ ] Wire `prebuild` to also run `check-types`, not just `lint`, so type errors never reach the build step

## Missing Oath Items

- [ ] **Husky** — listed as a tool but not installed or configured; set up pre-commit hook (lint + type-check) and commit-msg hook (commitlint) to enforce conventional commits
- [ ] **commitlint** — install `@commitlint/cli` and `@commitlint/config-conventional`; add `commitlint.config.ts` so the commit-msg hook validates messages from `yarn commit`
- [ ] **Jest** — listed as a tool but not configured at the root level; define a shared jest base config in `packages/` for Treasury and Braniel to extend
- [ ] **Storybook** — listed as a tool but no Storybook setup exists anywhere in the monorepo yet; needs to be bootstrapped inside Treasury

## Verdict Items (monorepo-level)

- [ ] **All pieces connected** — verify cross-package imports work end-to-end: an app consuming `@laerindor/treasury` which uses `@laerindor/sigils` tokens
- [ ] **Initial deploy** — decide and document the deploy target (Vercel, Netlify, self-hosted); wire up a deploy script or GitHub Action
- [ ] **Solid workflow** — define the full development loop: `yarn dev` → change → `yarn commit` → PR → CI passes → merge; document it in `README.md`
- [ ] **GitHub Actions CI** — create `.github/workflows/ci.yml` running lint, type-check, build, and test on every PR across all packages via `turbo`

## Packages status

| Package | Setup | Build | Tests | Storybook | Verdict |
|---|---|---|---|---|---|
| sigils | ✓ | ✓ | ✗ | ✗ | In progress |
| treasury | ✓ | ✓ | ✗ | ✗ | Empty |
| braniel | ✗ | ✗ | ✗ | — | Plan only |
| eslint-config | ✓ | — | — | — | ✓ |
| typescript-config | ✓ | — | — | — | ✓ |