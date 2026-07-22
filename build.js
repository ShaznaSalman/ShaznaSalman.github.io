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
["assets/styles.css", "assets/main.js", "assets/gears.js", "favicon.svg", "images/og-image.png"].forEach(copy);
[...C.projects.map(p => p.image), C.about.photo, C.links.resume].filter(local).forEach(copy);
write("content.js", "window.CONTENT = " + JSON.stringify({ ...C, draftMode: false, built: true }) + ";\n");
