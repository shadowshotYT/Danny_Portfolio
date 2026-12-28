
"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Layers,
  Radio,
  Terminal,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";

const terminalLines = [
  "INITIALISING DEVELOPMENT ENVIRONMENT...",
  "LOADING PROJECT DATABASE...",
  "SCANNING ACTIVE PROJECTS...",
  "NEXT.JS ........ ACTIVE",
  "TYPESCRIPT ..... ACTIVE",
  "REACT .......... ACTIVE",
  "THREE.JS ....... EXPLORING",
  "AI INTEGRATION .. IN PROGRESS",
  "MOBILE SYSTEMS .. DEVELOPING",
  "SYSTEM STATUS: BUILDING.",
];

const accentStyles = {
  cyan: {
    text: "text-cyan-400",
    border: "border-cyan-400/20",
    dot: "bg-cyan-400",
    glow: "group-hover:shadow-[0_0_25px_rgba(0,229,255,0.07)]",
  },
  purple: {
    text: "text-purple-400",
    border: "border-purple-400/20",
    dot: "bg-purple-400",
    glow: "group-hover:shadow-[0_0_25px_rgba(168,85,247,0.07)]",
  },
  pink: {
    text: "text-pink-400",
    border: "border-pink-400/20",
    dot: "bg-pink-400",
    glow: "group-hover:shadow-[0_0_25px_rgba(255,45,149,0.07)]",
  },
} as const;

const statusStyles = {
  "In Development": "text-cyan-400",
  Prototype: "text-purple-400",
  Completed: "text-emerald-400",
} as const;

export default function CurrentlyBuilding() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisibleLines((current) =>
        current >= terminalLines.length ? 0 : current + 1
      );
    }, 900);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveLine((current) => (current + 1) % terminalLines.length);
    }, 2500);

    return () => window.clearInterval(interval);
  }, []);

  const developmentCount = projects.filter(
    (project) => project.status === "In Development"
  ).length;

  const prototypeCount = projects.filter(
    (project) => project.status === "Prototype"
  ).length;

  return (
    <section
      id="building"
      className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:py-32"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-500/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
              04 / IN PROGRESS
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
                ALWAYS BUILDING
                <br />
                <span className="neon-text">SOMETHING.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
                Development is a continuous process of experimentation,
                learning and improvement. Here's a look inside my
                current development ecosystem.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <Activity size={17} className="text-cyan-400" />
              DEVELOPMENT OVERVIEW
            </div>
          </div>
        </motion.div>

        {/* Overview statistics */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "TOTAL PROJECTS",
              value: projects.length,
              icon: Layers,
              color: "text-cyan-400",
            },
            {
              label: "IN DEVELOPMENT",
              value: developmentCount,
              icon: Activity,
              color: "text-purple-400",
            },
            {
              label: "PROTOTYPES",
              value: prototypeCount,
              icon: Cpu,
              color: "text-pink-400",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 bg-[#111629]/60 p-5"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-widest text-slate-500">
                  {stat.label}
                </p>
                <stat.icon size={17} className={stat.color} />
              </div>

              <p className={`mt-4 font-display text-4xl font-bold ${stat.color}`}>
                {stat.value.toString().padStart(2, "0")}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Main dashboard */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          {/* Project operations */}
          <div className="border border-white/10 bg-[#111629]/60">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Layers size={16} className="text-cyan-400" />
                <span className="font-mono text-xs tracking-widest text-slate-300">
                  PROJECT OPERATIONS
                </span>
              </div>

              <span className="font-mono text-[9px] text-slate-600">
                DATABASE / 001
              </span>
            </div>

            <div className="space-y-3 p-4 sm:p-5">
              {projects.map((project, index) => {
                const accent =
                  accentStyles[
                    project.accent as keyof typeof accentStyles
                  ] ?? accentStyles.cyan;

                return (
                  <motion.div
                    key={project.number}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className={`group relative border border-white/[0.08] bg-[#080a12]/70 p-5 transition-all duration-300 hover:border-white/20 ${accent.glow}`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-4">
                        <span className={`font-mono text-xs ${accent.text}`}>
                          {project.number}
                        </span>

                        <div>
                          <h3 className="font-display text-lg font-bold text-white">
                            {project.name}
                          </h3>

                          <p className="mt-1 font-mono text-[9px] tracking-widest text-slate-600">
                            {project.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 animate-pulse rounded-full ${
                            accent.dot
                          }`}
                        />

                        <span
                          className={`font-mono text-[9px] tracking-wider ${
                            statusStyles[project.status]
                          }`}
                        >
                          {project.status.toUpperCase()}
                        </span>

                        <ArrowUpRight
                          size={14}
                          className="ml-2 text-slate-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                        />
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="border border-white/[0.07] px-2 py-1 font-mono text-[9px] text-slate-500"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Development terminal */}
          <div className="flex flex-col border border-cyan-400/20 bg-[#090e19] shadow-[0_0_40px_rgba(0,229,255,0.04)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Terminal size={15} className="text-cyan-400" />

                <span className="font-mono text-xs tracking-widest text-slate-300">
                  SYSTEM TERMINAL
                </span>
              </div>

              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-yellow-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-[10px] text-purple-400">
                <Radio size={13} />
                root@danny-dev:~$ initialise
              </div>

              <div className="mt-6 min-h-[270px] space-y-3 font-mono text-[10px] leading-relaxed sm:text-xs">
                <AnimatePresence mode="wait">
                  {terminalLines.slice(0, visibleLines).map((line, index) => (
                    <motion.p
                      key={`${visibleLines}-${index}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className={
                        index === terminalLines.length - 1
                          ? "text-purple-400"
                          : "text-cyan-300"
                      }
                    >
                      <span className="mr-2 text-slate-600">&gt;</span>
                      {line}
                    </motion.p>
                  ))}
                </AnimatePresence>

                <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400" />
              </div>

              <div className="mt-auto border-t border-white/10 pt-5">
                <p className="font-mono text-[9px] tracking-widest text-slate-600">
                  CURRENT SYSTEM MESSAGE
                </p>

                <p className="mt-3 min-h-8 font-mono text-xs text-cyan-300">
                  {terminalLines[activeLine]}
                </p>

                <div className="mt-4 h-1 overflow-hidden bg-white/5">
                  <motion.div
                    className="h-full bg-cyan-400"
                    animate={{ width: ["0%", "100%"] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
              <span className="font-mono text-[9px] text-slate-600">
                ENVIRONMENT: DEVELOPMENT
              </span>

              <span className="font-mono text-[9px] text-emerald-400">
                OPERATIONAL
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
