# Components

Eighteen components, in the order a page uses them. Each is a React component on `window.Bawaba` (`components/bawaba.js`), styled by `components/bawaba.css` with classes prefixed `bw-`. Props are typed in `components/bawaba.d.ts`. Without React, mount them from plain HTML with `components/bawaba-mount.js` (see the README).

## OfficialBanner

The night-blue strip above everything: "Site officiel de la République tunisienne" on the left, "موقع رسمي للجمهورية التونسية" on the right, the flag between them, the same two-sided order as a bilingual official letterhead, in every reading language.

**Provide:** `lang` (only used for the accessible name).

- Do put it on every page of a real `.gov.tn` service, error pages included.
- Using it on any site not run by a Tunisian public body is impersonating the State.
- Don't add links, campaigns or cookie notices to it.

- Under 640px (or with `compact`) only the page language's side shows, beside the flag.

## Letterhead

The header of every public site, laid out like a bilingual Tunisian letterhead: French on the left, Arabic on the right, the emblem in the middle, physically fixed, whatever language the page is read in. Below a hairline, up to five links and the language switch, in the page's own direction.

**Provide:** `ministry` as `{ ar, fr }` (full names, no acronyms), `lang`, `nav` (≤5 items, one `current`), `homeHref`, `languageHrefs`.

- Do write both names in full, the letterhead is where a citizen checks who is speaking.
- On phones (≤640px) only the page's language face shows, beside the emblem.
- Don't add a slogan, a portrait, a date, weather or social icons. Don't swap the emblem for a ministry logo.
- The current link is marked with an ink underline, not a colour.

- Set `compact` to force the phone layout when a phone-sized frame sits inside a wider page (mockups, slides).

## BilingualTitle

A page title in its two faces, Arabic on the right in Reem Kufi and French on the left in the text face, split by a hairline, the visual signature of Bawaba.

