# Languages and direction: Arabic, French, English

Tunisian public services are read in Arabic and French, increasingly in English. Bawaba treats direction as part of the component, never as a separate "Arabic version".

## Setting the page

- Put `lang` and `dir` on `<html>`: `<html lang="ar" dir="rtl">`, `<html lang="fr" dir="ltr">`.
- Each language lives at its own URL (`/ar/…`, `/fr/…`, `/en/…`) so it can be bookmarked and shared. The `LanguageSwitch` links to the same page in the other language, never back to the home page.
- Default to Arabic when nothing is known about the visitor; never guess the language from the IP address.

## Writing CSS that mirrors

- Use logical properties only: `margin-inline-start`, `padding-inline-end`, `border-inline-start`, `inset-inline-start`, `text-align: start`. Never `left`/`right`: with one deliberate exception: the `Letterhead`, `OfficialBanner` and `BilingualTitle` put Arabic on the right and French on the left in every language, like a bilingual official letterhead.
- Mirror directional icons (arrows, chevrons, "back"); don't mirror the flag, the stamp, external-link icons or logos. The bundle's `bw-flip` class handles arrows and chevrons. Breadcrumbs use a slash, which needs no mirroring.
- A "continue" arrow points left in Arabic and right in French. That is correct.

## Mixed text (bidi)

- Wrap any passage in the other script with its own `lang` and `dir`: `<span lang="fr" dir="ltr">CIN</span>` inside Arabic.
- Phone numbers, ID numbers, reference codes, e-mail addresses and URLs are always left-to-right: give their inputs `dir="ltr"` and wrap them in `<bdi>` (or U+2066 … U+2069 in plain strings) inside Arabic sentences, otherwise "20 123 456" displays as "456 123 20".
- Inputs default to `dir="auto"` so a French name typed in an Arabic form aligns correctly.

## Numbers and dates

- Use Western digits 0–9 in all three languages, as on Tunisian ID cards, phone numbers and official forms.
- Dates: "12 ديسمبر 2026", "12 décembre 2026", "12 December 2026". Use Tunisian month names in Arabic (جانفي، فيفري، مارس… ديسمبر), not the Levantine (كانون) or Egyptian (يناير) series.
- Money: "45,500 د.ت" in Arabic, "45,500 DT" in French, three decimals for millimes.

## Typography across scripts

- IBM Plex Sans Arabic carries both scripts in one family, so Arabic and Latin words share a baseline and a colour on the page.
- Arabic needs more vertical room than French: keep the token line heights (1.6–1.75) for both.
- Never letter-space Arabic and never set it in italic; use weight for emphasis.
- Never set Arabic in IBM Plex Mono: it has no Arabic glyphs. Mono is for Latin and digits only.
- Keep Arabic text at least as large as the French beside it; don't shrink one language to fit a bilingual label, stack the two instead.
