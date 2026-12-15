# The Figma version

Bawaba in Figma is the same system as the code: same token names, same components, same rules.

## Two ways to get it

1. **Builder plugin (recommended).** `figma-plugin/`: import `manifest.json` in Figma desktop (Plugins → Development → Import plugin from manifest), run **Bawaba builder** in an empty file. It creates the variables, text styles, components and the Higher Education template. See `figma-plugin/README.md`.
2. **Variables only.** Import the three files in `tokens/figma/`: `bawaba.color.Nhar.tokens.json`, `bawaba.color.Lil.tokens.json` and `bawaba.dimensions.tokens.json` (W3C design-token format) with Figma's variable import or a tokens plugin, then build components by hand from the component sheets.

## Naming

| Kind | Pattern | Example |
|---|---|---|
| Colour variable | `color/<group>/<token>` | `color/action/azreg`, `color/surface/jir` |
| Number variable | `space/<n>`, `radius/<name>`, `size/<name>` | `space/4`, `radius/control` |
| Text style | `Display/*`, `Arabic/*`, `Latin/*`, `Typed/*` | `Arabic/Heading 1` |
| Component | code name | `Note`, `CinField` |
| Variant property | capitalised | `Tone=Error`, `State=Hover` |

## Rules for the file

- Auto layout on every frame; gaps and padding bound to Space variables; fills and strokes bound to Color variables. No raw hex.
- Components are built in Arabic (RTL) order. Figma has no RTL switch: for LTR, duplicate and reverse the layers. `Letterhead` and `OfficialBanner` never flip.
- Rebuild templates from instances only. If you need to detach, the component is missing a property.

## The library file

| Page | Components |
|---|---|
| Foundations | Colour (Nhar and Lil), space, radius, type |
| Identity | Flag, Emblem, Tile, Frieze, OfficialBanner, Letterhead, BilingualTitle, LanguageSwitch, Footer |
| Feedback | Lozenge, Note, Status, Stamp |
| Actions | Button, Link |
| Forms | TextField, CinField, Choice, DateField, PhoneField, PostalCodeField, RibField, TaxIdField, OtpField, Select, FileUpload, ErrorSummary |
| Navigation | Breadcrumb, Steps, Pagination, Search |
| Content | ServiceRow, ServiceRegister, Table, Accordion, RequestTracker, PaymentSummary, MobileIdSignIn |
| Templates | Student portal (desktop), Scholarship answer (phone), Receipt (A4 print) |

## Fonts

Arabic text styles use IBM Plex Sans Arabic. Install the three TTF files from `components/fonts/ttf/` on your computer before opening the file in Figma desktop, or Figma will show missing fonts. In the browser, Figma also needs its font installer to see local fonts.
