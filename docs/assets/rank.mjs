export function findSections(index, query, scope = "all", session = "") {
  const phrase = query.toLowerCase().trim();
  if (!phrase) return [];
  const words = [...new Set(phrase.split(/\s+/))];
  const hits = [];
  for (const row of index.sections) {
    const guide = index.guides[row.g];
    if (session && String(guide.n) !== session) continue;
    const title = guide.t.toLowerCase(),
      head = row.h.toLowerCase();
    const field =
      scope === "code" ? row.c : scope === "heading" ? row.h : row.t;
    const body = field.toLowerCase();
    // A title-only hit opens the edition once. Passage hits stay section-specific.
    const metadata = row.a === "s-1" ? `session ${guide.n} ${title}` : "";
    const searchable = scope === "all" ? `${metadata} ${head} ${body}` : body;
    if (!words.every((word) => searchable.includes(word))) continue;
    const score =
      (head.includes(phrase) ? 18 : 0) +
      (title.includes(phrase) ? 5 : 0) +
      (body.includes(phrase) ? 8 : 0) +
      words.reduce((n, w) => n + (head.includes(w) ? 3 : 0), 0);
    let pos = body.indexOf(phrase);
    if (pos < 0) pos = body.indexOf(words[0]);
    const start = Math.max(0, pos - 55);
    hits.push({
      guide,
      row,
      score,
      snippet:
        (start ? "…" : "") +
        field.slice(start, start + 190) +
        (start + 190 < field.length ? "…" : ""),
    });
  }
  return hits.sort((a, b) => b.score - a.score || a.guide.n - b.guide.n);
}
