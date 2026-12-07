# smkim37.github.io

Personal homepage of **Sumin Kim**: plain HTML, CSS, and JS.
Pushing to `main` deploys it through GitHub Pages at <https://sumin-kim.com>.

After editing `js/data.js`, `js/main.js`, or `index.html`, run this before
pushing (needs Node.js, no packages):

```bash
node build.js
```

It writes the content of `js/data.js` into `index.html` as plain HTML and
dates `sitemap.xml`. Browsers always render from `js/data.js`, so visitors
see the latest content either way; search engines and AI tools, which often
do not run JavaScript, read only what this step wrote.

## Structure

| File | Role |
| --- | --- |
| `js/data.js` | All content. Edit this one. |
| `index.html` | Page skeleton, section order, SEO meta, and the static copy of the content |
| `css/style.css` | Styles, light and dark themes |
| `js/main.js` | Rendering, toggles, contents menu |
| `build.js` | Writes the static copy into `index.html` and updates `sitemap.xml` |
| `sitemap.xml`, `robots.txt` | For search engines |
| `assets/` | Photo, CV PDF, favicon, link preview image, paper figures (`pubs/`), logos (`logos/`) |

## Editing content

Every section is an array in `js/data.js`. Copy an existing object, edit it,
and keep the newest item first.

- A plain string is shown as is in both languages.
- `{ en: "...", ko: "..." }` switches with the language toggle.
- HTML (`<b>`, `<a href>`) works only in news `text` and `profile.bio`.
  Everything else is plain text.
- In `index.html`, the text inside `data-render` and `data-i18n` elements
  is overwritten by `build.js`. Change it in `js/data.js`.

### Publications

```js
{
  id: "C4", // CV number; also the anchor (#pub-c4), so it must be unique
  title: "Paper Title Stays in English",
  authors: "Sumin Kim*, Coauthor Name†, ...", // your name is bolded automatically
  venue: "Conference on Neural Information Processing Systems, 2026",
  venueTag: "NeurIPS 2026",
  award: { en: "Oral Presentation", ko: "구두 발표" }, // optional, shown in red
  image: "assets/pubs/mypaper.webp", // optional
  imageAlt: "One sentence describing the figure.",
  abstract: { en: "Full abstract…", ko: "초록…" }, // optional
  links: [
    { label: "Paper", url: "https://..." },
    { label: "arXiv", url: "https://..." },
  ],
},
```

The frame takes the figure's own shape and never crops it; a wide teaser or
pipeline figure, around 5:2, fits best. Trim any blank margin off the figure,
since the frame adds its own, and save it about 900px wide as WebP in
`assets/pubs/`.

### Section notes

- `news`: program admissions, paper acceptances, and reviewer service only.
  `highlight: true` shows the text at full strength. The newest four are
  shown and the Show more button opens the rest; the number is
  `config.newsShown`.
- `education`, `experience`, `projects`: optional
  `logo: "assets/logos/name.webp"`. Crop it tightly to the mark, about 170px
  wide, on a transparent or white background.
- `experience`, `projects`: a `desc` that does not fit on one line of the
  visitor's screen (two lines on a phone) is cut there, with a Show more
  button for the rest. The line counts are `--clip-lines` in `css/style.css`.
- `service`: one block per role. Years ascend, and the venue whose year was
  added most recently goes on top.
- `fellowships`, `awards`, `athlete.titles`: an optional `note: { en, ko }`
  is shown in red. Red marks standout distinctions only.
- `fellowships`, `awards`, `activities`: `selected: true` marks the items
  shown at first. The Selected / All switch beside the section title shows
  the rest, and the number in "All (7)" is counted from the list.
- `talks`: the title in curly quotes, then `venue`, the host. They share one
  line; a phone sets the host under the title.
- `teaching`: one block per role. A course appears once; add a new semester
  to its `terms` (oldest first) and order courses by their most recent term.
- `athlete` is the last section and exists only on the website, not in the
  CV. So do the two baseball clubs in `activities`.
- `footer.sub`: the "Last updated" date. Change it along with the content.
- Section order is set in `index.html`. Keep the `<section>` blocks and the
  contents menu list in the same order.
- The theme is light by default. A visitor's OS dark mode is ignored until
  they use the toggle, and the choice is saved per device.

## Replacing the CV, photo, or preview image

Put the new file in `assets/` under the same name (`suminkim_cv.pdf`,
`suminkim_image.jpg`). For the CV, also change the `?v=YYYYMMDD` value in
`SITE.config.cv` (`js/data.js`) so visitors load the new PDF.

The link preview image is `assets/og-image.jpg` (1200×630). When replacing
it, change its `?v=` in the `og:image` and `twitter:image` tags in `index.html`.

## Changing the design

The design rules are listed at the top of `css/style.css`.

- **Cache.** `index.html` loads `css/style.css`, `js/data.js`, and
  `js/main.js` with a `?v=YYYYMMDD` value. Change all three whenever the
  stylesheet or `main.js` changes (add a letter for a second change on the
  same day), so returning visitors never get a new page with old cached
  files. Content edits in `js/data.js` do not need it.
- **Scale.** Type and spacing are in rem, so `html { font-size: 92% }` sets
  the scale of the whole page (90% in the phone block). Vertical spacing in
  the page column comes from the seven `--gap-*` values at the top of
  `css/style.css`: change one to tighten or loosen every place it is used.
  Four of them (`--gap-section`, `--gap-divide`, `--gap-head`, `--gap-row`)
  have a smaller value for phones in the phone block.
- **Section lines.** From Education on, a short grey line stands in the
  middle of the space between two sections; `--gap-divide` is the space on
  each side of it. A section added to `index.html` gets its line by itself.
- **Contents.** On a window at least 78rem (1248px) wide the contents stand
  open at the right of the page column and mark the current section. Below
  that width they open from the Contents button in the header. Both are the
  same list in `index.html`.
- **Touch.** Larger tap areas for fingers, on phones and tablets alike, are
  in the `@media (pointer: coarse)` block.
- **Phones.** Everything that differs on a phone is in the single
  `@media (max-width: 40rem)` block of `css/style.css`: smaller type, the
  portrait beside the name, text links without icons, a rule under each
  section title, and one-column lists with the date last (a reviewed venue
  or a team title keeps its year at the right). The rules above that block
  are the tablet and desktop layout, so a phone change made inside it leaves
  them as they are.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
