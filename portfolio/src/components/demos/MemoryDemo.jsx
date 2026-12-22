import { useId, useState } from "react";

const MEMORIES = [
  "My database exam is on Friday",
  "I keep mixing up left joins and right joins",
  "Explain normal forms using a library",
  "I study best early in the morning",
  "Plan a weekend trip to Pokhara",
];
const ASK = ["When is my exam?", "Which joins do I mix up?", "When do I study best?"];

const STOP = new Set("a an and are at do does for i in is it me my of on or the to what when which with".split(" "));
const words = (text) => (text.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => !STOP.has(w)).map((w) => w.slice(0, 4));

/** Cosine similarity between two texts, as word-count vectors. */
function cosine(a, b) {
  const count = (list) => list.reduce((m, w) => m.set(w, (m.get(w) ?? 0) + 1), new Map());
  const x = count(words(a)), y = count(words(b));
  let dot = 0;
  x.forEach((n, w) => { dot += n * (y.get(w) ?? 0); });
  const size = (m) => Math.sqrt([...m.values()].reduce((s, n) => s + n * n, 0));
  return dot ? dot / (size(x) * size(y)) : 0;
}

export default function MemoryDemo() {
  const [question, setQuestion] = useState(ASK[0]);
  const id = useId();
  const scores = MEMORIES.map((m) => cosine(question, m));
  const best = Math.max(...scores);

  return (
    <div className="demo">
      <label htmlFor={id} className="demo-label">Ask it something</label>
      <input id={id} className="field" value={question} maxLength={80} autoComplete="off" onChange={(e) => setQuestion(e.target.value)} />
      <div className="mt-2 flex flex-wrap gap-x-4">
        {ASK.map((q) => (
          <button key={q} type="button" className="try" aria-pressed={q === question} onClick={() => setQuestion(q)}>{q}</button>
        ))}
      </div>
      <ul className="mt-4">
        {MEMORIES.map((m, i) => (
          <li key={m} className="memory" data-hit={best > 0 && scores[i] === best}>
            <span>{m}</span>
            <span className="memory-score">{scores[i].toFixed(2)}</span>
            <span className="memory-bar" style={{ transform: `scaleX(${scores[i]})` }} aria-hidden="true" />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[14px] leading-[20px] text-muted">
        {best > 0 ? "The closest memory goes into the prompt." : "Nothing close enough, so no memory is added."} This demo compares words; the app compares Gemini embeddings.
      </p>
    </div>
  );
}
