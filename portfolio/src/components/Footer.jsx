import { profile } from "../data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-8">
      <div className="wrap meta flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.{" "}
          <a href="https://github.com/ros4n/Portfolio" target="_blank" rel="noreferrer noopener" className="link">
            Source
          </a>
        </p>
        <a href="#top" className="link">Back to top</a>
      </div>
    </footer>
  );
}
