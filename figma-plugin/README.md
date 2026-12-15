# Bawaba builder: Figma plugin

Builds the Bawaba library inside any Figma design file, in one run:

- **4 variable collections**: `Bawaba / Color` (23 colours, modes **Nhar** and **Lil**), `Bawaba / Space`, `Bawaba / Radius`, `Bawaba / Size`, all with scopes set
- **11 text styles**: `Display/*`, `Text/*`, `Typed/*`
- **Components** (every fill, stroke, gap, padding and radius bound to a variable):
  - Identity: Flag, Emblem, Qallaline tile, Frieze, OfficialBanner, Letterhead, BilingualTitle, Footer
  - Actions and feedback: Lozenge, Button (Variant × State, 20 variants), Note, Status, Stamp, ErrorSummary
  - Forms: TextField, CinField, Choice, DateField, PhoneField, PostalCodeField, RibField, TaxIdField, OtpField, Select, FileUpload
  - Navigation: Breadcrumb, Steps, LanguageSwitch, Pagination, Search
  - Content: ServiceRow, Table, Accordion, RequestTracker, PaymentSummary, MobileIdSignIn
  - Field components expose Label, Number and Hint as text properties
- **Templates page**: the student-portal concept for the Ministry of Higher Education, built from instances only, and an A4 receipt to print
- **Cover page**

## Run it

1. Open **Figma desktop** and create a **new, empty design file**.
2. Menu → **Plugins → Development → Import plugin from manifest…** and pick `figma-plugin/manifest.json` from this repository.
3. Menu → **Plugins → Development → Bawaba builder**. It runs for a few seconds and closes with a summary.
4. Check **Local variables** and **Text styles**, then publish the file as a library (Assets → Publish).

Fonts: install IBM Plex Sans Arabic from `components/fonts/ttf/` on your computer before running the builder. IBM Plex Mono and Reem Kufi are available in Figma. If a font is missing, the builder uses Inter and says so in the closing message.

## Status

Beta. The v2.1 sections (Tunisian fields, upload, error summary, pagination, search and records) were run in a test Figma file and built without errors. The rest was written against the Figma Plugin API and has not yet had a full run. If a section fails, the others still build, and the closing message names what failed. Please open an issue with that message.

## What the plugin cannot do

- **Right-to-left auto layout.** Figma has no RTL switch, so components are built in their Arabic (RTL) order. For French or English, duplicate the component and reverse the layer order.
- **Worn ink.** The stamp's ink texture is a filter in code. In Figma, add a noise fill as a mask on the stamp's `Ink` layer.
