/* Renders every page from window.CONTENT (content.js).
   You shouldn't need to edit this file to change text. */
(function () {
  "use strict";
  var C = window.CONTENT || {};
  // empty-field slots are only ever shown on your own computer, never on the public site
  var DRAFT = C.draftMode !== false && /^(|localhost|127\.0\.0\.1)$/.test(location.hostname);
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

  // ---------- home ----------
  function renderHome() {
    document.title = name ? name + (has(site.role) ? " — " + site.role : "") : "Portfolio";

    var nameParts = name ? name.split(/\s+/) : [];
    var line1 = nameParts.length ? esc(nameParts[0]) : slot("Your", "ghost");
    var line2 = nameParts.length > 1 ? esc(nameParts.slice(1).join(" ")) : nameParts.length ? "" : slot("Name", "ghost");

    // readout bar: the 10-second facts, styled like an instrument panel
    var focus = (C.skills || []).map(function (s) { return s.name; }).filter(has).slice(0, 3).join(" · ");
    var cells = [
      ["Role", site.role, "role you're targeting"],
      ["Focus", focus, "top 3 skills (from your skills list)"],
      ["Based in", site.location, "location"],
      ["Status", site.availability, "availability", true]
    ];
    var readout = cells.filter(function (c) { return has(c[1]) || DRAFT; }).map(function (c) {
      return "<div><dt>" + c[0] + "</dt><dd>" + (c[3] && has(c[1]) ? '<span class="pulse" aria-hidden="true"></span>' : "") + t(c[1], c[2]) + "</dd></div>";
    });
    if (has(site.timezone)) readout.push('<div><dt>Local time</dt><dd id="local-time"></dd></div>');

    set("#hero", '<canvas class="room" aria-hidden="true"></canvas><div class="wrap">' +
      '<p class="label hero-kicker"><span aria-hidden="true"></span>Portfolio · ' + new Date().getFullYear() + "</p>" +
      '<h1 class="hero-name"><span class="line"><span>' + line1 + "</span></span>" +
        (line2 ? '<span class="line"><span' + (nameParts.length > 1 ? ' class="grad"' : "") + ">" + line2 + "</span></span>" : "") + "</h1>" +
      '<div class="hero-grid">' +
        '<div class="hero-panel hud">' +
          '<p class="positioning">' + t(site.positioning, "positioning line — what you do and for whom (≤12 words)") + "</p>" +
          '<p class="sub">' + t(site.subheadline, "one concrete proof point (≤25 words)") + "</p>" +
          '<div class="actions"><a class="btn btn-primary" href="#work">View selected work <span class="arrow" aria-hidden="true">↓</span></a>' +
          '<a class="btn" href="#contact">Get in touch</a></div>' +
        "</div>" +
      "</div>" +
      '<dl class="readout">' + readout.join("") + "</dl>" +
      "</div>");

    var featured = projects.filter(function (p) { return p.featured; }).slice(0, 3);
    if (!featured.length) featured = projects.slice(0, 3);
    set("#work-count", pad(featured.length) + " selected projects");
    set("#work-list", featured.map(function (p, i) {
      var live = has(p.live) ? ext(p.live, "Live demo " + ARROW, "btn btn-sm btn-primary") : slot("live URL");
      var code = has(p.repo) ? ext(p.repo, "Code " + ARROW, "btn btn-sm") : slot("repo URL");
      return '<li class="project reveal" data-index="' + i + '">' +
        '<a class="project-link" href="' + caseUrl(p) + '">' +
          '<span class="project-num">' + pad(i + 1) + " / " + pad(featured.length) + "</span>" +
          '<h3 class="project-title">' + t(p.name, "Project name", "ghost") + "</h3>" +
          '<p class="project-desc">' + t(p.oneLiner, "~20-word description of the project") + "</p>" +
          '<span class="project-arrow" aria-hidden="true">→</span>' +
          (has(p.image) || DRAFT ? '<span class="project-thumb" aria-hidden="true">' + image(p.image, "", "screenshot 1600×1000", 1600, 1000) + "</span>" : "") +
        "</a>" +
        '<div class="project-foot">' + tags(p.tags) + '<div class="actions">' + live + code + "</div></div>" +
      "</li>";
    }).join(""));
    hoverPreview(featured);

    // everything else lives on the "All projects" page, one tile per category
    var groups = grouped();
    if (groups.length) {
      $("#work-list").insertAdjacentHTML("afterend",
        '<div class="more reveal"><div class="more-head"><h3 class="more-title">Browse by category</h3>' +
        '<a class="btn btn-sm" href="projects.html">All projects <span class="arrow" aria-hidden="true">→</span></a></div>' +
        categoryLinks(groups, "projects.html") + "</div>");
    }

    var a = C.about || {};
    var skills = (C.skills || []).filter(function (s) { return has(s.name) || DRAFT; });
    var n = C.now || {};
    var nowItems = (n.items || []).filter(function (x) { return has(x) || DRAFT; });
    set("#about-teaser", '<div class="wrap">' +
      '<div class="section-head"><div><p class="label">02 <b>About</b></p><h2 id="about-title">The person behind the work</h2></div></div>' +
      '<div class="bento">' +
        '<article class="card card-intro hud reveal">' +
          '<p class="label">Hello</p>' +
          '<p class="big">' + t(a.intro, "2–3 sentence intro in first person. Who you are, what you care about, what you're after next.") + "</p>" +
          '<p class="more"><a class="btn btn-sm" href="about.html">More about me <span class="arrow" aria-hidden="true">→</span></a></p>' +
        "</article>" +
        '<article class="card card-skills reveal">' +
          '<p class="label">Toolkit</p>' +
          '<ul class="skills">' + skills.map(function (s) {
            return "<li><strong>" + t(s.name, "skill") + "</strong><span>" + t(s.context, "where you've actually used it") + "</span></li>";
          }).join("") + "</ul>" +
        "</article>" +
        ((nowItems.length) ? '<article class="card card-now reveal">' +
          '<p class="label">Currently learning · ' + (has(n.updated) ? esc(n.updated) : "updated monthly") + "</p>" +
          '<ul class="now-list">' + nowItems.map(function (x) { return "<li>" + t(x, "what you're doing or learning this month") + "</li>"; }).join("") + "</ul>" +
        "</article>" : "") +
        ((has(site.location) || DRAFT) ? '<article class="card card-loc hud reveal">' +
          '<p class="label">Based in</p>' +
          '<p class="big-stat">' + t(site.location ? site.location.split(/[·,]/)[0] : "", "your city") + "</p>" +
        "</article>" : "") +
      "</div>" + techBadges() + statistics(groups) + "</div>");
    localTime();

    set("#contact", '<div class="wrap">' + contactBlock() + "</div>");
  }

  // light badges get dark text; the rest get white text, deepened a little if needed so it stays readable
  function badgeStyle(hex) {
    var rgb = [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); });
    function lum() {
      var l = rgb.map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
      return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
    }
    if (lum() > 0.32) return "--b:" + hex + ";--i:#0b0d14";
    while (lum() > 0.183) rgb = rgb.map(function (v) { return v * 0.97; });
    return "--b:rgb(" + rgb.map(Math.round).join(" ") + ");--i:#fff";
  }
  function techBadges() {
    var list = C.tech || [], icons = window.TECH_ICONS || {};
    if (!list.length) return "";
    return '<div class="more reveal"><div class="more-head"><h3 class="more-title">Technologies I work with</h3></div><ul class="badges">' + list.map(function (x) {
      return '<li class="badge" style="' + badgeStyle(x[1]) + '">' + (icons[x[0]] ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[x[0]] + '"/></svg>' : "") + esc(x[0]) + "</li>";
    }).join("") + "</ul></div>";
  }
  function statistics(groups) {
    var s = C.stats;
    if (!s) return "";
    var total = groups.reduce(function (n, g) { return n + g.items.length; }, 0), max = Math.max.apply(0, s.languages.map(function (l) { return l[1]; }));
    var cells = [s.numbers[0], [total, "projects on this site"], s.numbers[1]];
    return '<div class="more reveal"><div class="more-head"><h3 class="more-title">My statistics</h3></div><div class="stats">' +
      '<div class="card"><dl class="stat-row">' + cells.map(function (x) { return "<div><dt>" + esc(x[1]) + '</dt><dd class="stat-num">' + esc(x[0]) + "</dd></div>"; }).join("") + "</dl></div>" +
      '<div class="card"><p class="label">Most used languages</p><ul class="langs-list">' + s.languages.map(function (l) {
        return "<li><span>" + esc(l[0]) + "</span><span>" + l[1] + '%</span><i aria-hidden="true" style="--b:' + l[2] + ";--w:" + (l[1] / max * 100).toFixed(1) + '%"></i></li>';
      }).join("") + '</ul><p class="stat-note">' + esc(s.note) + "</p></div></div></div>";
  }

  // signature interaction: project screenshot follows the cursor on desktop
  function hoverPreview(list) {
    if (!finePointer || reduce) return;
    var box = document.createElement("div");
    box.className = "cursor-preview";
    box.setAttribute("aria-hidden", "true");
    document.body.appendChild(box);
    var x = 0, y = 0, cx = 0, cy = 0, raf = null;
    function loop() {
      cx += (x - cx) * 0.16; cy += (y - cy) * 0.16;
      box.style.left = cx + "px"; box.style.top = cy + "px";
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(loop) : null;
    }
    document.querySelectorAll(".project").forEach(function (row) {
      var p = list[+row.getAttribute("data-index")];
      if (!has(p.image) && !DRAFT) return;
      row.addEventListener("mouseenter", function (e) {
        box.innerHTML = has(p.image) ? '<img src="' + esc(p.image) + '" alt="">' : slot((p.name || "project") + " screenshot", "block");
        cx = x = e.clientX; cy = y = e.clientY;
        box.classList.add("on");
      });
      row.addEventListener("mousemove", function (e) {
        x = e.clientX + 200; y = e.clientY;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      row.addEventListener("mouseleave", function () { box.classList.remove("on"); });
    });
  }

  function localTime() {
    var el = $("#local-time");
    if (!el) return;
    function tick() {
      try {
        el.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", timeZone: site.timezone });
      } catch (e) { el.textContent = ""; }
    }
    tick(); setInterval(tick, 30000);
  }

  // ---------- case study ----------
  function renderProject() {
    var slug = document.body.getAttribute("data-slug") || new URLSearchParams(location.search).get("p");
    var idx = -1;
    projects.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    if (idx === -1) { location.replace("404.html"); return; }
    var p = projects[idx];
    document.title = (has(p.name) ? p.name : "Case study") + (name ? " — " + name : "");

    var meta = [["Role", p.role, "your role"], ["Timeline", p.timeline, "timeline"], ["Team", p.team, "team size"], ["Tools", p.tools, "tools"]];
    var top = [];
    if (has(p.live)) top.push(ext(p.live, "Live demo " + ARROW, "btn btn-primary")); else if (DRAFT) top.push(slot("live URL"));
    if (has(p.repo)) top.push(ext(p.repo, "View code " + ARROW, "btn")); else if (DRAFT) top.push(slot("repo URL"));
    if (has(p.video)) top.push(ext(p.video, "Watch demo " + ARROW, "btn"));
    (p.extra || []).forEach(function (x) { if (has(x.url)) top.push(ext(x.url, esc(x.label) + " " + ARROW, "btn")); });

    set("#cs-hero", '<div class="wrap">' +
      '<a class="back" href="projects.html"><span aria-hidden="true">←</span> All projects</a>' +
      '<p class="label">Case study <b>' + pad(idx + 1) + "</b></p>" +
      "<h1>" + t(p.name, "Project name", "ghost") + "</h1>" +
      '<p class="summary">' + t(p.summary, "Summary — what it is and the result (≤40 words)") + "</p>" +
      '<dl class="cs-meta">' + meta.filter(function (m) { return has(m[1]) || DRAFT; }).map(function (m) { return "<div><dt>" + m[0] + "</dt><dd>" + t(m[1], m[2]) + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="actions">' + top.join("") + "</div></div>");

    var sections = [
      ["problem", "The problem", p.problem, "Who has the problem, why it matters, what constraints existed (≤90 words)"],
      ["approach", "The approach", p.approach, "Options you considered, what you chose and why, one alternative you rejected (≤180 words)"],
      ["challenge", "What was hard", p.challenge, "One thing that was hard or went wrong, and the trade-off you accepted (≤100 words)"],
      ["outcome", "The outcome", p.outcome, "Real numbers, or real feedback and before/after (≤80 words)"],
      ["reflection", "Looking back", p.reflection, "What you learned and what you'd do next (≤60 words)"]
    ].filter(function (s) { return has(s[2]) || DRAFT; });

    set("#cs-body", '<div class="wrap">' +
      (has(p.image) || DRAFT ? '<figure class="cs-figure reveal">' + image(p.image, p.imageAlt, "hero screenshot · 1600×1000", 1600, 1000) + "</figure>" : "") +
      '<div class="cs-layout">' +
        '<nav class="cs-toc" aria-label="On this page"><p class="label">On this page</p><ol>' +
          sections.map(function (s) { return '<li><a href="#' + s[0] + '">' + s[1] + "</a></li>"; }).join("") +
        "</ol></nav>" +
        '<div class="prose">' + sections.map(function (s, i) {
          return '<section class="cs-section reveal" id="' + s[0] + '" aria-labelledby="' + s[0] + '-h">' +
            '<p class="label">' + pad(i + 1) + "</p>" +
            '<h2 id="' + s[0] + '-h">' + s[1] + "</h2><p>" + t(s[2], s[3], "block") + "</p></section>";
        }).join("") + tags(p.tags) + "</div>" +
      "</div></div>");

    var readable = projects.filter(ready), at = readable.indexOf(p);
    if (readable.length > 1) {
      var next = readable[(at + 1) % readable.length];
      set("#cs-next", '<div class="wrap"><a class="cs-next" href="' + caseUrl(next) + '">' +
        '<p class="label">Next case study</p>' +
        '<span class="next-name"><span>' + t(next.name, "Next project", "ghost") + '</span><span class="arr" aria-hidden="true">→</span></span></a></div>');
    }

    // reading progress + active TOC item
    var bar = document.createElement("div");
    bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    window.addEventListener("scroll", function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
    }, { passive: true });
    if ("IntersectionObserver" in window) {
      var tocLinks = document.querySelectorAll(".cs-toc a");
      var so = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          tocLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        });
      }, { rootMargin: "-30% 0px -60% 0px" });
      document.querySelectorAll(".cs-section").forEach(function (s) { so.observe(s); });
    }
  }

  // ---------- about ----------
  function renderAbout() {
    document.title = "About" + (name ? " — " + name : "");
    var a = C.about || {};
    var paras = (a.paragraphs || []).filter(function (x) { return has(x) || DRAFT; });
    var facts = [["From", a.from, "where you're from"], ["Cares about", a.caresAbout, "what you care about"],
                 ["Learning now", a.learning, "what you're learning"], ["Highlight", a.detail, "one specific, memorable detail"]];
    set("#about", '<div class="wrap">' +
      '<p class="label">About</p>' +
      "<h1>" + (first ? 'Hi, I\'m <span class="hl grad">' + esc(first) + "</span>." : slot("Hi, I'm you.", "ghost")) + "</h1>" +
      '<div class="about-grid">' +
        '<div class="about-body prose">' + paras.map(function (x, i) {
          return "<p>" + t(x, i ? "another paragraph" : "Your story, first person, specific. Where you're from, how you got into this, what you're after.", "block") + "</p>";
        }).join("") + "</div>" +
        (has(a.photo) || DRAFT ? '<div class="about-photo reveal">' + image(a.photo, a.photoAlt, "optional photo · 4:5", 800, 1000) + "</div>" : "") +
      "</div>" +
      (C.academic ? '<p class="about-teach"><a class="btn btn-sm" href="academic.html">My teaching and research <span class="arrow" aria-hidden="true">→</span></a></p>' : "") +
      '<dl class="facts">' + facts.filter(function (f) { return has(f[1]) || DRAFT; }).map(function (f) {
        return '<div class="reveal"><dt>' + f[0] + "</dt><dd>" + t(f[1], f[2]) + "</dd></div>"; }).join("") + "</dl>" +
      "</div>");
    set("#contact", '<div class="wrap">' + contactBlock() + "</div>");
  }

  // ---------- teaching & research ----------
  function renderAcademic() {
    var a = C.academic || {};
    document.title = a.title + (name ? " — " + name : "");
    function bySlug(list) { return (list || []).map(function (s) { return projects.filter(function (p) { return p.slug === s; })[0]; }).filter(Boolean); }
    function block(id, title, html) {
      return '<section class="cat" aria-labelledby="' + id + '-h"><h2 id="' + id + '-h">' + title + "</h2>" + html + "</section>";
    }
    function work(list) {
      return '<ul class="more-list">' + bySlug(list).map(function (p) {
        return projectRow({ name: p.name, year: p.timeline, desc: p.oneLiner, tech: (p.tags || []).slice(0, 3).join(" · "), live: p.live, repo: p.repo, cs: ready(p) ? caseUrl(p) : "" });
      }).join("") + "</ul>";
    }
    set("#academic", '<div class="wrap">' +
      '<p class="print-only print-name">' + esc(name) + "</p><h1>" + esc(a.title) + '</h1><p class="print-only">' + esc(links.email) + " · " + esc(String(links.linkedin || "").replace(/^https?:\/\/(www\.)?/, "")) + "</p>" +
      '<div class="prose about-body"><p>' + esc(a.intro) + "</p></div>" +
      '<div class="actions"><a class="btn btn-primary" href="#contact">Get in touch</a><button class="btn" type="button" id="print-cv">Save as PDF</button></div>' +
      block("teaching", "Teaching experience", (a.teaching || []).map(function (x) {
        return '<article class="post"><h3>' + esc(x.role) + '</h3><p class="muted">' + esc(x.place) + " · " + esc(x.dates) + "</p><ul>" +
          x.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></article>";
      }).join("")) +
      (has(a.philosophy) || DRAFT ? block("philosophy", "How I teach", '<div class="prose"><p>' + t(a.philosophy, "how you teach, in your own words, with one real moment from your labs", "block") + "</p></div>") : "") +
      block("subjects", "Subjects I can teach", '<ul class="subjects">' + (a.subjects || []).map(function (s) {
        return "<li><h3>" + esc(s.name) + "</h3><p>" + esc(s.proof) + "</p></li>";
      }).join("") + "</ul>") +
      block("research", "Research", work(a.research)) +
      block("tools", "Learning tools I've built", work(a.tools)) +
      block("education", "Education", '<ul class="more-list edu">' + (a.education || []).map(function (e) {
        return "<li><div class=\"more-main\"><h3>" + esc(e.name) + "</h3><p>" + esc(e.place) + '</p></div><span class="more-tech">' + esc(e.note) + "</span></li>";
      }).join("") + "</ul>" + (has(a.languages) ? '<p class="langs"><strong>Languages:</strong> ' + esc(a.languages) + "</p>" : "")) +
      "</div>");
    $("#print-cv").addEventListener("click", function () { window.print(); });
    set("#contact", '<div class="wrap">' + contactBlock(a.contact) + "</div>");
  }

  // ---------- 404 ----------
  function renderNotFound() {
    var n = C.notFound || {};
    document.title = "Page not found" + (name ? " — " + name : "");
    set("#nf", '<canvas class="machine" aria-hidden="true"></canvas><div class="wrap nf"><p class="label">Signal lost</p><p class="big" aria-hidden="true">404</p>' +
      "<h1>" + t(n.headline, "404 headline, in your voice") + "</h1>" +
      '<div class="prose"><p class="muted">' + t(n.message, "short, playful message in your voice") + "</p></div>" +
      '<div class="actions"><a class="btn btn-primary" href="index.html">Back home <span class="arrow" aria-hidden="true">→</span></a>' +
      '<a class="btn" href="index.html#work">See the work</a></div></div>');
  }

  if (has(site.description)) {
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", site.description);
  }

  if (page === "home") renderHome();
  else if (page === "project") renderProject();
  else if (page === "projects") renderProjects();
  else if (page === "academic") renderAcademic();
  else if (page === "about") renderAbout();
  else if (page === "404") renderNotFound();

  // contact links on pages without a contact section go home
  if (!$("#contact")) document.querySelectorAll('a[href="#contact"]').forEach(function (a) { a.href = "index.html#contact"; });

  // copy email
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (!b || !navigator.clipboard) return;
    navigator.clipboard.writeText(b.getAttribute("data-copy")).then(function () {
      b.textContent = "Copied ✓";
      var s = $("#copy-status"); if (s) s.textContent = "Email copied to clipboard";
      setTimeout(function () { b.textContent = "Copy"; }, 1800);
    });
  });

  // draft helper: how many slots are left
  if (DRAFT) {
    var left = document.querySelectorAll("[data-slot]").length;
    var pill = document.createElement("div");
    pill.className = "draft-pill"; pill.setAttribute("role", "note");
    pill.innerHTML = "<i aria-hidden=\"true\"></i>Draft · " + left + " slot" + (left === 1 ? "" : "s") + " to fill in content.js";
    document.body.appendChild(pill);
  }

  // scroll reveal
  var rows = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    rows.forEach(function (r) { r.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    rows.forEach(function (r) { io.observe(r); });
  }
})();
