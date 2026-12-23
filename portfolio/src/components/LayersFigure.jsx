import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { journey, layers } from "../data/site";
import { mountLayers } from "../figures/layers";

const STEP = 1700;

/**
 * The stack, drawn. Hover a slab, or focus a row, to open the drawing at that
 * layer; or follow one bid from the interface to the database and back.
 */
export default function LayersFigure() {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(-1);
  const stage = useRef(null);
  const figure = useRef(null);
  const following = step >= 0;

  const pick = (i) => {
    setStep(-1);
    setActive(i);
  };

  useEffect(() => {
    figure.current = mountLayers(stage.current, { onPick: (i) => { setStep(-1); setActive(i); } });
    return () => figure.current.destroy();
  }, []);

  const shown = following ? journey[step].layer : active;
  useEffect(() => {
    figure.current.select(shown);
    figure.current.travel(following);
  }, [shown, following]);

  useEffect(() => {
    if (!following) return;
    const last = step === journey.length - 1;
    const timer = setTimeout(() => {
      if (last) setActive(0);
      setStep(last ? -1 : step + 1);
    }, last ? STEP * 1.5 : STEP);
    return () => clearTimeout(timer);
  }, [step, following]);

  return (
    <figure className="m-0">
      <div ref={stage} data-hairline="layers" className="layers-figure mx-auto max-w-[520px]" />
      <div className="mt-4 border-t border-line" role="group" aria-label="Layers of the stack">
        {layers.map((layer, i) => (
          <button
            key={layer.name}
            type="button"
            className="layer-row"
            aria-pressed={shown === i}
            onClick={() => pick(i)}
            onFocus={() => pick(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
          >
            <span className="layer-name">{layer.name}</span>
            <span>{layer.stack}</span>
          </button>
        ))}
      </div>
      <figcaption className="mt-3 flex min-h-11 items-center justify-between gap-6 text-[14px] leading-[20px] text-soft">
        <span aria-live="polite">
          {following ? journey[step].text : `Used in ${layers[shown].used}`}
        </span>
        <button type="button" className="link inline-flex min-h-6 flex-none cursor-pointer items-center gap-1" onClick={() => setStep(0)}>
          Follow a bid
          <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </figcaption>
    </figure>
  );
}
