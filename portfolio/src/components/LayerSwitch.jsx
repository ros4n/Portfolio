import { LAYERS } from "../hooks/useLayer";

const LABELS = ["Page", "JSON", "SQL"];

/** The same site as a page, as JSON or as SQL tables. */
export default function LayerSwitch({ layer, onChange }) {
  return (
    <div className="layer-switch" role="group" aria-label="See this site as">
      {LABELS.map((label, i) => (
        <button key={label} type="button" aria-pressed={layer === LAYERS[i]} onClick={() => onChange(LAYERS[i])}>
          {label}
        </button>
      ))}
    </div>
  );
}
