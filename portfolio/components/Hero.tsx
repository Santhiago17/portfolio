"use client";
import { useLang } from "./LangProvider";
import { profile } from "@/lib/content";

export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-16 pt-28">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="float absolute left-[12%] top-[28%] h-64 w-64 rounded-full bg-accent/25 blur-[90px]" aria-hidden />
      <div className="float absolute bottom-[18%] right-[10%] h-72 w-72 rounded-full bg-accent2/20 blur-[100px]" style={{ animationDelay: "-3s" }} aria-hidden />
      <div className="relative max-w-3xl text-center">
        <div className="relative mx-auto mb-8 h-36 w-36 sm:h-44 sm:w-44">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent to-accent2 opacity-80 blur-md" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/foto.jpg" alt="Santhiago Santos" className="relative h-full w-full rounded-full border-2 border-white/20 object-cover object-[50%_20%]" />
        </div>
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> {t.hero.badge}
        </span>
        <p className="mt-8 font-mono text-sm text-accent2">{t.hero.hi}</p>
        <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-7xl">
          <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">{t.hero.role}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#projects" className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_0_30px_-5px_var(--accent)] transition hover:scale-105">
            {t.hero.cta1}
          </a>
          <a href="#contact" className="glass rounded-full px-6 py-3 text-sm font-medium transition hover:bg-white/10">
            {t.hero.cta2}
          </a>
        </div>
      </div>
    </section>
  );
}
