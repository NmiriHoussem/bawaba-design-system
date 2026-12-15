/*
 * Bawaba, mount components from plain HTML, no build step.
 *
 *   <div data-bw="Button" data-props='{"variant":"primary","icon":"arrow"}'>قدّم المطلب</div>
 *
 * Load order: React 18 and ReactDOM 18 (UMD), components/bawaba.js, then this file.
 * data-props is JSON. The element's text, if any, becomes `children`.
 * Call window.Bawaba.mount(root) again after inserting new markup.
 * MIT licence.
 */
(function () {
  "use strict";
  function mount(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-bw]:not([data-bw-mounted])");
    Array.prototype.forEach.call(nodes, function (el) {
      var name = el.getAttribute("data-bw");
      var Comp = window.Bawaba && window.Bawaba[name];
      if (!Comp) { console.warn("Bawaba: unknown component " + name); return; }
      var props = {};
      var raw = el.getAttribute("data-props");
      if (raw) {
        try { props = JSON.parse(raw); } catch (e) { console.warn("Bawaba: bad data-props on " + name, e); }
      }
      var text = el.textContent.trim();
      if (text && props.children == null) props.children = text;
      el.textContent = "";
      el.setAttribute("data-bw-mounted", "");
      window.ReactDOM.createRoot(el).render(window.React.createElement(Comp, props));
    });
  }
  window.Bawaba = window.Bawaba || {};
  window.Bawaba.mount = mount;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { mount(); });
  else mount();
})();
