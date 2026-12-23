import { useId, useState } from "react";

const FORMS = [
  { name: "Library card", title: "Riverside Library", lines: ["Full name", "Date of birth (DD/MM/YYYY)", "Mobile no.", "Town", "Signature"] },
  { name: "Gym", title: "Gym membership", lines: ["Member's name", "Phone", "City", "D.O.B. (MM-DD-YYYY)", "Signature"] },
  { name: "Clinic", title: "New patient", lines: ["Patient name", "Birth date (YYYY-MM-DD)", "Town or city", "Contact number", "Allergies"] },
];
const PROFILE = [
  { key: "name", label: "Name", value: "Alex Morgan" },
  { key: "dob", label: "Born", value: "1991-04-12", type: "date" },
  { key: "phone", label: "Phone", value: "555 0142", type: "tel" },
  { key: "city", label: "City", value: "Bristol" },
];
// What a form might call each detail.
const WORDS = {
  dob: ["date of birth", "birth date", "dob"],
  phone: ["phone", "mobile", "contact number"],
  city: ["city", "town"],
  name: ["name"],
};

/** Finds the saved detail a label asks for, and writes dates the way it wants them. */
function answer(line, profile) {
  const label = line.toLowerCase().replace(/\./g, "");
  const key = Object.keys(WORDS).find((k) => WORDS[k].some((w) => label.includes(w)));
  const value = profile[key]?.trim() ?? "";
  const format = line.match(/\(([DMY/-]+)\)/)?.[1];
  if (key !== "dob" || !format || !value) return value;
  const [y, m, d] = value.split("-");
  return format.replace("YYYY", y).replace("MM", m).replace("DD", d);
}

const STAGES = ["photo", "clean", "filled"];
const ACTIONS = ["Clean up the photo", "Fill from saved details", "Start again"];

export default function ScanDemo() {
  const [form, setForm] = useState(FORMS[0]);
  const [stage, setStage] = useState(0);
  const [profile, setProfile] = useState(() => Object.fromEntries(PROFILE.map((p) => [p.key, p.value])));
  const id = useId();
  const values = form.lines.map((line) => answer(line, profile));
  const blank = form.lines.filter((_, i) => !values[i]).map((line) => line.replace(/ \(.*/, "").toLowerCase());

  const status = [
    "A crooked photo, straight from the camera.",
    `Straightened, with ${form.lines.length} fields found.`,
    blank.length ? `Left for you to fill in by hand: ${blank.join(", ")}.` : "Every field is filled.",
  ][stage];

  return (
    <div className="demo">
      <div className="flex flex-wrap items-baseline gap-x-4">
        <span className="demo-label" id={`${id}-pick`}>Pick a form</span>
        <div role="group" aria-labelledby={`${id}-pick`} className="flex flex-wrap gap-x-4">
          {FORMS.map((f) => (
            <button key={f.name} type="button" className="try" aria-pressed={f === form} onClick={() => setForm(f)}>{f.name}</button>
          ))}
        </div>
      </div>
      <div className="scan">
        <div className="scan-desk">
          <div className="scan-paper" data-stage={STAGES[stage]}>
            <p className="scan-title">{form.title}</p>
            <dl key={form.name}>
              {form.lines.map((line, i) => (
                <div key={line} className="scan-line">
                  <dt>{line}</dt>
                  <dd>{stage === 2 && values[i] && <span style={{ animationDelay: `${i * 70}ms` }}>{values[i]}</span>}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="scan-foot">
          <button type="button" className="btn btn-primary" onClick={() => setStage((stage + 1) % 3)}>{ACTIONS[stage]}</button>
          <p aria-live="polite">{status}</p>
        </div>
        <fieldset className="scan-profile">
          <legend className="demo-label">Your saved details</legend>
          {PROFILE.map((p) => (
            <label key={p.key}>
              <span>{p.label}</span>
              <input
                className="field"
                type={p.type ?? "text"}
                value={profile[p.key]}
                maxLength={24}
                autoComplete="off"
                onChange={(e) => setProfile({ ...profile, [p.key]: e.target.value })}
              />
            </label>
          ))}
        </fieldset>
      </div>
      <p className="mt-4 text-[14px] leading-[20px] text-muted">These are sample forms. The app does this with your own photo or PDF.</p>
    </div>
  );
}
