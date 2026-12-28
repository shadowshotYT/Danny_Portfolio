
import { Code2, Cpu, GraduationCap, Rocket } from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "FRONTEND ENGINEERING",
    description: "Building modern interfaces with React, Next.js and TypeScript.",
  },
  {
    icon: Cpu,
    title: "ARTIFICIAL INTELLIGENCE",
    description: "Exploring AI integrations and intelligent software applications.",
  },
  {
    icon: Rocket,
    title: "PRODUCT DEVELOPMENT",
    description: "Turning ideas into practical, functional digital products.",
  },
  {
    icon: GraduationCap,
    title: "CONTINUOUS LEARNING",
    description: "Studying Computing and IT through The Open University.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/5 px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
          01 / ABOUT ME
        </p>

        <h2 className="mt-6 font-display text-4xl font-bold md:text-6xl">
          MORE THAN JUST <span className="neon-text">CODE.</span>
        </h2>

        <div className="mt-12 grid gap-16 lg:grid-cols-2">
          <div className="space-y-6 text-base leading-relaxed text-slate-400">
            <p>
              I'm Danny, a software developer with a passion
              for building digital products and exploring
              what modern technology can make possible.
            </p>

            <p>
              My approach to development is centred around
              learning through building. Rather than simply
              studying technologies in isolation, I enjoy
              turning ideas into working applications and
              solving the challenges that come with them.
            </p>

            <p>
              Alongside developing my skills in frontend
              and full-stack engineering, I'm studying for
              a BSc (Hons) Computing and IT degree with
              The Open University.
            </p>

            <p>
              I'm particularly interested in AI-powered
              applications, interactive experiences and
              creating products that have real-world
              potential.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {interests.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="neon-border bg-[#111629]/60 p-6 transition-all hover:bg-[#151b2d] hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]"
                >
                  <Icon className="mb-5 text-cyan-400" size={26} />

                  <h3 className="font-mono text-xs tracking-wider text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
