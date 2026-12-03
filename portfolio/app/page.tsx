import { LangProvider } from "@/components/LangProvider";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CursorGlow from "@/components/CursorGlow";
import { About, Projects, Journey, Contact, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <LangProvider>
      <CursorGlow />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
