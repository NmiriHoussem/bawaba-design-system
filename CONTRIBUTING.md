# Contributing to Bawaba

Thank you for helping Tunisian public services speak with one clear voice.

- **Arabic first.** Every component must work in `dir="rtl"` and `dir="ltr"`. Use CSS logical properties.
- **Tokens only.** No new hex values in components. A new colour needs a token, a usage note, and contrast ≥ 4.5:1 for text in both Nhar and Lil.
- **No generic UI tropes.** No cards with coloured top borders, tinted alert boxes, pills, gradients or shadows. Read DESIGN.md §11.
- **One change per pull request**, with a screenshot in Arabic and in French, light and dark.
- **Keep the four outputs in sync:** `tokens/tokens.json` → `tokens/tokens.css`, `tokens/figma/*.json`, the DATA block at the top of `figma-plugin/code.js`, and the copies in `plugins/bawaba/skills/bawaba/assets/`.
- Be kind. Write issues in Arabic, French or English.
