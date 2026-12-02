import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaBrain,
  FaPlug,
  FaBolt,
  FaGithub,
  FaLanguage,
  FaProjectDiagram,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMui,
  SiNextdotjs,
  SiTypescript,
  SiFlutter,
  SiDart,
  SiExpo,
  SiSqlite,
  SiGit,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    title: "Frontend",
    items: [
      { name: "React.js", icon: FaReact, color: "#61dafb" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "TypeScript", icon: SiTypescript, color: "#3b82f6" },
      { name: "JavaScript (ES6+)", icon: FaJsSquare, color: "#facc15" },
      { name: "HTML5", icon: FaHtml5, color: "#f97316" },
      { name: "CSS3", icon: FaCss3Alt, color: "#3b82f6" },
    ],
  },
  {
    title: "Mobile",
    items: [
      { name: "Flutter", icon: SiFlutter, color: "#54c5f8" },
      { name: "Dart", icon: SiDart, color: "#2dd4bf" },
      { name: "React Native", icon: FaReact, color: "#61dafb" },
      { name: "Expo", icon: SiExpo, color: "#ffffff" },
    ],
  },
  {
    title: "UI & Styling",
    items: [
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Material UI", icon: SiMui, color: "#60a5fa" },
      { name: "React Native Paper", icon: FaReact, color: "#a78bfa" },
    ],
  },
  {
    title: "State & Data",
    items: [
      { name: "Context API", icon: FaReact, color: "#61dafb" },
      { name: "Zustand", icon: FaBolt, color: "#f59e0b" },
      { name: "REST APIs", icon: FaPlug, color: "#a78bfa" },
      { name: "SQLite (Drift, Drizzle ORM)", icon: SiSqlite, color: "#38bdf8" },
    ],
  },
  {
    title: "Tools & Concepts",
    items: [
      { name: "Git", icon: SiGit, color: "#f97316" },
      { name: "GitHub", icon: FaGithub, color: "#ffffff" },
      { name: "VS Code", icon: VscVscode, color: "#3b82f6" },
      { name: "Postman", icon: SiPostman, color: "#fb923c" },
      { name: "Localization (i18n)", icon: FaLanguage, color: "#34d399" },
    ],
  },
  {
    title: "AI & Orchestration",
    items: [
      { name: "AI-assisted Development", icon: FaBrain, color: "#f472b6" },
      { name: "Prompt Engineering", icon: FaBrain, color: "#fb923c" },
      { name: "Multi-Agent Harness System", icon: FaProjectDiagram, color: "#34d399" },
    ],
  },
];

const Skill = () => (
  <section id="skill" className="px-5 py-24 sm:px-8">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow="Toolbox" title="Skills & technologies">
        The stack I reach for when building production web and mobile apps.
      </SectionHeading>

      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((group, gi) => (
          <Reveal
            key={group.title}
            delay={(gi % 2) * 80}
            className="rounded-3xl border border-line bg-surface p-6"
          >
            <h3 className="mb-5 font-display text-sm font-medium uppercase tracking-[0.2em] text-muted">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {group.items.map(({ name, icon: Icon, color }) => (
                <li
                  key={name}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-accent/40"
                >
                  <Icon size={18} style={{ color }} />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skill;
