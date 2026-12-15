# AGENTS.md: Bawaba

You are building an interface with the Bawaba design system (Tunisian public services).

1. Read `DESIGN.md` whole before writing anything. It is the source of truth.
2. Load, in order: `tokens/tokens.css`, `components/bawaba.css`, React 18 + ReactDOM 18 (UMD), `components/bawaba.js`, and optionally `components/bawaba-mount.js`.
3. Mount the real components from `window.Bawaba` (or `<div data-bw="Name" data-props='{…}'>`). Never re-create a component that exists. Props: `components/bawaba.d.ts`. Guidelines: `docs/components.md`.
4. Arabic first: `<html lang="ar" dir="rtl">`. Bidi, dates and digits: `docs/language.md`. Wording, glossary and error messages: `docs/content.md`.
5. Colours, spacing and radii only through token variables (`var(--azreg)`, `var(--space-4)`); text only through the type classes (`.heading-1`, `.body`).
6. Every page: `OfficialBanner` → `Letterhead` → `Breadcrumb` → title → content → `Footer`. Patterns for home, form and answer pages: DESIGN.md §8.
7. The `OfficialBanner` is for real Tunisian public bodies only. For demos, put a visible "Concept, not an official site" line above it.
8. Before handing over, check DESIGN.md §10 (accessibility) and §11 (do and don't).
