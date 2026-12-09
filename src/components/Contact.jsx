import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import Reveal from "./Reveal";

const EMAIL = "rraza9123@gmail.com";

const info = [
  { icon: FaEnvelope, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: FaPhoneAlt, label: "Phone", value: "+91 8090670632", href: "tel:+918090670632" },
  { icon: FaMapMarkerAlt, label: "Location", value: "New Delhi, India" },
];

const socials = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/rehanraza8090" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/rehanraza" },
];

const field =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-white placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No backend: the form opens the visitor's email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8">
      <div
        aria-hidden
        className="float-slow pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/10 blur-[110px]"
      />
      <div
        aria-hidden
        className="float-slower pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-accent-2/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <p className="font-display text-sm font-medium uppercase tracking-[0.25em] text-accent">
            Contact
          </p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Let's build something <span className="text-gradient">great together.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
            Open to new projects, ideas and opportunities. Whether it's a high-performance web
            app, a mobile app or an AI-assisted workflow, get in touch.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Info */}
          <div className="space-y-4 lg:col-span-2">
            {info.map(({ icon: Icon, label, value, href }, i) => {
              const Tag = href ? "a" : "div";
              return (
                <Reveal key={label} delay={i * 90}>
                  <Tag
                    {...(href ? { href } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-ink">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-muted">
                        {label}
                      </span>
                      <span className="block break-words font-medium text-white">{value}</span>
                    </span>
                  </Tag>
                </Reveal>
              );
            })}

            <Reveal delay={300} className="flex gap-3 pt-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-muted transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:text-white"
                >
                  <Icon size={20} />
                </a>
              ))}
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-line bg-surface/80 p-6 backdrop-blur sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-muted">
                  Name
                  <input
                    required
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    className={`${field} mt-2`}
                  />
                </label>
                <label className="block text-sm text-muted">
                  Email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@example.com"
                    className={`${field} mt-2`}
                  />
                </label>
              </div>
              <label className="mt-4 block text-sm text-muted">
                Message
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Tell me about your project..."
                  className={`${field} mt-2 resize-none`}
                />
              </label>
              <button
                type="submit"
                className="pulse-ring mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-ink transition hover:brightness-110"
              >
                Send message <FiSend />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
