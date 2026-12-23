import { layers } from "../data/site";
import { LAYERS } from "../hooks/useLayer";

/** Docked to the bottom edge: the same site as a page, as JSON, or as tables. */
export default function LayerSwitch({ layer, onChange }) {
  return (
    <div className="layer-switch" role="group" aria-label="See this site as">
      <span className="hidden pl-3 pr-1 text-soft sm:inline" aria-hidden="true">See this site as</span>
      {layers.map((l, i) => (
        <button key={l.name} type="button" aria-pressed={layer === LAYERS[i]} onClick={() => onChange(LAYERS[i])}>
          {l.name}
        </button>
      ))}
    </div>
  );
}
