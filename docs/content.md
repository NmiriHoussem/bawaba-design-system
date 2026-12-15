# Writing for Tunisian public services

These rules apply to every word in a Bawaba page: titles, labels, hints, errors, buttons, SMS and receipts. They sit next to [language.md](language.md), which covers direction, bidi and typography.

The test for any sentence: could a person who left school at 15, reading on a phone in a bus, understand it the first time and know what to do next?

## 1. Which Arabic

Write in Modern Standard Arabic, the Arabic of the national press and the evening news, not the Arabic of decrees.

- Short sentences: one idea, about 20 words at most.
- Active voice with a clear subject: "ترسل الوزارة الرد" rather than "يتم إرسال الرد من قبل الوزارة".
- Avoid "يتم" and "تم" when a real verb exists. Keep "تم" only for completed status lines, where people expect it: "تم استلام الطلب".
- Address the person directly as "أنت": "أدخل رقم بطاقتك". Use the masculine imperative by default, as Tunisian administrations do, and never mix forms in the same page.
- No legal references in the body text. "وفق الفصل 12 من الأمر عدد ..." goes in a "المرجع القانوني" note at the bottom, not in the instructions.
- Tunisian words are welcome where they are the official usage: "المعتمدية"، "العمادة"، "بطاقة التعريف الوطنية"، "الطابع الجبائي"، month names "جانفي، فيفري ...". Do not write in Tunisian dialect (دارجة) on official pages.

### Before and after

| Before | After |
| --- | --- |
| يتعين على المترشح إيداع ملفه في الآجال القانونية المحددة لذلك | أرسل ملفك قبل 31/12/2026 |
| يرجى التفضل بإدراج المؤيدات المطلوبة | أضف الوثائق التالية |
| حصل خطأ ما | رقم بطاقة التعريف يتكون من 8 أرقام |
| تمت معالجة طلبكم بنجاح | وصلنا طلبك. رقمك المرجعي ES-2026-018734 |

## 2. French and English

- The French version is written, not machine translated. Same plain style: "Envoyez votre dossier avant le 31/12/2026".
- Use "vous", never "tu".
- English follows the same rules. If a page has no English version, do not show an English link.
- The three versions say the same thing. If a rule changes, all three change in the same release.

## 3. Glossary

Use these words, always the same way. If a ministry uses another official term in its own law, keep that term and add it to the ministry's own list.

| العربية | Français | English | Notes |
| --- | --- | --- | --- |
| مطلب | demande | application | The request the person sends. Not "ملف" when the person is sending it. |
| ملف | dossier | file | The set of documents the administration studies. |
| الرقم المرجعي | numéro de référence | reference number | Always in Plex Mono, never broken across lines. |
| بطاقة التعريف الوطنية | carte d'identité nationale (CIN) | national ID card | Say "بطاقة التعريف" after the first use. |
| المعرف الجبائي | matricule fiscal | tax ID | Format 1234567/X/A/M/000. |
| المعرف البنكي RIB | RIB | bank account number (RIB) | 20 digits. |
| الولاية | gouvernorat | governorate | 24 governorates. |
| المعتمدية | délégation | delegation | Chosen after the governorate. |
| البلدية | commune / municipalité | municipality | |
| الطابع الجبائي | timbre fiscal | revenue stamp | A fee, shown as a line in the payment summary. |
| معلوم | frais | fee | "معاليم" in the plural. |
| وصل | récépissé / reçu | receipt | "وصل إيداع" for a filed request, "وصل دفع" for a payment. |
| مضمون | extrait | certificate extract | "مضمون ولادة", "extrait de naissance". |
| شهادة | attestation / certificat | certificate | |
| قيد الدرس | en cours d'examen | in review | Status name, same as the Status component. |
| مقبول / مرفوض | accepté / refusé | accepted / refused | Status and Stamp words. |
| الهوية الرقمية | identité numérique (Mobile ID) | digital identity | |
| رمز التحقق | code de vérification | verification code | 6 digits, sent by SMS. |
| رسالة قصيرة | SMS | text message | |

## 4. Numbers, dates, money

