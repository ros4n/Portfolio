import HL from "../vendor/hairline-kernel";

/**
 * Layers: the three slabs every web app here is made of. Data at the bottom,
 * API above it, interface on top. The pointer's height picks a slab; whatever
 * sits above it lifts away so its face can be read.
 *
 * Indexes run top to bottom (0 interface, 1 API, 2 data) to match `layers` in
 * data/site.js. Hit bands come from the resting pose, so a slab that lifts
 * cannot move out from under the pointer.
 */
const {
  Cam, clamp, disposer, extremes, facing, fit, inject, mk, place, pointer, poly, prism, proj, put,
  register, ringAt, rings, rrect, seg, solid, spring, stepS,
} = HL;

const W = 124, D = 92, THICK = 5, GAP = 33, LIFT = 20;
const NS = "http://www.w3.org/2000/svg";

const range = (n) => Array.from({ length: n }, (_, i) => i);

// Marks on each face: line segments, and rounded rectangles [x0, y0, x1, y1, radius].
const FACES = [
  {
    // An app window: title bar, sidebar, one card.
    lines: [
      [[2, 14], [W - 2, 14]], [[36, 14], [36, D - 2]],
      [[9, 26], [26, 26]], [[9, 35], [29, 35]], [[9, 44], [22, 44]],
      [[56, 38], [86, 38]], [[56, 48], [100, 48]], [[56, 58], [94, 58]],
    ],
    boxes: [[6, 5, 10, 9, 2], [13, 5, 17, 9, 2], [20, 5, 24, 9, 2], [46, 25, 114, 81, 5]],
  },
  {
    // Endpoints on a shared bus.
    lines: [
      [[10, D / 2], [W - 10, D / 2]],
      ...range(4).flatMap((i) => [[[23 + i * 26, 32], [23 + i * 26, D / 2]], [[23 + i * 26, D / 2], [23 + i * 26, 60]]]),
    ],
    boxes: range(4).flatMap((i) => [[14 + i * 26, 14, 32 + i * 26, 32, 4], [14 + i * 26, 60, 32 + i * 26, 78, 4]]),
  },
  {
    // A table: header row, then records.
    lines: [
      ...range(5).map((i) => [[10, 24 + i * 12], [W - 10, 24 + i * 12]]),
      ...[34, 64, 92].map((x) => [[x, 10], [x, D - 10]]),
    ],
    boxes: [[10, 10, W - 10, D - 10, 4]],
  },
];

export function mountLayers(stage, { active = 0, onPick }) {
  const bag = disposer();
  inject(document);
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 400 320");
  svg.setAttribute("aria-hidden", "true");
  stage.appendChild(svg);

  const base = (i) => (2 - i) * GAP;
  const camera = Cam(45, 0.5, 1.92);
  const top = base(0) + LIFT + THICK;
  fit(camera, [[0, 0, 0], [W, D, 0], [W, 0, 0], [0, D, 0], [0, 0, top], [W, D, top]], 200, 160);
  const P = proj(camera), front = facing(camera);
  const [ring, inner] = rings(0, 0, W, D, 8, 1.4);
  const drops = extremes(P, ring);

  let act = active;
  const lift = (i) => (i < act ? LIFT : 0);
  const g = mk("g", {}, svg);
  const slabs = [2, 1, 0].map((i) => {
    const guide = i < 2 ? mk("path", { class: "nf dash" }, g) : null;
    const el = solid(g);
    const marks = mk("path", { class: "nf" }, el.g);
    const boxes = FACES[i].boxes.map(([x0, y0, x1, y1, r]) => rrect(x0, y0, x1, y1, r, 5));
    return { i, guide, el, marks, boxes, rise: spring(lift(i)) };
  });

  // The bid: a dot on the front edge that travels between slabs.
  const dot = mk("circle", { r: 4, class: "dot" }, g);
  dot.style.display = "none";
  const at = spring(0);

  const paint = () => slabs.forEach((s) => {
    s.el.sil.classList.toggle("hi", s.i === act);
    s.marks.classList.toggle("sil", s.i === act);
  });

  const loop = register(stage, (dt) => {
    let moving = false;
    slabs.forEach((s) => { if (stepS(s.rise, dt)) moving = true; });
    slabs.forEach((s, k) => {
      const z0 = base(s.i) + s.rise.x, z = z0 + THICK;
      put(s.el, prism(P, front, ring, inner, z0, z));
      s.marks.setAttribute("d",
        FACES[s.i].lines.map(([a, b]) => seg(P(a[0], a[1], z), P(b[0], b[1], z))).join("") +
        s.boxes.map((b) => poly(ringAt(P, b, z))).join(""));
      if (s.guide) {
        const below = slabs[k - 1], zb = base(below.i) + below.rise.x + THICK;
        s.guide.setAttribute("d", drops.map((q) => seg(P(q.u, q.v, z0), P(q.u, q.v, zb))).join(""));
      }
    });
    if (stepS(at, dt)) moving = true;
    const heights = [0, 1, 2].map((i) => { const s = slabs[2 - i]; return base(i) + s.rise.x + THICK; });
    const from = clamp(Math.floor(at.x), 0, 1), t = clamp(at.x - from, 0, 1);
    place(dot, P(W - 4, D - 4, heights[from] + (heights[from + 1] - heights[from]) * t));
    return moving;
  });
  bag.add(loop.unregister);

  function select(i) {
    if (i === act) return;
    act = i;
    at.t = i;
    slabs.forEach((s) => { s.rise.t = lift(s.i); });
    paint();
    loop.wake();
  }

  const mid = [0, 1, 2].map((i) => P(W / 2, D / 2, base(i) + THICK)[1]);
  const pick = ([, y]) => onPick(y < (mid[0] + mid[1]) / 2 ? 0 : y < (mid[1] + mid[2]) / 2 ? 1 : 2);
  bag.add(pointer(stage, { move: pick, down: pick, leave: () => {} }));
  bag.add(() => svg.remove());

  paint();
  loop.wake();
  const travel = (on) => { dot.style.display = on ? "" : "none"; };
  return { select, travel, destroy: bag.dispose };
}