**Provide:** `ar`, `fr`, `level` (default 1), `lang` (the face screen readers read; the other is hidden from them so the title isn't read twice).

- Use it for portal home pages, section heroes and printed confirmations, not for every heading.
- Keep both sides short enough to stay on one or two lines.

## LanguageSwitch

The three languages written as words, عربي · Français · English, each in its own script; the current one in ink, the others as links. Arabic first: it is the official language.

**Provide:** `value`, `hrefs` (`{ ar, fr, en }` to the SAME page in each language), optional `options` to drop a language that has no reviewed translation.

- Don't use flags for languages. Don't send people back to the home page on switching.

## Flag

The national flag and the emblem disc, computed from Organic Law 99-56 (30 June 1999) and filled with `ahmar`. The emblem is the State's mark at the centre of the `Letterhead`; the full flag sits only in the `OfficialBanner` and on pages about the State.

**Provide:** `variant` (`flag` or `emblem`), `size` in px, and `title`: or `decorative` when the words "الجمهورية التونسية / République tunisienne" are already beside it.

- Do keep the 2:3 ratio, the star pointing to the hoist, `ahmar` and pure white.
- Don't recolour, outline, crop, rotate, animate or letter over it; don't use it to mean "language".
- The coat of arms is not part of Bawaba and must never be redrawn.

## Frieze

A band of Qallaline tiles, cobalt quarter-circles, a copper-green eight-pointed star, ochre heart, manganese outline, the ceramic that lines the walls of Tunis medina houses. It is the one place where Bawaba allows rich colour, and it appears in one place: above the footer.

**Provide:** nothing; it fills its container's width at `frieze-height`.

- Don't use it as a background, behind text, around cards or as a divider inside pages.
- Don't recolour it per ministry: every public site wears the same tiles.

## Footer

The tile frieze, then the night-blue footer: emblem and institution, the mandatory links, the legal line.

**Provide:** `ministry` `{ ar, fr }`, `lang`, `links`, `legal`.

- Always include the accessibility statement and personal-data links (Organic Law 2004-63).
- No social walls, visitor counters or "best viewed with" notices.

## Button

A crisp rectangle with a 3px corner, like a cut card. **Primary** is Sidi Bou Said blue (`azreg`) and appears once per screen; **secondary** is an ink outline; **quiet** is an underlined word; **danger** is a crimson outline, only to destroy something the citizen owns.

**Provide:** `children` (a verb first: "قدّم المطلب", "Continuer"), `variant`, `icon="arrow"` on continue buttons, `block` inside forms on phones, `href` for a link that acts as a button.

- Don't use `ahmar` on a button, the flag is not an action.
- Don't disable submit to hide errors; let people submit and show the `Note` of errors.

## Link

Inline, underlined, `azreg`. The words say where it leads; `external` adds the out-arrow and announces the new tab.

**Provide:** `href`, `children`, `external`.

- Never "اضغط هنا" or "cliquez ici". Never remove the underline.

## TextField

A labelled field numbered like a paper form, "01", "02" in mono before the label, so a citizen on the phone with an agent can say "field 03". Label always visible; hint under it; the error sits above the box, led by a crimson lozenge.

**Provide:** `number`, `label`, `hint`, `error` (how to fix it), `name`, `autoComplete`, `inputMode`, `width` matched to the answer.

- Keep `dir="auto"`; force `dir="ltr"` for email and phone.
- Validate on submit, not while typing.

## CinField

The national ID number in eight boxes, the way every Tunisian has written it on paper forms since school, but one real input underneath, so typing, pasting, autofill and screen readers just work. Digits only, left to right, eight maximum.

**Provide:** `number`, `label`, `hint`, `error`, `name`, `defaultValue`.

- Ask for the CIN only when the service truly needs it, and say why in the hint.
- The same comb works for any fixed-length code (postal code: 4, matricule fiscal: adapt `--cell` and `maxLength`).

## Choices

Radios or checkboxes in a `fieldset`, the question as a numbered `legend`. Marks are ink: a filled ink square with a paper tick, or an ink dot.

**Provide:** `number`, `legend`, `type`, `options` (`value`, `label`, `hint`), `defaultValue`.

- Radios for up to six exclusive answers; beyond that, a select.
- Pre-select only what the citizen saved before.

## Note

A memo typed into the page: ruled above and below, a keyword in the margin, the message beside it. No box, no tinted background, no coloured side bar. The keyword carries the meaning, ملاحظة, تمّ, انتبه, خطأ (Note, C'est fait, Attention, Erreur), and its lozenge carries the colour. Errors get heavier crimson rules and take focus.

**Provide:** `tone` (`info`, `done`, `attention`, `error`), `lang`, `title` (optional, a few words), `children` (what happened and what to do), `label` to override the keyword.

- Put the error note at the top of the form and move focus to it on submit.
- Never more than two notes on a screen; never for promotion.

## Status

Where a request stands: a small tile lozenge and a word, in ink. No pill, no tinted chip.

**Provide:** `tone` (`received`, `pending`, `accepted`, `refused`, `info`), `children` (one or two words).

- Keep one mapping across a service: received → وصل, pending → قيد الدرس, accepted → مقبول, refused → مرفوض.
- For the final answer on a request page, use the `Stamp` instead.

## Stamp

The administration's verdict, as every Tunisian knows it: a rubber stamp in worn ink, a little crooked, Arabic word above, French below, the date in typewriter figures. It appears once, on the page that gives the answer to a request, and on its printable receipt.

**Provide:** `tone` (`accepted`, `refused`, `pending`, `received`), `date`, optional `ar` / `fr` to change the words.

- One stamp per page, beside the reference number, never in lists or tables (use `Status`).
- The stamp is a picture with an accessible name; the decision must also be written in the page text.

## ServiceRegister

Services listed as a numbered register, a ledger with a heavy ink rule on top and hairlines between rows, instead of a grid of cards. Each row: number, the task as the citizen says it, one line of detail, delay and fee in typed figures. The whole row is the link.

**Provide:** `items`: `{ title, href, description, delay, fee, n }`.

- Name services by the task ("استخراج مضمون ولادة"), never by the department.
- Order by how often people need them, not alphabetically.
- No icons and no images in rows.

## Breadcrumb

The path from the home page, separated by plain slashes like a file reference, direction-neutral, so nothing needs mirroring.

**Provide:** `items` (`label`, `href`; the last is the current page, not a link).

- On every page below home, under the letterhead. Four levels at most.

## Steps

The folio of a multi-page form: "الصفحة 2 من 4" in typed figures, the name of the current page, and a thin track, ink for done, blue for here, hairline for what's left. It fills from the start of the reading direction.

**Provide:** `steps` (2–6 short names), `current`, `lang`.

- One topic per page. Back is always allowed; skipping ahead is not.

---

# Added in v2.1

These components are in the Figma library and in the code (`components/bawaba.js`, same names). Props are in `components/bawaba.d.ts`.

## DateField

A date in three combs: day, month, year. Day on the right as Arabic reads, digits left to right inside each comb. Format dd mm yyyy. Never a calendar popup for a date people know by heart, like a birth date.

**States:** Default, Filled, Error. **Properties:** Label, Number, Hint.

- Check that the date exists and say why it does not: "شهر فيفري فيه 28 أو 29 يومًا".
- Use a calendar only for dates people choose, like an appointment.

## PhoneField

A Tunisian mobile number. +216 is printed on waraq-deep before the field, not typed. 8 digits, shown grouped 2 3 3. The number block stays left to right in Arabic pages.

**States:** Default, Filled, Error. **Properties:** Label, Number, Hint.

- Say in the hint what the number is used for.
- Accept the number with spaces, dots, or a leading +216, and clean it.

## PostalCodeField

The postal code as a comb of 4 cells, the same comb as the CIN.

## RibField

The bank account number in four parts: bank 2, branch 3, account 13, key 2. Captions under each part. The key is checked as the person types, and only the wrong part turns qarmez.

- Accept a pasted 20 digit RIB and split it.
- Say where to find it: "كما في كشف الحساب أو صك فارغ".

## TaxIdField

The matricule fiscal in five parts: 7 digits, control key, VAT code, category, establishment number. Slashes are printed between the parts, never typed. Letters in capitals.

## OtpField

A 6 digit code sent by SMS. Six cells, autofill from the SMS where the phone allows it. A countdown before a new code can be sent, then a plain link. Never a captcha.

**States:** Default, Filled, Error.

## Select

A native select on phones, a styled list on desktop. Options in Arabic alphabetical order. The selected option carries a 3px azreg bar on the start side.

**States:** Default, Filled, Open, Disabled, Error.

- Governorate then delegation: the second select stays disabled until the first one is answered, and says so.
- More than six choices: use a select. Fewer: use Choices.

## FileUpload

Upload for scanned or photographed documents. The formats and the size limit are in the hint before the person picks a file. On phones the button opens the camera or the files. Progress is a thin azreg rule, filling from the start side.

**States:** Empty, Uploading, Uploaded, Error.

- Each file row: name in mono, size, "حذف" and "إعادة التصوير".
- An error names the file and says how to fix it.
- Accept JPG, PNG and PDF. Compress photos on the device before sending.

## ErrorSummary

Appears at the top of a form after a failed submit and takes focus. Counts the errors in words, lists each one with its field number, and each line links to its field. Paper with a 4px qarmez rule on top, no tinted box.

**Property:** Title.

## Pagination

Previous on the right, next on the left, page 1 on the right. The current page is ink on a 3px ink rule, never a filled pill. Show the first and last pages and the neighbours of the current one. Targets 44 by 44.

**Variants:** Position (First, Middle, Last).

## Search

One search box per site, at the top of the home page, with a visible label. The button says "ابحث". Suggestions name the ministry under each service.

**States:** Default, Filled, Suggestions.

## Table

Read-only records. Header on a 2px ink rule, rows on hairlines, no zebra, no boxes. Text right aligned; figures and references in Plex Mono, left aligned. Status as the Status component, one action link per row. On phones each row becomes a stacked block with the column names as labels.

## Accordion

Questions people actually ask, written as questions. Plus and minus in azreg on the end side; the whole row is the target. Never hide something required to complete a procedure inside an accordion.

**States:** Closed, Open. **Property:** Question.

## RequestTracker

Where a request stands, as a timeline on the start side. Done steps on an ink rail, the current step with its usual delay, future steps hollow. When the person must act, say what and by which date. The last step hands over to the Stamp.

**Status:** In review, Action needed, Answered.

## PaymentSummary

The fees before payment, then the proof after it. Amounts in Plex Mono with three decimals and a decimal comma, the unit "د.ت" in Arabic type. Total on a 2px ink rule. The button repeats the amount. Card details are typed on the bank page, never in the service. Refund rules before the button.

**States:** Choose, Paid.

## MobileIdSignIn

Sign in with the national digital identity on the phone. The match code is shown large, so people check they approve the right request. A second way in is always offered. The confirmed name is shown before continuing, with a way out if it is not them.

**Steps:** Start, Waiting, Signed.

## Print receipt (template)

An A4 receipt for a filed request: letterhead without navigation, title in Arabic and French, details on hairlines, the stamp, the reference on every page. Print rules: 20 mm margins, no backgrounds, links print their address, banner, buttons, footer links and frieze are hidden.
