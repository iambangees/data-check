/* DataCheck Naija icon registry — custom SVG icons, zero emoji UI (UMD).
   Bangees icon system: 24px grid, 1.8 stroke, rounded caps/joins,
   currentColor. Same system as the hub + CutLab v2, copied in so this
   project stays self-contained. Brand mark (telegram) is a filled path. */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.DataCheckIcons = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var F = ' fill="currentColor" stroke="none"';
  var ICONS = {
    /* brand: signal bars + check (matches hub DataCheck mark) */
    signalCheck: '<path d="M4 19.5v-4M8.6 19.5v-7.5M13.2 19.5V8.5" stroke-width="2.6"/><path d="m15.8 16.8 2.2 2.2 4-4.6"/>',
    signal: '<path d="M4 19.5v-3.5M8.7 19.5v-7M13.3 19.5V9M18 19.5V5.5" stroke-width="2.6"/>',
    /* finders + panels */
    wallet: '<path d="M4 7.2A2.2 2.2 0 0 1 6.2 5h11.6A2.2 2.2 0 0 1 20 7.2v9.6a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 16.8Z"/><path d="M4 9.5h16"/><path d="M15.8 14.6h.01" stroke-width="2.6"/>',
    target: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"' + F + '/>',
    layers: '<path d="m12 3.8 9 4.7-9 4.7-9-4.7Z"/><path d="m3.6 12.8 8.4 4.4 8.4-4.4"/><path d="m3.6 16.8 8.4 4.4 8.4-4.4"/>',
    bell: '<path d="M6 16.5v-5.3a6 6 0 0 1 12 0v5.3l1.6 2.7H4.4Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
    star: '<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8Z"/>',
    /* card meta */
    gauge: '<path d="M4.5 19a9 9 0 1 1 15 0"/><path d="m12 15.5 4.2-5.2"/><circle cx="12" cy="15.5" r="1.3"' + F + '/><path d="M4.8 15.5H7M17 15.5h2.2M12 7.2V9.4"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3.2 2"/>',
    calendar: '<rect x="3.8" y="5.2" width="16.4" height="15" rx="2.4"/><path d="M3.8 10h16.4M8 3v4M16 3v4"/>',
    shieldCheck: '<path d="M12 3.2 5 5.8v5.4c0 4.5 3 7.7 7 9.6 4-1.9 7-5.1 7-9.6V5.8Z"/><path d="m9 11.8 2.2 2.2 3.8-4.2"/>',
    note: '<path d="M6 3.8h8.4L19 8.4v11.8H6Z"/><path d="M14.2 3.8v4.8H19"/><path d="M9 12.5h6M9 16h4.2"/>',
    database: '<ellipse cx="12" cy="5.6" rx="7.6" ry="2.9"/><path d="M4.4 5.6v12.8c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9V5.6"/><path d="M4.4 12c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9"/>',
    tag: '<path d="M4 4h7.2L20 12.8a2 2 0 0 1 0 2.8l-4.4 4.4a2 2 0 0 1-2.8 0L4 11.2Z"/><circle cx="8.2" cy="8.2" r="1.4"' + F + '/>',
    sort: '<path d="M7 4.5v13M4 14.5 7 17.8l3-3.3"/><path d="M17 19.5v-13M14 9.5l3-3.3 3 3.3"/>',
    /* actions */
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.2"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>',
    check: '<path d="m4.5 12.6 5 5L19.5 6.8"/>',
    phone: '<path d="M5.2 4h3.6l1.7 4.6-2.2 1.8a13.5 13.5 0 0 0 5.3 5.3l1.8-2.2L20 15.2v3.6a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 3.2 6.2 2 2 0 0 1 5.2 4Z"/>',
    hash: '<path d="M9.5 3.8 7.8 20.2M16.2 3.8l-1.7 16.4M4 9h17M3 15h17"/>',
    external: '<path d="M13.5 4.5H19V10"/><path d="M19 4.5 11.5 12"/><path d="M19 14.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.5"/>',
    arrowRight: '<path d="M4 12h15M13.5 6l6 6-6 6"/>',
    /* categories */
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7"/>',
    calendarRange: '<rect x="3.8" y="5.2" width="16.4" height="15" rx="2.4"/><path d="M3.8 10h16.4M8 3v4M16 3v4"/><path d="M7.5 14.2h3.4M13.1 14.2h3.4M7.5 17.2h3.4"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    /* states + misc */
    inbox: '<path d="M4 13.5 6.2 5.4A2 2 0 0 1 8.1 4h7.8a2 2 0 0 1 1.9 1.4L20 13.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M4 13.5h5l1.2 2h3.6l1.2-2h5"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.8 20.2a7.6 7.6 0 0 1 14.4 0"/>',
    sparkles: '<path d="M11 4.5 12.3 9 16.8 10.3 12.3 11.6 11 16.1 9.7 11.6 5.2 10.3 9.7 9Z"/><path d="M18.4 14.8l.8 2.7 2.7.8-2.7.8-.8 2.7-.8-2.7-2.7-.8 2.7-.8Z"/><path d="M5.4 15.6l.6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6Z"/>',
    telegram: '<path d="M21.4 4.6 18.9 19a1.7 1.7 0 0 1-2.6 1.1l-4-3-1.9 1.9a1.2 1.2 0 0 1-2-.8l.3-4.4 8-7.2c.3-.3-.1-.6-.5-.3l-9.9 6.2-4.3-1.3c-.9-.3-.9-1.6.1-1.9L19.4 3c.9-.3 1.8.6 2 1.6Z"' + F + '/>'
  };
  function icon(name, size) {
    var body = ICONS[name];
    if (!body) return "";
    var s = size || 20;
    return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>";
  }
  /* Hydrate static placeholders: <span data-icon="wallet" data-size="22"></span> */
  function hydrate(scope) {
    var els = (scope || document).querySelectorAll("[data-icon]");
    els.forEach(function (el) {
      el.innerHTML = icon(el.getAttribute("data-icon"), parseInt(el.getAttribute("data-size"), 10) || 20);
      el.removeAttribute("data-icon");
    });
  }
  return { ICONS: ICONS, icon: icon, hydrate: hydrate };
});
