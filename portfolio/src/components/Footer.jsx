import { profile } from "../data/site";
import LayerSwitch from "./LayerSwitch";

export default function Footer({ layer, onLayer }) {
  return (
    <footer className="site-footer">
      <div className="wrap flex flex-col gap-6 py-8 text-[15px] leading-[24px] text-soft lg:flex-row lg:items-center lg:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.{" "}
          <a href="https://github.com/ros4n/Portfolio" target="_blank" rel="noreferrer noopener" className="link">
            Source
          </a>
        </p>
        <div className="flex flex-wrap items-center gap-3 lg:hidden">
          <span>See this site as</span>
          <LayerSwitch layer={layer} onChange={onLayer} />
        </div>
        <a href="#top" className="link self-start">Back to top</a>
      </div>
    </footer>
  );
}
