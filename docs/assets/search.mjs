import { findSections } from "./rank.mjs";
const get = (id) => document.getElementById(id),
  form = get("discovery"),
  query = get("query"),
  scope = get("scope"),
  session = get("search-session"),
  results = get("results"),
  more = get("more"),
  status = get("search-status");
let pending,
  index,
  hits = [],
  shown = 0,
  version = 0;
function show() {
  const batch = hits.slice(shown, shown + 18);
  shown += batch.length;
  for (const { guide, row, snippet } of batch) {
    const item = document.createElement("article");
    item.className = "hit";
    const meta = document.createElement("span");
    meta.className = "eyebrow";
    meta.textContent = `Session ${guide.n} · ${guide.k}`;
    const title = document.createElement("h2"),
      link = document.createElement("a");
    link.href = guide.u + "#" + row.a;
    link.textContent = row.h;
    title.append(link);
    const excerpt = document.createElement("p");
    excerpt.textContent = snippet;
    const source = document.createElement("small");
    source.textContent = guide.t;
    item.append(meta, title, excerpt, source);
    results.append(item);
  }
  more.hidden = shown >= hits.length;
}
async function run(update) {
  const request = ++version;
  const q = query.value.trim();
  const p = new URLSearchParams();
  if (q) p.set("q", q);
  if (scope.value !== "all") p.set("scope", scope.value);
  if (session.value) p.set("session", session.value);
  if (update)
    history.pushState(null, "", location.pathname + (p.size ? "?" + p : ""));
  results.replaceChildren();
  more.hidden = true;
  if (!q) {
    status.textContent = "Enter a term to search the library.";
    return;
  }
  status.textContent = "Searching the guide collection…";
  try {
    pending ??= fetch("data/search.json").then((r) => {
      if (!r.ok) throw Error(r.status);
      return r.json();
    });
    index = await pending;
    if (version !== request) return;
    hits = findSections(index, q, scope.value, session.value);
    shown = 0;
    status.textContent = hits.length
      ? `${hits.length} matching ${hits.length === 1 ? "section" : "sections"} for “${q}”`
      : `No sections match “${q}”. Try fewer words or a different search scope.`;
    show();
  } catch {
    pending = null;
    if (version === request)
      status.textContent =
        "The search index could not load. Submit your search again.";
  }
}
function restore() {
  const p = new URLSearchParams(location.search);
  query.value = p.get("q") || "";
  scope.value = p.get("scope") || "all";
  session.value = p.get("session") || "";
  run(false);
}
form.onsubmit = (e) => {
  e.preventDefault();
  run(true);
};
scope.onchange = session.onchange = () => run(true);
more.onclick = show;
window.addEventListener("popstate", restore);
restore();
