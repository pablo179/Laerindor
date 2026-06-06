# Treasury — TODO

## Fixes

- [ ] `src/index.tsx` is an empty export — add real component exports as components are created
- [ ] `format` script is missing the target path: `"prettier --write"` → `"prettier --write ."`

## Improvements

- [ ] Add a `test` script, `test:watch`, and `test:coverage` to `package.json` once Jest + RTL are set up
- [ ] Add `storybook` and `build-storybook` scripts to `package.json` once Storybook is configured
- [ ] Set up a component folder convention (e.g. `src/components/Button/Button.tsx`, `Button.stories.tsx`, `Button.test.tsx`) before building the first component
- [ ] Define a checklist/template per component: props interface, accessibility attributes, variations, story, and RTL test — so every component ships complete
- [ ] Integrate `@laerindor/sigils` as a dependency to consume design tokens (colors, fonts) instead of hardcoding values

## Missing Oath Items

- [ ] **PandaCSS** — install and configure PandaCSS; define the style system wired to Sigils tokens
- [ ] **Storybook** — install and configure Storybook for React; add a story per component as they are built
- [ ] **Jest + RTL** — install `jest`, `@testing-library/react`, `@testing-library/user-event`; configure for the monorepo; write at least one test per component
- [ ] **10 basic components** — none exist yet; suggested starting set:
  - [ ] Button
  - [ ] Input
  - [ ] Checkbox
  - [ ] Radio
  - [ ] Select
  - [ ] Modal / Dialog
  - [ ] Tooltip
  - [ ] Badge
  - [ ] Avatar
  - [ ] Card
- [ ] **Accessibility audit** — for each component, document ARIA roles, keyboard navigation, and focus management
- [ ] **Versioning** — integrate `changesets` for version bumping; wire into GitHub Actions for automated releases
- [ ] **CI/CD** — create a GitHub Actions workflow for lint, type-check, test, and build on every PR
- [ ] **Monorepo consumption test** — verify Treasury is correctly importable from `apps/rivendell` or another app in the repo