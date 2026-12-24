import { christmas } from "../lib/season";

const FOLDER = christmas ? "/stack/christmas" : "/stack";

// Top to bottom, with each image's height at 1440 wide.
const SLABS = { interface: 748, api: 748, data: 748 };

/** The three layers as slabs. Decorative: the text beside it says the same. */
export default function Stack({ ref, className = "", ...rest }) {
  return (
    <div ref={ref} className={`stack ${className}`} aria-hidden="true" {...rest}>
      {Object.entries(SLABS).map(([name, height]) => (
        <img key={name} className="slab" src={`${FOLDER}/${name}.webp`} alt="" width="1440" height={height} decoding="async" />
      ))}
    </div>
  );
}
