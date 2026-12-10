/* Makes the public version of the site:  node build.js
   Output: dist/  <- upload ONLY this folder.
   - Copies an allow-list of files, so the CV and other PDFs never get out.
   - Turns draft mode off and strips the comments from content.js.
   - Writes real titles, descriptions and share tags into every page.
   - Gives each case study its own page, so it has its own link preview. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const root = __dirname, out = path.join(root, "dist");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const esc = s => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const box = { window: {} };
vm.runInNewContext(read("content.js"), box);
const C = box.window.CONTENT, site = C.site, warnings = [];
const base = site.url ? site.url.replace(/\/*$/, "/") : "";
if (!base) warnings.push("site.url is empty in content.js: link-preview images and sitemap.xml need your final web address.");

fs.rmSync(out, { recursive: true, force: true });

// ---------- files ----------
const copy = f => {
  const from = path.resolve(root, f);
  if (!from.startsWith(root + path.sep)) throw new Error("Outside the project: " + f);
  if (!fs.existsSync(from)) { warnings.push("Missing file: " + f); return; }
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.copyFileSync(from, path.join(out, f));
};
const local = f => f && !/^https?:/.test(f);
["assets/styles.css", "assets/main.js", "assets/gears.js", "assets/room.js", "assets/tech-icons.js", "assets/editions.js", "assets/work.css", "assets/academic.css", "academic.html", "favicon.svg", "images/og-image.png"].forEach(copy);
[...C.projects.map(p => p.image), ...(C.archive || []).map(a => a.image), C.about.photo, C.links.resume].filter(local).forEach(copy);
write("content.js", "window.CONTENT = " + JSON.stringify({ ...C, draftMode: false, built: true }) + ";\n");

// ---------- pages ----------
function page(template, file, title, description, extra = {}) {
  const url = base + file.replace(/(^|\/)index\.html$/, "$1");
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta name="twitter:card" content="summary_large_image">`
  ];
  if (base) tags.push(`<link rel="canonical" href="${esc(url)}">`, `<meta property="og:url" content="${esc(url)}">`, `<meta property="og:image" content="${esc(base)}images/og-image.png">`);
  if (extra.noindex) tags.push('<meta name="robots" content="noindex">');
  // a 404 can be served from any depth, so its relative links need an anchor
  if (extra.noindex && base) tags.unshift(`<base href="${esc(new URL(base).pathname)}">`);
  let html = read(template)
    .replace(/^\s*<title>.*<\/title>\r?\n/m, "")
    .replace(/^\s*<meta (name="description"|property="og:[^"]*"|name="twitter:[^"]*").*\r?\n/gm, "")
    .replace(/(<meta name="viewport"[^>]*>)/, (m) => m + "\n  " + tags.join("\n  "))
    .replace(/(<main id="main">)/, (m) => m + `\n    <noscript><div class="wrap"><h1>${esc(title)}</h1><p>${esc(description)}</p><p><a href="mailto:${esc(C.links.email)}">${esc(C.links.email)}</a> · <a href="${esc(C.links.github)}">GitHub</a></p></div></noscript>`);
  if (extra.slug) html = html.replace('data-page="project"', `data-page="project" data-slug="${esc(extra.slug)}"`);
  // a fingerprint on each file name makes browsers fetch it again whenever it changes
  html = html.replace(/(src|href)="((?:\.\.\/)?)(assets\/[^"?]+|content\.js)"/g, (m, attr, up, f) =>
    `${attr}="${up}${f}?v=${crypto.createHash("sha256").update(fs.readFileSync(path.join(out, f))).digest("hex").slice(0, 8)}"`);
  write(file, html);
}
const ready = p => [p.problem, p.approach, p.challenge, p.outcome, p.reflection].some(x => x && x.trim());
const studies = C.projects.filter(ready);
page("index.html", "index.html", `${site.name} | ${site.role}`, site.description);
page("about.html", "about.html", `About | ${site.name}`, C.about.intro);
page("projects.html", "projects.html", `All projects | ${site.name}`, `Projects by ${site.name}: ${C.categories.map(c => c.name).join(", ")}.`);
page("work/index.html", "work/index.html", `${site.name} | ${C.professional.headline}`, C.professional.summary);
page("academic/index.html", "academic/index.html", `${site.name} | Academic portfolio`, C.academic.intro);
page("404.html", "404.html", `Page not found | ${site.name}`, C.notFound.message, { noindex: true });
studies.forEach(p => page("project.html", `project-${p.slug}.html`, `${p.name} | ${site.name}`, p.oneLiner, { slug: p.slug }));

write("robots.txt", "User-agent: *\nAllow: /\n" + (base ? `Sitemap: ${base}sitemap.xml\n` : ""));
if (base) write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  ["", "projects.html", "about.html", "work/", "academic/", ...studies.map(p => `project-${p.slug}.html`)].map(f => `  <url><loc>${esc(base + f)}</loc></url>`).join("\n") + "\n</urlset>\n");

C.projects.filter(p => p.featured && !p.image).forEach(p => warnings.push(`No screenshot yet: ${p.name}`));
console.log(`Built dist/ with ${studies.length} case studies.`);
warnings.forEach(w => console.log("  ! " + w));
