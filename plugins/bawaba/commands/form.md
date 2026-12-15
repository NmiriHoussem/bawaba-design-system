---
description: Turn a paper or PDF form into a numbered, multi-page Bawaba form
argument-hint: "[the form to digitise, or a path to it]"
---

Use the **bawaba** skill to digitise this form: $ARGUMENTS

1. List every question on the original. Drop any the service does not need, and say which and why.
2. Group the rest into pages of one topic each (2–6 pages) and name them for `Steps`.
3. Number the fields 01, 02… across the whole form, like the paper original. Use `CinField` for the national ID, `TextField` with the right `inputMode` and `width`, `Choices` for up to six options.
4. Write hints that explain the format and errors that say how to fix.
5. Build page 1 fully, then the answer page with the `Stamp`. Deliver self-contained HTML files and the field list as a table.
