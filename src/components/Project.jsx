import { useState } from "react";
import {
  FaGithub,
  FaGooglePlay,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const filters = ["All", "Web", "Mobile"];

const LinkBtn = ({ href, children, primary }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
      primary
        ? "bg-accent text-ink hover:brightness-110"
        : "border border-line text-white hover:border-accent/50"
    }`}
  >
    {children}
  </a>
);

const ProjectCard = ({ project, index }) => {
  const { title, subtitle, category, image, description, tags, live, playStore, github, featured } =
    project;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <Reveal delay={(index % 3) * 90} className={featured ? "md:col-span-2" : ""}>
    <article
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`tilt-card group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface hover:border-accent/40 ${
        featured ? "md:flex-row" : ""
      }`}
    >
      {/* Thumbnail */}
      <div
        className={`relative overflow-hidden bg-surface-2 ${
          featured ? "md:w-1/2" : ""
        }`}
      >
        <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          className={`aspect-[16/10] w-full transition duration-700 group-hover:scale-105 ${
            featured ? "md:aspect-auto md:h-full md:min-h-[22rem]" : ""
          } object-cover object-center`}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-surface/70 via-transparent to-transparent"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {category}
        </span>
        {featured && (
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-ink">
            Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${featured ? "md:w-1/2 md:justify-center" : ""}`}>
        <p className="text-sm text-accent">{subtitle}</p>
        <h3 className="mt-1 font-display text-2xl font-bold text-white">{title}</h3>
        <p className={`mt-3 leading-relaxed text-muted ${featured ? "" : "flex-1"}`}>
          {description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((t, ti) => (
            <li
              key={t}
              style={{ "--i": ti }}
              className="tag rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        {(live || playStore || github) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {live && (
              <LinkBtn href={live} primary>
                Website <FiArrowUpRight />
              </LinkBtn>
            )}
            {playStore && (
              <LinkBtn href={playStore}>
                <FaGooglePlay size={13} /> Play Store
              </LinkBtn>
            )}
            {github && (
              <LinkBtn href={github}>
                <FaGithub size={14} /> Code
              </LinkBtn>
            )}
          </div>
        )}
      </div>
    </article>
    </Reveal>
  );
};

const Project = () => {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="project" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Selected work" title="Projects">
          Things I've built, from production apps to hands-on practice projects.
        </SectionHeading>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                filter === f
                  ? "border-accent bg-accent text-ink"
                  : "border-line text-muted hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((project, i) => (
            <ProjectCard key={`${filter}-${project.title}`} project={project} index={i} />
          ))}
        </div>

        <Reveal className="mt-14 text-center text-muted">
          Want to see more?{" "}
          <a
            href="https://github.com/rehanraza8090"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            Browse my GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
};

export default Project;
