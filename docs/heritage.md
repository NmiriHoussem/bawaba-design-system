# Heritage: where every decision comes from

Bawaba starts from the flag and from the daily objects of Tunisian public life. Each part of the system can be traced to one of them.

## The flag, read as a brief

| Element | What the law and references say | What Bawaba takes |
| --- | --- | --- |
| Red field | A red rectangle, 2:3, hoisted on the left (Organic Law 99-56, art. 1). Pantone 186 C is the reference in the *Album des Pavillons*; the law's colour annex is not published online. | `ahmar` #C8102E, reserved for the flag and the emblem. Brighter screen values such as #E70013 circulate online without a published official basis. |
| White disc | Centred, diameter one third of the length. | The emblem at the centre of the `Letterhead`: the State's mark sits between its two languages. |
| Crescent and star | Outer arc ⌀ L/4, inner arc ⌀ L/5 on the star's centre; star ⌀ 0.15 L, offset L/30 toward the fly, one point toward the hoist. | Precision: `Flag` is computed from these numbers, never traced. |
| Two colours | Red and white, nothing else. | Restraint: pages are paper and ink; colour is spent on meaning and on one moment. |

## The administration, read as components

- **The bilingual letterhead.** When official documents carry both languages, Arabic sits on the right, French on the left, the emblem or the State's name in between. → `Letterhead`, `OfficialBanner`, `BilingualTitle`. It is the signature of Bawaba.
- **The paper form.** Numbered fields and a row of boxes for the eight digits of the national identity card (CIN). → `TextField` and `Choices` take a `number`; `CinField` draws the eight boxes over one accessible input.
- **The typed memo.** Notes in an office file are typed between rules with a word in the margin, not drawn in coloured boxes. → `Note`.
- **The rubber stamp.** For generations the answer of the administration has been a stamp in coloured ink, slightly crooked, with a date. → `Stamp`, used once, on the page that gives the answer.
- **The register.** Municipal registers list entries by number on ruled paper. → `ServiceRegister` replaces the grid of cards.

## The medina, read as a palette

- **Jir, lime whitewash.** The warm white of medina walls. → `jir`, the page ground.
- **Azreg, Sidi Bou Said blue.** The blue of doors and window grilles above the Gulf of Tunis. Calm, legible, nothing like the flag's red, so it carries every action. → `azreg`.
- **Qallaline tiles.** The glazed tiles made in the Qallaline quarter of Tunis line the walls of medina houses, mosques and zaouias, in cobalt, copper green, ochre yellow and manganese brown on white. → the four `zellij-*` colours, the `Frieze` above every footer, the cover. Their green and ochre also give the status inks `akhdher` and `asfer`, darkened for reading.
- **Nuit, the Gulf at night.** → `nuit`, the frame at the top and bottom of every page.

## Type

Reem Kufi sets the Arabic face of titles and stamps: an early-Kufic design on the grid of Fatimid Kufic, a script lineage tied to Mahdia, the first Fatimid capital. Everything that must be read quickly stays in IBM Plex Sans Arabic.

## Left out on purpose

- The coat of arms (ship, balance, lion): it belongs to the State's protocol and must not be redrawn by a design system.
- Mosaics, Carthaginian motifs and tourist imagery on service pages.
- Cards with coloured top borders, tinted alert boxes, pills, gradients, glows and shadows: the generic look of interface kits that would make every Tunisian service look like any other app.
