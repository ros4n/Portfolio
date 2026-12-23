import { useEffect, useRef, useState } from "react";

const START = { 1: ["Alex", "Priya", "Marco", "Sam"], 2: ["Bailey", "Jules", "Ren", "Kofi"] };
const DELAY = 350;

const move = (teams, name) => {
  const from = teams[1].includes(name) ? 1 : 2, to = from === 1 ? 2 : 1;
  return { [from]: teams[from].filter((n) => n !== name), [to]: [...teams[to], name] };
};

/** A player slip. Drag it over the other team, or press it, to switch sides. */
function Slip({ name, onMove }) {
  const start = useRef(null);
  const [offset, setOffset] = useState(null);

  const end = (e) => {
    if (!start.current) return;
    const { column, x, y } = start.current;
    const dragged = Math.hypot(e.clientX - x, e.clientY - y) > 6;
    start.current = null;
    setOffset(null);
    if (!dragged) return;
    const box = column.parentElement.querySelector(`[data-team]:not([data-team="${column.dataset.team}"])`).getBoundingClientRect();
    if (e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top - 24 && e.clientY <= box.bottom + 24) onMove(name);
  };

  return (
    <button
      type="button"
      className="slip slip-live"
      aria-label={`${name}: move to the other team`}
      style={offset ? { transform: `translate(${offset.x}px, ${offset.y}px)`, zIndex: 2, position: "relative" } : undefined}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY, column: e.currentTarget.closest("[data-team]") };
      }}
      onPointerMove={(e) => {
        if (start.current) setOffset({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
      }}
      onPointerUp={(e) => {
        const s = start.current;
        const still = s && Math.hypot(e.clientX - s.x, e.clientY - s.y) <= 6;
        end(e);
        if (still) onMove(name);
      }}
      onPointerCancel={() => { start.current = null; setOffset(null); }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onMove(name); }
      }}
    >
      {name}
    </button>
  );
}

function Board({ teams, onMove }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {[1, 2].map((t) => (
        <div key={t} data-team={t} className="team">
          <p className="team-head">Team {t}</p>
          <div className="grid gap-1 p-1.5">
            {teams[t].map((name) =>
              onMove ? <Slip key={name} name={name} onMove={onMove} /> : <span key={name} className="slip slip-in">{name}</span>,
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SidesDemo() {
  const [mine, setMine] = useState(START);
  const [theirs, setTheirs] = useState(START);
  const [invited, setInvited] = useState(true);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onMove = (name) => {
    setMine((t) => move(t, name));
    timers.current.push(setTimeout(() => setTheirs((t) => move(t, name)), DELAY));
  };

  return (
    <div className="sides-demo grid gap-4 sm:grid-cols-[1.25fr_1fr]">
      <div>
        <p className="demo-label">Your screen: drag a player across</p>
        <Board teams={mine} onMove={onMove} />
      </div>
      <div className="flex flex-col">
        <p className="demo-label">Another viewer's screen</p>
        <div className="flex-1">
          {invited ? <Board teams={theirs} /> : <p className="no-game">No games found</p>}
        </div>
      </div>
      <label className="sides-check sm:col-span-2">
        <input type="checkbox" checked={invited} onChange={(e) => setInvited(e.target.checked)} />
        The other viewer is invited
      </label>
    </div>
  );
}
