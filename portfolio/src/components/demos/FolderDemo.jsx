import { useId, useState } from "react";
import { Check, X } from "lucide-react";

const TYPES = ["pdf", "docx", "png"];
const MAX = 40;

const split = (file) => {
  const dot = file.lastIndexOf(".");
  return dot > 0 ? [file.slice(0, dot), file.slice(dot + 1).toLowerCase()] : [file, ""];
};

function check(file) {
  const [name, type] = split(file.trim());
  return [
    { rule: "Starts with a date, then lowercase words", ok: /^\d{4}-\d{2}-\d{2}_[a-z0-9]+(-[a-z0-9]+)*$/.test(name) },
    { rule: `Type is ${TYPES.slice(0, -1).join(", ")} or ${TYPES.at(-1)}`, ok: TYPES.includes(type), type: true },
    { rule: `${MAX} characters or fewer`, ok: file.trim().length > 0 && file.trim().length <= MAX },
  ];
}

/** The name the rules would accept, built from the one given. */
function propose(file) {
  const [name, type] = split(file.trim());
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  const date = name.match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? today;
  const rest = name.replace(/^\d{4}-\d{2}-\d{2}/, "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "file";
  const room = MAX - date.length - type.length - 2;
  return `${date}_${rest.slice(0, room).replace(/-+$/, "")}.${type}`;
}

export default function FolderDemo() {
  const [file, setFile] = useState("Final Report (2).pdf");
  const id = useId();
  const results = check(file);
  const passed = results.every((r) => r.ok);
  const wrongType = results.some((r) => r.type && !r.ok);

  return (
    <div className="demo">
      <label htmlFor={id} className="demo-label">Name a file</label>
      <input id={id} className="field font-mono" value={file} maxLength={80} spellCheck="false" autoComplete="off" autoCapitalize="off" onChange={(e) => setFile(e.target.value)} />
      <ul className="mt-4">
        {results.map((r) => (
          <li key={r.rule} className="rule" data-ok={r.ok}>
            {r.ok ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <X size={16} strokeWidth={1.5} aria-hidden="true" />}
            <span>{r.rule}</span>
            <span className="sr-only">{r.ok ? "passes" : "fails"}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex min-h-[72px] flex-col items-start justify-center gap-1 text-[15px] leading-[24px]" aria-live="polite">
        {passed && <p>Ready to deliver</p>}
        {!passed && wrongType && <p>Wrong type, so this file would move to quarantine</p>}
        {!passed && !wrongType && (
          <>
            <p className="text-soft">Proposed name</p>
            <button type="button" className="link min-h-6 break-all text-left font-mono text-[14px]" onClick={() => setFile(propose(file))}>
              {propose(file)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
