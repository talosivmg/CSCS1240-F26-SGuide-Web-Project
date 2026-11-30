/** Original diagram of three nodes linked by references, drawn in paper coordinates. */
class FieldStudy extends HTMLElement {
  connectedCallback() {
    if (!this.shadowRoot) {
      const root = this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent =
        ":host{display:block;width:100%;height:100%;min-height:150px}canvas{display:block;width:100%;height:100%;min-height:150px}";
      this.canvas = document.createElement("canvas");
      this.canvas.setAttribute("aria-hidden", "true");
      root.append(style, this.canvas);
    }
    this.observer = new ResizeObserver(() => this.draw());
    this.observer.observe(this);
    this.draw();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  draw() {
    const canvas = this.canvas;
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(canvas.width / width, canvas.height / height);
    ctx.fillStyle = "#e9f1ff";
    ctx.fillRect(0, 0, width, height);

    // The field fills its panel while the entire diagram stays inside its bounds.
    const scale = Math.min(width / 530, height / 230);
    ctx.translate((width - 530 * scale) / 2, (height - 230 * scale) / 2);
    ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    function shape(points, { fill, stroke, weight = 1, close = false } = {}) {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (close) ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = weight;
        ctx.stroke();
      }
    }
    function circle(x, y, r, color) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    }
    function label(text, x, y, color, size = 10) {
      ctx.fillStyle = color;
      ctx.font = "600 " + size + "px ui-monospace, Consolas, monospace";
      ctx.fillText(text, x, y);
    }
    const planeWidth = width / scale;
    const planeHeight = height / scale;
    const left = (530 - planeWidth) / 2;
    const top = (230 - planeHeight) / 2;
    for (let row = Math.floor(top / 9); row < (top + planeHeight) / 9; row++) {
      for (
        let col = Math.floor(left / 16) - 1;
        col < (left + planeWidth) / 16;
        col++
      ) {
        circle(col * 16 + (row % 2) * 8, row * 9, 0.68, "#afc5ea");
      }
    }
    const nodes = [
      [56, 135, "12"],
      [207, 106, "24"],
      [358, 77, "36"],
    ];
    for (const [x, y] of nodes) {
      const shadow = [
        [x + 5, y + 52],
        [x + 70, y + 75],
        [x + 111, y + 50],
        [x + 46, y + 28],
      ];
      shape(shadow, { fill: "rgba(63,108,200,.10)", close: true });
      ctx.save();
      ctx.clip();
      for (let i = -22; i < 122; i += 5) {
        shape(
          [
            [x + i, y + 22],
            [x + i + 45, y + 83],
          ],
          { stroke: "#a7bfe8", weight: 0.7 },
        );
      }
      ctx.restore();
    }

    const outline = "#153983";
    // The reference leaves the right face of one node and enters its neighbor.
    for (let i = 0; i < nodes.length - 1; i++) {
      const [x, y] = nodes[i];
      const [nx, ny] = nodes[i + 1];
      const route = [
        [x + 85, y + 29],
        [x + 109, y + 38],
        [nx - 25, ny + 10],
        [nx - 3, ny + 18],
      ];
      shape(route, { stroke: "#e9f1ff", weight: 6 });
      shape(route, { stroke: outline, weight: 2.2 });
      shape(
        [
          [nx - 12, ny + 11],
          [nx - 2, ny + 18.5],
          [nx - 15, ny + 19],
        ],
        { fill: outline, close: true },
      );
    }
    for (const [x, y, value] of nodes) {
      const p = (u, v, h = 0) => [x + u * 65 + v * 40, y + u * 23 - v * 25 + h];
      const face = (points, color) =>
        shape(points, {
          fill: color,
          stroke: outline,
          weight: 1.4,
          close: true,
        });
      face([p(0, 0), p(1, 0), p(1, 0, 32), p(0, 0, 32)], "#3162d2");
      face([p(1, 0), p(1, 1), p(1, 1, 32), p(1, 0, 32)], "#17429d");
      face([p(0, 0), p(1, 0), p(1, 1), p(0, 1)], "#85aaff");
      face([p(0.72, 0), p(1, 0), p(1, 1), p(0.72, 1)], "#588af1");
      shape([p(0.72, 0), p(0.72, 0, 32)], { stroke: outline, weight: 1.4 });
      shape([p(0.04, 0.04), p(0.69, 0.04), p(0.69, 0.95)], {
        stroke: "#bcd1ff",
        weight: 1,
      });
      for (let n = 0; n < 5; n++) {
        const u = 0.765 + n * 0.043;
        shape([p(u, 0, 5), p(u, 0, 26)], { stroke: "#7097f2", weight: 1 });
      }
      ctx.save();
      ctx.transform(1, 0.354, 0, 1, x + 10, y + 19);
      label(value, 0, 0, "#fff", 15);
      ctx.restore();
      // The recessed socket follows the perspective of the side face.
      face(
        [p(1, 0.33, 11), p(1, 0.61, 11), p(1, 0.61, 22), p(1, 0.33, 22)],
        "#102957",
      );
      shape([p(1, 0.34, 21), p(1, 0.6, 21), p(1, 0.6, 12)], {
        stroke: "#779ced",
        weight: 1,
      });
      shape([p(0.13, 0.48), p(0.5, 0.48)], { stroke: "#456ab6", weight: 1 });
      circle(...p(0.13, 0.48), 1.6, "#456ab6");
    }

    // Fine leader lines are diagram annotations rather than interface controls.
    const leader = (points) => shape(points, { stroke: "#5879ad", weight: 1 });
    leader([
      [37, 105],
      [54, 105],
      [72, 122],
    ]);
    label("head", 25, 99, "#294e86");
    leader([
      [282, 82],
      [300, 57],
      [331, 57],
    ]);
    label("next", 306, 51, "#294e86");
    leader([
      [453, 97],
      [472, 105],
      [498, 105],
    ]);
    label("None", 473, 99, "#294e86");
  }
}

if (!customElements.get("field-study"))
  customElements.define("field-study", FieldStudy);
