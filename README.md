<div dir="rtl">

# بوابة: Bawaba

**نظام تصميم مفتوح لكل المواقع والخدمات العمومية التونسية.**
العربية أولًا، ثنائي اللغة، للهاتف أولًا. مجاني ومفتوح المصدر.

</div>

![Bawaba, the Higher Education concept](docs/images/higher-education-portal.png)

**Bawaba** is a proposal to modernise and bring together the design of Tunisian public websites and online services: one open, shared design system, augmented by AI, that designers and developers can use from the first sketch to the finished page.

| | **For developers and AI agents** | **For designers** |
|---|---|---|
| Who | developers, webmasters, AI agents | designers |
| What you get | `DESIGN.md`, tokens, CSS + JS components, a **Claude skill** and a **Claude plugin** | 23 colour variables in two modes, 18 text styles, 34 component sets, page templates, in one **Figma library** |
| Start | read [`DESIGN.md`](DESIGN.md) | duplicate the [Figma library](https://www.figma.com/community/file/1714792944412434400) |

> Independent community proposal. Not issued or endorsed by the Government of the Republic of Tunisia.

---

## Why

Many ministries, municipalities and public bodies have already put useful services online. Bawaba is an invitation to take the next step together: a common foundation that each institution can build on, so a citizen finds the same familiar layout from one service to the next, and every team can reuse the same header, form and messages instead of starting from zero.

It is AI-augmented by design. The same rules live in a Figma library for designers, in code for developers, and in a Claude skill that helps anyone design, build or review a page while staying consistent with the system.

It is built from things every Tunisian already recognises:

- **The letterhead**: French on the left, Arabic on the right, the emblem in the middle
- **The eight CIN boxes** of every paper form
- **The stamp**: مقبول / ACCEPTÉ, in worn ink, with the date
- **Sidi Bou Said blue** for every action, **lime whitewash** for every page
- **The Qallaline tile** of Tunis medina houses, in one band above every footer

No cards with coloured borders, no tinted alert boxes, no pills, no gradients. Paper, ink and tile.

## Showcase

A concept redesign of the **Ministry of Higher Education and Scientific Research** student portal, clearly marked as a concept, with sample content:

- [`examples/higher-education-portal.html`](examples/higher-education-portal.html), the portal home (desktop)
- [`examples/scholarship-request.html`](examples/scholarship-request.html), a scholarship request, step 1 (phone)
- [`examples/scholarship-answer.html`](examples/scholarship-answer.html), the stamped answer (phone)

Open them in a browser; they run from this folder with no build step.

![Student portal concept](docs/images/higher-education-portal.png)
![Scholarship request and stamped answer on a phone](docs/images/scholarship-phone.png)

## Use it

### In any HTML page (no build, no React knowledge)

```html
<html lang="ar" dir="rtl" data-theme="light">
<head>
  <link rel="stylesheet" href="components/fonts.css">
  <link rel="stylesheet" href="tokens/tokens.css">
  <link rel="stylesheet" href="components/bawaba.css">
  <script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
  <script src="components/bawaba.js"></script>
  <script defer src="components/bawaba-mount.js"></script>
</head>
<body>
  <div data-bw="OfficialBanner"></div>
  <div data-bw="Letterhead" data-props='{"ministry":{"ar":"وزارة التعليم العالي والبحث العلمي","fr":"Ministère de l’Enseignement supérieur et de la Recherche scientifique"}}'></div>
  <div data-bw="Button" data-props='{"icon":"arrow"}'>قدّم المطلب</div>
</body>
</html>
```

### With React

```js
const { Letterhead, CinField, Stamp } = window.Bawaba; // types in components/bawaba.d.ts
```

### With Claude

- **Claude Code plugin:** `/plugin marketplace add NmiriHoussem/bawaba-design-system`, then `/plugin install bawaba@bawaba`. Commands: `/bawaba:page`, `/bawaba:form`, `/bawaba:audit`.
- **Claude skill (claude.ai):** download [`bawaba.skill`](bawaba.skill) from this repository and upload it in Settings → Capabilities → Skills, then ask: «صمّم صفحة مطلب منحة جامعية بنظام بوابة».
- **Any other AI agent:** point it at [`DESIGN.md`](DESIGN.md) and [`AGENTS.md`](AGENTS.md).

### In Figma

Duplicate the [Bawaba Figma library](https://www.figma.com/community/file/1714792944412434400) and install IBM Plex Sans Arabic from `components/fonts/ttf/`, see [`docs/figma.md`](docs/figma.md). Variables can also be imported from [`tokens/figma/`](tokens/figma) (W3C design-token JSON, one file per mode).

## For ministries

Start with one procedure, not the whole portal. The steps, roles and the checklist before launch are in [docs/adopt.md](docs/adopt.md). Wording rules and the Arabic, French and English glossary are in [docs/content.md](docs/content.md).

## What's inside

```
DESIGN.md              the whole system in one file, for people and AI agents
AGENTS.md              short instructions for coding agents
tokens/                tokens.json · tokens.css · figma/ (design-token JSON for Figma)
components/            fonts.css · fonts/ (IBM Plex Sans Arabic) · bawaba.css · bawaba.js · bawaba-mount.js · bawaba.d.ts · assets/
docs/                  components · content and glossary · language and RTL · adoption guide · heritage · figma
examples/              the Higher Education concept, runnable
plugins/bawaba/        Claude plugin: skill + commands
.claude-plugin/        marketplace entry, so the repo installs as a Claude plugin
bawaba.skill           the same skill packaged for claude.ai
```

## Principles

1. Arabic first, never Arabic only
2. The State has one face
3. Phone first
4. Quiet paper, one rich moment
5. Plain words
6. WCAG 2.2 AA in both themes and both directions

## Fonts

Arabic is set in **IBM Plex Sans Arabic** (IBM, SIL Open Font License 1.1, version 1.101), shipped in [`components/fonts/`](components/fonts):

- `*.woff2` for the web, loaded by `components/fonts.css`, so Arabic never depends on a font CDN
- `ttf/` to install on your computer for Figma: install the three files, restart Figma, then set the Arabic text styles to IBM Plex Sans Arabic
- `OFL.txt`, the licence, which must travel with the files

French and English use IBM Plex Sans, figures IBM Plex Mono, Arabic display words Reem Kufi, all from Google Fonts.

## The flag

`Flag` and `components/assets/flag/` are computed from the geometry of Organic Law 99-56 of 30 June 1999, filled with Pantone 186 C (#C8102E). The coat of arms is deliberately not included.

## Licence

Code: MIT. Documentation and design: CC BY 4.0. Fonts are loaded from Google Fonts under their own licences (OFL). See [`LICENSE`](LICENSE).

## Contribute

Issues and pull requests welcome, especially from people who build Tunisian public websites. Keep Arabic first, keep contrast passing, and add no colour that is not a token. See [`CONTRIBUTING.md`](CONTRIBUTING.md).
