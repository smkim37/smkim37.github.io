#!/usr/bin/env node
/* Writes the content of js/data.js into index.html as plain HTML, so search
 * engines and AI tools that do not run JavaScript read the whole page.
 * Run `node build.js` after editing js/data.js, js/main.js, or index.html,
 * before pushing.
 *
 * It runs js/main.js against a stand-in document and copies what each
 * [data-render] and [data-i18n] element receives, so the static page is
 * exactly what a visitor's browser renders in English. */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = (name) => path.join(__dirname, name);
const read = (name) => fs.readFileSync(file(name), "utf8");

const html = read("index.html");

/* ---------- run main.js without a browser ---------- */

const noop = function () {};

// Accepts the calls main.js makes while it wires up the page
function element(dataset) {
  return {
    dataset: dataset || {},
    classList: { contains: () => false, toggle: noop, remove: noop },
    addEventListener: noop,
    setAttribute: noop,
    querySelector: () => element(),
  };
}

const rendered = {}; // data-render key -> the element main.js wrote to
const labels = {}; // data-i18n key -> the element main.js wrote to
for (const m of html.matchAll(/\sdata-i18n="([\w.]+)"/g)) {
  labels[m[1]] = labels[m[1]] || element({ i18n: m[1] });
}

const context = vm.createContext({
  localStorage: { getItem: () => null }, // no saved language, so English
  window: { addEventListener: noop, scrollY: 0 },
  getComputedStyle: () => ({ getPropertyValue: () => "" }),
  IntersectionObserver: class {
    observe() {}
  },
  document: {
    documentElement: element(),
    addEventListener: noop,
    getElementById: () => element(),
    querySelector(selector) {
      const m = /^\[data-render="(\w+)"\]$/.exec(selector);
      if (!m) return element();
      return (rendered[m[1]] = rendered[m[1]] || element());
    },
    querySelectorAll: (selector) => (selector === "[data-i18n]" ? Object.values(labels) : []),
  },
});

for (const script of ["js/data.js", "js/main.js"]) {
  vm.runInContext(read(script), context, { filename: script });
}

/* ---------- write the result into index.html ---------- */

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// What main.js put into an element, as HTML
function contentOf(el, attr) {
  if (el && "innerHTML" in el) return el.innerHTML;
  if (el && "textContent" in el) return esc(el.textContent);
  throw new Error("js/main.js wrote nothing for " + attr);
}

// Replaces the inside of every element carrying the attribute `name`,
// whatever is nested in it, with contentFor(the attribute's value).
function fill(page, name, contentFor) {
  const open = new RegExp("<(\\w+)\\b[^>]*\\s" + name + '="([\\w.]+)"[^>]*>', "g");
  let out = "";
  let pos = 0;
  let m;
  while ((m = open.exec(page))) {
    const start = m.index + m[0].length;
    const sameTag = new RegExp("<(/?)" + m[1] + "\\b[^>]*>", "g");
    sameTag.lastIndex = start;
    let depth = 1;
    let tag;
    while (depth && (tag = sameTag.exec(page))) depth += tag[1] ? -1 : 1;
    if (depth) throw new Error("index.html never closes " + m[0]);
    out += page.slice(pos, start) + contentFor(m[2]);
    pos = tag.index;
    open.lastIndex = pos;
  }
  return out + page.slice(pos);
}

let page = fill(html, "data-render", (key) => contentOf(rendered[key], 'data-render="' + key + '"'));
page = fill(page, "data-i18n", (key) => contentOf(labels[key], 'data-i18n="' + key + '"'));

/* ---------- sitemap: dated whenever the page changes ---------- */

if (page === html && fs.existsSync(file("sitemap.xml"))) {
  console.log("index.html is already up to date");
} else {
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
  const url = /<link rel="canonical" href="([^"]+)"/.exec(html)[1];

  fs.writeFileSync(file("index.html"), page);
  fs.writeFileSync(
    file("sitemap.xml"),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      "  <url>\n" +
      "    <loc>" + esc(url) + "</loc>\n" +
      "    <lastmod>" + today + "</lastmod>\n" +
      "  </url>\n" +
      "</urlset>\n"
  );
  console.log("Updated index.html and sitemap.xml (" + today + ")");
}
