import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
const styleVersion = createHash("sha256")
  .update(readFileSync(new URL("../docs/assets/site.css", import.meta.url)))
  .digest("hex").slice(0, 12);

export const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const paths = {
  book: "M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14",
  lab: "m8 5-5 7 5 7m8-14 5 7-5 7M14 4l-4 16",
  search: "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  layers: "m12 3 10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  trace: "M4 6h6v6H4z M14 13h6v6h-6z M10 9h6v4",
  chip: "M6 6h12v12H6z M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4",
  chevron: "m9 5 7 7-7 7",
  down: "m5 9 7 7 7-7",
  external: "M14 3h7v7m-1-6L10 14M10 5H4v15h15v-6",
  dots: "M4 12h4m4 0h4m4 0h1",
  file: "M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 3h6",
};
export function icon(name, size = 19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
export const topics = [
  { name: "Functions & fundamentals", ids: [12, 14, 19], icon: "lab" },
  {
    name: "Objects & references",
    ids: [13, 15, 16, 17, 18, 21, 33, 34, 35],
    icon: "trace",
  },
  {
    name: "Collections & linked lists",
    ids: [14, 16, 17, 18, 20, 21, 22, 23, 25, 26],
    icon: "layers",
  },
  {
    name: "Bits & encoding",
    ids: [12, 27, 28, 29, 30, 31, 32, 33, 35],
    icon: "chip",
  },
  { name: "Interfaces & Kivy", ids: [28, 29, 30, 31], icon: "grid" },
];
export const searchForm = (base = "", large = false) =>
  `<form action="${base}search.html" class="searchbox ${large ? "large" : ""}" role="search">${icon("search", 17)}<input type="search" name="q" aria-label="Search all guides" placeholder="Search guides" required autocomplete="off"><kbd aria-hidden="true">/</kbd></form>`;
export function page({
  title,
  base = "",
  active = "",
  body,
  script = "",
  description = "A searchable Python study library for CSCS1240 at Corning Community College.",
}) {
  const nav = [
    ["Overview", "index.html"],
    ["Library", "library.html"],
    ["Code lab", "lab.html"],
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#f8f9fb"><title>${escape(title)} · Python Fieldnotes</title><link rel="icon" href="${base}assets/mark.svg"><link rel="stylesheet" href="${base}assets/site.css?v=${styleVersion}"><script defer src="${base}assets/site.js"></script>${script}</head><body><a class="skip" href="#main">Skip to content</a><header class="site-head"><div class="head-wrap"><a class="brand" href="${base}index.html" aria-label="Fieldnotes overview"><img width="34" height="34" alt="" src="${base}assets/mark.svg">Fieldnotes</a><nav aria-label="Primary">${nav.map(([name, file]) => `<a href="${base + file}" ${active === name ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</nav>${searchForm(base)}</div></header><main id="main" tabindex="-1" class="wrap">${body}</main><footer class="wrap foot"><span><b>Fieldnotes</b> · CSCS1240 · Fall 2026</span><a href="${base}about.html">Course credits &amp; source information</a><p>Independent student resource. AI-generated study guides may contain errors. Refer to the original lectures and course materials for authoritative instruction.</p></footer></body></html>`;
}
export function topicPanel() {
  return `<aside class="topics"><h2>Browse by topic</h2><div class="topic-list">${topics.map((t, i) => `<a href="library.html?topic=${i}"><span class="topic-icon">${icon(t.icon)}</span><span>${t.name}</span>${icon("chevron", 15)}</a>`).join("")}</div></aside>`;
}
export function card(s) {
  const main = s.editions[0];
  return `<article class="guide-card" data-number="${s.session_number}" data-label="${escape(s.filename_label.toLowerCase())}" data-supplement="${s.editions.length > 1}"><div class="card-top"><span class="eyebrow">Session ${s.session_number}</span>${icon("book", 19)}</div><h3><a href="${main.url}">${escape(s.filename_label)}</a></h3><p>${s.editions.length === 2 ? "Comprehensive + supplemental" : "Comprehensive guide"}</p></article>`;
}
