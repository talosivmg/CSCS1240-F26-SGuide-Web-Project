# Maintaining Python Fieldnotes

Version 1 is a static GitHub Pages project site. The approved publishing source is `main` and `/docs`. The browser needs no account, server process, external font, analytics service or AI API.

## Rebuild and preview

Use PowerShell 7, Git, tar and Node.js 24 from the repository root. The first command retrieves only the 32 cataloged Markdown files and the pinned Marked 15.0.12 package. It verifies Git blob IDs and the package SHA-512. The ignored `.build-cache/` holds these inputs.

```powershell
./tools/prepare.ps1
node tools/build.mjs
node qa/verify-v1.mjs
node tools/serve.mjs
```

Open the localhost URL printed by the preview server. It serves only the public directory using the GitHub Pages project prefix. Stop it with Ctrl+C. With a populated cache, generation and verification work offline.

## Source and output

- `project-management/SESSION_CATALOG_DRAFT.json` identifies the pinned revision, exact paths, original file-view URLs and the separate editions.
- `tools/build.mjs` parses Markdown into static guide pages and a section index. `tools/layout.mjs` supplies the shared navigation, topic groups, cards and layout. `tools/lab.mjs` defines the lab page.
- `docs/assets/` contains the authored styles, browser search/ranking, library filters, code lab, artwork and mark. Guide pages and the search index are generated. Edit templates and rebuild when changing generated markup.
- `docs/data/search.json` is fetched on the first submitted search. Matching runs in the browser and supports literal punctuation and code filters. Readers load independently and support direct section anchors.
- `qa/verify-v1.mjs` compares each reader against its source tokens and checks section targets, code/comments, tables, original links, local routes and representative queries.

## Changes and recovery

Keep Version 1 available for evaluation. For any separately authorized update, fetch first, verify the checkout and active order, and review changes to the source revision, file hashes and rights before rebuilding. Run the checks above. Stage only approved source, public outputs and administrative records, commit, push and inspect the Pages deployment and live site.

The `wo-002-prebuild` tag preserves the authorization baseline. The release tag and exact commit are recorded in project status and the WO-002 verification record. Recover through a new reviewed commit from the appropriate tag. Leave the educational repository read-only. Obtain separate owner authority for future versions.

To verify a release after the Pages workflow succeeds, run `node qa/verify-live.mjs v1.0.0`. It requests the 45 public HTML, script, data, style and artwork files and compares their bytes with the chosen revision. The builder versions the stylesheet URL by content so a cached copy refreshes after layout changes.
