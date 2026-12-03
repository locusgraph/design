# Design notes

Research and decisions behind the motion, hover, state and Reading theme work in `apps/design`. PDFs of each note are in `pdf/`.

- `UI-UX-AUDIT.md`: the audit of the docs site and its components, with what was fixed.
- `EMIL-DESIGN-LEARNINGS.md`: layout, type, colour and motion measured from Emil Kowalski's sites, and how each was applied.
- `READING-MODE.md`: the Reading theme, a Kindle-style third theme, and its calm motion.

The notes were written against a standalone copy of the docs site, so they name its files. In this repo the same code lives here:

| In the notes | In this repo |
| --- | --- |
| `src/locus-overrides.css` | `apps/design/src/styles/foundation/` |
| `src/emil-theme.css` | `apps/design/src/styles/surfaces/` |
| `src/hover.css` | `apps/design/src/styles/hover/` |
| `src/children.css` | `apps/design/src/styles/children/` |
| `src/states.css` | `apps/design/src/styles/states/` |
| `src/reading.css` | `apps/design/src/styles/reading/` |
| `src/index.css` (prose, theme switch, toggle) | `apps/design/src/styles/docs/` |
| `src/theme.ts` | `apps/design/src/shell/theme/` |
| `src/ThemeToggle.tsx`, `src/SearchPill.tsx`, `src/MorphSearch.tsx` | `apps/design/src/shell/nav/header/` |
| `src/feedback.tsx` | `apps/design/src/shell/feedback/` |
| `src/shortcuts.ts` | `apps/design/src/shell/shortcuts/` |
