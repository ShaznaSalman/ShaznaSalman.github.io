# Shazna Salman: portfolio

A fast, accessible personal site built from plain HTML, CSS and JavaScript. Run `node build.js` to make the public version.

The design is a precise, blueprint-style tech look: aqua and blue neon with a little sea-green and warm amber, plus a turning gear train in the hero. Night is the default. A toggle switches to a misty day mode.

## Fill in your content
Edit **`content.js`**. You don't need to touch any other file to change the text.

- An empty `""` field appears on the site as a dashed slot while `draftMode: true`.
- Put screenshots in `images/` (WebP, about 1600×1000) and reference them as `"images/name.webp"`.
- Add a project by copying one of the project objects and giving it a unique `slug`.
- Leave `draftMode: true`. The build hides empty fields in the public version.

## Preview
```
python serve.py
```
Then open http://localhost:5173.

## Pages
| File | Purpose |
|---|---|
| `index.html` | Fast lane: hero, 3 featured projects, about teaser, now, contact |
| `projects.html` | Every project, grouped by the `categories` in `content.js` |
| `project.html?p=<slug>` | Case study: problem, approach, challenge, outcome, reflection |
| `about.html` | Full about section, now, contact |
| `work/` | Professional version for industry jobs. Prints as a CV |
| `academic/` | Academic version for teaching and lecturing. Prints as an academic CV |
| `404.html` | Custom not-found page |

## Change the look
- All colours, fonts, the type scale and spacing are CSS variables at the top of `assets/styles.css`.
  - `--accent` is aqua, `--blue` is blue, `--accent-2` is sea-green and `--warm` is amber.
- `assets/gears.js` draws the turning gear train behind the hero.
  - It pauses when it's off-screen.
  - It shows a still frame for visitors who have reduced motion switched on.
- Fonts: Chakra Petch for headings and IBM Plex Sans for body text, both from Google Fonts.

## Publish
Every push to `main` builds the site and publishes it with GitHub Pages (see `.github/workflows/pages.yml`).

To host it somewhere else, run `node build.js` and upload only the `dist` folder.
