import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => (
  <footer className="border-t border-line px-5 py-8 sm:px-8">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
      <p>
        © {new Date().getFullYear()} Mohd Rehan Raza. Frontend &amp; Mobile Developer.
      </p>
      <div className="flex items-center gap-5 text-xl">
        <a
          href="https://github.com/rehanraza8090"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="transition hover:text-white"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com/in/rehanraza"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="transition hover:text-white"
        >
          <FaLinkedin />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
