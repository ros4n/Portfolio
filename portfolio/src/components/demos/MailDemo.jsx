import { useState } from "react";
import { Check, Copy } from "lucide-react";

const ACCOUNTS = [
  { mark: "M", name: "Personal", email: "maya.gurung@example.com", tone: "#1f5fbf" },
  { mark: "MS", name: "Studio", email: "maya@studiolekh.example", tone: "#c2183c" },
  { mark: "TG", name: "Garden", email: "maya@tolegarden.example", tone: "#0e7c66" },
];
const EVERYONE = "#17474f";
// From the sample mail that comes with the app. Every person and address is made up.
const MAIL = [
  { to: 0, from: "Pasal Pay", subject: "Your sign-in code", text: "Your verification code is 482 913. It works for 10 minutes.", robot: true },
  { to: 1, from: "Anil Shakya", subject: "Menu redesign, second round", text: "Could the prices line up on the right? We go to print on Friday." },
  { to: 2, from: "Tole Garden", subject: "Planting day moved to Sunday", text: "Sunday, 10:15 am, at the east gate. Bring gloves and one small pot." },
  { to: 0, from: "Didi", subject: "Bus tickets for Pokhara", text: "Got four seats on the 7 am bus. You owe me 1,200." },
  { to: 1, from: "Rukmini Books", subject: "Payment sent for invoice 0117", text: "We have paid invoice 0117 to your bank account today." },
  { to: 2, from: "Kiran Lama", subject: "The tomato seedlings look pale", text: "Can we look at them together tomorrow at 1? I will bring compost." },
];

/** A one-time code next to the word for it, as the app looks for them. */
function findCode({ subject, text }) {
  const s = `${subject}\n${text}`;
  if (!/\b(verification|security|sign-?in|one[- ]time|passcode)\b/i.test(s)) return null;
  return s.match(/\b(?:code|otp|passcode|pin)\b[^\d\n]{0,40}\b(\d{3}[- ]\d{3}|\d{4,8})\b/i)?.[1].replace(/[- ]/g, "") ?? null;
}

function CopyCode({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the code is on the button to read */
    }
  };
  const Icon = copied ? Check : Copy;
  return (
    <button type="button" className="mail-copy" onClick={copy}>
      <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied" : "Copy code"}</span> <b>{code}</b>
    </button>
  );
}

export default function MailDemo() {
  const [account, setAccount] = useState(null);
  const [open, setOpen] = useState(MAIL[1]);
  const list = account === null ? MAIL : MAIL.filter((m) => m.to === account);
  const owner = ACCOUNTS[open.to];
  const code = findCode(open);

  const show = (next) => {
    setAccount(next);
    if (next !== null && open.to !== next) setOpen(MAIL.find((m) => m.to === next));
  };

  return (
    <div className="mail-demo" style={{ "--tone": account === null ? EVERYONE : ACCOUNTS[account].tone }}>
      <div className="mail-tabs" role="group" aria-label="Accounts">
        <button type="button" aria-pressed={account === null} onClick={() => show(null)}>All</button>
        {ACCOUNTS.map((a, i) => (
          <button key={a.name} type="button" aria-pressed={account === i} onClick={() => show(i)}>
            <span className="mail-mark" style={{ "--tone": a.tone }} aria-hidden="true">{a.mark}</span>
            {a.name}
          </button>
        ))}
      </div>
      <div className="mail-sheet">
        <ul className="mail-list" aria-label="Inbox">
          {list.map((m) => (
            <li key={m.subject}>
              <button type="button" className="mail-row" aria-pressed={m === open} style={{ "--tone": ACCOUNTS[m.to].tone }} onClick={() => setOpen(m)}>
                <b>{m.from}</b>
                <span>{m.subject}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mail-open" style={{ "--tone": owner.tone }}>
          <p>{open.text}</p>
          <div className="mail-foot">
            {code && <CopyCode code={code} />}
            <p aria-live="polite">
              {open.robot ? "Came to " : "Your reply goes out from "}
              <b>{owner.email}</b>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
