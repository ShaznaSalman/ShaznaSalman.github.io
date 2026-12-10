/* Renders the professional (work/) and academic (academic/) versions
   from the same content.js as the main site. You shouldn't need to edit
   this file to change text: edit content.js. */
(function () {
  "use strict";
  var C = window.CONTENT || {};
  // empty-field slots only show on your own computer, never on the public site
  var DRAFT = C.draftMode !== false && /^(|localhost|127\.0\.0\.1)$/.test(location.hostname);
  var edition = document.body.getAttribute("data-edition");
  var site = C.site || {}, links = C.links || {}, name = site.name || "";
  var A = C.academic || {}, P = C.professional || {};
  var projects = (C.projects || []).filter(function (p) { return p && p.slug; });
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var initials = name.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function has(v) { return v != null && String(v).trim() !== ""; }
  function t(v, label) { return has(v) ? esc(v) : (DRAFT ? '<span class="slot" data-slot>' + esc(label) + "</span>" : ""); }
  function ext(url, html, cls) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' + (cls ? ' class="' + cls + '"' : "") + ">" + html +
      '<span class="visually-hidden"> (opens in new tab)</span></a>';
  }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function bySlug(list) { return (list || []).map(function (s) { return projects.filter(function (p) { return p.slug === s; })[0]; }).filter(Boolean); }
  function bare(u) { return String(u || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function paras(s) { return String(s || "").split(/\n\s*\n/).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join(""); }
  var ICON = {
    mail: '<path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/>',
    in: '<path d="M4 9h3v11H4zM5.5 4a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 9h3v1.6c.5-.9 1.7-1.8 3.4-1.8 3.2 0 3.6 2 3.6 4.6V20h-3v-5.8c0-1.4 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-3z" fill="currentColor" stroke="none"/>',
    gh: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" fill="currentColor" stroke="none"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.6 5.2"/>',
    db: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    board: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="m8 20 4-4 4 4M7 8.5h6M7 11.5h9"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 5-9 13-9 0 8-5 12-9 13z"/><circle cx="15" cy="9" r="1.6"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>',
    spark: '<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/><path d="M19 3v4M17 5h4"/>'
  };
  function icon(n) { return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + "</svg>"; }
  // a real technology logo (Simple Icons) when there is one
  function logo(n) {
    var icons = window.TECH_ICONS || {}, k = String(n || "").replace(/\s+\d+$/, "");
    return icons[k] ? '<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[k] + '"/></svg>' : "";
  }
  function side(n, id, title, ic) {
    return '<div class="sec-side"><span class="sec-ic" aria-hidden="true">' + icon(ic) + '</span><p class="eyebrow">' + n + '</p><h2 id="' + id + '-h">' + title + "</h2></div>";
  }
  function caseStudy(p, label) {
    var parts = [["The problem", p.problem], ["The approach", p.approach], ["What was hard", p.challenge], ["The outcome", p.outcome], ["Looking back", p.reflection]]
      .filter(function (x) { return has(x[1]); });
    if (!parts.length) return "";
    return '<details class="case"><summary>' + (label || "Read the case study") + '<span class="visually-hidden">: ' + esc(p.name) + "</span></summary>" +
      parts.map(function (x) { return "<h4>" + x[0] + "</h4>" + paras(x[1]); }).join("") + "</details>";
  }
  function techBadge(x) {
    var icons = window.TECH_ICONS || {};
    var col = /^#(000|0{6})$/i.test(x[1]) ? "#e8ecf4" : x[1];
    return '<li style="--c:' + esc(col) + '">' + (icons[x[0]] ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[x[0]] + '"/></svg>' : "") + esc(x[0]) + "</li>";
  }
  function printLine() { return '<p class="print-only">' + [links.email, bare(links.linkedin), bare(links.github), site.location].filter(has).map(esc).join(" · ") + "</p>"; }

  // ======================================================================
  // PROFESSIONAL: sleek, dark, product-company feel
  // ======================================================================
  function renderWork() {
    document.title = name + " — " + (P.headline || "Software engineer");
    var nav = [["experience", "Experience", "briefcase"], ["projects", "Projects", "code"], ["skills", "Skills", "layers"], ["contact", "Contact", "send"]];
    $("#ed-header").innerHTML = '<div class="navpill"><a class="mark" href="#top" aria-label="Back to top"><span>' + esc(initials) + "</span></a>" +
      '<nav aria-label="Sections">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + icon(n[2]) + "<span>" + n[1] + "</span></a>"; }).join("") + "</nav>" +
      (has(links.email) ? '<a class="nav-cta" href="mailto:' + esc(links.email) + '">' + icon("spark") + "Hire me</a>" : "") + "</div>" +
      '<div class="scrollbar" aria-hidden="true"><span></span></div>';

    // the profile, written as code: every value comes from content.js
    var lead = (C.experience || []).filter(function (x) { return /lead/i.test(x.role); })[0];
    var stack = (C.skills || []).map(function (s) { return s.name.split(/\s*&\s*/)[0]; }).filter(function (s) { return s && !/team/i.test(s); }).slice(0, 4);
    var research = bySlug(A.research)[0];
    function str(v) { return '<i class="s">"' + esc(v) + '"</i>'; }
    function key(k, v) { return '  <i class="k">' + k + "</i>: " + v + ","; }
    var code = [
      '<i class="kw">const</i> <i class="v">engineer</i> = {',
      key("name", str(name)),
      key("role", str(String(site.role || "").split("·")[0].trim())),
      key("stack", "[" + stack.map(str).join(", ") + "]"),
      lead ? key("ledTeamAt", str(lead.place)) : "",
      research ? key("research", str(research.name)) : "",
      key("basedIn", str(site.location)),
      has(site.availability) ? key("openTo", str(String(site.availability).replace(/^open to\s*/i, ""))) : "",
      "};"
    ].filter(Boolean);

    var total = projects.length + (C.archive || []).length;
    var nums = [[String((C.experience || []).length), "roles in industry and teaching"], [String(total), "projects built"]]
      .concat(((C.stats || {}).numbers || []).slice(0, 2));

    var tech = C.tech || [], half = Math.ceil(tech.length / 2);
    function ribbon(list, dir) {
      var items = list.map(techBadge).join("");
      return '<div class="ribbon ' + dir + '"><ul class="badges">' + items + '</ul><ul class="badges" aria-hidden="true">' + items + "</ul></div>";
    }

    var jobs = (C.experience || []).map(function (x) {
      var yr = (String(x.dates).match(/\d{4}/g) || []);
      var ic = /lead|engineer/i.test(x.role) ? "code" : /instruct|teach|lectur/i.test(x.role) ? "board" : /support/i.test(x.role) ? "headset" : "layers";
      return '<li class="job rv"><span class="node" aria-hidden="true">' + icon(ic) + '</span><div class="job-when"><span class="yr">' + esc(yr[yr.length - 1] || "") + '</span><span class="when">' + esc(x.dates) + "</span></div>" +
        '<div class="job-main"><h3>' + esc(x.role) + '</h3><p class="where">' + esc(x.place) + '</p><ul class="pts">' +
        x.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></li>";
    }).join("");

    var shows = bySlug(P.projects).map(function (p, i) {
      var host = has(p.live) ? bare(p.live).split("/")[0] : has(p.repo) ? bare(p.repo) : p.slug + ".app";
      var screen = has(p.image) ? '<img src="../' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" loading="lazy" width="1600" height="1000">'
        : '<div class="gen" aria-hidden="true"><span class="gen-n">' + esc(p.name) + '</span><span class="gen-t">' + (p.tags || []).slice(0, 3).map(esc).join(" · ") + "</span></div>";
      var l = [];
      if (has(p.live)) l.push(ext(p.live, "Live demo " + icon("arrow"), "lnk"));
      if (has(p.repo)) l.push(ext(p.repo, "Source code " + icon("arrow"), "lnk"));
      return '<article class="show rv' + (i % 2 ? " flip" : "") + '">' +
        '<div class="frame"><div class="chrome" aria-hidden="true"><i></i><i></i><i></i><span>' + esc(host) + "</span></div>" + screen + "</div>" +
        '<div class="show-text"><span class="idx" aria-hidden="true">' + pad(i + 1) + "</span><h3>" + esc(p.name) + "</h3>" +
          '<p class="meta">' + [p.role, p.timeline].filter(has).map(esc).join(" · ") + "</p>" +
          "<p>" + esc(has(p.summary) ? p.summary : p.oneLiner) + "</p>" +
          '<ul class="chips">' + (p.tags || []).map(function (x) { return "<li>" + logo(x) + esc(x) + "</li>"; }).join("") + "</ul>" +
          (l.length ? '<p class="lnks">' + l.join("") + "</p>" : "") + caseStudy(p) +
        "</div></article>";
    }).join("");

    var rest = projects.filter(function (p) { return (P.projects || []).indexOf(p.slug) === -1; }).map(function (p) {
      return { category: p.category, name: p.name, year: p.timeline, desc: p.oneLiner, live: p.live, repo: p.repo };
    }).concat(C.archive || []);
    var more = rest.length ? '<details class="all rv"><summary>' + rest.length + " more projects<span>Show all</span></summary><ul class=\"more\">" + rest.map(function (m) {
      var year = String(m.year || "").match(/\d{4}/), url = has(m.live) ? m.live : m.repo;
      var inner = '<span class="m-y">' + (year ? year[0] : "") + '</span><span class="m-n">' + esc(m.name) + '</span><span class="m-d">' + esc(m.desc) + "</span>";
      return "<li>" + (has(url) ? ext(url, inner + icon("arrow"), "m") : '<span class="m">' + inner + "</span>") + "</li>";
    }).join("") + "</ul></details>" : "";

    var skills = (C.skills || []).filter(function (s) { return has(s.name); }).map(function (s, i) {
      var first = s.name.split(/\s*&\s*/)[0], mark = logo(first) || icon(/sql|data/i.test(s.name) ? "db" : /team|lead/i.test(s.name) ? "users" : "spark");
      return '<li class="glow rv"><span class="sk-ic" aria-hidden="true">' + mark + '</span><span class="s-i" aria-hidden="true">' + pad(i + 1) + "</span><h3>" + esc(s.name) + "</h3><p>" + esc(s.context) + "</p></li>";
    }).join("");

    var edu = (A.education || []).map(function (e) {
      var gold = /gold/i.test(e.note);
      return '<li class="rv' + (gold ? " gold" : "") + '"><span class="ed-ic" aria-hidden="true">' + icon(gold ? "medal" : "cap") + "</span><h3>" + esc(e.name) + '</h3><p>' + esc(e.place) + '</p><span class="res">' + (gold ? icon("medal") : "") + esc(e.note) + "</span></li>";
    }).join("");

    var statIc = ["briefcase", "rocket", "gh", "chart"];
    $("#ed-body").innerHTML =
      '<section class="hero" aria-label="Introduction"><div class="aurora" aria-hidden="true"></div><div class="spot" aria-hidden="true"></div>' +
        '<div class="wrap hero-grid">' +
          '<div class="hero-text">' +
            (has(site.availability) ? '<p class="pill"><i aria-hidden="true"></i>' + esc(site.availability) + "</p>" : "") +
            '<h1><span class="h1-a">' + esc(name.split(" ")[0]) + '</span> <span class="h1-b">' + esc(name.split(" ").slice(1).join(" ")) + "</span></h1>" +
            '<p class="role">' + esc(P.headline) + "</p>" +
            '<p class="lead">' + t(P.summary, "two-sentence professional summary") + "</p>" + printLine() +
            '<div class="acts">' +
              (has(links.email) ? '<a class="btn btn-primary" href="mailto:' + esc(links.email) + '">' + icon("mail") + "Email me</a>" : "") +
              '<a class="btn" href="#projects">See my work ' + icon("arrow") + "</a>" +
              '<button class="btn btn-ghost" type="button" data-print>' + icon("doc") + "Save CV as PDF</button>" +
            "</div>" +
          "</div>" +
          '<div class="ed-wrap">' + ["React", "TypeScript", "Python", "PostgreSQL", "Node.js", "TensorFlow"].map(function (n, i) {
            var c = (tech.filter(function (x) { return x[0] === n; })[0] || [])[1] || "#7bdcff";
            if (/^#(000|0{6})$/i.test(c)) c = "#e8ecf4";
            return logo(n) ? '<span class="float f' + (i + 1) + '" style="--c:' + esc(c) + '" aria-hidden="true">' + logo(n) + "</span>" : "";
          }).join("") +
          '<div class="editor" aria-label="My profile, written as code">' +
            '<div class="ed-top" aria-hidden="true"><i></i><i></i><i></i><span>profile.ts</span></div>' +
            '<pre><code>' + code.map(function (l, i) { return '<span class="ln" data-n="' + (i + 1) + '">' + l + "</span>"; }).join("") + '<span class="caret" aria-hidden="true"></span></code></pre>' +
          "</div></div>" +
        "</div>" +
        '<div class="scroll-cue" aria-hidden="true"><span></span></div>' +
      "</section>" +
      '<section class="tech" aria-label="Technologies I work with">' + ribbon(tech.slice(0, half), "l") + ribbon(tech.slice(half), "r") + "</section>" +
      '<section class="nums wrap" aria-label="At a glance"><dl>' + nums.map(function (n, i) {
        return '<div class="rv"><span class="st-ic" aria-hidden="true">' + icon(statIc[i] || "spark") + '</span><dd data-count="' + esc(n[0]) + '">' + esc(n[0]) + "</dd><dt>" + esc(n[1]) + "</dt></div>";
      }).join("") + "</dl></section>" +
      '<section class="sec wrap" id="experience" aria-labelledby="experience-h">' + side("01", "experience", "Experience", "briefcase") + '<ol class="jobs">' + jobs + "</ol></section>" +
      '<section class="sec wrap stack" id="projects" aria-labelledby="projects-h">' + side("02", "projects", "Selected projects", "code") + '' + shows + more + "</section>" +
      '<section class="sec wrap" id="skills" aria-labelledby="skills-h">' + side("03", "skills", "Skills", "layers") + '<div>' +
        '<ul class="skills">' + skills + "</ul>" +
        (has(P.alsoUsed) ? '<p class="also"><b>Also used</b> ' + esc(P.alsoUsed) + "</p>" : "") + "</div></section>" +
      '<section class="sec wrap" id="education" aria-labelledby="education-h">' + side("04", "education", "Education", "cap") + '<div>' +
        '<ul class="edu">' + edu + "</ul>" +
        (has(A.languages) ? '<p class="also"><b>Languages</b> ' + esc(A.languages) + "</p>" : "") + "</div></section>" +
      '<section class="cta" id="contact" aria-labelledby="contact-h"><div class="aurora dim" aria-hidden="true"></div><div class="wrap">' +
        '<span class="sec-ic cta-ic" aria-hidden="true">' + icon("send") + '</span><p class="eyebrow">05 · Contact</p><h2 id="contact-h">Let\'s build something <em>together.</em></h2>' +
        '<p class="cta-sub">' + esc((C.contact || {}).text) + "</p>" +
        (has(links.email) ? '<div class="mail-row"><a class="mail" href="mailto:' + esc(links.email) + '">' + esc(links.email) + "</a>" +
          '<button class="copy" type="button" data-copy="' + esc(links.email) + '">' + icon("copy") + '<span>Copy</span></button></div>' : "") +
        '<ul class="socials">' +
          (has(links.linkedin) ? "<li>" + ext(links.linkedin, icon("in") + "LinkedIn") + "</li>" : "") +
          (has(links.github) ? "<li>" + ext(links.github, icon("gh") + "GitHub") + "</li>" : "") +
          (has(site.location) ? "<li><span>" + icon("pin") + esc(site.location) + "</span></li>" : "") +
        "</ul>" +
      "</div></section>";
    $("#ed-footer").innerHTML = '<div class="wrap"><p>© ' + new Date().getFullYear() + " " + esc(name) + '</p><p class="status" role="status" aria-live="polite"></p><a href="#top">Back to top ↑</a></div>';

    typeCode();
    countUp();
    if (fine && !reduce) { spotlight(); tilt(); glow(); magnet(); }
    progress();
    scrollSpy(".navpill nav a");
  }

  function typeCode() {
    var lines = $$(".editor .ln");
    if (reduce) { lines.forEach(function (l) { l.classList.add("on"); }); return; }
    lines.forEach(function (l, i) { setTimeout(function () { l.classList.add("on"); }, 350 + i * 170); });
  }
  function countUp() {
    var els = $$("[data-count]");
    function run(el) {
      var raw = el.getAttribute("data-count"), n = parseInt(raw.replace(/,/g, ""), 10);
      if (reduce || !n) { el.textContent = raw; return; }
      var t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / dur), v = Math.round(n * (1 - Math.pow(1 - k, 3)));
        el.textContent = v.toLocaleString("en-US");
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: .6 });
    els.forEach(function (e) { e.textContent = "0"; io.observe(e); });
  }
  function spotlight() {
    var hero = $(".hero");
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
      hero.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }
  // skill cards light up under the cursor
  function glow() {
    $$(".glow").forEach(function (g) {
      g.addEventListener("pointermove", function (e) {
        var r = g.getBoundingClientRect();
        g.style.setProperty("--x", (e.clientX - r.left) + "px");
        g.style.setProperty("--y", (e.clientY - r.top) + "px");
      });
    });
  }
  // main buttons lean towards the cursor
  function magnet() {
    $$(".btn-primary, .nav-cta").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .18) + "px," + ((e.clientY - r.top - r.height / 2) * .3) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }
  // reading progress at the top, and the experience timeline filling in
  function progress() {
    var bar = $(".scrollbar span"), jobs = $(".jobs"), tick = false;
    function draw() {
      tick = false;
      var d = document.documentElement, max = d.scrollHeight - d.clientHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? d.scrollTop / max : 0) + ")";
      if (jobs) {
        var r = jobs.getBoundingClientRect(), k = (innerHeight * .6 - r.top) / r.height;
        jobs.style.setProperty("--fill", Math.max(0, Math.min(1, k)));
      }
    }
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(draw); } }, { passive: true });
    draw();
  }
  function tilt() {
    $$(".frame").forEach(function (f) {
      f.addEventListener("pointermove", function (e) {
        var r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        f.style.transform = "perspective(1100px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg)";
      });
      f.addEventListener("pointerleave", function () { f.style.transform = ""; });
    });
  }
  function scrollSpy(sel) {
    var navLinks = $$(sel);
    if (!("IntersectionObserver" in window) || !navLinks.length) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { var s = document.getElementById(a.getAttribute("href").slice(1)); if (s) io.observe(s); });
  }

  // ======================================================================
  // ACADEMIC: set like a research paper
  // ======================================================================
  function renderAcademic() {
    var about = C.about || {};
    document.title = name + " — " + (A.title || "Academic portfolio");

    // references: every outside link gets a number, cited in the text like a paper
    var refs = [];
    function cite(label, url) {
      if (!has(url)) return "";
      var n = refs.length + 1;
      refs.push({ n: n, label: label, url: url });
      return '<sup class="cite"><a href="#ref-' + n + '" id="cite-' + n + '" aria-label="Reference ' + n + '">[' + n + "]</a></sup>";
    }
    function citesFor(p) {
      var c = cite(p.name + ": source code", p.repo) + cite(p.name + ": live demo", p.live);
      (p.extra || []).forEach(function (x) { c += cite(p.name + ": " + x.label, x.url); });
      return c;
    }

    // affiliations, numbered like author affiliations on a paper
    var affs = (A.education || []).filter(function (e) { return /reading/i.test(e.note); }).map(function (e) { return e.place + " (" + e.name + ", reading)"; });
    (A.teaching || []).forEach(function (x) { affs.push(x.place + " (" + x.role + ", " + x.dates + ")"); });

    var secs = [], fig = 0;
    function sec(id, title, html, note) {
      if (!html) return;
      secs.push({ id: id, title: title, html: html, note: note });
    }
    var research = bySlug(A.research);
    sec("research", "Research", research.map(function (p, i) {
      var figure = "";
      if (has(p.image)) {
        fig++;
        figure = '<figure class="fig rv"><img src="../' + esc(p.image) + '" alt="' + esc(p.imageAlt) + '" loading="lazy" width="1600" height="1000"><figcaption><b>Figure ' + fig + ".</b> " + esc(p.name) + ": the web app.</figcaption></figure>";
      } else if (/survival/i.test((p.tags || []).join(" "))) {
        fig++;
        figure = '<figure class="fig rv">' + kmFigure() + "<figcaption><b>Figure " + fig + ".</b> A survival curve, the kind of estimate this research produces: the share of graduates still searching after each month. Illustration only, not study results.</figcaption></figure>";
      }
      return '<article class="sub rv"><h3><span class="n">' + "§N." + (i + 1) + "</span> " + esc(p.name) + "</h3>" +
        '<p class="byline">' + [p.role, p.timeline].filter(has).map(esc).join(" · ") + "</p>" +
        "<p>" + esc(p.summary || p.oneLiner) + citesFor(p) + "</p>" + figure + caseStudy(p, "Read the full write-up") + "</article>";
    }).join(""), "S(t) = ∏ (1 − dᵢ/nᵢ)");

    sec("teaching", "Teaching", '<table class="tbl rv"><thead><tr><th scope="col">Role</th><th scope="col">Institution</th><th scope="col">Period</th></tr></thead><tbody>' +
      (A.teaching || []).map(function (x) { return "<tr><td>" + esc(x.role) + "</td><td>" + esc(x.place) + "</td><td>" + esc(x.dates) + "</td></tr>"; }).join("") + "</tbody></table>" +
      (A.teaching || []).map(function (x) { return '<ul class="pts rv">' + x.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>"; }).join(""),
      "hands-on labs →");

    if (has(A.philosophy) || DRAFT) sec("philosophy", "How I teach", '<blockquote class="quote rv"><p>' + t(A.philosophy, "how you teach, in your own words, with one real moment from your labs") + "</p></blockquote>", "learn by doing");

    sec("subjects", "Subjects I can teach", '<ol class="toc rv">' + (A.subjects || []).map(function (s, i) {
      return '<li><span class="toc-n">' + (i + 1) + '</span><span class="toc-t">' + esc(s.name) + '</span><span class="toc-d" aria-hidden="true"></span><span class="toc-p">' + esc(s.proof) + "</span></li>";
    }).join("") + "</ol>", "O((V + E) log V)");

    sec("tools", "Learning tools I've built", bySlug(A.tools).map(function (p) {
      return '<p class="tool rv"><span class="sc">' + esc(p.name) + "</span> (" + esc(p.timeline) + "). " + esc(p.oneLiner) + citesFor(p) + "</p>";
    }).join(""), "spaced repetition ↺");

    sec("education", "Education", '<table class="tbl rv"><thead><tr><th scope="col">Qualification</th><th scope="col">Institution</th><th scope="col">Result</th></tr></thead><tbody>' +
      (A.education || []).map(function (e) {
        var gold = /gold/i.test(e.note);
        return "<tr" + (gold ? ' class="gold"' : "") + "><td>" + esc(e.name) + "</td><td>" + esc(e.place) + "</td><td>" + (gold ? icon("medal") : "") + esc(e.note) + "</td></tr>";
      }).join("") + "</tbody></table>" + (has(A.languages) ? '<p class="small rv"><span class="sc">Languages.</span> ' + esc(A.languages) + "</p>" : ""), "★ gold medal");

    sec("industry", "Industry experience", (C.experience || []).filter(function (x) { return !/instructor/i.test(x.role); }).map(function (x) {
      return '<p class="tool rv"><span class="sc">' + esc(x.role) + "</span>, " + esc(x.place) + " (" + esc(x.dates) + "). " + x.points.map(esc).join(" ") + "</p>";
    }).join(""));

    var profileRefs = [["GitHub profile", links.github], ["LinkedIn profile", links.linkedin]].filter(function (x) { return has(x[1]); });
    profileRefs.forEach(function (x) { cite(x[0], x[1]); });

    var html = secs.map(function (s, i) {
      return '<section class="sec" id="' + s.id + '" aria-labelledby="' + s.id + '-h">' +
        (s.note ? '<p class="margin" aria-hidden="true">' + esc(s.note) + "</p>" : "") +
        '<h2 id="' + s.id + '-h"><span class="n">' + (i + 1) + "</span>" + esc(s.title) + "</h2>" + s.html.replace(/§N/g, String(i + 1)) + "</section>";
    }).join("");

    var keywords = (A.areas || []).filter(has);
    $("#ed-header").innerHTML = '<div class="progress" aria-hidden="true"><span></span></div>' +
      '<div class="masthead wrap"><a class="mh-name" href="#top">' + esc(name) + "</a><span>Academic portfolio · " + esc((C.now || {}).updated || new Date().getFullYear()) + "</span></div>";

    $("#ed-body").innerHTML = '<div class="paper">' +
      '<nav class="toc-side" aria-label="Contents"><p>Contents</p><ol>' + secs.map(function (s, i) {
        return '<li><a href="#' + s.id + '"><span>' + (i + 1) + "</span>" + esc(s.title) + "</a></li>";
      }).join("") + '<li><a href="#references"><span>·</span>References</a></li></ol></nav>' +
      '<article class="article">' +
        '<header class="title-block">' +
          '<p class="kind">Academic portfolio</p>' +
          (has(about.photo) ? '<img class="portrait" src="../' + esc(about.photo) + '" alt="' + esc(about.photoAlt) + '" width="800" height="1000">' : "") +
          "<h1>" + esc(name) + '</h1><p class="role">' + esc(A.role) + "</p>" +
          '<ol class="affs">' + affs.map(function (a, i) { return "<li><sup>" + (i + 1) + "</sup>" + esc(a) + "</li>"; }).join("") + "</ol>" +
          '<p class="corr">' + icon("mail") + "Correspondence: " + (has(links.email) ? '<a href="mailto:' + esc(links.email) + '">' + esc(links.email) + "</a>" : "") + "</p>" + printLine() +
          '<div class="acts"><button class="btn" type="button" data-print>' + icon("doc") + "Save as PDF</button>" +
            (has(links.email) ? '<a class="btn btn-primary" href="mailto:' + esc(links.email) + '">' + icon("mail") + "Get in touch</a>" : "") + "</div>" +
        "</header>" +
        '<section class="abstract" aria-labelledby="abstract-h"><h2 id="abstract-h">Abstract</h2><p class="dropcap">' + t(A.intro, "two sentences on who you are as a teacher and researcher") + "</p>" +
          (keywords.length ? '<p class="kw"><b>Keywords:</b> ' + keywords.map(esc).join(" · ") + "</p>" : "") + "</section>" +
        html +
        '<section class="sec refs" id="references" aria-labelledby="references-h"><h2 id="references-h">References</h2><ol>' + refs.map(function (r) {
          return '<li id="ref-' + r.n + '"><span class="rn">[' + r.n + "]</span> " + "<span>" + esc(r.label) + ". " + ext(r.url, esc(bare(r.url))) + "</span></li>";
        }).join("") + "</ol></section>" +
        '<section class="sec closing" id="contact" aria-labelledby="contact-h"><h2 id="contact-h">' + esc((A.contact || {}).heading || "Contact") + "</h2>" +
          "<p>" + esc((A.contact || {}).text) + "</p>" +
          (has(links.email) ? '<p class="closing-mail"><a href="mailto:' + esc(links.email) + '">' + esc(links.email) + "</a></p>" : "") + "</section>" +
      "</article></div>";
    $("#ed-footer").innerHTML = '<div class="wrap"><p>© ' + new Date().getFullYear() + " " + esc(name) + '</p><a href="#top">Back to top ↑</a></div>';

    // reading progress
    var bar = $(".progress span");
    function prog() { var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")"; }
    addEventListener("scroll", prog, { passive: true }); prog();
    scrollSpy(".toc-side a");
  }

  // a schematic survival curve, drawn as a figure (illustration, not data)
  function kmFigure() {
    var steps = [[0, 1], [2, .86], [3, .74], [5, .6], [6, .5], [8, .39], [10, .31], [12, .26], [15, .22], [18, .2]];
    var X = function (m) { return 60 + m * 26; }, Y = function (s) { return 20 + (1 - s) * 200; };
    var d = "M" + X(0) + " " + Y(1);
    steps.slice(1).forEach(function (s) { d += "H" + X(s[0]) + "V" + Y(s[1]); });
    d += "H" + X(19);
    var ticks = [0, 3, 6, 9, 12, 15, 18].map(function (m) { return '<text x="' + X(m) + '" y="244" text-anchor="middle">' + m + "</text>"; }).join("");
    var yt = [1, .75, .5, .25, 0].map(function (s) { return '<text x="50" y="' + (Y(s) + 4) + '" text-anchor="end">' + s + '</text><path class="gl" d="M60 ' + Y(s) + 'H' + X(19) + '"/>'; }).join("");
    return '<svg class="km" viewBox="0 0 580 270" role="img" aria-label="Illustrative step-shaped survival curve falling from 1 towards 0.2 over 18 months">' +
      yt + '<path class="ax" d="M60 20V220H' + X(19) + '"/><path class="curve" d="' + d + '"/>' + ticks +
      '<text x="' + X(9.5) + '" y="266" text-anchor="middle" class="lab">months after graduating</text>' +
      '<text x="14" y="120" class="lab" transform="rotate(-90 14 120)" text-anchor="middle">still searching</text></svg>';
  }

  document.body.id = "top";
  if (edition === "work") renderWork();
  else if (edition === "academic") renderAcademic();

  // shared: print, copy, reveal, draft pill
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-print]")) window.print();
    var b = e.target.closest("[data-copy]");
    if (b && navigator.clipboard) navigator.clipboard.writeText(b.getAttribute("data-copy")).then(function () {
      var s = b.querySelector("span"); if (s) s.textContent = "Copied";
      var st = $(".status"); if (st) st.textContent = "Email copied to clipboard";
      setTimeout(function () { if (s) s.textContent = "Copy"; }, 1800);
    });
  });
  window.addEventListener("beforeprint", function () {
    $$(".rv").forEach(function (r) { r.classList.add("in"); });
    $$("[data-count]").forEach(function (e) { e.textContent = e.getAttribute("data-count"); });
    $$(".editor .ln").forEach(function (l) { l.classList.add("on"); });
  });
  var rv = $$(".rv");
  if (reduce || !("IntersectionObserver" in window)) rv.forEach(function (r) { r.classList.add("in"); });
  else {
    document.documentElement.classList.add("anim");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    rv.forEach(function (r) { io.observe(r); });
  }
  if (DRAFT) {
    var left = document.querySelectorAll("[data-slot]").length;
    if (left) {
      var pill = document.createElement("div");
      pill.className = "draft"; pill.setAttribute("role", "note");
      pill.textContent = "Draft · " + left + " slot" + (left === 1 ? "" : "s") + " to fill in content.js";
      document.body.appendChild(pill);
    }
  }
})();
