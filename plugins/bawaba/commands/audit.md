---
description: Audit a public website or page against Bawaba (accessibility, bilingual, identity)
argument-hint: "[a URL, an HTML file or a screenshot]"
---

Use the **bawaba** skill to audit: $ARGUMENTS

Read `references/DESIGN.md`, then check the page against it and report in this order:

1. **Identity**: official banner, letterhead (both faces, emblem), footer with accessibility and personal-data links.
2. **Language**: `lang`/`dir`, Arabic first, bidi of numbers and references, Tunisian month names, Western digits.
3. **Accessibility**: DESIGN.md §10, with each failing contrast pair and its ratio.
4. **Patterns**: DESIGN.md §11: list every "Don't" you find, where it is, and the Bawaba component that replaces it.
5. **Top 5 fixes**, most impact first, each with the exact token or component to use.

Write the report in the language of the request. Do not redesign unless asked; offer `/bawaba:page` at the end.
