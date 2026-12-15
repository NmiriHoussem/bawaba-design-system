---
description: Design a Tunisian public-service page with Bawaba (Arabic first)
argument-hint: "[what the page is for, e.g. صفحة مطلب منحة جامعية لوزارة التعليم العالي]"
---

Use the **bawaba** skill to design this page: $ARGUMENTS

- Read `references/DESIGN.md` from the skill before writing anything.
- Pick the matching pattern from DESIGN.md §8 (portal home, form, or answer page).
- Build it in Arabic (`lang="ar" dir="rtl"`) with the real Bawaba components; write a French version too if the request asks for it.
- If the page is for a real ministry but this is not their official project, add the concept line above the `OfficialBanner`.
- Deliver one self-contained HTML file (run `scripts/inline.py`), then run the DESIGN.md §10 and §11 checks and list anything you could not satisfy.
