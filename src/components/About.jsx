import { FiCode, FiSmartphone, FiLayers } from "react-icons/fi";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const highlights = [
  {
    icon: FiCode,
    title: "Scalable web apps",
    text: "React.js and Next.js SPAs with REST API integration, TypeScript and clean state management (Context API, Zustand).",
  },
  {
    icon: FiSmartphone,
    title: "Cross-platform mobile",
    text: "Offline-first Flutter and React Native apps with local SQLite storage, localization and performance in mind.",
  },
  {
    icon: FiLayers,
    title: "AI-assisted workflow",
    text: "Prompt engineering with ChatGPT and Claude to speed up building, debugging and UI generation.",
  },
];

const education = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    place: "Dr. Ram Manohar Lohia Awadh University, Ayodhya",
  },
  {
    title: "Senior Secondary (12th)",
    place: "M Y Usmani Inter College, Utraula, Balrampur",
  },
  {
    title: "Secondary (10th)",
    place: "M Y Usmani Inter College, Utraula, Balrampur",
  },
];

const About = () => (
  <section id="about" className="border-y border-line bg-surface px-5 py-24 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow="About" title="A developer who cares about the details" />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I'm <span className="font-semibold text-white">Mohd Rehan Raza</span>, a
            Frontend &amp; Mobile Developer with{" "}
            <span className="font-semibold text-white">3+ years</span> of experience
            building with React.js, JavaScript and modern UI, now shipping
            cross-platform apps with Flutter and React Native at{" "}
            <span className="font-semibold text-white">Noble Wave</span> (Feb 2024 –
            Present).
          </p>
          <p>
            I've worked on scalable web and mobile applications, REST API integration,
            offline-first local storage and performance optimization. I'm also skilled
            in AI-assisted development and prompt engineering with tools like ChatGPT
            and Claude.
          </p>

          <div className="pt-4">
            <h3 className="mb-4 font-display text-sm font-medium uppercase tracking-[0.2em] text-white">
              Education
            </h3>
            <ul className="space-y-4">
              {education.map((e) => (
                <li key={e.title} className="border-l-2 border-accent/50 pl-4">
                  <p className="text-base font-semibold text-white">{e.title}</p>
                  <p className="text-sm text-muted">{e.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="space-y-4">
          {highlights.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 100}
              className="flex gap-4 rounded-2xl border border-line bg-ink p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
