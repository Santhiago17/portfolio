"use client";
import { useLang } from "./LangProvider";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { profile, skills, certs } from "@/lib/content";

const Title = ({ children, sub }: { children: React.ReactNode; sub?: string }) => (
  <Reveal>
    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{children}</h2>
    {sub && <p className="mt-3 text-muted">{sub}</p>}
  </Reveal>
);

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <Title>{t.about.title}</Title>
      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <Reveal className="space-y-4 text-muted md:col-span-3">
          {t.about.text.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
        </Reveal>
        <Reveal delay={150} className="md:col-span-2">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent2">{t.about.skills}</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="glass rounded-full px-3 py-1.5 text-sm transition hover:border-accent/60 hover:text-white">{s}</span>
            ))}
          </div>
          <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-widest text-accent2">{t.about.certs}</p>
          <ul className="space-y-1.5 text-sm text-muted">
            {certs.map((c) => <li key={c} className="flex gap-2"><span className="text-accent">▹</span>{c}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-24">
      <Title sub={t.projects.sub}>{t.projects.title}</Title>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {t.projects.items.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <TiltCard className="h-full p-6">
              <div className="mb-5 h-32 rounded-xl bg-gradient-to-br from-accent/40 via-accent/10 to-accent2/30" />
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((tag) => <span key={tag} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-accent2">{tag}</span>)}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  const { t } = useLang();
  return (
    <section id="journey" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24">
      <Title>{t.journey.title}</Title>
      <ol className="relative mt-10 space-y-8 border-l border-white/10 pl-8">
        {t.journey.items.map((it, i) => (
          <Reveal key={it.title} delay={i * 100}>
            <li className="relative">
              <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
              <p className="font-mono text-xs text-accent2">{it.when}</p>
              <h3 className="mt-1 text-lg font-semibold">{it.title} <span className="font-normal text-muted">· {it.place}</span></h3>
              <p className="mt-1 text-sm text-muted">{it.desc}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  const links = [["GitHub", profile.github], ["LinkedIn", profile.linkedin]];
  return (
    <section id="contact" className="mx-auto max-w-3xl scroll-mt-20 px-6 py-24">
      <Reveal>
        <div className="glass rounded-3xl p-10 text-center">
          <h2 className="gradient-text text-3xl font-bold sm:text-4xl">{t.contact.title}</h2>
          <p className="mx-auto mt-4 max-w-md text-muted">{t.contact.text}</p>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-block rounded-full bg-accent px-7 py-3 text-sm font-medium text-white shadow-[0_0_30px_-5px_var(--accent)] transition hover:scale-105">
            {t.contact.btn}
          </a>
          <div className="mt-6 flex justify-center gap-5 text-sm text-muted">
            {links.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noreferrer" className="transition hover:text-foreground">{n}</a>)}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return <footer className="py-10 text-center text-xs text-muted">© 2026 {profile.name} · {t.footer}</footer>;
}
