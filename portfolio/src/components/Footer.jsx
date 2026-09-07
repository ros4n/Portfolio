import { profile } from "../data/site";

export default function Footer() {
  const backToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", location.pathname + location.search);
  };

  return (
    <footer className="u-container border-t border-hairline py-10">
      <div className="flex flex-col gap-3 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.{" "}
          <a
            href="https://github.com/ros4n/Portfolio"
            target="_blank"
            rel="noreferrer noopener"
            className="u-link"
          >
            Source
          </a>
        </p>
        <a href="#top" onClick={backToTop} className="text-muted transition-colors hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
