import { useEffect, useState } from "react";
import { endpoints } from "../lib/content";

const PATHS = Object.keys(endpoints);
const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b/g;

/** JSON with its keys set back, and web links that work. */
function Json({ text }) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    parts.push(text.slice(last, m.index));
    last = m.index + m[0].length;
    const url = m[1] && !m[2] && m[1].slice(1, -1);
    if (m[2]) parts.push(<span key={m.index} className="text-muted">{m[0]}</span>);
    else if (url && url.startsWith("https://")) {
      parts.push(<a key={m.index} className="link" href={url} target="_blank" rel="noreferrer noopener">{m[0]}</a>);
    } else parts.push(m[0]);
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function ApiView() {
  const [path, setPath] = useState("/v1/projects.json");
  const [reply, setReply] = useState(null);
  const [copied, setCopied] = useState(false);
  const curl = `curl ${window.location.origin}${path}`;

  useEffect(() => {
    const abort = new AbortController();
    const start = performance.now();
    fetch(path, { signal: abort.signal, cache: "no-store" })
      .then(async (res) => {
        const text = await res.text();
        setReply({ path, status: res.status, ms: Math.round(performance.now() - start), bytes: new Blob([text]).size, text });
      })
      .catch((err) => {
        if (err.name !== "AbortError") setReply({ path, error: true });
      });
    return () => abort.abort();
  }, [path]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(curl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the command is on screen to select */
    }
  };

  return (
    <section className="wrap view">
      <h1 className="view-title">The same site, as an API</h1>
      <p className="view-lead">The content of this page is also a set of JSON files. Pick one here, or call it from your terminal.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
        <select
          className="field font-mono lg:hidden"
          aria-label="Endpoint"
          value={path}
          onChange={(e) => { setPath(e.target.value); setCopied(false); }}
        >
          {PATHS.map((p) => <option key={p}>{p}</option>)}
        </select>
        <nav aria-label="Endpoints" className="endpoints max-lg:hidden">
          {PATHS.map((p) => (
            <button key={p} type="button" aria-pressed={p === path} onClick={() => { setPath(p); setCopied(false); }}>{p}</button>
          ))}
        </nav>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4 rounded-lg border border-line bg-card py-2 pl-4 pr-2">
            <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[14px]" tabIndex={0}>{curl}</code>
            <button type="button" className="small-btn" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
          </div>
          <p className="mt-4 min-h-5 font-mono text-[13px] leading-[20px] text-muted" aria-live="polite">
            {reply?.error && "The request failed. Check your connection and pick the endpoint again."}
            {reply && !reply.error && `${reply.status} in ${reply.ms} ms, ${reply.bytes} bytes`}
          </p>
          {reply?.text && <pre className="json" tabIndex={0} aria-label={`Response from ${reply.path}`}><Json text={reply.text} /></pre>}
        </div>
      </div>
    </section>
  );
}
