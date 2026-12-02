import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, children }) => (
  <Reveal className="mb-12 max-w-2xl">
    <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-accent">
      {eyebrow}
    </p>
    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
      {title}
    </h2>
    {children && <p className="mt-4 text-lg text-muted">{children}</p>}
  </Reveal>
);

export default SectionHeading;
