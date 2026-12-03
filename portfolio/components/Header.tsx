"use client";
import { useLang } from "./LangProvider";

export default function Header() {
  const { t, lang, setLang } = useLang();
  const links = [
    ["#about", t.nav.about], ["#projects", t.nav.projects], ["#journey", t.nav.journey], ["#contact", t.nav.contact],
  ];
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="glass flex items-center gap-1 rounded-full px-2 py-1.5 text-sm">
        <a href="#top" className="gradient-text px-3 font-semibold">SS</a>
        {links.map(([href, label]) => (
          <a key={href} href={href} className="hidden rounded-full px-3 py-1.5 text-muted transition hover:bg-white/10 hover:text-foreground sm:block">
            {label}
          </a>
        ))}
        <button
          onClick={() => setLang(lang === "pt" ? "en" : "pt")}
          aria-label="Change language"
          className="ml-1 rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs transition hover:bg-white/10"
        >
          {lang === "pt" ? "EN" : "PT"}
        </button>
      </nav>
    </header>
  );
}
