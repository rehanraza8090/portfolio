import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import profileImg from "../assets/rehan.webp";

const roles = [
  "Frontend Developer",
  "Mobile App Developer",
  "React · React Native · Flutter",
  "AI Prompt Engineer",
];

const stats = [
  { value: "3+", label: "Years experience" },
  { value: "3", label: "Cross-platform apps" },
  { value: "2", label: "Apps on Play Store" },
];

function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    let timer;
    if (!isDeleting && text.length < current.length) {
      timer = setTimeout(() => setText(current.slice(0, text.length + 1)), 90);
    } else if (!isDeleting) {
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (text.length > 0) {
      timer = setTimeout(() => setText(current.slice(0, text.length - 1)), 50);
    } else {
      setIsDeleting(false);
      setRoleIndex((i) => i + 1);
    }
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
    >
      {/* Ambient glow + grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
            Open to new opportunities
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">Rehan Raza</span>
          </h1>

          <p className="mt-5 h-9 font-display text-xl text-white sm:text-2xl">
            {text}
            <span className="blink text-accent">|</span>
          </p>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Frontend and mobile developer with 3+ years of experience in React.js
            and modern UI, now building cross-platform apps with Flutter and
            React Native. I focus on offline-first storage, performance, and
            AI-assisted workflows that ship features faster.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#project"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:brightness-110"
            >
              View projects <FiArrowDownRight />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}rehan_raza_resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-semibold text-white transition hover:border-accent/50"
            >
              Resume <FiDownload />
            </a>
            <div className="flex items-center gap-2 pl-1">
              <a
                href="https://github.com/rehanraza8090"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-white"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://linkedin.com/in/rehanraza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-white"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl font-bold text-white">{s.value}</dt>
                <dd className="mt-1 text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 to-accent-2/40 blur-2xl"
          />
          <img
            src={profileImg}
            alt="Mohd Rehan Raza"
            className="relative aspect-[4/5] w-full rounded-[2rem] border border-line object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
