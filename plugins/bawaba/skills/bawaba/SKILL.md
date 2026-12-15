---
name: bawaba
description: Design, build or audit Tunisian public-service web pages with the Bawaba design system (بوابة): Arabic-first, bilingual letterhead, numbered forms with the 8-box CIN field, memo notes, rubber-stamp answers, Qallaline frieze, WCAG 2.2 AA. Use whenever someone asks for a Tunisian government, ministry, municipality or public-service website, page, form or portal, mentions Bawaba, or wants such a page reviewed.
---

# Bawaba: design Tunisian public services

Bawaba is an open design system for Tunisian public institutions. Everything you need is in this skill folder:

- `references/DESIGN.md`: the whole system: tokens, type, components, page patterns, content rules, checklists. **Read it whole before you design.**
- `references/components.md`: every component's guideline and props in prose.
- `references/language.md`: Arabic/French/English, RTL, bidi of numbers, Tunisian month names.
- `references/content.md`: plain Arabic rules, the AR/FR/EN glossary, error message patterns, counting, money, SMS. **Read it before you write any text.**
- `references/heritage.md`: why each colour and shape exists (use it when explaining the design).
- `references/figma.md`: the Figma library map, naming and fonts (use it when designing or reviewing in Figma).
- `assets/`: `fonts.css` (IBM Plex Sans Arabic, local), `tokens.css`, `bawaba.css`, `bawaba.js` (React components on `window.Bawaba`), `bawaba-mount.js` (mount from HTML), `bawaba.d.ts` (props), `flag/` (flag and emblem SVG).
- `assets/fonts/`: IBM Plex Sans Arabic 400, 500 and 600: WOFF2 for the web, `ttf/` to install on a computer for Figma, `OFL.txt` (SIL Open Font License 1.1, free for any use, keep the licence with the files).
- `templates/page.html`: a starter page with the right head and the page skeleton.
- `scripts/inline.py`: turns a page that links the assets into one self-contained HTML file, with the Arabic font embedded so it renders the same offline.

## Workflow

1. **Read** `references/DESIGN.md`. Decide which pattern of §8 the request needs: portal home, form page, or answer page.
2. **Write the copy first**, in Modern Standard Arabic (French or English only if asked as well). Name the service by the task. Buttons are verbs. Errors say how to fix. No emoji, no exclamation marks.
3. **Start from `templates/page.html`.** Keep its `<head>` exactly. Fill the `OfficialBanner`, `Letterhead` (full institution names in Arabic and French), `Breadcrumb`, the content and the `Footer`.
4. **Mount real components** with `<div data-bw="Name" data-props='{…}'>text</div>` (or React via `window.Bawaba`). Never redraw a component that exists. Check props in `assets/bawaba.d.ts`.
5. **Style only with tokens:** `var(--azreg)`, `var(--space-5)`, type classes like `.heading-1`. No hex values, no shadows, no gradients, no cards, no pills, no tinted alert boxes.
6. **Identity rule:** the `OfficialBanner` says "official site of the Republic". Use it only for a real public body's own project. For a concept, demo, pitch or student project, keep it but add a visible line above it: «نموذج تصميم تجريبي، ليس موقعًا رسميًا · Concept, not an official site», and put the same words in the footer's `legal`. Never present a concept as the real site.
7. **Deliver:** run `python3 scripts/inline.py <your-page.html> <output.html>` so the page works as one file (it inlines the assets and the IBM Plex Sans Arabic WOFF2 files; React, IBM Plex Sans, IBM Plex Mono and Reem Kufi load from the web). In claude.ai, publish or show that file as the artifact. When delivering a project instead of one file, copy `assets/fonts.css` and `assets/fonts/` next to the other assets and keep `OFL.txt` with them.
8. **Check** DESIGN.md §10 (accessibility) and §11 (do and don't) against what you built. Fix, then report in two or three lines what you made and anything you could not satisfy.

## Fonts

- Arabic: **IBM Plex Sans Arabic**, shipped in `assets/fonts/` (never swap it for another Arabic family in code).
- French and English: IBM Plex Sans. Figures to copy: IBM Plex Mono. Arabic display words: Reem Kufi. These three load from Google Fonts through `bawaba.css`.
- For Figma: install the three files in `assets/fonts/ttf/` on the computer, restart Figma, then set the Arabic text styles to IBM Plex Sans Arabic.

## Auditing an existing page

Read DESIGN.md, then report: identity (banner, letterhead, footer links), language (lang/dir, bidi, digits, month names), accessibility (§10, with contrast ratios), patterns (§11 "Don't" items found, each with the Bawaba replacement), and the five fixes with the most impact. Do not redesign unless asked.

## Quick reference

| Need | Use |
|---|---|
| Who is speaking | `Letterhead` (`ministry: {ar, fr}`), `OfficialBanner` |
| List of services | `ServiceRegister` (numbered rows, delay and fee) |
| Message | `Note` tone `info` / `done` / `attention` / `error` |
| Request status in a list | `Status` tone `received` / `pending` / `accepted` / `refused` |
| Final answer | `Stamp` tone + `date`, once per page |
| National ID | `CinField` |
| Multi-page form | `Steps` + numbered `TextField` / `Choices` |
| Page title on a portal | `BilingualTitle` |
| Bottom of every page | `Footer` (includes the Qallaline `Frieze`) |
