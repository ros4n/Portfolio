import initSqlJs from "sql.js";
import wasm from "sql.js/dist/sql-wasm-browser.wasm?url";
import { tables } from "./content";

const LIMIT = 100;

/** A fresh SQLite database, in memory, filled from the site's content. */
export async function openDatabase() {
  const SQL = await initSqlJs({ locateFile: () => wasm });
  const db = new SQL.Database();
  for (const [name, { columns, rows }] of Object.entries(tables)) {
    db.run(`CREATE TABLE ${name} (${columns.map((c) => (c.endsWith("id") ? `${c} INTEGER` : `${c} TEXT`)).join(", ")})`);
    const insert = db.prepare(`INSERT INTO ${name} VALUES (${columns.map(() => "?").join(", ")})`);
    rows.forEach((row) => insert.run(row));
    insert.free();
  }
  return db;
}

/** Runs every statement; returns the last one that has columns, at most LIMIT rows of it. */
export function query(db, sql) {
  let result = { columns: [], rows: [], more: false };
  for (const statement of db.iterateStatements(sql)) {
    const rows = [];
    let more = false;
    while (statement.step()) {
      if (rows.length === LIMIT) { more = true; break; }
      rows.push(statement.get());
    }
    const columns = statement.getColumnNames();
    if (columns.length) result = { columns, rows, more };
  }
  return result;
}
