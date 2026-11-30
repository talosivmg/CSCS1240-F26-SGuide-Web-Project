document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !/^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)
  ) {
    const field =
      document.getElementById("query") ||
      document.querySelector(".searchbox input");
    if (field) {
      event.preventDefault();
      field.focus();
    }
  }
});
const jump = document.getElementById("jump");
if (jump)
  jump.onchange = () => {
    if (jump.value) {
      location.hash = jump.value;
      const target = document.getElementById(jump.value);
      target.tabIndex = -1;
      target.focus();
    }
  };
document.addEventListener("click", async (event) => {
  const button = event.target.closest(".copy-code");
  if (!button) return;
  const code = button.closest(".listing").querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "Copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Selected for copying";
  }
  setTimeout(() => (button.textContent = "Copy code"), 2000);
});
const filter = document.getElementById("session-filter");
if (filter) {
  const topic = document.getElementById("topic"),
    edition = document.getElementById("edition"),
    params = new URLSearchParams(location.search);
  topic.value = params.get("topic") || "";
  filter.value = params.get("q") || "";
  edition.value = params.get("edition") || "";
  function apply() {
    const allowed = topic.selectedOptions[0]?.dataset.sessions?.split(",");
    const query = filter.value.toLowerCase().trim();
    let count = 0;
    document.querySelectorAll(".guide-card").forEach((card) => {
      const show =
        (!allowed || allowed.includes(card.dataset.number)) &&
        (!edition.value || card.dataset.supplement === "true") &&
        (!query ||
          `session ${card.dataset.number} ${card.dataset.label}`.includes(
            query,
          ));
      card.hidden = !show;
      if (show) count++;
    });
    document.getElementById("count").textContent = count
      ? `${count} ${count === 1 ? "session" : "sessions"}`
      : "No matching sessions. Change the title, topic or edition filter.";
    const p = new URLSearchParams();
    if (topic.value) p.set("topic", topic.value);
    if (edition.value) p.set("edition", edition.value);
    if (filter.value) p.set("q", filter.value);
    history.replaceState(null, "", location.pathname + (p.size ? "?" + p : ""));
  }
  filter.oninput = topic.onchange = edition.onchange = apply;
  apply();
}
