import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { Marked } from "../.build-cache/package/lib/marked.esm.js";
import { findSections } from "../docs/assets/rank.mjs";
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const cat = JSON.parse(read("project-management/SESSION_CATALOG_DRAFT.json")),
  index = JSON.parse(read("docs/data/search.json"));
const unescape = (s) =>
  s.replace(
    /&(amp|lt|gt|quot|#39|#32|#9);/g,
    (_, v) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#32": " ", "#9": "\t" })[v],
  );
assert.equal(index.guides.length, 32);
assert.equal(new Set(index.guides.map((g) => g.n)).size, 24);
const parser = new Marked();
let blocks = 0,
  tables = 0,
  comments = 0,
  refs = 0;
for (const [i, g] of index.guides.entries()) {
  const session = cat.sessions.find((s) => s.session_number === g.n);
  const ed = session.editions.find(
    (e) =>
      e.edition === (g.k === "Supplemental" ? "Supplemental" : "Unified_v2"),
  );
  const html = read("docs/" + g.u);
  for (const f of ed.files) {
    assert(html.includes(f.source_url));
    refs++;
  }
  const file = ed.files.find((f) => f.format === "Markdown");
  const tokens = parser.lexer(
    read(".build-cache/guides/" + file.git_blob_sha + ".md").replace(
      /^\uFEFF/,
      "",
    ),
  );
  const expected = [];
  let tableCount = 0;
  parser.walkTokens(tokens, (token) => {
    if (token.type === "code") expected.push(token.text);
    if (token.type === "table") tableCount++;
  });
  const actual = [
    ...html.matchAll(/<pre tabindex="0"><code>([\s\S]*?)<\/code><\/pre>/g),
  ].map((m) => unescape(m[1]));
  assert.deepEqual(actual, expected, g.u + " code/comment content");
  assert.equal((html.match(/<table>/g) || []).length, tableCount);
  tables += tableCount;
  blocks += actual.length;
  comments += actual.filter((x) => /^\s*#|\s+#/m.test(x)).length;
  const ids = index.sections.filter((row) => row.g === i).map((row) => row.a);
  assert.equal(ids.length, new Set(ids).size);
  assert(ids.length);
  for (const id of ids) assert(html.includes(`<section id="${id}"`));
  assert.equal(
    index.sections
      .filter((row) => row.g === i && row.c)
      .map((x) => x.c)
      .join("\n"),
    expected.filter(Boolean).join("\n"),
  );
}
const cases = [
  ["__init__", "code", "13"],
  [">>", "code", ""],
  ["linked list", "all", ""],
  ["class", "heading", ""],
  ["Session 32", "all", "32"],
];
for (const [q, scope, s] of cases) {
  const hits = findSections(index, q, scope, s);
  assert(hits.length, `${q} missing`);
  if (s) assert(hits.every((h) => String(h.guide.n) === s));
  if (scope === "code")
    assert(hits.every((h) => h.row.c.toLowerCase().includes(q)));
  console.log(
    `${q} (${scope}${s ? ", session " + s : ""}): ${hits.length} section hits`,
  );
}
assert.equal(findSections(index, "zzzzqxnomatch").length, 0);
const files = fs
  .readdirSync(path.join(root, "docs"), { recursive: true })
  .filter((p) => p.endsWith(".html"));
for (const p of files) {
  const html = read("docs/" + p);
  for (const m of html.matchAll(/\b(?:href|src|action)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(?:https?:|#)/.test(url)) continue;
    const local = decodeURIComponent(url.split(/[?#]/)[0]);
    assert(
      fs.existsSync(path.resolve(root, "docs", path.dirname(p), local)),
      `${p}: ${url}`,
    );
  }
}
console.log(
  `PASS: ${files.length} HTML routes, ${index.sections.length} indexed anchors, ${blocks} exact code listings (${comments} with comment markers), ${tables} tables, ${refs} source links.`,
);
