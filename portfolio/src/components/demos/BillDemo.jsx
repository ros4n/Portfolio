import { useState } from "react";

// Amounts as they turn up in real till exports.
const START = [
  { item: "Pens", amount: "80/-" },
  { item: "Geometry box", amount: "Rs 960" },
  { item: "School bags", amount: "3,700" },
  { item: "Notebook, returned", amount: "(85)" },
];
const LOST = 1; // the line that "goes missing"

/** "Rs 1,850/-" is 1850 and "(85)" is a refund. Anything else unclear is null, never a guess. */
function read(text) {
  const bare = text.trim().replace(/^(rs\.?|npr)\s*/i, "").replace(/\/-$/, "").replace(/,/g, "");
  const refund = /^\((.+)\)$/.exec(bare);
  const number = refund ? refund[1] : bare;
  if (!/^-?\d+(\.\d{1,2})?$/.test(number)) return null;
  return refund ? -Math.abs(Number(number)) : Number(number);
}

const add = (amounts) => amounts.reduce((sum, amount) => sum + (amount ?? 0), 0);
const money = (value) =>
  value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function BillDemo() {
  const [lines, setLines] = useState(START);
  const [lost, setLost] = useState(false);

  const amounts = lines.map((line) => read(line.amount));
  const unread = amounts.filter((amount) => amount === null).length;
  const report = add(amounts.filter((_, i) => !(lost && i === LOST)));
  const again = add(amounts);
  const agree = Math.abs(report - again) < 0.005;

  const change = (index, amount) =>
    setLines((all) => all.map((line, i) => (i === index ? { ...line, amount } : line)));

  let detail = "Change an amount and both totals follow.";
  if (!agree) detail = "A line is missing from the report, so the app stops and gives the reason.";
  else if (unread) detail = `${unread} ${unread === 1 ? "line has" : "lines have"} no readable amount and ${unread === 1 ? "is" : "are"} not in the total.`;

  return (
    <div className="bill-demo">
      <div className="bill-top">
        <table>
          <thead><tr><th scope="col">Item</th><th scope="col">Amount in the file</th></tr></thead>
          <tbody>
            {lines.map((line, i) => (
              <tr key={line.item} data-lost={lost && i === LOST}>
                <th scope="row">{line.item}</th>
                <td>
                  <input type="text" value={line.amount} maxLength={12} autoComplete="off" aria-label={`Amount for ${line.item}`} onChange={(e) => change(i, e.target.value)} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th scope="row">Report total</th><td>{money(report)}</td></tr></tfoot>
        </table>
      </div>
      <div className="bill-copy">
        <dl>
          <div><dt>The file, added again</dt><dd>{money(again)}</dd></div>
          <div><dt>Difference</dt><dd>{money(Math.abs(report - again))}</dd></div>
        </dl>
        <div aria-live="polite">
          <p className="bill-verdict" data-bad={!agree}>{agree ? "Totals match, report made" : "Totals differ, no report"}</p>
          <p className="bill-detail">{detail}</p>
        </div>
      </div>
      <label className="bill-lose">
        <input type="checkbox" checked={lost} onChange={(e) => setLost(e.target.checked)} />
        Lose a line while reading the file
      </label>
    </div>
  );
}
