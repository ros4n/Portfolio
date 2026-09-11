import { profile } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="u-container flex flex-col gap-3 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Three.js, GSAP and
          Tailwind CSS.{" "}
          <a
            href="https://github.com/ros4n/Portfolio"
            target="_blank"
            rel="noreferrer noopener"
            className="u-link"
            data-cursor
          >
            Source
          </a>
        </p>
        <a href="#top" className="transition-colors hover:text-ink" data-cursor>
          Back to top
        </a>
      </div>
    </footer>
  );
}
