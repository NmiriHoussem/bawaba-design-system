---
name: Bawaba
name_ar: بوابة
description: Open design system for the websites and online services of Tunisian public institutions. Arabic first, bilingual, phone first.
version: 2.0.0
license: MIT (code) · CC BY 4.0 (documentation)
tokens: tokens/tokens.json
css: [components/fonts.css, tokens/tokens.css, components/bawaba.css]
js: [components/bawaba.js, components/bawaba-mount.js]
react: "18"
namespace: window.Bawaba
class_prefix: bw-
languages: [ar, fr, en]
---

# Bawaba: DESIGN.md

> Read this file before designing or coding any screen with Bawaba. It is the single source of truth for people and AI agents. Everything here is a rule unless it says otherwise.

**Bawaba** (بوابة, "gateway") is the shared interface of Tunisian public services. It is built from objects every Tunisian already recognises: the bilingual official letterhead, the eight boxes of the national ID number on paper forms, the rubber stamp of the administration, the blue of Sidi Bou Said doors and the Qallaline tiles of Tunis medina houses.

Bawaba is an independent community proposal. It is not issued or endorsed by the Government of the Republic of Tunisia.

---

## 1. The five signature objects

| Object | Component | What it does |
|---|---|---|
| The letterhead | `Letterhead` | French on the left, Arabic on the right, the emblem in the middle, fixed in place in every language. Tells the citizen who is speaking. |
| The numbered form | `TextField`, `CinField`, `Choices` | Fields carry numbers (01, 02…). The CIN is written in eight boxes over one real input. |
| The memo | `Note` | Messages typed between two rules, a keyword in the margin. No boxes, no tinted backgrounds. |
| The stamp | `Stamp` | The final answer to a request, in worn ink, Arabic above, French below, the date in typewriter figures. |
| The tile | `Frieze` | One band of Qallaline tiles above the footer, the only rich colour in the system. |

If a screen you design has none of these, it is probably not using Bawaba yet.

---

## 2. Principles

1. **Arabic first, never Arabic only.** Arabic, then French, then English. Every screen works right-to-left and left-to-right.
2. **The State has one face.** Same `OfficialBanner`, `Letterhead` and `Footer` on every public site.
3. **Phone first.** Design at 360px. Tap targets ≥ 44px (`--target-min`).
4. **Quiet paper, one rich moment.** Pages are paper and ink. Colour means action (`azreg`) or status, and the frieze is the one decoration.
5. **Plain words.** Name a service by the task the citizen wants done.
6. **WCAG 2.2 AA** in both themes and both directions.

---

## 3. Setup

```html
<html lang="ar" dir="rtl" data-theme="light">
<head>
  <link rel="stylesheet" href="components/fonts.css">     <!-- 0. IBM Plex Sans Arabic, local files -->
  <link rel="stylesheet" href="tokens/tokens.css">        <!-- 1. tokens -->
  <link rel="stylesheet" href="components/bawaba.css">    <!-- 2. components + Google Fonts -->
  <script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
  <script src="components/bawaba.js"></script>           <!-- 3. window.Bawaba -->
  <script defer src="components/bawaba-mount.js"></script> <!-- 4. optional: mount from HTML -->
</head>
```

- **With React:** `const { Letterhead, Button } = window.Bawaba;` then render as usual.
- **Without React (plain HTML, CMS, Drupal, WordPress):** `<div data-bw="Button" data-props='{"icon":"arrow"}'>قدّم المطلب</div>`. The mount script renders every `[data-bw]` element. JSON goes in `data-props`; the element's text becomes `children`.
- **Dark theme:** `data-theme="dark"` on `<html>`.
- **Direction:** `lang` and `dir` on `<html>`; `ar` → `rtl`, `fr`/`en` → `ltr`.

---

## 4. Colour

Use tokens as CSS variables: `var(--azreg)`. Never type a hex value in a page. Modes: **Nhar** (light, `data-theme="light"`) and **Lil** (dark, `data-theme="dark"`).

