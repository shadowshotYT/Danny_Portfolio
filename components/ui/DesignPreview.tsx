
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DesignPreview() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background cyber-grid">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(168,85,247,0.12),transparent_60%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">

        <div className="mb-10 flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-cyan-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          SYSTEM INITIALISED
        </div>

        <Badge className="mb-6 w-fit border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
          SOFTWARE DEVELOPER
        </Badge>

        <h1 className="max-w-4xl font-display text-6xl font-bold tracking-tight md:text-8xl">
          BUILDING THE
          <span className="mt-2 block neon-text">
            DIGITAL FUTURE.
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-400">
          I design and develop digital products, explore
          emerging technologies and turn ideas into
          working software.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button className="bg-cyan-400 font-mono text-black hover:bg-cyan-300">
            EXPLORE MY WORK
          </Button>

          <Button
            variant="outline"
            className="border-purple-400/40 bg-purple-400/5 font-mono text-purple-300 hover:bg-purple-400/10"
          >
            GET IN TOUCH
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            "NEXT.JS",
            "TYPESCRIPT",
            "REACT",
            "THREE.JS",
            "AI SYSTEMS",
            "MOBILE DEVELOPMENT",
          ].map((technology) => (
            <div
              key={technology}
              className="neon-border cyber-glow bg-[#111629]/80 p-4 font-mono text-xs tracking-wider text-slate-300 transition-colors hover:border-cyan-400"
            >
              {technology}
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
