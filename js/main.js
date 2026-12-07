/* Renders the content in js/data.js and wires up the theme and language
 * toggles, the contents menu, the panels that open in place (abstracts,
 * earlier news), the Selected / All switches, and the back-to-top button.
 * Content changes go in js/data.js, not here. */

(function () {
  "use strict";

  /* ---------- state & helpers ---------- */

  let lang = localStorage.getItem("lang") || "en";

  // Ids of the panels that are open (kept across language switches).
  const openPanels = new Set();

  // Lists switched from Selected to All (kept across language switches).
  const allShown = new Set();

  // Translate: {en, ko} objects are language-switched, plain values pass through.
  function t(v) {
    return v && typeof v === "object" && "en" in v ? (v[lang] || v.en) : v;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Escape, then bold every occurrence of the site owner's name. The line
  // breaks only after a comma: each name stays whole, and the "and" before
  // the last name stays with it.
  function boldMyName(authors) {
    return esc(authors)
      .replace(new RegExp(esc(SITE.config.myName), "g"), "<strong>" + esc(SITE.config.myName) + "</strong>")
      .split(", ")
      .map(function (name) { return name.replace(/ /g, "&nbsp;"); })
      .join(", ");
  }

  function label(key) {
    return t(SITE.ui.labels[key]);
  }

  function container(key) {
    return document.querySelector('[data-render="' + key + '"]');
  }

  /* ---------- inline SVG icons (currentColor) ---------- */

  const ICONS = {
    email:
      '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/></svg>',
    scholar:
      '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8.211 2.047a.5.5 0 0 0-.422 0l-7.5 3.5a.5.5 0 0 0 .025.917l7.5 3a.5.5 0 0 0 .372 0L14 7.14V13a1 1 0 0 0-1 1v2h3v-2a1 1 0 0 0-1-1V6.739l.686-.275a.5.5 0 0 0 .025-.917l-7.5-3.5Z"/><path d="M4.176 9.032a.5.5 0 0 0-.656.327l-.5 1.7a.5.5 0 0 0 .294.605l4.5 1.8a.5.5 0 0 0 .372 0l4.5-1.8a.5.5 0 0 0 .294-.605l-.5-1.7a.5.5 0 0 0-.656-.327L8 10.466 4.176 9.032Z"/></svg>',
    github:
      '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin:
      '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>',
    cv:
      '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M5.5 7a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1h-5zM5 9.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5z"/><path d="M9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.5L9.5 0zm0 1v2A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5z"/></svg>',
    chevron:
      '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>',
  };

  /* ---------- panels that open in place ----------
   * A button and the panel it opens, tied by the panel's id. `cls` is the
   * class that gives each its look. */

  // With `openText`, the button reads `text` while closed and `openText` while open
  function expander(id, cls, text, openText) {
    return (
      '<button class="expander ' + cls + '" type="button" aria-expanded="' + openPanels.has(id) +
      '" aria-controls="' + id + '">' +
      (openText
        ? '<span class="when-closed">' + esc(text) + '</span><span class="when-open">' + esc(openText) + "</span>"
        : esc(text)) +
      ICONS.chevron + "</button>"
    );
  }

  function expandable(id, cls, html) {
    return (
      '<div class="expandable ' + cls + (openPanels.has(id) ? " is-open" : "") + '" id="' + id + '">' +
      '<div class="expandable-inner">' + html + "</div></div>"
    );
  }

  function initExpanders() {
    document.querySelector("main").addEventListener("click", function (e) {
      const btn = e.target.closest(".expander");
      if (!btn) return;
      const id = btn.getAttribute("aria-controls");
      const open = !openPanels.has(id);
      btn.setAttribute("aria-expanded", String(open));
      document.getElementById(id).classList.toggle("is-open", open);
      if (open) openPanels.add(id);
      else openPanels.delete(id);
    });
  }

  /* ---------- hero / about ---------- */

  function profileLinks(links, withIcons) {
    return links
      .map(function (l) {
        // The CV link takes its address from config.cv and its label from ui.labels
        const isCv = l.icon === "cv";
        const url = isCv ? SITE.config.cv : l.url;
        return (
          '<a class="link-item" href="' + esc(url) + '"' +
          (isCv || url.startsWith("http") ? ' target="_blank" rel="noopener"' : "") + ">" +
          (withIcons ? ICONS[l.icon] || "" : "") + esc(isCv ? label("cvButton") : l.label) + "</a>"
        );
      })
      .join("");
  }

  function renderHero() {
    const p = SITE.profile;
    container("heroName").textContent = t(p.name);
    container("heroTitle").textContent = t(p.title);
    // Two spans, so the line breaks only between the lab and the university.
    // The comma has its own element so a phone, which sets the university on
    // its own line, can drop it
    container("heroAffiliation").innerHTML =
      "<span>" + esc(t(p.lab)) + '<span class="hero-comma">,</span></span> <span>' +
      esc(t(p.university)) + "</span>";
    container("heroContact").innerHTML =
      "<span>" + esc(t(p.location)) + "</span>" +
      '<span class="hero-email">' + esc(p.emailDisplay) + "</span>";
    container("heroLinks").innerHTML = profileLinks(p.links, true);

    container("bio").innerHTML = p.bio
      .map(function (para) {
        return "<p>" + t(para) + "</p>"; // trusted author-written HTML (allows <a>)
      })
      .join("");

    container("interests").innerHTML =
      '<h3 class="interests-label">' + esc(label("interests")) + "</h3>" +
      '<ul class="interest-list">' +
      t(p.interests).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      "</ul>";
  }

  /* ---------- news ---------- */

  function newsList(items) {
    return (
      '<ul class="news">' +
      items.map(function (n) {
        return (
          '<li class="news-item' + (n.highlight ? " is-key" : "") + '">' +
          '<span class="news-date">' + esc(t(n.date)) + "</span>" +
          '<p class="news-text">' + t(n.text) + "</p>" + // trusted HTML from data.js
          "</li>"
        );
      }).join("") +
      "</ul>"
    );
  }

  // The newest items; the rest open under them, above the Show more button
  function renderNews() {
    const shown = SITE.config.newsShown;
    const earlier = SITE.news.slice(shown);
    container("news").innerHTML =
      newsList(SITE.news.slice(0, shown)) +
      (earlier.length
        ? expandable("news-earlier", "news-earlier", newsList(earlier)) +
          expander("news-earlier", "news-more", label("showMore"), label("showLess"))
        : "");
  }

  /* ---------- publications ---------- */

  function pubKey(p, i) {
    return String(p.id || "p" + i).toLowerCase().replace(/[^a-z0-9-]/g, "");
  }

  function pubItem(p, i) {
    const key = pubKey(p, i);
    const abstract = t(p.abstract);
    const panel = "abstract-" + key;

    const figure = p.image
      ? '<div class="pub-figure"><img src="' + esc(p.image) + '" alt="' +
        esc(t(p.imageAlt) || "") + '" loading="lazy" decoding="async" /></div>'
      : "";

    const toggle = abstract ? expander(panel, "pub-toggle", label("abstract")) : "";

    // Venue tag, Abstract button, then any distinction, on one row
    const tags = p.venueTag || p.award || toggle
      ? '<div class="pub-tags">' +
        (p.venueTag ? '<span class="tag">' + esc(p.venueTag) + "</span>" : "") +
        toggle +
        (p.award ? '<span class="distinction">' + esc(t(p.award)) + "</span>" : "") +
        "</div>"
      : "";

    const links = (p.links || [])
      .map(function (l) {
        return '<a class="pub-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
          esc(l.label) + "</a>";
      })
      .join("");

    return (
      '<article class="pub' + (figure ? "" : " pub--plain") + '" id="pub-' + key + '">' +
      figure +
      '<div class="pub-body">' +
      '<h3 class="pub-title">' + esc(p.title) + "</h3>" +
      '<p class="pub-authors">' + boldMyName(p.authors) + "</p>" +
      '<p class="pub-venue">' + esc(t(p.venue)) + "</p>" +
      tags +
      (links ? '<div class="pub-actions">' + links + "</div>" : "") +
      "</div>" +
      (abstract ? expandable(panel, "pub-abstract", "<p>" + esc(abstract) + "</p>") : "") +
      "</article>"
    );
  }

  function renderPublications() {
    container("pubLegend").innerHTML =
      "<span>" + esc(label("eqContrib")) + "</span><span>" + esc(label("corresp")) + "</span>";
    container("publications").innerHTML = SITE.publications.map(pubItem).join("");
  }

  /* ---------- entry lists ----------
   * One row shape for every list below the publications:
   *   [logo]  title, inline                  date
   *           sub / detail / note            loc
   *           desc (full width of the text)
   * `logo` puts the organisation's logo to the left of all the text.
   * `inline` follows the title on the same line in a lighter weight.
   * `date` may be an array (e.g. teaching terms): items are joined
   * with commas and wrap between items, never inside one.
   * On a phone the stylesheet stacks the same markup in one column:
   * title, inline, sub / detail / note, then date and loc last. A row of
   * a role group with no organisation under its title keeps the date beside it. */

  // A description that fitClips() cuts when it is long. All of it starts in
  // .clip-head; the cut moves what is past it into .clip-rest.
  function clip(id, text) {
    return (
      '<p class="entry-desc clip' + (openPanels.has(id) ? " is-open" : "") + '" id="' + id + '">' +
      '<span class="clip-head">' + esc(text) + '</span><span class="clip-rest"></span> ' +
      expander(id, "clip-more", label("showMore"), label("showLess")) + "</p>"
    );
  }

  // Cuts each description that takes more lines than the stylesheet allows
  // (--clip-lines: one, or two on a phone): at a word, as far along as lets
  // "… Show more" end on the last of those lines. Where that is depends on
  // the width and the font, so it is measured.
  function fitClips() {
    document.querySelectorAll(".clip").forEach(function (el) {
      const head = el.querySelector(".clip-head");
      const rest = el.querySelector(".clip-rest");
      const btn = el.querySelector(".expander");
      const words = (head.textContent + rest.textContent).split(" ");
      const style = getComputedStyle(el);
      const line = parseFloat(style.lineHeight);
      const shown = parseInt(style.getPropertyValue("--clip-lines"), 10);

      // How many lines it takes with the first n words before the cut
      function lines(n) {
        head.textContent = words.slice(0, n).join(" ");
        rest.textContent = n < words.length ? " " + words.slice(n).join(" ") : "";
        return Math.round(el.offsetHeight / line);
      }

      // Measured closed, then put back the way the visitor left it
      el.classList.remove("is-open", "is-clipped");
      btn.setAttribute("aria-expanded", "false");
      if (lines(words.length) <= shown) return;

      el.classList.add("is-clipped");
      let lo = 1;
      let hi = words.length - 1;
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        if (lines(mid) <= shown) lo = mid;
        else hi = mid - 1;
      }
      lines(lo);
      // The mark that ends the cut goes with the hidden words, not before "…"
      const tail = head.textContent.match(/[.,;:]+$/);
      if (tail) {
        head.textContent = head.textContent.slice(0, -tail[0].length);
        rest.textContent = tail[0] + rest.textContent;
      }
      if (openPanels.has(el.id)) {
        el.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  }

  function initClips() {
    let width = window.innerWidth;
    window.addEventListener("resize", function () {
      // A phone's toolbars sliding away change only the height
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      fitClips();
    });
    // Fonts move the line ends when they arrive: after the first render, and
    // the Korean ones only once Korean is shown. (Safari sends no
    // "loadingdone", so each load is followed from its start.)
    if (document.fonts) {
      const refit = function () { document.fonts.ready.then(fitClips); };
      refit();
      document.fonts.addEventListener("loading", refit);
    }
  }

  function entry(o) {
    const dates = o.date ? [].concat(o.date) : [];
    return (
      '<li class="entry' + (o.strong ? " entry--strong" : "") + (o.selected ? " is-selected" : "") + '">' +
      // The organisation is named in the text beside it, so the logo is decorative
      (o.logo ? '<span class="entry-logo"><img src="' + esc(o.logo) + '" alt="" loading="lazy" decoding="async" /></span>' : "") +
      '<div class="entry-body">' +
      '<div class="entry-main">' +
      '<div class="entry-title">' + esc(o.title) +
      // The comma has its own element so a phone can drop it and set the host on its own line
      (o.inline ? '<span class="entry-inline"><span class="entry-comma">, </span>' + esc(o.inline) + "</span>" : "") +
      "</div>" +
      (o.sub ? '<div class="entry-sub">' + esc(o.sub) + "</div>" : "") +
      (o.detail ? '<div class="entry-detail">' + esc(o.detail) + "</div>" : "") +
      (o.note ? '<div class="entry-note distinction">' + esc(o.note) + "</div>" : "") +
      "</div>" +
      (dates.length || o.loc
        ? '<div class="entry-side">' +
          (dates.length
            ? '<span class="entry-date">' +
              dates.map(function (d) { return "<span>" + esc(d) + "</span>"; }).join(", ") +
              "</span>"
            : "") +
          (o.loc ? '<span class="entry-loc">' + esc(o.loc) + "</span>" : "") +
          "</div>"
        : "") +
      (o.desc ? (o.clip ? clip(o.clip, o.desc) : '<p class="entry-desc">' + esc(o.desc) + "</p>") : "") +
      (o.descHtml ? '<p class="entry-desc">' + o.descHtml + "</p>" : "") +
      "</div></li>"
    );
  }

  // `view` ("selected" or "all") is set only on a list with a Selected / All switch
  function entryList(key, items, view) {
    container(key).innerHTML =
      '<ul class="entries"' + (view ? ' data-view="' + view + '"' : "") + ">" +
      items.map(entry).join("") + "</ul>";
  }

  function renderEducation() {
    entryList("education", SITE.education.map(function (e) {
      return {
        strong: true,
        logo: e.logo,
        title: t(e.school),
        sub: t(e.degree),
        detail: t(e.note),
        date: t(e.period),
        loc: t(e.location),
      };
    }));
  }

  function renderWorkExperience() {
    entryList("workExperience", SITE.experience.map(function (e, i) {
      return {
        strong: true,
        logo: e.logo,
        title: t(e.role),
        sub: t(e.org),
        date: t(e.period),
        loc: t(e.location),
        desc: t(e.desc),
        clip: "desc-experience-" + i,
      };
    }));
  }

  function renderProjects() {
    entryList("projects", SITE.projects.map(function (p, i) {
      return {
        strong: true,
        logo: p.logo,
        title: t(p.name),
        sub: t(p.sponsor),
        date: t(p.period),
        desc: t(p.desc),
        clip: "desc-project-" + i,
      };
    }));
  }

  function renderPatents() {
    entryList("patents", SITE.patents.map(function (pt) {
      return {
        strong: true,
        title: pt.title,
        sub: t(pt.status),
        descHtml: esc(label("inventors")) + ": " + boldMyName(pt.inventors),
      };
    }));
  }

  /* Academic services, teaching and team titles: one group per role, the
     role on the left and its venues or courses as the usual rows beside it. */
  function roleGroups(key, groups, toEntry) {
    container(key).innerHTML = groups.map(function (g) {
      return (
        '<div class="role-group">' +
        '<h3 class="role-name">' + esc(t(g.role)) + "</h3>" +
        '<ul class="entries">' +
        (g.items || []).map(function (it) { return entry(toEntry(it)); }).join("") +
        "</ul></div>"
      );
    }).join("");
  }

  // A name with its years and, optionally, a distinction
  function namedRow(it) {
    return { title: t(it.name), date: t(it.year), note: t(it.note) };
  }

  function renderServices() {
    roleGroups("services", SITE.service, namedRow);
  }

  // Fellowships and awards share one row shape
  function honor(h) {
    return { title: t(h.name), sub: t(h.org), date: t(h.year), note: t(h.note), selected: h.selected };
  }

  /* A list with a Selected / All switch opens on the rows marked `selected`.
     The switch beside the section title shows all of them; every row is in
     the page either way, and the stylesheet leaves out those not in view. */
  function switchedList(key, rows) {
    const view = allShown.has(key) ? "all" : "selected";
    container(key + "View").innerHTML = ["selected", "all"]
      .map(function (v) {
        return (
          '<button type="button" data-list="' + key + '" data-view="' + v +
          '" aria-pressed="' + (v === view) + '">' +
          esc(v === "all" ? label("viewAll") + " (" + rows.length + ")" : label("viewSelected")) +
          "</button>"
        );
      })
      .join("");
    entryList(key, rows, view);
  }

  function renderHonors() {
    switchedList("fellowships", SITE.fellowships.map(honor));
    switchedList("awards", SITE.awards.map(honor));
  }

  function initViews() {
    document.querySelector("main").addEventListener("click", function (e) {
      const btn = e.target.closest(".view-switch button");
      if (!btn) return;
      const key = btn.dataset.list;
      const view = btn.dataset.view;
      if (view === "all") allShown.add(key);
      else allShown.delete(key);
      // Changed in place, not rendered again, so the button keeps the keyboard focus
      btn.parentNode.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      container(key).querySelector(".entries").dataset.view = view;
    });
  }

  function renderTalks() {
    entryList("talks", SITE.talks.map(function (tk) {
      // Title and host on one line, as in the CV; a phone sets the host below
      return { title: t(tk.title), inline: t(tk.venue), date: t(tk.date) };
    }));
  }

  function renderTeaching() {
    roleGroups("teaching", SITE.teaching, function (c) {
      return {
        title: t(c.course),
        sub: t(c.school),
        date: c.terms.map(t),
      };
    });
  }

  function renderActivities() {
    switchedList("activities", SITE.activities.map(function (a) {
      return { title: t(a.role), sub: t(a.org), date: t(a.period), selected: a.selected };
    }));
  }

  function renderAthlete() {
    container("athleteStory").innerHTML = SITE.athlete.story
      .map(function (para) { return "<p>" + esc(t(para)) + "</p>"; })
      .join("");
    roleGroups("athleteTitles", SITE.athlete.titles, namedRow);
  }

  function renderFooter() {
    container("footerLinks").innerHTML = profileLinks(SITE.profile.links, false);
    container("footerCopyright").textContent = t(SITE.footer.copyright);
    container("footerSub").textContent = t(SITE.footer.sub);
  }

  function renderAll() {
    document.documentElement.lang = lang === "ko" ? "ko" : "en";

    // Static labels marked with data-i18n="group.key"
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const path = el.dataset.i18n.split(".");
      const v = SITE.ui[path[0]] && SITE.ui[path[0]][path[1]];
      if (v) el.textContent = t(v);
    });

    renderHero();
    renderNews();
    renderEducation();
    renderPublications();
    renderWorkExperience();
    renderProjects();
    renderPatents();
    renderServices();
    renderHonors();
    renderTalks();
    renderTeaching();
    renderActivities();
    renderAthlete();
    renderFooter();
    fitClips();

    // Localized aria-labels / button text
    const langBtn = document.getElementById("lang-toggle");
    langBtn.textContent = label("langButton");
    langBtn.setAttribute("aria-label", label("langToggle"));
    document.getElementById("theme-toggle").setAttribute("aria-label", label("themeToggle"));
    document.getElementById("back-to-top").setAttribute("aria-label", label("backToTop"));
    updateMenuLabel();
  }

  /* ---------- theme toggle ---------- */

  // Keep the browser-chrome color (mobile address bar) in sync with the theme.
  function syncThemeColorMeta() {
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  }

  function initTheme() {
    syncThemeColorMeta(); // a saved dark preference is applied before this script runs
    document.getElementById("theme-toggle").addEventListener("click", function () {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("theme", next);
      syncThemeColorMeta();
    });
  }

  /* ---------- language toggle ---------- */

  function initLang() {
    document.getElementById("lang-toggle").addEventListener("click", function () {
      lang = lang === "en" ? "ko" : "en";
      localStorage.setItem("lang", lang);
      renderAll();
    });
  }

  /* ---------- contents menu ---------- */

  const header = document.getElementById("site-header");
  const menuBtn = document.getElementById("nav-toggle");

  function updateMenuLabel() {
    const open = header.classList.contains("nav-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? label("menuClose") : label("menuOpen"));
  }

  function setMenu(open) {
    header.classList.toggle("nav-open", open);
    updateMenuLabel();
  }

  function initMenu() {
    menuBtn.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });

    // Close on a section link, a click outside the menu, or Escape
    const menu = header.querySelector(".menu");
    document.addEventListener("click", function (e) {
      if (!header.classList.contains("nav-open")) return;
      if (e.target.closest(".site-nav a") || !menu.contains(e.target)) setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- scrollspy: marks the current section in the contents ---------- */

  function initSpy() {
    const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    const sections = links.map(function (a) {
      return document.getElementById(a.getAttribute("href").slice(1));
    });
    let held = false; // a section chosen from the contents stays marked while the page moves to it
    let holdTimer = 0;

    function mark(current) {
      links.forEach(function (a, i) {
        a.classList.toggle("active", i === current);
        if (i === current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }

    // A section is current from a little before its title comes up to where
    // a jump from the contents brings it, when little of the section before
    // it is left in view. The last sections cannot come up that far, so
    // their moments are spread over the scrolling that is left, and the last
    // one is current when the page ends.
    function sync() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || header.offsetHeight;
      const jump = sections.map(function (s) {
        return s.getBoundingClientRect().top + y - pad; // where a jump brings the page
      });
      const last = jump.length - 1;
      let reach = last;
      while (reach > 0 && jump[reach] > max) reach--;
      let current = 0;
      jump.forEach(function (to, i) {
        const from =
          i > reach
            ? jump[reach] + ((to - jump[reach]) * (max - jump[reach])) / (jump[last] - jump[reach])
            : to - 100;
        if (from <= y + 1) current = i;
      });
      mark(current);
    }

    function moved() {
      if (held) hold(); // still on its way there
      else sync();
    }

    function hold() {
      held = true;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(function () {
        held = false;
      }, 150);
    }

    document.getElementById("site-nav").addEventListener("click", function (e) {
      const i = links.indexOf(e.target.closest("a"));
      if (i < 0) return;
      mark(i);
      hold();
    });

    window.addEventListener("scroll", moved, { passive: true });
    window.addEventListener("resize", moved);
    new ResizeObserver(moved).observe(document.querySelector("main")); // a list opened, the language changed
    sync();
  }

  /* ---------- back-to-top ---------- */

  function initTopBtn() {
    const btn = document.getElementById("back-to-top");
    const sync = function () {
      btn.classList.toggle("show", window.scrollY > 600);
    };
    window.addEventListener("scroll", sync, { passive: true });
    sync();

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0 }); // smooth unless reduced motion; set in CSS
    });
  }

  /* ---------- boot ---------- */

  document.getElementById("cv-button").href = SITE.config.cv;
  renderAll();
  document.documentElement.classList.remove("lang-pending"); // set in index.html
  initTheme();
  initLang();
  initMenu();
  initSpy();
  initExpanders();
  initViews();
  initClips();
  initTopBtn();
})();
