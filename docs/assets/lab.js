(() => {
  const get = (id) => document.getElementById(id);
  const scenario = get("experiment");
  let step = 0;
  function render() {
    const copy = scenario.value === "copy";
    const lines = [
      "a = [12, 24]",
      copy ? "b = a.copy()" : "b = a",
      "b.append(36)",
      "print(a)",
    ];
    const notes = [
      "Choose Next step to execute the first line.",
      "Python creates a list and binds the name a to it.",
      copy
        ? "b is bound to a new list containing the same two numbers."
        : "b is bound to the same list as a. Both names refer to one object.",
      copy
        ? "Appending through b changes only the second list."
        : "Appending through b mutates the list that both names refer to.",
      copy
        ? "a still refers to the original two-item list."
        : "Reading through a shows the change made through b.",
    ];
    get("program").replaceChildren(
      ...lines.map((line, i) => {
        const item = document.createElement("li");
        item.textContent = line;
        if (i + 1 === step) item.setAttribute("aria-current", "step");
        return item;
      }),
    );
    const a = [12, 24],
      b = copy ? [...a] : a;
    if (step >= 3) b.push(36);
    const groups =
      step === 0
        ? []
        : [{ names: step >= 2 && !copy ? "a, b" : "a", values: a }];
    if (step >= 2 && copy) groups.push({ names: "b", values: b });
    const objects = get("objects");
    objects.replaceChildren();
    if (!groups.length) objects.textContent = "No names bound yet.";
    groups.forEach(({ names, values }, i) => {
      const row = document.createElement("p");
      row.className = "object-row";
      const name = document.createElement("b");
      name.textContent = names;
      const object = document.createElement("code");
      object.textContent = `list ${i + 1} · [${values.join(", ")}]`;
      row.append(name, document.createTextNode(" refers to "), object);
      objects.append(row);
    });
    get("prev").disabled = step === 0;
    get("reset").disabled = step === 0;
    get("next").disabled = step === 4;
    get("explanation").textContent = notes[step];
    get("step-count").textContent = `Step ${step} of 4`;
    get("output").textContent = step === 4 ? `[${a.join(", ")}]` : "—";
  }
  get("prev").onclick = () => {
    step--;
    render();
  };
  get("next").onclick = () => {
    step++;
    render();
  };
  get("reset").onclick = scenario.onchange = () => {
    step = 0;
    render();
  };
  render();
})();