| Token | Nhar | Lil | Use |
|---|---|---|---|
| `jir` | `#F4F0E6` | `#121110` | lime whitewash |
| `waraq` | `#FFFDF7` | `#1C1A17` | paper |
| `waraq-deep` | `#EAE4D6` | `#0C0B0A` | Paper in shadow: row hover, read-only values, the CIN comb cells |
| `ink` | `#1C1A16` | `#F1ECE2` | all text, rules and form borders that must be seen |
| `ink-muted` | `#57524A` | `#B5AE9F` | Hints, field numbers, metadata on jir, waraq and waraq-deep (≥6.1:1 both themes) |
| `line` | `#D6CEBD` | `#34302A` | Hairlines between rows and sections |
| `line-strong` | `#847C6C` | `#857E70` | Input, checkbox and radio borders on jir and waraq (≥3.2:1 both themes) |
| `ahmar` | `#C8102E` | `#D7193A` | flag red, Pantone 186 C |
| `azreg` | `#0B4F9C` | `#86B6EE` | Sidi Bou Said door blue |
| `azreg-deep` | `#083A73` | `#B4D2F5` | Hover and pressed states of azreg; visited links |
| `on-azreg` | `#FFFFFF` | `#08182C` | Text on an azreg fill (8.0:1 light, 8.4:1 dark) |
| `akhdher` | `#1E6A45` | `#7CC59A` | the green of Tunis tiles |
| `asfer` | `#855500` | `#E9B44C` | ochre |
| `qarmez` | `#A61B1B` | `#FF8F84` | crimson ink, deeper than the flag |
| `nuit` | `#10233A` | `#0B1726` | The night over the Gulf of Tunis |
| `on-nuit` | `#F4F0E6` | `#F1ECE2` | Text on nuit (≥13.9:1) |
| `on-nuit-muted` | `#B8C2CF` | `#B8C2CF` | Secondary text and links on nuit (≥8.8:1) |
| `focus` | `#1C1A16` | `#F2C14E` | Keyboard focus: 3px solid outline, 3px offset, on every control |
| `zellij-glaze` | `#FBF7EC` | `#FBF7EC` | The white glaze of a Qallaline tile |
| `zellij-cobalt` | `#1F4E9A` | `#1F4E9A` | Qallaline cobalt |
| `zellij-green` | `#2E7D5B` | `#2E7D5B` | Qallaline copper green |
| `zellij-ochre` | `#E3A72F` | `#E3A72F` | Qallaline ochre yellow |
| `zellij-manganese` | `#4A2C2A` | `#4A2C2A` | Qallaline manganese brown, the outline colour of the tiles |

**Rules**

- Page ground `jir`; anything to read closely or fill in sits on `waraq`.
- Text is `ink`; secondary text `ink-muted`. Input borders `line-strong`; hairlines `line`.
- `azreg` is the **only** action colour. One primary button per screen.
- `ahmar` (flag red) appears **only** in the flag and the emblem. Never on buttons, errors, rules or accents.
- Status = a small lozenge in `akhdher` / `asfer` / `qarmez` / `azreg` **plus a word**. There are no tinted status backgrounds on purpose.
- `zellij-*` colours belong to the frieze, covers and empty-state illustrations only.
- Focus: `outline: 3px solid var(--focus); outline-offset: 3px` on every control (`on-nuit` on night grounds).

---

## 5. Typography

| Class | Family | Size / line | Weight | Use |
|---|---|---|---|---|
| `.display-xl` | Reem Kufi | 64px / 88px | 500 | Arabic hero words on portal home pages only. Line height 1.375 so Kufic ascenders never clip |
| `.display-l` | Reem Kufi | 40px / 56px | 500 | Arabic section heroes. The French twin is set in heading-1 beside it |
| `.heading-1` | IBM Plex Sans Arabic | 32px / 44px | 600 | Page title. One per page |
| `.heading-2` | IBM Plex Sans Arabic | 24px / 36px | 600 | Section heading |
| `.heading-3` | IBM Plex Sans Arabic | 19px / 30px | 600 | Sub-section and register-row titles |
| `.body-l` | IBM Plex Sans Arabic | 19px / 32px | 400 | Lead paragraph under the title |
| `.body` | IBM Plex Sans Arabic | 16px / 28px | 400 | Default text |
| `.body-s` | IBM Plex Sans Arabic | 14px / 24px | 400 | Metadata, footer, hints. Never smaller |
| `.label` | IBM Plex Sans Arabic | 16px / 24px | 500 | Field labels and buttons |
| `.field-number` | IBM Plex Mono | 13px / 24px | 400 | The number before a field label, as on a paper form |
| `.reference` | IBM Plex Mono | 15px / 24px | 500 | Reference numbers, delays and fees in the register; anything the citizen copies |

