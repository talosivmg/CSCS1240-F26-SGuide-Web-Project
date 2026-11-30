# Planning 01 handoff

Use this prompt in the independent Planning 01 chat after Developer 01 returns control.

> Initialize as Planning 01 for the Python Study Guide Website. Use `talosivmg/CSCS1240-F26-SGuide-Web-Project`, branch `main`. Read `documentation/PROJECT_OPERATING_NOTES.txt`, `documentation/CONTEXT_MANAGEMENT.md`, this handoff and `project-management/PROJECT_STATUS.json`. Verify the current WO-000 state against `work-orders/REGISTER.md` and the linked order. Confirm the remote recovery tag `wo-000-foundation` and its target. Report the branch, observed commit and current gate to the owner.

## Three-chat communication check

1. Developer 01 publishes the administrative records and returns control. The verified probe commit is `79451730920cfc1c69721312dab3626795064b9c`. The foundation tag identifies the full administrative baseline.
2. With owner authorization for the Planning write and Developer paused, Planning reads current main and adds a fresh acknowledgement marker to the status record's recent accomplishments. Record the same marker in the active order and register in the same update. Keep WO-000 in progress and communication pending. Read back the remote change and record its commit SHA for the owner.
3. The owner gives Dashboard 01 the initialization prompt without disclosing the marker. Dashboard independently retrieves the three permitted records, reports the marker and state, then confirms a routine status-only refresh. Dashboard replies in chat.
4. The owner returns Dashboard's evidence to Planning. Planning compares the marker and gate with its verified write. If a check fails, document the failed step and keep the order open. On success, record the evidence and request owner acceptance. Only after acceptance move the order to completed and update the counts, milestones, register and handoff together.

The educational source and pilots were outside the developer's inspection scope. Pages permissions and release testing remain deferred. WO-001 requires a separate owner-approved order.
