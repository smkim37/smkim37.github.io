# smkim37.github.io

Personal academic homepage of **Sumin Kim** — plain HTML/CSS/JS, no build step.
Pushing to the `main` branch of the `smkim37/smkim37.github.io` repo deploys it
automatically via GitHub Pages at <https://sumin-kim.com>
(also reachable at <https://smkim37.github.io>).

## How to update content

**Everything you'd ever want to change lives in [`js/data.js`](js/data.js).**
You should not need to touch `index.html`, `css/style.css`, or `js/main.js`
for content updates.

Two rules:

1. **Plain strings** (paper titles, venues, URLs, names) are shown in *both*
   languages as-is.
2. Objects shaped **`{ en: "...", ko: "..." }`** switch with the language
   toggle.

Items render in array order, so put the newest first.

### Add a news item

By convention this list stays focused: program admissions and paper
acceptances only (no reviewer service, talks, patents, or awards — those
have their own sections). Copy a block at the top of the `news` array:

```js
{
  date: { en: "Jul 2026", ko: "2026.07" },
  highlight: true, // optional — full-strength text; omit for quieter items
  text: {
    en: "<b>MyPaper</b> is accepted to <b>NeurIPS 2026</b>!",
    ko: "<b>MyPaper</b> 논문이 <b>NeurIPS 2026</b>에 게재 승인되었습니다!",
  },
},
```

`<b>` and `<a href="...">` tags are allowed inside news `text` and the
`profile.bio` paragraphs; everywhere else content is rendered as plain
text.

### Add a publication

Copy a block at the top of the `publications` array:

```js
{
  id: "C4", // CV numbering; also the anchor (#pub-c4) and must be unique
  title: "Paper Title Stays in English",
  authors: "Sumin Kim*, Coauthor Name†, ...", // your name is bolded automatically
  venue: "Conference on Neural Information Processing Systems, 2026",
  venueTag: "NeurIPS 2026", // solid tag under the venue, beside the Abstract button
  award: { en: "Oral Presentation", ko: "구두 발표" }, // or null
  image: "assets/pubs/mypaper.webp", // optional — figure shown on the left
  imageAlt: "One sentence describing the figure.",
  abstract: { en: "Full abstract…", ko: "초록…" }, // optional — opens from the Abstract button
  links: [
    { label: "Paper", url: "https://..." },
    { label: "arXiv", url: "https://..." },
    // Website / Code / Dataset — any labels you like
  ],
},
```

The figure sits in a 5:2 frame and is never cropped, so wide figures
(teaser or pipeline) fit best. It is shown small, so save it about 900px
wide as WebP or JPEG and put the file in `assets/pubs/`.

### Add a teaching semester

`teaching` holds one block per role (`Teaching Assistant`), with its
courses in `items`. Each course appears once. Add the new semester to
its `terms` array (oldest first) and keep the courses ordered by their
most recent semester:

```js
{
  course: { en: "Core Computing: Thinking with Computers", ko: "컴퓨팅 핵심: 컴퓨터로 생각하기" },
  school: { en: "Seoul National University", ko: "서울대학교" },
  terms: [
    { en: "Fall 2025", ko: "2025년 2학기" },
    { en: "Spring 2026", ko: "2026년 1학기" },
  ],
},
```

### Add an academic service

`service` has the same shape: one block per role. For a new venue or year, edit the
`items` of that role (years ascending; the venue whose year was added
most recently goes on top). For a new role such as Area Chair, add a
block above `Reviewer`:

```js
{
  role: { en: "Area Chair", ko: "에어리어 체어" },
  items: [
    { name: "Conference on Neural Information Processing Systems (NeurIPS)", year: "2028" },
  ],
},
```

### Everything else

`patents`, `experience`, `projects`, `fellowships`, `awards`, `talks`,
`teaching`, `service`, `activities`, `education`, and the `profile`
(bio, interests, contact links) follow the same copy-an-object pattern:
copy an existing object in `js/data.js` and edit it. Notes:

- `education` and `experience` items take an optional
  `location: { en, ko }` shown under the period.
- `education`, `experience`, and `projects` items take an optional
  `logo: "assets/logos/name.webp"` shown on the left. Every logo is
  drawn at the same width, so crop the image tightly to the mark (about
  170px wide, WebP or PNG, transparent or white background); dark mode
  backs it with white.
- Red text marks standout distinctions only: a publication's `award` and
  the optional `note: { en, ko }` on `fellowships`, `awards`, and
  `athlete.titles` items.
- `athlete` (the last section) exists only on the website, not in the
  CV. `story` is running text, one `{ en, ko }` object per paragraph;
  `titles` has the same shape as `service`, and an item's optional
  `note: { en, ko }` is shown in red.
- Section order is set in `index.html` (the `<section>` blocks and the
  Contents menu list); keep the two in the same order.
- The default theme is always light; visitors' OS dark mode is ignored
  until they use the toggle (choice saved per device).

### Replace the CV or photo

Drop the new file into `assets/` with the same filename
(`suminkim_cv.pdf` / `suminkim_image.jpg`). When updating the CV, refresh the
`?v=YYYYMMDD` version in `SITE.config.cv` (`js/data.js`) so visitors load the
latest PDF; every CV link on the page takes its address from there. If the CV
filename changes, also update the two fallback links in `index.html` (header
button and noscript text).

### After a design change

`index.html` loads `css/style.css`, `js/data.js`, and `js/main.js` with a
`?v=YYYYMMDD` version. Change all three when the stylesheet or `main.js`
changes, so returning visitors never get a new page with old cached files.
Content-only edits to `js/data.js` do not need it.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Structure

```
index.html      page skeleton + SEO meta (rarely needs edits)
css/style.css   styles, light/dark themes (design changes only)
js/data.js      ★ all content — edit this one
js/main.js      rendering, toggles, section menu (no content here)
assets/         photo, CV PDF, favicon, paper figures (assets/pubs/),
                organisation logos (assets/logos/)
```