- IBM Plex Sans Arabic for everything people read or fill in. It ships with Bawaba (`components/fonts/`: WOFF2 for the web, TTF for Figma, SIL Open Font License 1.1), so Arabic never depends on a font CDN. Reem Kufi only for Arabic display words (`BilingualTitle`, the stamp). IBM Plex Mono only for Latin and digits, **it has no Arabic**.
- Weights 400 / 500 / 600 only. Hierarchy from size, not heavy weight.
- Never letter-space Arabic, never italic Arabic. Keep the generous line heights for both scripts.
- Western digits 0–9 in all languages. Tunisian month names in Arabic: جانفي، فيفري، مارس، أفريل، ماي، جوان، جويلية، أوت، سبتمبر، أكتوبر، نوفمبر، ديسمبر.

---

## 6. Space, shape, layout

- Spacing on a 4px grid: `space-1` 4px · `space-2` 8px · `space-3` 12px · `space-4` 16px · `space-5` 24px · `space-6` 32px · `space-7` 48px · `space-8` 64px.
- Fields `space-5` apart; sections `space-6` (phone) / `space-7` (desktop); page gutter `space-4` (phone) / `space-6` (desktop).
- Content column ≤ `--container-max` (1120px); running text ≤ `--measure` (66ch).
- Corners: `radius-none` for paper (letterhead, register, notes, frieze), `radius-control` (3px) for buttons and inputs, `radius-full` for radios and the emblem only.
- **No shadows. No cards. No gradients.** Depth is paper (`waraq`) on whitewash (`jir`) plus rules. Lists of things are registers (`ServiceRegister`).
- CSS logical properties everywhere (`margin-inline-start`, `padding-inline`, `text-align: start`). **Exception:** `Letterhead`, `OfficialBanner` and `BilingualTitle` are physical, Arabic right, French left, in every language.
- Motion: colour changes 120ms ease-out, a 1px press on buttons. Nothing loops, nothing floats; respect `prefers-reduced-motion`.

---

## 7. Components

Props are in `components/bawaba.d.ts`; full guidelines in `docs/components.md`.

| Component | Key props | Rule of thumb |
|---|---|---|
| `OfficialBanner` | `lang`, `compact` | Top of every page of a real public service. Reserved for real public bodies. |
| `Letterhead` | `ministry {ar, fr}`, `lang`, `nav[]`, `languageHrefs`, `compact` | Full institution names, ≤ 5 nav links. `compact` forces the phone layout inside a wide frame. |
| `BilingualTitle` | `ar`, `fr`, `level`, `lang` | Portal homes and section heroes only. |
| `LanguageSwitch` | `value`, `hrefs` | Words in their own script, never flags. Same page in the other language. |
| `Flag` | `variant` flag/emblem, `size`, `title` or `decorative` | Computed from Organic Law 99-56. Never redraw, recolour or crop. |
| `Button` | `variant` primary/secondary/quiet/danger, `icon`, `block`, `href` | Verb first. One primary per screen. `block` in phone forms. |
| `Link` | `href`, `external` | Words that say where it goes. Always underlined. |
| `TextField` | `number`, `label`, `hint`, `error`, `inputMode`, `width` | Numbered. Label always visible. Error above the box, says how to fix. |
| `CinField` | `number`, `label`, `hint`, `error` | The 8-digit national ID. Ask only when the service needs it, say why. |
| `Choices` | `number`, `legend`, `type` radio/checkbox, `options[]` | Radios up to 6 options. Pre-select only saved answers. |
| `Note` | `tone` info/done/attention/error, `title`, `lang` | ≤ 2 per screen. Error note at the top of the form, takes focus. |
| `Status` | `tone` received/pending/accepted/refused/info | One mapping per service. Lozenge + word. |
| `Stamp` | `tone`, `date`, `ar`, `fr` | Once, on the page that gives the answer. Write the decision in text too. |
| `ServiceRegister` | `items[] {title, description, delay, fee, href}` | Task names, ordered by demand. No icons, no images. |
| `Breadcrumb` | `items[]` | Every page below home. ≤ 4 levels. Slashes, no mirroring. |
| `Steps` | `steps[]`, `current`, `lang` | Folio "الصفحة 2 من 4". One topic per page. |
| `Frieze` | none | Above the footer only. Never recoloured. |
| `Footer` | `ministry`, `lang`, `links[]`, `legal` | Always: accessibility statement and personal-data links (Organic Law 2004-63). |

**Added in v2.1**, in Figma and in code. Props in `components/bawaba.d.ts`, guidelines in `docs/components.md`:

