import { profile } from "../data/site";
import LayerSwitch from "./LayerSwitch";

export default function Footer({ layer, onLayer }) {
  return (
    <footer className="site-footer" data-layer={layer}>
      <div className="wrap">
        <div className="footer-row">
          <a href="#top" className="wordmark">{profile.name}</a>
          <p>
            © {new Date().getFullYear()}. Built with React and Tailwind CSS.{" "}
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
      </div>
    </footer>
  );
}
