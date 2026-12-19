const background = document.querySelector("#ascii");
const ctx = background.getContext("2d");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const glyphs = ".:·+−×÷=≠≈±<>≤≥∞∑∫∂√πλθΔ∇∈∩∪01Ø∉∑∞ζωφλ";
const step = 13;
const radius = 48;
const duration = 1800;
const grid = [];
const lit = new Map(); // Each lit cell maps to the time its fade ends.
let frame;

function draw({ x, y, glyph, base, strength }, light = 0) {
  ctx.clearRect(x - step / 2, y - step / 2, step, step);
  ctx.globalAlpha = Math.min(1, base + strength * light);
  ctx.fillText(glyph, x, y);
}

function drawGrid() {
  const { width, height } = background.getBoundingClientRect();
  const scale = Math.min(devicePixelRatio, 2);
  background.width = width * scale;
  background.height = height * scale;
  ctx.scale(scale, scale);
  ctx.font = "12px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#bed7f8";
  grid.length = 0;
  lit.clear();

  const shift = 2 * Math.random() - 1
  for (let y = step / 2; y < height; y += step) {
    const row = [];
    grid.push(row);

    for (let x = step / 2; x < width; x += step) {
      const wave = .09 * Math.sin(9 * (x / width + shift) + 5 * y / height);
      const band = Math.exp(-90 * (y / height - .71 - wave) ** 2);
      const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
//      const base = .52 * band * Math.random();
//      const strength = .92 * (.45 + .55 * Math.random());
      const base = (.05 + .52 * band) * Math.random();
      const strength = .92 * (.45 + .55 * Math.random());
//      const base = (.05 + .52 * band);
//      const strength = .92;
      const cell = { x, y, glyph, base, strength };
      row.push(cell);
      draw(cell);
    }
  }
}

// Visit only the rows and columns within reach of the pointer.
function nearby(items, position) {
  const start = Math.max(0, Math.floor((position - radius) / step));
  return items.slice(start, Math.ceil((position + radius) / step));
}

function illuminate({ pageX: x, pageY: y }) {
  if (reducedMotion.matches) return;
  const now = performance.now();
  for (const row of nearby(grid, y)) {
    for (const cell of nearby(row, x)) {
      const distance = Math.hypot(cell.x - x, cell.y - y);
      if (distance >= radius) continue;
      const end = now + duration * (1 - distance / radius);
      if (end > (lit.get(cell) ?? 0)) lit.set(cell, end);
    }
  }
  if (lit.size && !frame) frame = requestAnimationFrame(fade);
}

function fade(now) {
  for (const [cell, end] of lit) {
    const light = Math.max(0, (end - now) / duration);
    draw(cell, light);
    if (!light) lit.delete(cell);
  }
  frame = lit.size ? requestAnimationFrame(fade) : null;
}

drawGrid();
addEventListener("resize", drawGrid);
addEventListener("pointermove", illuminate);
addEventListener("pointerdown", illuminate);
