import { useCallback, useEffect, useRef, useState } from "react";

// The zones and waiting times are the app's own (web/logic.js in the habit-watch
// repo). Everything is measured from the face: the origin is between the eyes,
// and one unit is the distance across them.
const HABITS = {
  nails: { name: "Nail biting", place: "mouth", dwell: 1.5 },
  brows: { name: "Brow pulling", place: "brow", dwell: 1.5 },
  hair: { name: "Hair pulling", place: "hair", dwell: 0.4 },
};
const RELEASE = 0.8; // seconds away before a habit counts as over
const MOUTH = [0, 0.83], MOUTH_R = [0.45, 0.32];
const BROWS = [[-0.35, -0.12], [0.35, -0.12]], BROW_R = [0.32, 0.26];
const FACE = [0, 0.32], FACE_R = [0.75, 0.97];
const HEAD = [0, -0.35], HEAD_R = [1.25, 1.65];

// The 21 points of a hand, from the spot where thumb and finger meet.
const HAND = [
  [0.86, 1.1], [0.56, 1.02], [0.3, 0.8], [0.12, 0.5], [0.02, 0.17],
  [0.46, 0.3], [0.32, 0], [0.16, -0.1], [-0.02, -0.02],
  [0.66, 0.27], [0.56, -0.08], [0.4, -0.22], [0.22, -0.16],
  [0.85, 0.32], [0.8, -0.02], [0.66, -0.18], [0.49, -0.15],
  [1.02, 0.45], [1.02, 0.14], [0.92, 0], [0.78, 0],
];
const FINGERS = [[17, 18, 19, 20], [13, 14, 15, 16], [9, 10, 11, 12], [5, 6, 7, 8]], THUMB = [0, 1, 2, 3, 4], PALM = [0, 1, 5, 9, 13, 17];
const TIPS = [4, 8, 12, 16, 20], PINCH = [4, 8, 12];
const SPOTS = { Mouth: [0.02, 0.84], Brow: [0.4, -0.1], Hair: [0.78, -1.12], "Hand down": [1.72, 0.86] };
const REST = SPOTS["Hand down"];
const BOX = { x: -3, y: -2.1, w: 6, h: 3.9 };

const inside = (q, c, r) => ((q[0] - c[0]) / r[0]) ** 2 + ((q[1] - c[1]) / r[1]) ** 2 <= 1;

function zoneOfPoint(q) {
  if (inside(q, MOUTH, MOUTH_R)) return "nails";
  if (BROWS.some((c) => inside(q, c, BROW_R))) return "brows";
  if (inside(q, FACE, FACE_R)) return "face";
  return q[1] < MOUTH[1] && inside(q, HEAD, HEAD_R) ? "hair" : null;
}

/** The habit the hand is in place for, or null. */
function habitAt([x, y]) {
  const zones = Object.fromEntries(TIPS.map((i) => [i, zoneOfPoint([HAND[i][0] + x, HAND[i][1] + y])]));
  if (Object.values(zones).includes("nails")) return "nails";
  const count = (zone) => PINCH.filter((i) => zones[i] === zone).length;
  if (count("brows") >= 1) return "brows";
  return count("hair") >= 2 ? "hair" : null;
}

const idle = () => Object.fromEntries(Object.keys(HABITS).map((h) => [h, { held: 0, last: null, warning: false }]));

/** Steadies a flickering "the hand is there" into one calm warning. */
function wait(timer, now, dt, touching, dwell) {
  if (touching) {
    if (timer.last !== null) timer.held += dt;
    timer.last = now;
    if (timer.held >= dwell) timer.warning = true;
  } else if (timer.last !== null && now - timer.last > RELEASE) {
    Object.assign(timer, { held: 0, last: null, warning: false });
  }
}

const points = (list) => list.map((i) => HAND[i].join()).join(" ");
const Finger = ({ joints }) => (
  <>
    <polyline className="habit-ink" points={points(joints)} />
    <polyline className="habit-skin" points={points(joints)} />
  </>
);

