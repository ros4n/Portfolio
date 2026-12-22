import { useCallback, useEffect, useRef, useState } from "react";
import { tables } from "../lib/content";

const QUESTIONS = [
  {
    ask: "Which projects use Postgres?",
    sql: "SELECT p.name, t.tech, p.tagline\nFROM projects p\nJOIN project_tech t ON t.project_id = p.id\nWHERE t.tech LIKE 'Postgre%';",
  },
  {
    ask: "What gets used most?",
    sql: "SELECT tech, COUNT(*) AS projects\nFROM project_tech\nGROUP BY tech\nHAVING COUNT(*) > 1\nORDER BY projects DESC, tech;",
  },
  {
    ask: "What can I open right now?",
    sql: "SELECT name, live_url\nFROM projects\nWHERE live_url IS NOT NULL;",
  },
  {
    ask: "Is Roshan available?",
    sql: "SELECT name, looking_for, email\nFROM profile;",
  },
];

function Cell({ value }) {
  if (value === null) return <span className="text-muted">null</span>;
  const text = String(value);
  if (/^https:\/\/\S+$/.test(text)) {
    return <a className="link" href={text} target="_blank" rel="noreferrer noopener">{text.replace("https://", "")}</a>;
  }
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return <a className="link" href={`mailto:${text}`}>{text}</a>;
  return text;
}

const count = ({ rows, more }) => (more ? `First ${rows.length} rows` : `${rows.length} ${rows.length === 1 ? "row" : "rows"}`);

export default function DataView() {
  const [sql, setSql] = useState(QUESTIONS[0].sql);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const lib = useRef(null);
  const db = useRef(null);
  const output = useRef(null);

  const run = useCallback((text) => {
    if (!db.current) return;
    try {
      setResult(lib.current.query(db.current, text));
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const open = useCallback(async () => {
    lib.current ??= await import("../lib/database");
    const next = await lib.current.openDatabase();
    db.current?.close();
    db.current = next;
  }, []);

  useEffect(() => {
    let gone = false;
    open()
      .then(() => { if (!gone) run(QUESTIONS[0].sql); })
      .catch(() => { if (!gone) setError("The database could not load. Check your connection and reload the page."); });
    return () => { gone = true; };
  }, [open, run]);

  // On small screens the rows sit below the editor, so bring them into view.
  const runAndShow = (text) => {
    run(text);
    requestAnimationFrame(() => output.current?.scrollIntoView({ block: "nearest" }));
  };

  const ask = (text) => {
    setSql(text);
    runAndShow(text);
  };

  return (
    <section className="wrap view">
      <h1 className="view-title">Query my work</h1>
      <p className="view-lead">This is the content of the site as tables, in a SQLite database running in your browser. Ask a question, or write your own SQL.</p>

      <div className="mt-8 flex flex-wrap gap-2">
        {QUESTIONS.map((q) => (
          <button key={q.ask} type="button" className="small-btn" aria-pressed={sql === q.sql} onClick={() => ask(q.sql)}>{q.ask}</button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
        <div className="min-w-0">
          <form onSubmit={(e) => { e.preventDefault(); runAndShow(sql); }}>
            <label htmlFor="sql" className="sr-only">SQL query</label>
            <textarea
              id="sql"
              className="editor"
              rows={6}
              spellCheck="false"
              autoCapitalize="off"
              autoComplete="off"
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); runAndShow(sql); }
              }}
            />
            <div className="mt-3 flex items-center gap-4">
              <button type="submit" className="btn btn-primary">Run query</button>
              <button type="button" className="link min-h-6 cursor-pointer text-[14px]" onClick={() => open().then(() => ask(QUESTIONS[0].sql)).catch(() => setError("The database could not load."))}>
                Reset tables
              </button>
            </div>
          </form>

          <div ref={output} className="mt-8 min-h-[280px]" aria-live="polite">
            {error && <p className="font-mono text-[14px] leading-[24px] text-accent">{error}</p>}
            {!error && !result && <p className="text-[15px] text-muted">Loading the database</p>}
            {!error && result && result.columns.length === 0 && <p className="text-[15px] text-soft">Done. The statement returned no rows.</p>}
            {!error && result && result.columns.length > 0 && (
              <>
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Query result">
                  <table className="rows">
                    <thead>
                      <tr>{result.columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
                    </thead>
                    <tbody>
                      {result.rows.map((row, i) => (
                        <tr key={i}>{row.map((v, k) => <td key={k}><Cell value={v} /></td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-[14px] text-muted">{count(result)}</p>
              </>
            )}
          </div>
        </div>

        <aside aria-label="Tables">
          {Object.entries(tables).map(([name, { columns }]) => (
            <div key={name} className="border-t border-line py-4 first:border-t-0 first:pt-0">
              <button type="button" className="link min-h-6 cursor-pointer font-mono text-[14px]" onClick={() => ask(`SELECT *\nFROM ${name};`)}>{name}</button>
              <p className="mt-1 font-mono text-[13px] leading-[20px] text-muted">{columns.join(", ")}</p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
