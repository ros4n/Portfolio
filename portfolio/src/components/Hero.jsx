import { useRef } from "react";
import { Download } from "lucide-react";
import { layers, profile } from "../data/site";
import { useAscent } from "../hooks/useAscent";
import Stack from "./Stack";

// The headline goes from the database up, so the chapters do too.
const CHAPTERS = [...layers].reverse();

export default function Hero() {
  const track = useRef(null);
  const stack = useRef(null);
  const chapter = useAscent(track, stack);

  return (
    <section id="top" ref={track} className="ascent">
      <div className="ascent-stage" data-chapter={chapter}>
        <div className="chapter chapter-open" data-on={chapter === 0}>
          <h1 className="ascent-headline">{profile.statement}</h1>
          <div className="ascent-intro">
            <p>{profile.supporting}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-primary">
                See the work
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                Email me
              </a>
              <a href={profile.cv} download className="btn btn-secondary">
                Download CV
                <Download size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        {CHAPTERS.map((layer, i) => (
          <div key={layer.name} className="chapter chapter-layer" data-layer={layer.name.toLowerCase()} data-on={chapter === i + 1}>
            <h2 className="ascent-word">{layer.name}</h2>
            <div className="ascent-note">
              <p className="text-[20px] font-medium leading-[28px] text-ink">{layer.note}</p>
              <p className="mt-3 text-[16px] leading-[24px] text-soft">{layer.stack}</p>
            </div>
          </div>
        ))}
        <Stack ref={stack} className="ascent-stack" />
      </div>
    </section>
  );
}
