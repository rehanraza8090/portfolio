import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "./Reveal";

const info = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "rraza9123@gmail.com",
    href: "mailto:rraza9123@gmail.com",
  },
  {
    icon: FaPhoneAlt,
    label: "Phone",
    value: "+91 8090670632",
    href: "tel:+918090670632",
  },
  { icon: FaMapMarkerAlt, label: "Location", value: "New Delhi, India" },
];

const Contact = () => (
  <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8">
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-accent-2/10 blur-[120px]"
    />
    <div className="relative mx-auto max-w-6xl">
      <Reveal className="rounded-[2rem] border border-line bg-surface p-8 sm:p-12 lg:p-16">
        <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-accent">
          Contact
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          Let's build something <span className="text-gradient">great together.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Open to new projects, ideas and opportunities. Whether it's a
          high-performance web app, a mobile app or an AI-assisted workflow, get in touch.
        </p>

        <a
          href="mailto:rraza9123@gmail.com"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-ink transition hover:brightness-110"
        >
          Say hello <FiArrowUpRight />
        </a>

        <div className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
          {info.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
                {href ? (
                  <a href={href} className="break-words font-medium text-white hover:text-accent">
                    {value}
                  </a>
                ) : (
                  <p className="font-medium text-white">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-3">
          <a
            href="https://github.com/rehanraza8090"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-white"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/rehanraza"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-white"
          >
            <FaLinkedin size={20} />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Contact;