| Component | Rule of thumb |
|---|---|
| `DateField` | Three combs, day on the right. No calendar for a date people know. |
| `PhoneField` | +216 printed, 8 digits grouped 2 3 3, block stays LTR. |
| `PostalCodeField`, `RibField`, `TaxIdField` | Fixed formats split into parts, only the wrong part turns qarmez. |
| `OtpField` | 6 cells, SMS autofill, countdown then a resend link. No captcha. |
| `Select` | Native on phones. Governorate then delegation, second one disabled until the first is answered. |
| `FileUpload` | Formats and size in the hint, camera on phones, thin azreg progress rule. |
| `ErrorSummary` | Top of the form after a failed submit, takes focus, counts errors in words, links to fields. |
| `Pagination`, `Search` | Page 1 on the right. One search per site with a visible label. |
| `Table`, `Accordion` | Hairline rows, mono figures on the left. Accordions for FAQs only. |
| `RequestTracker` | Timeline on the start side, usual delay on the current step, the Stamp at the end. |
| `PaymentSummary` | Mono amounts with three decimals, total on an ink rule, amount repeated on the button. |
| `MobileIdSignIn` | Match code shown large, a second way in, the confirmed name before continuing. |

---

## 8. Page patterns

**Every page**

```
OfficialBanner → Letterhead → Breadcrumb → title → content → Footer (with Frieze)
```

**Portal home:** `BilingualTitle` → one lead paragraph (`body-l`) → at most one `Note` → `ServiceRegister` of the most requested services → a "track your request" box (reference `TextField` + `Button`).

**Form (one topic per page):** `Breadcrumb` → `heading-1` with the task name → `Steps` → numbered fields → primary `Button` "واصل" with `icon="arrow"`, `block` on phones → quiet "احفظ وواصل لاحقًا". On submit with errors: an `error` `Note` listing them at the top, focus moved to it.

**Answer page:** `heading-1` → `Stamp` → reference number in `.reference` (mono, `dir="ltr"`) under a 1.5px ink rule → `done` `Note` saying what happens next → `Button` to download the receipt → quiet link back.

---

## 9. Content and voice

The full rules, glossary and error patterns are in `docs/content.md`. The short version:

- Modern Standard Arabic, addressing the citizen as **أنت**; **vous** in French; **you** in English.
- Lead with what the person can do, then the conditions.
- Buttons are verbs: "قدّم المطلب", "Continuer". No trailing periods on labels or buttons.
- Errors say how to fix: "أدخل رقم هاتف من 8 أرقام", never "خطأ في الإدخال".
- No emoji, no exclamation marks, no slogans, no officials' portraits on service pages.
- Phone numbers, ID numbers, references, emails and URLs are always LTR: wrap them in `<bdi>` (or U+2066 … U+2069) inside Arabic.

---

## 10. Accessibility checklist

- [ ] `lang` and `dir` on `<html>`, and on every passage in another language
- [ ] Every field has a visible label; hints and errors linked with `aria-describedby` (components do this)
- [ ] Status never by colour alone: lozenge + word, error rule + keyword
- [ ] Focus ring visible on every control
- [ ] Targets ≥ 44px; usable at 320px wide and at 200% zoom
- [ ] Only token colours, all text pairs pass 4.5:1 in Nhar and Lil

---

## 11. Do and don't

| Do | Don't |
|---|---|
| Numbered register of services | Grid of cards with coloured top borders |
| Memo `Note` between rules | Tinted alert boxes with coloured side bars |
| Lozenge + word for status | Pills and chips |
| `azreg` for the one primary action | Red buttons, gradients, glows, shadows |
| Words for languages: عربي · Français · English | Flags for languages |
| The emblem from the `Flag` component | A redrawn flag or coat of arms |
| Task names: "استخراج مضمون ولادة" | Department names: "إدارة الحالة المدنية" |

---

## 12. Instructions for AI agents

1. Read this file whole. For component details read `docs/components.md`; for bidi and dates read `docs/language.md`; for wording, the glossary and error messages read `docs/content.md`.
2. Load the four files in §3, in that order. Never re-implement a component that exists: mount it.
3. Write Arabic first (`lang="ar" dir="rtl"`) unless asked otherwise; offer the French page as a second file.
4. Use only token variables for colour, space and radius; only the type classes for text.
5. Build every page from §8. Put the `OfficialBanner` on a page only if it is for a real Tunisian public body; for demos and concepts, put a visible "Concept, not an official site" line above it instead of deleting it.
6. Before you hand over, run the §10 checklist and the §11 table against your output.