- Western digits 0 to 9 in all languages. Never Eastern Arabic digits (٠١٢), never mixed in one page.
- Dates in forms and tables: dd/mm/yyyy, for example 07/03/1994. In sentences, write the month: "7 مارس 1994", "7 mars 1994".
- Tunisian month names in Arabic: جانفي، فيفري، مارس، أفريل، ماي، جوان، جويلية، أوت، سبتمبر، أكتوبر، نوفمبر، ديسمبر.
- Times on 24 hours: 10:42, 17:00.
- Money: three decimals with a decimal comma, a space between thousands, then the unit. "15,000 د.ت", "1 250,000 د.ت", "15,000 DT". In the interface, the figure is in Plex Mono and the unit "د.ت" is in Arabic type next to it.
- Durations as a number and a unit: "10 أيام عمل", "48 ساعة". Say working days when you mean working days.
- Phone numbers: +216 printed before the field, the 8 digits grouped 2 3 3: 98 123 456.
- References and IDs are left to right, in mono: ES-2026-018734.

### Counting in Arabic

Arabic has a dual and two plural forms. Write all forms, do not use a "(s)" style shortcut.

| 1 | 2 | 3 to 10 | 11 and more |
| --- | --- | --- | --- |
| خطأ واحد | خطآن | 3 أخطاء | 12 خطأ |
| وثيقة واحدة | وثيقتان | 3 وثائق | 11 وثيقة |
| يوم واحد | يومان | 3 أيام | 15 يومًا |

## 5. Patterns

### Titles

The title says what the person can do: "اطلب المنحة الجامعية", "Demander la bourse universitaire". Not the name of the department.

### Labels and hints

- A label is a noun: "رقم الهاتف الجوال". Not a question, no colon at the end.
- The hint says the format or where to find the information: "كما هو مكتوب على بطاقة التعريف".
- Every field has a number (01, 02 ...) so it can be named in an error summary and on the phone with a help desk.

### Errors

Say what happened and how to fix it, in the words of the field. Never blame the person, never "خطأ" alone.

| Case | Pattern | Example |
| --- | --- | --- |
| Empty | أدخل + label | أدخل رقم بطاقة التعريف |
| Wrong length | label + يتكون من N | رقم الهاتف يتكون من 8 أرقام |
| Wrong format | label + format | الترقيم البريدي يتكون من 4 أرقام |
| Not possible | what is wrong + what is allowed | هذا التاريخ غير موجود، شهر فيفري فيه 28 أو 29 يومًا |
| File | what is wrong + what to do | الملف أكبر من 5 ميغابايت، صوّر الوثيقة من جديد أو اختر ملف PDF أصغر |

The error summary at the top of the page counts the errors in words: "يوجد خطآن في الاستمارة".

### Buttons and links

- A verb that says what happens: "أرسل الطلب", "ادفع 15,000 د.ت", "حمّل الوصل".
- Never "اضغط هنا", "المزيد", "موافق" alone.
- A download link gives the format and the size: "حمّل الوصل، ملف PDF من 80 كيلوبايت".

### Status and confirmation

- The confirmation page starts with the result and the reference: "وصلنا طلبك. رقمك المرجعي ES-2026-018734".
- Then what happens next and when: "تصلك رسالة قصيرة عند الرد، عادة خلال 10 أيام عمل".
- When the person must act, say what and by which date, in one sentence.

### SMS

160 characters, no link shorteners, the reference in every message, the service name first.

- "المنحة الجامعية: وصلنا طلبك ES-2026-018734. نرد خلال 10 أيام عمل."
- "المنحة الجامعية: ينقص ملفك شهادة دخل. أضفها قبل 20/12/2026 من صفحة مطالبي."

The SMS never asks for a password, a code or a card number. Say so on the page that announces the SMS.

## 6. Words to avoid

| Avoid | Use |
| --- | --- |
| يرجى، الرجاء | the verb directly: أدخل، أضف |
| حصل خطأ ما | what went wrong and how to fix it |
| المواطن الكريم | nothing, or "أنت" |
| بوابة الخدمات الإلكترونية الموحدة للنفاذ ... | the name of the service |
| Cliquez ici | a link text that names the destination |
| N/A, --, غير متوفر | say why the value is missing |
