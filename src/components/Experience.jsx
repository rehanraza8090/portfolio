import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const points = [
  "Built and shipped cross-platform mobile apps with Flutter and React Native: Noble Salah, Rentiva and Qaida.",
  "Developed scalable, responsive Single Page Applications (SPA) using React.js and JavaScript (ES6+).",
  "Integrated REST APIs for real-time data handling and dynamic UI rendering.",
  "Managed global state with Context API and Zustand.",
  "Optimized application performance using lazy loading and code splitting.",
  "Built reusable, modular UI components to improve maintainability and scalability.",
  "Implemented responsive interfaces with Tailwind CSS and Material UI.",
];

const Experience = () => (
  <section id="experience" className="border-y border-line bg-surface px-5 py-24 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />

      <div className="relative border-l border-line pl-8 sm:pl-10">
        <span
          aria-hidden
          className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-accent shadow-[0_0_0_6px_rgba(94,234,212,0.15)]"
        />
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-2xl font-bold text-white">
              Frontend Developer
            </h3>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              Current
            </span>
          </div>
          <p className="mt-1 text-lg font-medium text-accent">Noble Wave</p>

          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-2">
              <FaCalendarAlt /> Feb 2024 – Present
            </span>
            <span className="flex items-center gap-2">
              <FaMapMarkerAlt /> New Delhi, India
            </span>
          </div>

          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Experience;
