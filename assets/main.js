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

  // ---------- theme toggle ----------
  var root = document.documentElement;
  function currentTheme() {
    return root.getAttribute("data-theme") || "dark"; // night shift is the default
  }
  // one icon for both themes: the sun's rays fold in while a shadow slides over it
  var rays = [0, 45, 90, 135, 180, 225, 270, 315].map(function (d) { return '<path d="M12 1.8v2.4" transform="rotate(' + d + ' 12 12)"/>'; }).join("");
  var ICON = '<svg class="sky" viewBox="0 0 24 24" aria-hidden="true"><mask id="sky-mask"><rect width="24" height="24" fill="#fff"/><circle class="sky-shadow" cx="16.8" cy="7.6" r="7.4" fill="#000"/></mask>' +
    '<g mask="url(#sky-mask)"><circle class="sky-disc" cx="12" cy="12" r="9" fill="currentColor"/></g>' +
    '<g class="sky-rays" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' + rays + "</g></svg>";

  // ---------- header ----------
  set("#site-header", '<div class="wrap"><div class="nav-bar">' +
    '<a class="logo" href="index.html" aria-label="' + esc(name || "Home") + ' — home">' +
      '<span class="monogram" aria-hidden="true">' + esc(initials) + "</span>" +
      '<span class="logo-name">' + (name ? esc(name) : slot("your name")) + "</span></a>" +
    '<nav class="nav" aria-label="Main"><ul>' +
      '<li><a href="index.html#work"' + (page === "project" || page === "projects" ? ' aria-current="page"' : "") + ">Work</a></li>" +
      '<li><a href="about.html"' + (page === "about" ? ' aria-current="page"' : "") + ">About</a></li>" +
      (C.academic ? '<li class="nav-hide-sm"><a href="academic.html"' + (page === "academic" ? ' aria-current="page"' : "") + ">Teaching</a></li>" : "") +
      (has(links.resume) ? '<li class="nav-hide-sm">' + ext(links.resume, "Resume") + "</li>" : "") +
    "</ul>" +
    '<button class="icon-btn" id="theme-toggle" type="button"></button>' +
    '<a class="nav-cta" href="#contact">Contact</a>' +
    "</nav></div></div>");

  var toggle = $("#theme-toggle");
  toggle.innerHTML = ICON;
  function labelToggle() {
    toggle.setAttribute("aria-label", currentTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  labelToggle();
  function applyTheme(next) {
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    labelToggle();
    document.dispatchEvent(new Event("themechange"));
  }
  var switches = 0;
  toggle.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    if (reduce) { applyTheme(next); return; }
    var id = ++switches;
    function done() { if (id === switches) root.classList.remove("theme-wipe", "theme-fade"); }
    // browsers without view transitions get a soft colour fade
    if (!document.startViewTransition) {
      root.classList.add("theme-fade");
      applyTheme(next);
      setTimeout(done, 700);
      return;
    }
    // the new theme spreads out from the button in a growing circle
    var r = toggle.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    root.style.setProperty("--wipe-x", x + "px");
    root.style.setProperty("--wipe-y", y + "px");
    root.style.setProperty("--wipe-r", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
    root.classList.add("theme-wipe");
    var vt = document.startViewTransition(function () { applyTheme(next); });
    vt.ready.catch(function () {}); // skipped when clicked again quickly
    vt.finished.then(done, done);
  });

  // ---------- footer ----------
  set("#site-footer", '<div class="wrap">' +
    "<p>" + (has(C.footerLine) ? esc(C.footerLine) : slot("footer line in your voice")) +
    (name ? " · © " + new Date().getFullYear() + " " + esc(name) : "") + "</p>" +
    '<a class="to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a></div>');

  // ---------- shared blocks ----------
  function tags(list) {
    list = (list || []).filter(has);
    if (!list.length) return DRAFT ? '<ul class="tags"><li>' + slot("tech tags") + "</li></ul>" : "";
    return '<ul class="tags">' + list.map(function (x) { return '<li class="tag">' + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function image(src, alt, label, w, h) {
    if (has(src)) return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" loading="lazy" decoding="async">';
    return slot(label, "block");
  }
  function caseUrl(p) { return C.built ? "project-" + p.slug + ".html" : "project.html?p=" + encodeURIComponent(p.slug); }
  // a case study is only linked publicly once it has something to read
  function ready(p) { return DRAFT || [p.problem, p.approach, p.challenge, p.outcome, p.reflection].some(has); }

  function contactBlock(custom) {
    var c = custom || C.contact || {};
    var l = [];
    [["GitHub", links.github], ["LinkedIn", links.linkedin], ["Resume", links.resume]].forEach(function (x) {
      if (has(x[1])) l.push("<li>" + ext(x[1], x[0] + ' <span aria-hidden="true">↗</span>') + "</li>");
      else if (DRAFT) l.push("<li>" + slot(x[0] + " link") + "</li>");
    });
    return '<div class="contact-block reveal">' +
      '<div class="term-bar" aria-hidden="true"><i></i><i></i><i></i><span>~/open-channel.sh</span></div>' +
      '<div class="term-body">' +
      '<p class="label">03 <b>Contact</b></p>' +
      '<h2 id="contact-title">' + t(c.heading, "Your contact heading", "ghost") + "</h2>" +
      '<p class="muted">' + t(c.text, "one or two lines on what you'd like to hear about") + "</p>" +
      '<p class="prompt" aria-hidden="true"><b>$</b> contact --email</p>' +
      '<div class="email-row">' +
        (has(links.email)
          ? '<a class="contact-email" href="mailto:' + esc(links.email) + '">' + esc(links.email) + "</a>" +
            '<button class="copy-btn" type="button" data-copy="' + esc(links.email) + '">Copy</button>'
          : '<span class="contact-email">' + slot("you@email.com", "ghost") + "</span>") +
      "</div>" +
      '<ul class="contact-links">' + l.join("") + "</ul>" +
      '<p class="visually-hidden" role="status" id="copy-status"></p>' +
    "</div></div>";
  }

  // ---------- categories ----------
  function grouped() {
    var all = projects.map(function (p) {
      return { category: p.category, name: p.name, year: p.timeline, desc: p.oneLiner, tech: (p.tags || []).slice(0, 3).join(" · "), live: p.live, repo: p.repo, cs: ready(p) ? caseUrl(p) : "" };
    }).concat(C.archive || []);
    var cats = C.categories || [];
    var known = cats.map(function (c) { return c.id; });
    // a project with a missing or misspelled category still shows up
    return cats.concat([{ id: "other", name: "Other" }]).map(function (c) {
      return { id: c.id, name: c.name, items: all.filter(function (m) { return (known.indexOf(m.category) === -1 ? "other" : m.category) === c.id; }) };
    }).filter(function (g) { return g.items.length; });
  }
  function categoryLinks(groups, base) {
    return '<ul class="cats">' + groups.map(function (g) {
      return '<li><a href="' + base + "#" + esc(g.id) + '"><span>' + esc(g.name) + '</span><b>' + g.items.length + '<span class="visually-hidden"> project' + (g.items.length === 1 ? "" : "s") + "</span></b></a></li>";
    }).join("") + "</ul>";
  }
  function projectRow(m) {
    var acts = [], who = '<span class="visually-hidden"> for ' + esc(m.name) + "</span>";
    if (m.cs) acts.push('<a href="' + m.cs + '">Case study' + who + "</a>");
    if (has(m.live)) acts.push(ext(m.live, "Live" + who + " " + ARROW));
    if (has(m.repo)) acts.push(ext(m.repo, "Code" + who + " " + ARROW));
    var year = String(m.year || "").match(/\d{4}/);
    return '<li><span class="more-year">' + (year ? year[0] : "") + "</span>" +
      '<div class="more-main"><h3>' + esc(m.name) + "</h3><p>" + esc(m.desc) + "</p></div>" +
      '<span class="more-tech">' + esc(m.tech || "") + "</span>" +
      '<span class="more-links">' + acts.join("") + "</span></li>";
  }
  function renderProjects() {
    document.title = "All projects" + (name ? " — " + name : "");
    var groups = grouped();
    set("#all-projects", '<div class="wrap">' +
      '<a class="back" href="index.html#work"><span aria-hidden="true">←</span> Selected work</a>' +
      "<h1>All projects</h1>" + '<nav aria-label="Project categories">' + categoryLinks(groups, "") + "</nav>" +
      groups.map(function (g) {
        return '<section class="cat" id="' + esc(g.id) + '" aria-labelledby="' + esc(g.id) + '-h"><h2 id="' + esc(g.id) + '-h">' + esc(g.name) + "</h2>" +
          '<ul class="more-list">' + g.items.map(projectRow).join("") + "</ul></section>";
      }).join("") + "</div>");
    set("#contact", '<div class="wrap">' + contactBlock() + "</div>");
    // the sections are created by script, so jump to the linked one ourselves
    var target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
