
import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import CurrentlyBuilding from "@/components/sections/CurrentlyBuilding";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";

import DeveloperTerminal from "@/components/terminal/DeveloperTerminal";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080a12]">
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* About */}
      <About />

      {/* Experience */}
      <Experience />

      {/* Featured projects */}
      <Projects />

      {/* Interactive developer terminal */}
      <DeveloperTerminal />

      {/* Technical skills */}
      <Skills />

      {/* Current projects */}
      <CurrentlyBuilding />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 font-mono text-xs text-slate-500 sm:flex-row">
          <span>DANNY.DEV © 2026</span>
          <span>DESIGNED & BUILT BY DANNY</span>
        </div>
      </footer>
    </main>
  );
}
