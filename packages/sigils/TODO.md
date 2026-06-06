# Sigils — TODO

## Improvements

- [ ] Expand color palettes — add shade/tint scales per color (e.g. `primary-100` through `primary-900`) instead of single flat values
- [ ] Add more font weights and styles (light, medium, semibold) to `fonts.json` and verify all font faces have correct weight metadata
- [ ] Add typography tokens to `fonts.json` — letter-spacing, line-height, font-size scales
- [ ] Namespace CSS custom properties with theme prefix (e.g. `--sigils-history-color-primary`) to avoid collisions when multiple themes are loaded
- [ ] Add JSON output format to both generators (`generate-color-palettes.mjs`, `generate-fonts.mjs`) — required by The Oaths
- [ ] Fill `src/commons/history.css` and `src/commons/project.css` with shared base styles or remove the imports if not needed

## Missing Oath Items

- [ ] **Spacing tokens** — create `src/spacing/spacing.json`, generator script, and wire into `run-codegen.mjs`
- [ ] **Size tokens** — create `src/sizes/sizes.json` and generator
- [ ] **Border tokens** — create `src/borders/borders.json` and generator
- [ ] **Shadow tokens** — create `src/shadows/shadows.json` and generator
- [ ] **Transition tokens** — create `src/transitions/transitions.json` and generator
- [ ] **Storybook** — set up Storybook inside the package and add stories for all token categories
- [ ] **Versioning** — integrate `changesets` or `semantic-release` for version bumping within the monorepo
- [ ] **Style Dictionary** — evaluate replacing custom generators with Style Dictionary for standardized multi-format output
- [ ] **Tokens Studio** — evaluate Tokens Studio for Figma integration and token sync workflow
