# Adopt Bawaba in your ministry

A short guide for a ministry, an agency or a municipality that wants its online services to look and work like the rest of the Tunisian state. Bawaba is free, open source and community made. It is not an official standard of the Government of Tunisia.

## Who does what

| Role | What they do |
| --- | --- |
| Service owner | Decides which procedure goes first, owns the content and the delays announced to people. |
| Designer | Builds the pages from the Figma library, without new colours, fonts or components. |
| Developer | Uses the CSS and components from the repository, or rebuilds them in the ministry's stack with the same tokens. |
| Legal and communication | Check the wording against the law, then keep it plain. |
| Help desk | Reads every new page before launch. They know the questions people will ask. |

## Start with one procedure

Do not redesign the whole portal. Pick the procedure with the most visits or the most complaints, and do it end to end:

1. Write down every step a person goes through today, online and at the counter.
2. Remove the steps the administration can do itself: documents it already holds, information it can check with another ministry.
3. Write the content first, with [content.md](content.md). Titles, labels, hints, errors, the confirmation and the SMS.
4. Build the pages from the library: letterhead, numbered fields, error summary, payment summary, stamp, request tracker.
5. Test with 5 people who never used the service, on their own phones. Fix what they stumble on.
6. Publish, then watch the help desk questions for a month.

## Checklist before launch

### Identity

- [ ] Letterhead with the ministry name in Arabic and French, flag in the centre.
- [ ] Official banner on top of every page.
- [ ] No coat of arms drawn, the flag follows Organic Law 99-56.
- [ ] No other logo, photo banner or slogan above the content.

### Content

- [ ] The title says what the person can do.
- [ ] The page says, before the form: who can apply, the documents needed, the fee, the delay.
- [ ] Every field has a number, a label and a hint.
- [ ] Every error follows the patterns in content.md.
- [ ] The confirmation gives the reference, the next step and the delay.
- [ ] The three languages say the same thing.

### Forms

- [ ] Tunisian fields use the dedicated components: CIN, phone, date, postal code, RIB, tax ID, governorate then delegation.
- [ ] Files: formats and size limit in the hint, camera allowed on phones.
- [ ] Error summary at the top after a failed submit, with links to the fields.
- [ ] No captcha. Use rate limits and SMS codes instead.
- [ ] People can save and come back. A draft is kept at least 30 days.

### Access

- [ ] Every page passes WCAG 2.2 AA, checked with a screen reader on Android and iPhone.
- [ ] Every target is at least 44 by 44.
- [ ] The page works at 320 pixels wide and at 200% zoom.
- [ ] The page is usable on a slow 3G connection.
- [ ] Every result can be printed on A4 and keeps the letterhead, the reference and the stamp.

### After the request

- [ ] A request tracker shows where the file stands, with dates.
- [ ] An SMS at each step, with the reference.
- [ ] The answer arrives as a stamp: مقبول، مرفوض، وصل، قيد الدرس.
- [ ] A refusal says why and how to appeal.

## A worked example

The Higher Education showcase in this repository is a worked example: the student portal and the scholarship answer, built only from library components. Put a screenshot of your current page next to it in your internal presentation.

## Changing Bawaba

- Need a component that does not exist? Open an issue with the procedure, a screenshot of the current page and the reason the existing components do not fit.
- Found a problem with a component? Open an issue, even a small one.
- Do not fork the colours or the type for one ministry. One state, one look.

## Versions

Bawaba follows semantic versioning. A ministry can stay on a major version as long as it needs. Breaking changes are announced with a migration note at least one version ahead.
