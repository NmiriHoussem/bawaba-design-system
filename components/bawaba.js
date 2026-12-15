/* @ds-bundle: {"format":4,"namespace":"Bawaba","components":[{"name":"Flag"},{"name":"OfficialBanner"},{"name":"Letterhead"},{"name":"BilingualTitle"},{"name":"LanguageSwitch"},{"name":"Button"},{"name":"Link"},{"name":"TextField"},{"name":"CinField"},{"name":"Choices"},{"name":"Note"},{"name":"Status"},{"name":"Stamp"},{"name":"ServiceRegister"},{"name":"Breadcrumb"},{"name":"Steps"},{"name":"Frieze"},{"name":"Footer"},{"name":"DateField"},{"name":"PhoneField"},{"name":"PostalCodeField"},{"name":"RibField"},{"name":"TaxIdField"},{"name":"OtpField"},{"name":"Select"},{"name":"FileUpload"},{"name":"ErrorSummary"},{"name":"Pagination"},{"name":"Search"},{"name":"Table"},{"name":"Accordion"},{"name":"RequestTracker"},{"name":"PaymentSummary"},{"name":"MobileIdSignIn"}]} */
(function () {
  "use strict";
  var React = window.React;
  var h = React.createElement;
  var F = React.Fragment;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  var seq = 0;
  function useUid(prefix, given) { var r = React.useRef(given || prefix + "-" + (++seq)); return r.current; }
  function pick(lang, ar, fr, en) { return lang === "fr" ? fr : lang === "en" ? (en || fr) : ar; }

  /* ---------- icons: 24 grid, 1.5 stroke ---------- */
  var PATHS = { chevron: ["m9 6 6 6-6 6"], arrow: ["M4 12h15", "m13 6 6 6-6 6"], external: ["M14 4h6v6", "M20 4 11 13", "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"] };
  function Icon(p) {
    return h("svg", { className: cx("bw-icon", p.name !== "external" && "bw-flip"), viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
      (PATHS[p.name] || []).map(function (d, i) { return h("path", { key: i, d: d }); }));
  }
  function Loz(p) { return h("span", { className: cx("bw-loz", p.open && "bw-loz-open"), "aria-hidden": "true" }); }

  /* ---------- Flag, Organic Law 99-56 geometry ---------- */
  var STAR_FLAG = "137.5,100 153.047,105.052 153.047,121.399 162.656,108.174 178.203,113.225 168.594,100 178.203,86.775 162.656,91.826 153.047,78.601 153.047,94.948";
  var STAR_EMBLEM = "39.75,50 52.499,54.142 52.499,67.547 60.378,56.702 73.126,60.845 65.247,50 73.126,39.155 60.378,43.298 52.499,32.453 52.499,45.858";
  function Flag(p) {
    var red = { fill: "var(--ahmar)" }, white = { fill: "#FFFFFF" };
    var a11y = p.decorative ? { "aria-hidden": "true" } : { role: "img", "aria-label": p.title || "علم الجمهورية التونسية, Drapeau de la République tunisienne" };
    if (p.variant === "emblem") {
      var s = p.size || 48;
      return h("svg", Object.assign({ className: "bw-flag", viewBox: "0 0 100 100", width: s, height: s }, a11y),
        h("circle", { cx: 50, cy: 50, r: 50, style: red }), h("circle", { cx: 50, cy: 50, r: 41, style: white }),
        h("circle", { cx: 50, cy: 50, r: 30.75, style: red }), h("circle", { cx: 58.2, cy: 50, r: 24.6, style: white }),
        h("polygon", { points: STAR_EMBLEM, style: red }));
    }
    var w = p.size || 72;
    return h("svg", Object.assign({ className: "bw-flag", viewBox: "0 0 300 200", width: w, height: (w * 2) / 3 }, a11y),
      h("rect", { width: 300, height: 200, style: red }), h("circle", { cx: 150, cy: 100, r: 50, style: white }),
      h("circle", { cx: 150, cy: 100, r: 37.5, style: red }), h("circle", { cx: 160, cy: 100, r: 30, style: white }),
      h("polygon", { points: STAR_FLAG, style: red }));
  }

  /* ---------- Official strip: Arabic right, French left, always ---------- */
  function OfficialBanner(p) {
    return h("div", { className: cx("bw-strip", p.compact && "bw-compact"), role: "region", "aria-label": pick(p.lang, "موقع رسمي", "Site officiel", "Official site") },
      h("div", { className: "bw-strip-in", "data-lang": p.lang || "ar" },
        h("div", { className: "bw-strip-fr", lang: "fr", dir: "ltr" }, "Site officiel de la République tunisienne ", h("span", { className: "bw-strip-dom" }, "· .gov.tn")),
        h(Flag, { decorative: true, size: 21 }),
        h("div", { className: "bw-strip-ar", lang: "ar", dir: "rtl" }, "موقع رسمي للجمهورية التونسية ", h("span", { className: "bw-strip-dom" }, "· ", h("bdi", null, ".gov.tn")))));
  }

  /* ---------- Letterhead: the two faces of official paper ---------- */
  function Letterhead(p) {
    var m = p.ministry || {};
    var lang = p.lang || "ar";
    return h("header", { className: cx("bw-lh", p.compact && "bw-compact") },
      h("div", { className: "bw-lh-top", "data-lang": lang },
        h("a", { className: "bw-lh-side bw-lh-fr", href: p.homeHref || "#", lang: "fr", dir: "ltr", tabIndex: lang === "ar" ? -1 : undefined },
          h("span", { className: "bw-lh-state" }, "République tunisienne"), h("span", { className: "bw-lh-name" }, m.fr)),
        h("div", { className: "bw-lh-mark" }, h(Flag, { variant: "emblem", size: 56, title: "الجمهورية التونسية, République tunisienne" })),
        h("a", { className: "bw-lh-side bw-lh-ar", href: p.homeHref || "#", lang: "ar", dir: "rtl", tabIndex: lang === "ar" ? undefined : -1 },
          h("span", { className: "bw-lh-state" }, "الجمهورية التونسية"), h("span", { className: "bw-lh-name" }, m.ar))),
      p.nav || p.showLanguage !== false ? h("nav", { className: "bw-lh-nav", "aria-label": pick(lang, "القائمة الرئيسية", "Menu principal", "Main menu") },
        (p.nav || []).map(function (n) { return h("a", { key: n.label, href: n.href || "#", "aria-current": n.current ? "page" : undefined }, n.label); }),
        p.showLanguage === false ? null : h(LanguageSwitch, { value: lang, hrefs: p.languageHrefs })) : null);
  }

  /* ---------- Bilingual title ---------- */
  function BilingualTitle(p) {
    var Tag = "h" + (p.level || 1);
    return h("div", { className: "bw-bi" },
      h("p", { className: "bw-bi-fr", lang: "fr", dir: "ltr", "aria-hidden": p.lang === "fr" ? undefined : "true" }, p.fr),
      h("span", { className: "bw-bi-rule", "aria-hidden": "true" }),
      h(Tag, { className: "bw-bi-ar", lang: "ar", dir: "rtl" }, p.ar));
  }

  /* ---------- Language switch: words, not flags ---------- */
  var LANGS = [{ code: "ar", label: "عربي" }, { code: "fr", label: "Français" }, { code: "en", label: "English" }];
  function LanguageSwitch(p) {
    var opts = p.options || LANGS, hrefs = p.hrefs || {};
    var out = [];
    opts.forEach(function (o, i) {
      if (i) out.push(h("span", { key: "s" + i, className: "bw-lang-sep", "aria-hidden": "true" }, "·"));
      out.push(h("a", { key: o.code, href: hrefs[o.code] || "#", lang: o.code, hrefLang: o.code, "aria-current": o.code === (p.value || "ar") ? "true" : undefined }, o.label));
    });
    return h("div", { className: "bw-lang", role: "group", "aria-label": "اللغة · Langue" }, out);
  }

  /* ---------- Button ---------- */
  function Button(p) {
    var rest = Object.assign({}, p);
    ["variant", "block", "icon", "href", "className", "children"].forEach(function (k) { delete rest[k]; });
    var cls = cx("bw-btn", "bw-btn-" + (p.variant || "primary"), p.block && "bw-btn-block", p.className);
    var kids = [p.children, p.icon ? h(Icon, { key: "i", name: p.icon }) : null];
    return p.href ? h("a", Object.assign({ className: cls, href: p.href }, rest), kids) : h("button", Object.assign({ type: "button", className: cls }, rest), kids);
  }

  /* ---------- Link ---------- */
  function Link(p) {
    return h("a", { className: "bw-link", href: p.href, target: p.external ? "_blank" : undefined, rel: p.external ? "noopener" : undefined }, p.children,
      p.external ? h(F, null, h(Icon, { name: "external" }), h("span", { className: "bw-sr" }, p.newTabLabel || " (نافذة جديدة · nouvel onglet)")) : null);
  }

  /* ---------- Fields ---------- */
  function FieldShell(p, control, id) {
    var hintId = id + "-h", errId = id + "-e";
    return h("div", { className: "bw-field" },
      h("div", { className: "bw-field-head" }, p.number ? h("span", { className: "bw-field-no", "aria-hidden": "true" }, p.number) : null, h("label", { htmlFor: id }, p.label)),
      p.hint ? h("div", { id: hintId, className: "bw-field-hint" }, p.hint) : null,
      p.error ? h("div", { id: errId, className: "bw-field-error" }, h(Loz), h("span", null, p.error)) : null,
      control([p.hint && hintId, p.error && errId].filter(Boolean).join(" ") || undefined));
  }
  function TextField(p) {
    var id = useUid("bw-f", p.id);
    return FieldShell(p, function (desc) {
      return h("input", { id: id, className: "bw-input", type: p.type || "text", name: p.name, defaultValue: p.defaultValue, autoComplete: p.autoComplete, inputMode: p.inputMode, dir: p.dir || "auto",
        "aria-describedby": desc, "aria-invalid": p.error ? "true" : undefined, style: p.width ? { maxWidth: p.width } : undefined });
    }, id);
  }
  function CinField(p) {
    var id = useUid("bw-cin", p.id);
    return FieldShell(p, function (desc) { return h(Comb, { id: id, n: 8, className: "bw-cin-comb", name: p.name || "cin", defaultValue: p.defaultValue, desc: desc, invalid: !!p.error }); }, id);
  }

  /* ---------- Choices ---------- */
  function Choices(p) {
    var name = useUid("bw-c", p.name), type = p.type || "radio";
    return h("fieldset", { className: "bw-choices" },
      h("legend", null, p.number ? h("span", { className: "bw-field-no", "aria-hidden": "true" }, p.number) : null, h("span", null, p.legend)),
      (p.options || []).map(function (o) {
        var on = type === "radio" ? p.defaultValue === o.value : (p.defaultValue || []).indexOf(o.value) > -1;
        return h("label", { key: o.value, className: cx("bw-choice", type === "radio" && "bw-choice-radio") },
          h("input", { type: type, name: name, value: o.value, defaultChecked: on }),
          h("span", { className: "bw-choice-mark", "aria-hidden": "true" }),
          h("span", { className: "bw-choice-text" }, h("span", null, o.label), o.hint ? h("span", { className: "bw-choice-hint" }, o.hint) : null));
      }));
  }

  /* ---------- Note ---------- */
  var NOTE_KEYS = { info: ["ملاحظة", "Note", "Note"], done: ["تمّ", "C’est fait", "Done"], attention: ["انتبه", "Attention", "Attention"], error: ["خطأ", "Erreur", "Error"] };
  function Note(p) {
    var tone = p.tone || "info", k = NOTE_KEYS[tone] || NOTE_KEYS.info;
    return h("div", { className: cx("bw-note", "bw-note-" + tone), role: tone === "error" ? "alert" : "status", tabIndex: tone === "error" ? -1 : undefined },
      h("div", { className: "bw-note-key" }, h(Loz, { open: tone === "info" }), h("span", null, p.label || pick(p.lang, k[0], k[1], k[2]))),
      h("div", { className: "bw-note-body" }, p.title ? h("p", { className: "bw-note-title" }, p.title) : null, h("p", null, p.children)));
  }

  /* ---------- Status ---------- */
  function Status(p) {
    var tone = p.tone || "received";
    return h("span", { className: cx("bw-status", "bw-status-" + tone) }, h(Loz, { open: tone === "received" }), h("span", null, p.children));
  }

  /* ---------- Stamp: the verdict, drawn in worn ink ---------- */
  var STAMP_WORDS = { accepted: ["مقبول", "ACCEPTÉ"], refused: ["مرفوض", "REFUSÉ"], pending: ["قيد الدرس", "EN COURS"], received: ["وصل", "REÇU"] };
  function Stamp(p) {
    var tone = p.tone || "accepted", w = STAMP_WORDS[tone] || STAMP_WORDS.accepted;
    var ar = p.ar || w[0], fr = p.fr || w[1], fid = useUid("bw-ink");
    var ink = { fill: "currentColor" }, line = { fill: "none", stroke: "currentColor" };
    return h("span", { className: cx("bw-stamp", "bw-stamp-" + tone), role: "img", "aria-label": ar + ", " + fr + (p.date ? ", " + p.date : "") },
      h("svg", { viewBox: "0 0 240 124", "aria-hidden": "true" },
        h("defs", null, h("filter", { id: fid, x: "-5%", y: "-5%", width: "110%", height: "110%" },
          h("feTurbulence", { type: "fractalNoise", baseFrequency: "0.035", numOctaves: 2, seed: 7, result: "warp" }),
          h("feDisplacementMap", { in: "SourceGraphic", in2: "warp", scale: 2.5, result: "rough" }),
          h("feTurbulence", { type: "fractalNoise", baseFrequency: "1.1", numOctaves: 1, seed: 3, result: "grain" }),
          h("feColorMatrix", { in: "grain", type: "matrix", values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 1.9", result: "holes" }),
          h("feComposite", { in: "rough", in2: "holes", operator: "in" }))),
        h("g", { filter: "url(#" + fid + ")" },
          h("rect", { x: 4, y: 4, width: 232, height: 116, rx: 7, style: Object.assign({ strokeWidth: 3.5 }, line) }),
          h("rect", { x: 11, y: 11, width: 218, height: 102, rx: 3, style: Object.assign({ strokeWidth: 1.25 }, line) }),
          h("text", { x: 120, y: 58, textAnchor: "middle", direction: "rtl", style: Object.assign({ fontFamily: "var(--font-display)", fontSize: "38px", fontWeight: 600 }, ink) }, ar),
          h("line", { x1: 40, x2: 200, y1: 72, y2: 72, style: Object.assign({ strokeWidth: 1 }, line) }),
          h("text", { x: 120, y: 92, textAnchor: "middle", style: Object.assign({ fontFamily: "var(--font-sans)", fontSize: "15px", fontWeight: 600, letterSpacing: "0.14em" }, ink) }, fr),
          p.date ? h("text", { x: 120, y: 107, textAnchor: "middle", style: Object.assign({ fontFamily: "var(--font-mono)", fontSize: "11px" }, ink) }, p.date) : null)));
  }

  /* ---------- Register of services ---------- */
  function ServiceRegister(p) {
    return h("ol", { className: "bw-reg" }, (p.items || []).map(function (it, i) {
      return h("li", { key: i, className: "bw-reg-row" },
        h("span", { className: "bw-reg-n", "aria-hidden": "true" }, it.n || String(i + 1).padStart(2, "0")),
        h("div", null, h("h3", { className: "bw-reg-title" }, h("a", { className: "bw-reg-link", href: it.href || "#" }, it.title)), it.description ? h("p", { className: "bw-reg-desc" }, it.description) : null),
        h("div", { className: "bw-reg-meta" }, it.delay ? h("span", null, it.delay) : null, it.fee ? h("span", null, it.fee) : null),
        h("span", { className: "bw-reg-go" }, h(Icon, { name: "chevron" })));
    }));
  }

  /* ---------- Breadcrumb ---------- */
  function Breadcrumb(p) {
    var items = p.items || [];
    return h("nav", { className: "bw-crumbs", "aria-label": p.label || "مسار التصفح · Fil d’Ariane" },
      h("ol", null, items.map(function (it, i) {
        var last = i === items.length - 1;
        return h("li", { key: i }, last ? h("span", { "aria-current": "page" }, it.label) : h(F, null, h("a", { href: it.href || "#" }, it.label), h("span", { className: "bw-crumbs-sep", "aria-hidden": "true" }, "/")));
      })));
  }

  /* ---------- Steps ---------- */
  function Steps(p) {
    var steps = p.steps || [], cur = p.current || 1, n = steps.length;
    var folio = pick(p.lang, "الصفحة " + cur + " من " + n, "Page " + cur + " sur " + n, "Page " + cur + " of " + n);
    return h("div", { className: "bw-steps" },
      h("div", { className: "bw-steps-label" }, h("span", { className: "bw-steps-folio" }, folio), h("strong", null, steps[cur - 1])),
      h("ol", { className: "bw-steps-track", "aria-hidden": "true" }, steps.map(function (s, i) {
        return h("li", { key: i, "data-state": i + 1 < cur ? "done" : i + 1 === cur ? "current" : "todo", title: s });
      })));
  }

  /* ---------- Frieze: Qallaline tiles, the one rich band ---------- */
  function Frieze() {
    var id = useUid("bw-tile");
    var c = function (v) { return { fill: "var(--zellij-" + v + ")" }; };
    return h("svg", { className: "bw-frieze", "aria-hidden": "true", preserveAspectRatio: "none" },
      h("defs", null, h("pattern", { id: id, width: 32, height: 32, patternUnits: "userSpaceOnUse" },
        h("rect", { width: 32, height: 32, style: c("glaze") }),
        [[0, 0], [32, 0], [0, 32], [32, 32]].map(function (q, i) { return h("circle", { key: "q" + i, cx: q[0], cy: q[1], r: 9, style: c("cobalt") }); }),
        [[16, 0], [16, 32], [0, 16], [32, 16]].map(function (q, i) { return h("polygon", { key: "d" + i, points: (q[0]) + "," + (q[1] - 4) + " " + (q[0] + 4) + "," + q[1] + " " + q[0] + "," + (q[1] + 4) + " " + (q[0] - 4) + "," + q[1], style: c("ochre") }); }),
        h("rect", { x: 9.5, y: 9.5, width: 13, height: 13, style: Object.assign({ stroke: "var(--zellij-manganese)", strokeWidth: 0.75 }, c("green")) }),
        h("rect", { x: 9.5, y: 9.5, width: 13, height: 13, transform: "rotate(45 16 16)", style: Object.assign({ stroke: "var(--zellij-manganese)", strokeWidth: 0.75 }, c("green")) }),
        h("circle", { cx: 16, cy: 16, r: 3, style: c("ochre") }))),
      h("rect", { width: "100%", height: "100%", fill: "url(#" + id + ")" }),
      h("rect", { width: "100%", height: 2, style: c("manganese") }),
      h("rect", { y: "30", width: "100%", height: 2, style: c("manganese") }));
  }

  /* ---------- Footer ---------- */
  function Footer(p) {
    var m = p.ministry || {}, lang = p.lang || "ar";
    return h(F, null, h(Frieze),
      h("footer", { className: "bw-footer" },
        h("div", { className: "bw-footer-in" },
          h("div", { className: "bw-footer-top" }, h(Flag, { variant: "emblem", decorative: true, size: 40 }),
            h("div", null, h("div", { className: "bw-footer-name" }, pick(lang, m.ar, m.fr)), h("div", { className: "bw-footer-state" }, pick(lang, "الجمهورية التونسية", "République tunisienne", "Republic of Tunisia")))),
          h("ul", { className: "bw-footer-links" }, (p.links || []).map(function (l) { return h("li", { key: l.label }, h("a", { href: l.href || "#" }, l.label)); })),
          p.legal ? h("div", { className: "bw-footer-legal" }, p.legal) : null)));
  }


  /* ---------- Combs: one real input over drawn cells (postal code, OTP, date parts) ---------- */
  function digitsOnly(n) { return function (e) { e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, n); }; }
  function Comb(p) {
    return h("span", { className: cx("bw-comb", p.className, p.invalid && "bw-invalid"), style: { "--n": p.n, "--cell": p.cell ? p.cell + "px" : undefined } }, h("input", { id: p.id, name: p.name, inputMode: "numeric", pattern: "[0-9]{" + p.n + "}", maxLength: p.n, autoComplete: p.autoComplete || "off", dir: "ltr", spellCheck: false,
      defaultValue: p.defaultValue, "aria-describedby": p.desc, "aria-invalid": p.invalid ? "true" : undefined, "aria-label": p.ariaLabel, onInput: digitsOnly(p.n) }));
  }
  function PartsShell(p, parts) {
    var id = useUid("bw-p", p.id), hintId = id + "-h", errId = id + "-e";
    return h("fieldset", { className: "bw-field bw-parts-field", "aria-describedby": [p.hint && hintId, p.error && errId].filter(Boolean).join(" ") || undefined },
      h("legend", { className: "bw-field-head" }, p.number ? h("span", { className: "bw-field-no", "aria-hidden": "true" }, p.number) : null, h("span", { className: "bw-legend-text" }, p.label)),
      p.hint ? h("div", { id: hintId, className: "bw-field-hint" }, p.hint) : null,
      p.error ? h("div", { id: errId, className: "bw-field-error" }, h(Loz), h("span", null, p.error)) : null,
      parts);
  }
  function Part(id, caption, control, below) {
    return h("div", { className: "bw-part" }, below ? null : h("label", { htmlFor: id, className: "bw-part-cap" }, caption), control, below ? h("label", { htmlFor: id, className: "bw-part-cap" }, caption) : null);
  }

  /* ---------- DateField: day, month, year ---------- */
  function DateField(p) {
    var base = useUid("bw-d", p.id), v = p.defaultValue || {}, bad = p.errorPart, name = p.name || "date";
    var caps = p.captions || [pick(p.lang, "اليوم", "Jour", "Day"), pick(p.lang, "الشهر", "Mois", "Month"), pick(p.lang, "السنة", "Année", "Year")];
    var auto = p.autoComplete === "bday" ? ["bday-day", "bday-month", "bday-year"] : [];
    return PartsShell(p, h("div", { className: "bw-parts" },
      Part(base + "-d", caps[0], h(Comb, { id: base + "-d", n: 2, cell: 36, name: name + "-day", defaultValue: v.day, autoComplete: auto[0], invalid: p.error && (!bad || bad === "day") })),
      Part(base + "-m", caps[1], h(Comb, { id: base + "-m", n: 2, cell: 36, name: name + "-month", defaultValue: v.month, autoComplete: auto[1], invalid: p.error && (!bad || bad === "month") })),
      Part(base + "-y", caps[2], h(Comb, { id: base + "-y", n: 4, cell: 36, name: name + "-year", defaultValue: v.year, autoComplete: auto[2], invalid: p.error && (!bad || bad === "year") }))));
  }

  /* ---------- PhoneField: +216 printed, 8 digits ---------- */
  function groupPhone(e) {
    var d = e.target.value.replace(/[^0-9]/g, "");
    if (d.length > 8 && d.indexOf("216") === 0) d = d.slice(3);
    d = d.slice(0, 8);
    e.target.value = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 8)].filter(Boolean).join(" ");
  }
  function PhoneField(p) {
    var id = useUid("bw-tel", p.id);
    return FieldShell(p, function (desc) {
      return h("div", { className: cx("bw-phone", p.error && "bw-invalid"), dir: "ltr" },
        h("span", { className: "bw-phone-code", "aria-hidden": "true" }, p.countryCode || "+216"),
        h("input", { id: id, className: "bw-phone-input", type: "tel", name: p.name || "phone", inputMode: "numeric", autoComplete: "tel-national", defaultValue: p.defaultValue, maxLength: 10,
          "aria-describedby": desc, "aria-invalid": p.error ? "true" : undefined, onInput: groupPhone }));
    }, id);
  }

  /* ---------- PostalCodeField ---------- */
  function PostalCodeField(p) {
    var id = useUid("bw-zip", p.id);
    return FieldShell(p, function (desc) { return h(Comb, { id: id, n: 4, name: p.name || "postal-code", autoComplete: "postal-code", defaultValue: p.defaultValue, desc: desc, invalid: !!p.error }); }, id);
  }

  /* ---------- RibField: bank 2, branch 3, account 13, key 2 ---------- */
  var RIB_PARTS = [["bank", 2], ["branch", 3], ["account", 13], ["key", 2]];
  function RibField(p) {
    var base = useUid("bw-rib", p.id), v = p.defaultValue || "", ref = React.useRef(null), at = 0;
    var caps = p.captions || [pick(p.lang, "البنك", "Banque", "Bank"), pick(p.lang, "الفرع", "Agence", "Branch"), pick(p.lang, "رقم الحساب", "N° de compte", "Account"), pick(p.lang, "المفتاح", "Clé", "Key")];
    function onPaste(e) {
      var d = (e.clipboardData || window.clipboardData).getData("text").replace(/[^0-9]/g, "");
      if (d.length !== 20) return;
      e.preventDefault(); var ins = ref.current.querySelectorAll("input"), k = 0;
      RIB_PARTS.forEach(function (rp, i) { ins[i].value = d.slice(k, k + rp[1]); k += rp[1]; });
    }
    return PartsShell(p, h("div", { className: "bw-parts bw-parts-ltr", dir: "ltr", ref: ref, onPaste: onPaste }, RIB_PARTS.map(function (rp, i) {
      var val = v.replace(/[^0-9]/g, "").slice(at, at + rp[1]); at += rp[1];
      var pid = base + "-" + rp[0];
      return h(React.Fragment, { key: rp[0] }, Part(pid, caps[i], h("input", { id: pid, className: "bw-seg", style: { "--chars": rp[1] }, name: (p.name || "rib") + "-" + rp[0], inputMode: "numeric", maxLength: rp[1], defaultValue: val || undefined, dir: "ltr", autoComplete: "off",
        "aria-invalid": p.error && (!p.errorPart || p.errorPart === rp[0]) ? "true" : undefined, onInput: digitsOnly(rp[1]) }), true));
    })));
  }

  /* ---------- TaxIdField: matricule fiscal 1234567/X/A/M/000 ---------- */
  var MF_PARTS = [["number", 7, "numeric"], ["key", 1, "text"], ["vat", 1, "text"], ["category", 1, "text"], ["establishment", 3, "numeric"]];
  function TaxIdField(p) {
    var base = useUid("bw-mf", p.id), v = (p.defaultValue || "").split("/");
    var caps = p.captions || [pick(p.lang, "الرقم", "Numéro", "Number"), pick(p.lang, "المفتاح", "Clé", "Key"), pick(p.lang, "الأداء", "TVA", "VAT"), pick(p.lang, "الصنف", "Catégorie", "Category"), pick(p.lang, "المؤسسة", "Établissement", "Establishment")];
    var kids = [];
    MF_PARTS.forEach(function (mp, i) {
      if (i) kids.push(h("span", { key: "s" + i, className: "bw-seg-slash", "aria-hidden": "true" }, "/"));
      var pid = base + "-" + mp[0];
      kids.push(h(React.Fragment, { key: mp[0] }, Part(pid, caps[i], h("input", { id: pid, className: "bw-seg", style: { "--chars": mp[1] }, name: (p.name || "mf") + "-" + mp[0], inputMode: mp[2], maxLength: mp[1], defaultValue: v[i] || undefined, dir: "ltr", autoComplete: "off", autoCapitalize: "characters",
        "aria-invalid": p.error && (!p.errorPart || p.errorPart === mp[0]) ? "true" : undefined,
        onInput: mp[2] === "numeric" ? digitsOnly(mp[1]) : function (e) { e.target.value = e.target.value.replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 1); } }), true)));
    });
    return PartsShell(p, h("div", { className: "bw-parts bw-parts-ltr", dir: "ltr" }, kids));
  }

  /* ---------- OtpField: 6 digits from an SMS ---------- */
  function OtpField(p) {
    var id = useUid("bw-otp", p.id);
    return h("div", { className: "bw-otp" },
      FieldShell(p, function (desc) { return h(Comb, { id: id, n: 6, cell: 48, className: "bw-comb-l", name: p.name || "code", autoComplete: "one-time-code", defaultValue: p.defaultValue, desc: desc, invalid: !!p.error }); }, id),
      p.resendIn ? h("p", { className: "bw-otp-timer", "aria-live": "polite" }, pick(p.lang, "يمكنك طلب رمز جديد بعد ", "Nouveau code possible dans ", "You can ask for a new code in "), h("bdi", { className: "bw-num" }, p.resendIn))
        : h("a", { className: "bw-link", href: p.resendHref || "#", onClick: p.onResend }, p.resendLabel || pick(p.lang, "أرسل رمزًا جديدًا", "Envoyer un nouveau code", "Send a new code")));
  }

  /* ---------- Select ---------- */
  function Select(p) {
    var id = useUid("bw-sel", p.id);
    return FieldShell(p, function (desc) {
      return h("div", { className: cx("bw-select", p.disabled && "bw-select-off") },
        h("select", { id: id, name: p.name, defaultValue: p.defaultValue || "", disabled: p.disabled, "aria-describedby": desc, "aria-invalid": p.error ? "true" : undefined, autoComplete: p.autoComplete },
          h("option", { value: "", disabled: true }, p.placeholder || pick(p.lang, "اختر", "Choisir", "Choose")),
          (p.options || []).map(function (o) { return h("option", { key: o.value, value: o.value }, o.label); })),
        h("svg", { className: "bw-icon bw-select-chev", viewBox: "0 0 24 24", "aria-hidden": "true" }, h("path", { d: "m6 9 6 6 6-6" })));
    }, id);
  }

  /* ---------- FileUpload ---------- */
  function FileUpload(p) {
    var id = useUid("bw-file", p.id), files = p.files || [];
    return FieldShell(p, function (desc) {
      return h("div", { className: "bw-upload" },
        p.hideZone ? null : h("div", { className: cx("bw-upload-zone", p.error && "bw-invalid") },
          h("input", { id: id, className: "bw-sr", type: "file", name: p.name, accept: p.accept || "image/jpeg,image/png,application/pdf", multiple: p.multiple, capture: p.capture, "aria-describedby": desc, "aria-invalid": p.error ? "true" : undefined }),
          h("label", { htmlFor: id, className: "bw-btn bw-btn-secondary" }, p.buttonLabel || pick(p.lang, "اختر ملفًا", "Choisir un fichier", "Choose a file")),
          h("p", { className: "bw-upload-hint" }, p.zoneHint || pick(p.lang, "أو اسحب الملف هنا، أو صوّر الوثيقة بهاتفك", "ou glissez le fichier ici, ou photographiez le document", "or drop the file here, or take a photo with your phone"))),
        files.length ? h("ul", { className: "bw-files" }, files.map(function (f, i) {
          var st = f.state || "done";
          return h("li", { key: i, className: cx("bw-file", "bw-file-" + st) },
            h("div", { className: "bw-file-info" },
              st === "uploading" ? null : h("span", { className: "bw-file-loz bw-status-" + (st === "error" ? "refused" : "accepted") }, h(Loz)),
              h("div", null, h("bdi", { className: "bw-file-name" }, f.name), h("div", { className: "bw-file-size" }, f.size))),
            h("div", { className: "bw-file-acts" }, (f.actions || (st === "uploading" ? [{ label: pick(p.lang, "إلغاء", "Annuler", "Cancel") }] : st === "error" ? [{ label: pick(p.lang, "اختر ملفًا آخر", "Choisir un autre fichier", "Choose another file") }] : [{ label: pick(p.lang, "إعادة التصوير", "Reprendre la photo", "Retake") }, { label: pick(p.lang, "حذف", "Supprimer", "Remove") }])).map(function (a, j) {
              return h("a", { key: j, className: "bw-link", href: a.href || "#", onClick: a.onClick }, a.label, h("span", { className: "bw-sr" }, " " + f.name));
            })),
            st === "uploading" ? h("div", { className: "bw-file-progress" }, h("progress", { max: 100, value: f.progress || 0, "aria-label": f.name }), h("span", { className: "bw-num" }, (f.progress || 0) + "%")) : null);
        })) : null);
    }, id);
  }

  /* ---------- ErrorSummary ---------- */
  function ErrorSummary(p) {
    var ref = React.useRef(null), tid = useUid("bw-es", p.id) + "-t";
    React.useEffect(function () { if (p.autoFocus !== false && ref.current) ref.current.focus(); }, []);
    return h("div", { className: "bw-errsum", role: "alert", tabIndex: -1, ref: ref, "aria-labelledby": tid },
      h("h2", { id: tid, className: "bw-errsum-title" }, h(Loz), h("span", null, p.title)),
      p.intro ? h("p", { className: "bw-errsum-intro" }, p.intro) : null,
      h("ul", null, (p.errors || []).map(function (e, i) {
        return h("li", { key: i }, e.number ? h("span", { className: "bw-field-no", "aria-hidden": "true" }, e.number) : null, h("a", { className: "bw-link", href: e.href || "#" }, e.text));
      })));
  }

  /* ---------- Pagination ---------- */
  function pageList(cur, total) {
    var set = {}, out = [];
    [1, total, cur - 1, cur, cur + 1].forEach(function (n) { if (n >= 1 && n <= total) set[n] = true; });
    Object.keys(set).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n, i, arr) { if (i && n - arr[i - 1] > 1) out.push("gap" + n); out.push(n); });
    return out;
  }
  function Pagination(p) {
    var cur = Number(p.current) || 1, total = Number(p.total) || 1, href = p.href || function (n) { return "?page=" + n; };
    return h("nav", { className: "bw-pages", "aria-label": p.label || pick(p.lang, "الصفحات", "Pagination", "Pages") },
      cur > 1 ? h("a", { className: "bw-link bw-pages-prev", href: href(cur - 1), rel: "prev" }, h(Icon, { name: "arrow" }), pick(p.lang, "السابق", "Précédent", "Previous")) : h("span", { className: "bw-pages-prev bw-pages-off" }, pick(p.lang, "السابق", "Précédent", "Previous")),
      h("ol", null, pageList(cur, total).map(function (n) {
        if (typeof n === "string") return h("li", { key: n, className: "bw-pages-gap", "aria-hidden": "true" }, "…");
        return h("li", { key: n }, n === cur ? h("span", { className: "bw-pages-cur", "aria-current": "page" }, n) : h("a", { className: "bw-link", href: href(n), "aria-label": pick(p.lang, "الصفحة ", "Page ", "Page ") + n }, n));
      })),
      cur < total ? h("a", { className: "bw-link bw-pages-next", href: href(cur + 1), rel: "next" }, pick(p.lang, "التالي", "Suivant", "Next"), h(Icon, { name: "arrow" })) : h("span", { className: "bw-pages-next bw-pages-off" }, pick(p.lang, "التالي", "Suivant", "Next")));
  }

  /* ---------- Search ---------- */
  function Search(p) {
    var id = useUid("bw-q", p.id), sug = p.suggestions || [];
    return h("form", { className: "bw-search", role: "search", action: p.action, onSubmit: p.onSubmit },
      h("label", { htmlFor: id, className: "bw-search-label" }, p.label || pick(p.lang, "ابحث في الخدمات", "Rechercher un service", "Search services")),
      h("div", { className: "bw-search-bar" },
        h("div", { className: "bw-search-input" },
          h("svg", { className: "bw-icon", viewBox: "0 0 24 24", "aria-hidden": "true" }, h("circle", { cx: 10.5, cy: 10.5, r: 6.5 }), h("path", { d: "m15.5 15.5 5 5" })),
          h("input", { id: id, type: "search", name: p.name || "q", defaultValue: p.defaultValue, placeholder: p.placeholder, autoComplete: "off", "aria-controls": sug.length ? id + "-s" : undefined })),
        h("button", { type: "submit", className: "bw-btn bw-btn-primary" }, p.buttonLabel || pick(p.lang, "ابحث", "Rechercher", "Search"))),
      sug.length ? h("ul", { id: id + "-s", className: "bw-search-sug" }, sug.map(function (s, i) {
        return h("li", { key: i }, h("a", { className: "bw-link", href: s.href || "#" }, s.title), s.meta ? h("span", null, s.meta) : null);
      })) : null);
  }

  /* ---------- Table ---------- */
  function Table(p) {
    var cols = p.columns || [];
    return h("div", { className: "bw-table-wrap" }, h("table", { className: "bw-table" },
      p.caption ? h("caption", null, p.caption) : null,
      h("thead", null, h("tr", null, cols.map(function (c) { return h("th", { key: c.key, scope: "col", className: cx(c.mono && "bw-td-mono", c.align === "end" && "bw-td-end") }, c.label || h("span", { className: "bw-sr" }, c.srLabel || "")); }))),
      h("tbody", null, (p.rows || []).map(function (r, i) {
        return h("tr", { key: i }, cols.map(function (c) {
          var v = r[c.key];
          if (v && typeof v === "object" && !React.isValidElement(v)) v = v.tone ? h(Status, { tone: v.tone }, v.label) : v.href ? h("a", { className: "bw-link", href: v.href }, v.label) : v.label;
          return h("td", { key: c.key, "data-label": c.label || undefined, className: cx(c.mono && "bw-td-mono", c.align === "end" && "bw-td-end") }, c.mono ? h("bdi", null, v) : v);
        }));
      }))));
  }

  /* ---------- Accordion ---------- */
  function Accordion(p) {
    return h("div", { className: "bw-acc" }, (p.items || []).map(function (it, i) {
      return h("details", { key: i, className: "bw-acc-item", open: it.open },
        h("summary", null, h(p.headingLevel ? "h" + p.headingLevel : "span", { className: "bw-acc-q" }, it.question), h("span", { className: "bw-acc-mark", "aria-hidden": "true" })),
        h("div", { className: "bw-acc-a" }, it.answer));
    }));
  }

  /* ---------- RequestTracker ---------- */
  var TRACK_WORDS = { done: ["تمّ", "Fait", "Done"], current: ["الآن", "En cours", "Now"], action: ["مطلوب منك", "À faire", "Your turn"], todo: ["لاحقًا", "À venir", "Later"] };
  function RequestTracker(p) {
    return h("ol", { className: "bw-track", "aria-label": p.label || pick(p.lang, "مراحل الطلب", "Étapes de la demande", "Request steps") }, (p.steps || []).map(function (s, i) {
      var st = s.state || "todo", w = TRACK_WORDS[st] || TRACK_WORDS.todo;
      return h("li", { key: i, className: "bw-track-step bw-track-" + st, "aria-current": st === "current" || st === "action" ? "step" : undefined },
        h("span", { className: "bw-track-mark", "aria-hidden": "true" }, h(Loz, { open: st === "todo" || st === "current" })),
        h("div", { className: "bw-track-body" },
          h("p", { className: "bw-track-title" }, h("span", { className: "bw-sr" }, pick(p.lang, w[0], w[1], w[2]) + ": "), s.title),
          s.date ? h("p", { className: "bw-track-date bw-num" }, h("bdi", null, s.date)) : null,
          s.detail ? h("p", { className: "bw-track-detail" }, s.detail) : null,
          s.children || null));
    }));
  }

  /* ---------- PaymentSummary ---------- */
  function Amount(p) { return h("span", { className: "bw-amount" }, h("bdi", { className: "bw-num" }, p.value), h("span", { className: "bw-amount-unit" }, p.unit || "د.ت")); }
  function PaymentSummary(p) {
    var name = useUid("bw-pay"), paid = p.paid;
    return h("section", { className: "bw-pay", "aria-label": p.title },
      h("h3", { className: "bw-pay-title" }, p.title || (paid ? pick(p.lang, "تم الدفع", "Paiement effectué", "Paid") : pick(p.lang, "معاليم الطلب", "Frais de la demande", "Fees"))),
      h("dl", { className: "bw-pay-lines" },
        (p.lines || []).map(function (l, i) { return h("div", { key: i, className: "bw-pay-line" }, h("dt", null, l.label), h("dd", null, h(Amount, { value: l.amount, unit: p.unit }))); }),
        p.total ? h("div", { className: "bw-pay-line bw-pay-total" }, h("dt", null, p.total.label || pick(p.lang, "المجموع", "Total", "Total")), h("dd", null, h(Amount, { value: p.total.amount, unit: p.unit }))) : null),
      paid ? h("div", { className: "bw-pay-paid" },
          h("p", null, h("span", { className: "bw-status-accepted" }, h(Loz)), " ", paid.text),
          paid.reference ? h("p", { className: "bw-pay-ref" }, h("span", null, paid.referenceLabel || pick(p.lang, "رقم العملية", "N° d’opération", "Transaction")), " ", h("bdi", { className: "bw-num" }, paid.reference)) : null,
          paid.receiptHref ? h("a", { className: "bw-link", href: paid.receiptHref }, paid.receiptLabel) : null)
        : h(F, null,
          p.methods && p.methods.length ? h("fieldset", { className: "bw-pay-methods" }, h("legend", null, p.methodsLabel || pick(p.lang, "طريقة الدفع", "Moyen de paiement", "Payment method")),
            p.methods.map(function (m) {
              return h("label", { key: m.value, className: "bw-pay-method" }, h("input", { type: "radio", name: name, value: m.value, defaultChecked: m.value === p.defaultMethod }),
                h("span", { className: "bw-pay-dot", "aria-hidden": "true" }), h("span", { className: "bw-choice-text" }, h("span", { className: "bw-pay-mname" }, m.label), m.note ? h("span", { className: "bw-choice-hint" }, m.note) : null));
            })) : null,
          h(Button, { variant: "primary", block: true, onClick: p.onPay }, p.payLabel),
          p.terms ? h("p", { className: "bw-pay-terms" }, p.terms) : null));
  }

  /* ---------- MobileIdSignIn ---------- */
  function MobileIdSignIn(p) {
    var step = p.step || "start", lang = p.lang;
    return h("section", { className: "bw-mid", "aria-live": "polite" },
      h("h2", { className: "bw-mid-title" }, p.title || pick(lang, "الدخول بالهوية الرقمية", "Connexion avec l’identité numérique", "Sign in with your digital identity")),
      step === "start" ? h(F, null,
        h("p", null, p.intro || pick(lang, "استعمل Mobile ID على هاتفك. لا حاجة إلى كلمة سر جديدة.", "Utilisez Mobile ID sur votre téléphone. Pas de nouveau mot de passe.", "Use Mobile ID on your phone. No new password.")),
        h(PhoneField, { label: p.phoneLabel || pick(lang, "رقم الهاتف المرتبط بالهوية الرقمية", "Numéro lié à votre identité numérique", "Phone number linked to your digital identity"), name: "mobile-id-phone", error: p.error }),
        h(Button, { variant: "primary", onClick: p.onContinue }, p.continueLabel || pick(lang, "واصل", "Continuer", "Continue")),
        p.alternativeHref ? h("a", { className: "bw-link", href: p.alternativeHref }, p.alternativeLabel || pick(lang, "ليس لديك هوية رقمية؟ ادخل برمز يصلك في رسالة قصيرة", "Pas d’identité numérique ? Recevez un code par SMS", "No digital identity? Get a code by text message")) : null)
      : step === "waiting" ? h(F, null,
        h("p", null, p.intro || pick(lang, "أرسلنا طلبًا إلى هاتفك. افتح التطبيق وتأكد أن الرمز نفسه يظهر هناك، ثم أدخل رمزك السري.", "Nous avons envoyé une demande à votre téléphone. Vérifiez que le même code s’affiche, puis saisissez votre code secret.", "We sent a request to your phone. Check that the same code appears there, then enter your PIN.")),
        h("p", { className: "bw-mid-code", dir: "ltr", "aria-label": (p.code || "").split("").join(" ") }, p.code),
        p.timer ? h("p", { className: "bw-mid-timer" }, pick(lang, "ينتهي الطلب بعد ", "La demande expire dans ", "The request expires in "), h("bdi", { className: "bw-num" }, p.timer)) : null,
        h("a", { className: "bw-link", href: p.resendHref || "#", onClick: p.onResend }, p.resendLabel || pick(lang, "لم يصلك الطلب؟ أعد الإرسال", "Rien reçu ? Renvoyer", "Nothing arrived? Send again")))
      : h(F, null,
        h("p", { className: "bw-mid-ok" }, h("span", { className: "bw-status-accepted" }, h(Loz)), " ", pick(lang, "تم التحقق من هويتك", "Identité vérifiée", "Identity confirmed")),
        h("p", { className: "bw-mid-name" }, p.name),
        p.who ? h("p", { className: "bw-mid-who" }, p.who) : null,
        h(Button, { variant: "primary", onClick: p.onContinue }, p.continueLabel || pick(lang, "واصل إلى الخدمة", "Continuer vers le service", "Continue to the service"))));
  }

  window.Bawaba = Object.assign(window.Bawaba || {}, { Flag: Flag, OfficialBanner: OfficialBanner, Letterhead: Letterhead, BilingualTitle: BilingualTitle, LanguageSwitch: LanguageSwitch, Button: Button, Link: Link, TextField: TextField, CinField: CinField, Choices: Choices, Note: Note, Status: Status, Stamp: Stamp, ServiceRegister: ServiceRegister, Breadcrumb: Breadcrumb, Steps: Steps, Frieze: Frieze, Footer: Footer, DateField: DateField, PhoneField: PhoneField, PostalCodeField: PostalCodeField, RibField: RibField, TaxIdField: TaxIdField, OtpField: OtpField, Select: Select, FileUpload: FileUpload, ErrorSummary: ErrorSummary, Pagination: Pagination, Search: Search, Table: Table, Accordion: Accordion, RequestTracker: RequestTracker, PaymentSummary: PaymentSummary, MobileIdSignIn: MobileIdSignIn });
})();
