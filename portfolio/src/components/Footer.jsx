import { profile } from "../data/site";
import { christmas, greeting } from "../lib/season";
import LayerSwitch from "./LayerSwitch";
import SnowToggle from "./SnowToggle";

export default function Footer({ layer, onLayer, snow }) {
  return (
    <footer className="site-footer" data-layer={layer}>
      <div className="wrap">
        <div className="footer-row">
          <a href="#top" className="wordmark">{profile.name}</a>
          <p>
            {christmas && <span className="max-lg:block">{greeting} </span>}
            © {new Date().getFullYear()}. Built with React and Tailwind CSS.{" "}
            <a href="https://github.com/ros4n/Portfolio" target="_blank" rel="noreferrer noopener" className="link">
              Source
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-3 lg:hidden">
            <span>See this site as</span>
            <LayerSwitch layer={layer} onChange={onLayer} />
            <div className="sm:hidden">
              <SnowToggle snow={snow} />
            </div>
          </div>
          <a href="#top" className="link self-start">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
