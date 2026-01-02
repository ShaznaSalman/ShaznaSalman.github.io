/* Renders every page from window.CONTENT (content.js).
   You shouldn't need to edit this file to change text. */
(function () {
  "use strict";
  var C = window.CONTENT || {};
  var DRAFT = C.draftMode !== false;
  var page = document.body.getAttribute("data-page");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function has(v) { return v != null && String(v).trim() !== ""; }
  // kind: undefined = inline chip, "block" = fills its box, "ghost" = outlined headline text
  function slot(label, kind) {
    if (!DRAFT) return "";
    if (kind === "ghost") return '<span class="ghost" data-slot title="Fill in content.js">' + esc(label) + "</span>";
    return '<span class="slot' + (kind === "block" ? " slot-block" : "") + '" data-slot>' + esc(label) + "</span>";
  }
  function t(v, label, kind) { return has(v) ? esc(v) : slot(label, kind); }
  function ext(url, html, cls) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' +
      (cls ? ' class="' + cls + '"' : "") + ">" + html + '<span class="visually-hidden"> (opens in new tab)</span></a>';
  }
  function $(sel) { return document.querySelector(sel); }
  function set(sel, html) { var el = $(sel); if (el) el.innerHTML = html; return el; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var ARROW = '<span class="arrow" aria-hidden="true">↗</span>';

  var site = C.site || {};
  var links = C.links || {};
  var projects = (C.projects || []).filter(function (p) { return p && p.slug; });
  var name = has(site.name) ? site.name.trim() : "";
  var first = name.split(/\s+/)[0] || "";
  var initials = name ? name.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase() : "··";
})();
