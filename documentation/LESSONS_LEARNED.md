# Lessons learned

## WO-000 — verified foundation (2026-11-30)

| Observation | Operating standard |
| --- | --- |
| Codex Local ordinary file writes worked; protected Git metadata and network operations required managed approval. | Test file writes, Git writes, network and authentication separately; respect approval boundaries, no bypasses. |
| Standard Git over authenticated HTTPS worked despite gh not being available on PATH. | Use the verified standard Git route; do not require unnecessary tools. |
| Public repository metadata reads and reported account permissions did not establish connector write access. Initial blob creation returned HTTP 403 because the installation selected only the earlier animation repository. | Verify the installation repository selection and actual scoped write; grant minimum required access. Keep educational source read-only in project policy even if technical write permission exists. |
| Planning wrote three coordinated records in one commit and verified exact read-back. | Use atomic administrative transitions and check live remote SHA; coordinate one writer. |
| Dashboard independently matched the marker in four reported reads with zero writes. | Initialize with three designated files; routine refresh only status JSON. |
| Developer retrieved the same marker after clean fast-forward (0/1 to 0/0) and verified remote with authenticated dry-run push. | A remote planner commit does not update local Git; fetch before work, fast-forward only if clean and behind-only; stop on divergence. |
| Annotated foundation tag was remotely verified. | Verify recovery refs and their commit targets; preserve history. |
| Pages and website behavior were not tested. | Separate foundation success from publication and release readiness. |

Source: [completed WO-000](../work-orders/completed/WO-000.md). Developer/Dashboard execution details are owner-returned reports; Planning independently verified matching remote records. No private account usage data recorded.

## WO-002 · Live release verification

A successful Pages workflow and byte comparison established that GitHub served the committed artifact. A previously opened browser still used an older stylesheet until the URL changed. The builder now includes the stylesheet digest in its URL. Check both fresh responses and an actual returning browser when testing a release.
