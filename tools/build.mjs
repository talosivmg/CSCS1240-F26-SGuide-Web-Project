import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { Marked } from "../.build-cache/package/lib/marked.esm.js";
import {
  escape as esc,
  icon,
  page,
  topics,
  topicPanel,
  card,
} from "./layout.mjs";
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
function write(file, body) {
  const full = path.join(root, "docs", file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  // Character references keep source line-end spacing intact in rendered listings.
  const output = file.endsWith(".html")
    ? body.replace(/[ \t]+$/gm, (tail) =>
        Array.from(tail, (char) => char === " " ? "&#32;" : "&#9;").join(""))
    : body;
  fs.writeFileSync(full, output);
}
const cat = JSON.parse(read("project-management/SESSION_CATALOG_DRAFT.json"));
const sessions = cat.sessions,
  sections = [],
  guides = [];
const decode = (s) =>
  s
    .replace(/<[^>]*>/g, " ")
    .replace(
      /&(amp|lt|gt|quot|#39|nbsp);/g,
      (_, k) =>
        ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " })[k],
    )
    .replace(/\s+/g, " ")
    .trim();
function sourceLink(url, label) {
  return `<a class="source-link" href="${esc(url)}">${icon("external", 15)}${label}</a>`;
}
function sourceButtons(ed) {
  return ed.files
    .map((f) => sourceLink(f.source_url, `Original ${f.format}`))
    .join("");
}
for (const session of sessions) {
  for (const ed of session.editions) {
    const num = session.session_number,
      kind = ed.edition === "Unified_v2" ? "Comprehensive" : "Supplemental";
    const md = ed.files.find((f) => f.format === "Markdown");
    const bytes = fs.readFileSync(
      path.join(root, ".build-cache/guides", md.git_blob_sha + ".md"),
    );
    const sha = createHash("sha1")
      .update(`blob ${bytes.length}\0`)
      .update(bytes)
      .digest("hex");
    if (sha !== md.git_blob_sha) throw Error("Source mismatch: " + md.path);
    ed.url = `guides/${session.id}-${kind.toLowerCase()}.html`;
    const title =
      ed.edition === "Unified_v2"
        ? session.filename_label
        : ed.filename_stem
            .replace(/^Session_\d+_/, "")
            .replace(/_Supplemental$/, "")
            .replaceAll("_", " ");
    const outline = [];
    let seq = 0;
    let codeText = [];
    const parser = new Marked({
      gfm: true,
      renderer: {
        html({ text }) {
          return /^<br\s*\/?>$/i.test(text) ? "<br>" : esc(text);
        },
        image({ text }) {
          return esc(text);
        },
        link({ href, tokens }) {
          const label = this.parser.parseInline(tokens);
          return /^https?:\/\//i.test(href)
            ? `<a href="${esc(href)}">${label}</a>`
            : label;
        },
        code({ text, lang }) {
          codeText.push(text);
          return `<div class="listing"><div class="listing-bar"><span>${esc(lang || "Listing")}</span><button type="button" class="copy-code">Copy code</button></div><pre tabindex="0"><code>${esc(text)}</code></pre></div>\n`;
        },
        heading({ tokens, depth }) {
          const label = this.parser.parseInline(tokens);
          return `<h${depth} class="source-heading">${label}</h${depth}>\n`;
        },
      },
    });
    const tokens = parser.lexer(bytes.toString("utf8").replace(/^\uFEFF/, ""));
    let group = [],
      heading = "Opening notes",
      depth = 1;
    function flush() {
      if (!group.length) return "";
      const id = "s-" + ++seq;
      codeText = [];
      const html = parser.parser(group);
      const text = decode(
        html
          .replaceAll(/<div class="listing-bar">.*?<\/div>/gs, "")
          .replace(/<\/(?:td|th|p|li|tr)>/g, " "),
      );
      outline.push({ id, title: heading, depth });
      sections.push({
        g: guides.length,
        a: id,
        h: heading,
        t: text,
        c: codeText.join("\n"),
      });
      return `<section id="${id}" class="passage">${html}</section>`;
    }
    let rendered = "";
    for (const token of tokens) {
      if (token.type === "heading") {
        rendered += flush();
        group = [];
        heading = decode(parser.parseInline(token.text)) || token.text;
        depth = token.depth;
      }
      group.push(token);
    }
    rendered += flush();
    guides.push({ n: num, k: kind, t: title, u: ed.url });
    const sibling = session.editions.find((e) => e !== ed);
    const variant = sibling
      ? `<a href="${session.id}-${kind === "Comprehensive" ? "supplemental" : "comprehensive"}.html">Read ${kind === "Comprehensive" ? "supplemental" : "comprehensive"} edition</a>`
      : "";
    const body = `<div class="crumb"><a href="../library.html">Guide library</a> / Session ${num}</div><header class="reader-head"><span class="eyebrow">Session ${num} · ${kind}</span><h1>${esc(title)}</h1><div class="source-links">${sourceButtons(ed)} ${variant}</div></header><div class="reader-grid"><aside class="contents"><label for="jump">In this guide</label><select id="jump"><option value="">Jump to a section</option>${outline.map((o) => `<option value="${o.id}">${esc(o.title)}</option>`).join("")}</select><p>Source edition<br><b>${esc(ed.edition)}</b></p><a href="../search.html?session=${num}">Search session ${num}</a></aside><article class="prose" aria-label="Complete source guide">${rendered}</article></div>`;
    write(
      ed.url,
      page({
        title: `Session ${num} · ${title}`,
        base: "../",
        active: "Library",
        body,
      }),
    );
  }
}
const library = sessions.map(card).join("\n");
const overview = `<section class="hero"><div class="hero-copy"><span class="eyebrow"><i class="line"></i> CSCS1240 &nbsp;/&nbsp; Fall 2026</span><h1>Python <em>Fieldnotes</em></h1><p>A study companion for Structure and Object Oriented Problem Solving at Corning Community College.</p><div class="actions"><a class="btn primary" href="library.html">${icon("book")}Browse guides</a><a class="btn" href="lab.html">${icon("lab")}Open code lab</a></div></div><figure class="hero-art"><field-study role="img" aria-label="Three linked nodes holding 12, 24 and 36, connected by references"></field-study><figcaption><span>Object study</span><span>Linked nodes</span></figcaption></figure></section>
<div class="stats"><div>${icon("book")}<strong>24</strong> sessions</div><div>${icon("layers")}<strong>32</strong> guide editions</div><div>${icon("lab")}<strong>1</strong> interactive lab</div></div>
<div class="overview-grid"><section><div class="section-head"><div><span class="eyebrow">Study collection</span><h2>Session guides</h2></div><a class="text-link" href="library.html">View all 24</a></div><div class="cards">${sessions.slice(0, 6).map(card).join("")}</div></section><div>${topicPanel()}<aside class="course-note"><span class="eyebrow">Course notes</span><p>Fall 2026 · Joe Oppenheim<br>Corning Community College</p><a href="about.html">Credits &amp; study guidance</a></aside></div></div>`;
write(
  "index.html",
  page({
    title: "Overview",
    active: "Overview",
    body: overview,
    script: '<script defer src="assets/field-study.js"></script>',
  }),
);
write(
  "library.html",
  page({
    title: "Guide library",
    active: "Library",
    body: `<div class="crumb"><a href="index.html">Overview</a> / Library</div><header class="page-title"><span class="eyebrow">Sessions 12–35</span><h1>Guide library</h1><p>Read a comprehensive guide or open its supplemental companion. Titles follow the source filenames.</p></header><div class="library-controls"><label>Session or title<input id="session-filter" type="search" placeholder="e.g. 18 or linked lists"></label><label>Topic<select id="topic"><option value="">All topics</option>${topics.map((t, i) => `<option value="${i}" data-sessions="${t.ids.join(",")}">${esc(t.name)}</option>`).join("")}</select></label><label>Edition availability<select id="edition"><option value="">All sessions</option><option value="supplement">With supplemental guide</option></select></label></div><p id="count" aria-live="polite">24 sessions</p><div class="cards full">${library}</div><p class="library-note">Sessions 1–11 have no numbered guides in this edition. Session dates and lecture links await confirmation.</p>`,
  }),
);
write(
  "search.html",
  page({
    title: "Search",
    body: `<div class="crumb"><a href="index.html">Overview</a> / Search</div><header class="page-title"><span class="eyebrow">32 guide editions</span><h1>Search the guides</h1><p>Find a passage, section heading or exact Python syntax. Results open at the matching section.</p></header><form id="discovery" class="query-form"><label for="query">Search terms</label><div class="query-line"><input id="query" name="q" type="search" placeholder="Try __init__, linked list or >>"><button class="btn primary">Search</button></div><div class="filters"><label>Search in<select id="scope" name="scope"><option value="all">All text</option><option value="code">Code listings</option><option value="heading">Section headings</option></select></label><label>Session<select id="search-session" name="session"><option value="">All sessions</option>${sessions.map((s) => `<option>${s.session_number}</option>`).join("")}</select></label></div></form><p id="search-status" role="status">Enter a term to search the library.</p><div id="results"></div><button class="btn" id="more" hidden>Show more results</button>`,
    script: '<script type="module" src="assets/search.mjs"></script>',
  }),
);
write("data/search.json", JSON.stringify({ guides, sections }));
write(
  "about.html",
  page({
    title: "Credits and study guidance",
    body: `<div class="crumb"><a href="index.html">Overview</a> / Credits</div><header class="page-title"><span class="eyebrow">About this edition</span><h1>Course credits &amp; study guidance</h1></header><article class="prose info"><h2>Course and instructor</h2><p>CSCS1240 — Structure and Object Oriented Problem Solving, Fall 2026. Corning Community College. Instructor: Joe Oppenheim. This student learning resource is independent of the college and instructor and carries no official endorsement.</p><h2>Reading the guides</h2><p>Use the comprehensive guide alongside the original lecture. Eight sessions also have a shorter supplemental study companion. Use the original PDF for print and the original Markdown for your own study notes. Session dates and lecture destinations await verified mappings.</p><h2>Sources and accuracy</h2><p>The project owner authorized these AI-generated guides for public study. They derive from open YouTube classes and may contain errors. Check explanations against the original lectures and course materials. <a href="${cat.source.repository}/tree/${cat.source.commit}">View the pinned source library</a>. Each reader identifies its edition and links its original files.</p><p>Topic groups are editorial navigation. The linked-node illustration and interactive code lab are original examples created for Fieldnotes. Guide text, code and comments come from their respective source editions.</p></article>`,
  }),
);
console.log(
  `Built ${sessions.length} sessions, ${guides.length} readers and ${sections.length} searchable sections.`,
);
write("lab.html", (await import("./lab.mjs")).default);