export default function HabitDemo() {
  const svg = useRef(null), hand = useRef(null), grab = useRef(null);
  const sim = useRef(null);
  const [view, setView] = useState({ at: REST, habit: null, warning: null, progress: 0 });
  const [cup, setCup] = useState(false);

  // Runs only while something is changing, then stops until the hand moves again.
  const wake = useCallback((change) => {
    const s = (sim.current ??= { at: REST, goal: null, cup: false, timers: idle(), prev: null, frame: 0 });
    Object.assign(s, change);
    if (s.frame) return;
    const step = (ms) => {
      const now = ms / 1000, dt = s.prev === null ? 0 : Math.min(now - s.prev, 0.1);
      s.prev = now;
      if (s.goal) {
        const pull = 1 - Math.exp(-14 * dt);
        s.at = s.at.map((v, k) => v + (s.goal[k] - v) * pull);
        if (Math.hypot(s.goal[0] - s.at[0], s.goal[1] - s.at[1]) < 0.01) [s.at, s.goal] = [s.goal, null];
      }
      const habit = s.cup ? null : habitAt(s.at);
      for (const [name, timer] of Object.entries(s.timers)) wait(timer, now, dt, habit === name, HABITS[name].dwell);
      const warning = Object.keys(HABITS).find((h) => s.timers[h].warning) ?? null;
      setView({ at: s.at, habit, warning, progress: habit ? Math.min(s.timers[habit].held / HABITS[habit].dwell, 1) : 0 });
      const settled = Object.entries(s.timers).every(([name, t]) => (habit === name ? t.warning : t.last === null));
      s.frame = s.goal || !settled ? requestAnimationFrame(step) : 0;
      if (!s.frame) s.prev = null;
    };
    s.frame = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    // iOS ignores touch-action inside an SVG, so the page is held still by hand.
    const el = hand.current, hold = (e) => e.preventDefault();
    el.addEventListener("touchmove", hold, { passive: false });
    return () => {
      el.removeEventListener("touchmove", hold);
      cancelAnimationFrame(sim.current?.frame);
      sim.current = null;
    };
  }, []);

  const locate = (e) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    return [p.x, p.y];
  };
  const go = (spot) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    wake(still ? { at: spot, goal: null } : { goal: spot });
  };
  const release = () => { grab.current = null; };

  const { at, habit, warning, progress } = view;
  const zone = (name) => ({ className: "habit-zone", "data-habit": name, "data-on": habit === name });

  let status = "Drag the hand to the mouth, a brow or the hair.";
  if (cup) status = "It sees a cup in the hand, so it stays quiet.";
  else if (warning) status = habit ? "Put the hand down to stop the warning." : "The hand is down, so the warning is about to stop.";
  else if (habit) status = `Hand at the ${HABITS[habit].place}. It warns after ${HABITS[habit].dwell} seconds.`;

  return (
    <div className="habit-demo">
      <div className="habit-stage">
        <svg ref={svg} viewBox={`${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`} role="img" aria-label="A drawn face with zones at the mouth, brows and hair, and a hand you can drag">
          <ellipse cx="0" cy="2.95" rx="2.1" ry="1.35" fill="#b9cddb" />
          <path d="M-.36 1H.36L.42 1.85H-.42Z" fill="#eef4f8" />
          <path d="M-1.02 0A1.02 1.22 0 0 1 1.02 0L1.08 1.1.8 1.3H-.8L-1.08 1.1Z" fill="#86a1b7" />
          <ellipse cx={FACE[0]} cy={FACE[1]} rx={FACE_R[0]} ry={FACE_R[1]} fill="#fbfdfe" />
          <path d="M-.79.05A.79.76 0 0 1 .79.05L.3-.42-.35-.36Z" fill="#86a1b7" />
          <g className="habit-lines">
            <path d="M-.5-.13Q-.34-.22-.18-.13M.18-.13Q.34-.22.5-.13" />
            <path d="M.02.28-.06.47.05.49" strokeWidth=".03" />
            <path d="M-.19.81Q0 .93.19.81" />
          </g>
          <circle cx="-.33" cy=".21" r=".055" fill="#17324d" />
          <circle cx=".33" cy=".21" r=".055" fill="#17324d" />

          <path {...zone("hair")} d="M-.875.83A1.25 1.65 0 1 1 .875.83" />
          <ellipse {...zone("nails")} cx={MOUTH[0]} cy={MOUTH[1]} rx={MOUTH_R[0]} ry={MOUTH_R[1]} />
          {BROWS.map(([x, y]) => <ellipse key={x} {...zone("brows")} cx={x} cy={y} rx={BROW_R[0]} ry={BROW_R[1]} />)}

          <g
            ref={hand}
            className="habit-hand"
            data-habit={habit ?? undefined}
            transform={`translate(${at[0]} ${at[1]})`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              const p = locate(e);
              grab.current = [p[0] - at[0], p[1] - at[1]];
            }}
            onPointerMove={(e) => {
              if (!grab.current) return;
              const p = locate(e);
              wake({
                goal: null,
                at: [
                  Math.min(2.3, Math.max(-2.8, p[0] - grab.current[0])),
                  Math.min(1.4, Math.max(-1.8, p[1] - grab.current[1])),
                ],
              });
            }}
            onPointerUp={release}
            onPointerCancel={release}
          >
            <path className="habit-arm" d="M.86 1.1 1.9 3.4" />
            <polygon className="habit-palm habit-palm-edge" points={points(PALM)} />
            {FINGERS.map((joints) => <Finger key={joints[0]} joints={joints} />)}
            {cup && <path className="habit-cup" d="M-.42-.2H.12L.06.42H-.36Z" />}
            <Finger joints={THUMB} />
            <path className="habit-arm habit-arm-in" d="M.86 1.1 1.9 3.4" />
            <polygon className="habit-palm" points={points(PALM)} />
            {TIPS.map((i) => <circle key={i} className="habit-tip" cx={HAND[i][0]} cy={HAND[i][1]} r=".05" />)}
          </g>
        </svg>
        {warning ? (
          <p className="habit-warning" data-habit={warning}>{HABITS[warning].name}: hand down</p>
        ) : (
          <i className="habit-wait" data-habit={habit ?? undefined} style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        )}
      </div>

      <div className="habit-controls">
        <div className="habit-spots" role="group" aria-label="Move the hand to">
          {Object.entries(SPOTS).map(([name, spot]) => (
            <button key={name} type="button" onClick={() => go(spot)}>{name}</button>
          ))}
        </div>
        <label className="habit-check">
          <input type="checkbox" checked={cup} onChange={(e) => { setCup(e.target.checked); wake({ cup: e.target.checked }); }} />
          Holding a cup
        </label>
      </div>
      <p className="habit-status" aria-live="polite">
        {warning && <span className="sr-only">{HABITS[warning].name}: hand down. </span>}
        {status}
      </p>
      <p className="habit-note">Here only the hand's position and a timer decide. In the app, a trained model also reads the movement to recognise hair pulling.</p>
    </div>
  );
}
