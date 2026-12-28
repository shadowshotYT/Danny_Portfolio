
"use client";

import { useState } from "react";
import {
  Code2,
  Smartphone,
  Database,
  Wrench,
  Sparkles,
  Cpu,
  ArrowUpRight,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { skillCategories } from "@/data/skills";

const categoryIcons = {
  Frontend: Code2,
  Mobile: Smartphone,
  "Backend & Data": Database,
  Tools: Wrench,
  "Creative Technologies": Sparkles,
} as const;

const categoryColors = {
  Frontend: {
    text: "text-cyan-400",
    border: "border-cyan-400/40",
    background: "bg-cyan-400/10",
    glow: "group-hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]",
  },
  Mobile: {
    text: "text-purple-400",
    border: "border-purple-400/40",
    background: "bg-purple-400/10",
    glow: "group-hover:shadow-[0_0_25px_rgba(168,85,247,0.08)]",
  },
  "Backend & Data": {
    text: "text-pink-400",
    border: "border-pink-400/40",
    background: "bg-pink-400/10",
    glow: "group-hover:shadow-[0_0_25px_rgba(255,45,149,0.08)]",
  },
  Tools: {
    text: "text-emerald-400",
    border: "border-emerald-400/40",
    background: "bg-emerald-400/10",
    glow: "group-hover:shadow-[0_0_25px_rgba(52,211,153,0.08)]",
  },
  "Creative Technologies": {
    text: "text-amber-400",
    border: "border-amber-400/40",
    background: "bg-amber-400/10",
    glow: "group-hover:shadow-[0_0_25px_rgba(251,191,36,0.08)]",
  },
} as const;

export default function Skills() {
  const [active, setActive] = useState("Frontend");

  const category = skillCategories.find(
    (item) => item.name === active
  );

  const Icon =
    categoryIcons[active as keyof typeof categoryIcons] ?? Cpu;

  const colors =
    categoryColors[active as keyof typeof categoryColors] ??
    categoryColors.Frontend;

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-purple-500/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-[120px]" />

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
              03 / TECHNOLOGY
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
                THE TECHNOLOGY
                <br />
                <span className="neon-text">BEHIND THE WORK.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
                Technologies I've worked with and continue to explore
                through practical development.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <Cpu size={16} className="text-cyan-400" />
              <span>TECH STACK DATABASE</span>
            </div>
          </div>
        </motion.div>

        {/* Category selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14"
        >
          <p className="mb-4 font-mono text-[10px] tracking-[0.25em] text-slate-600">
            SELECT SYSTEM CATEGORY
          </p>

          <div className="flex flex-wrap gap-3">
            {skillCategories.map((item, index) => {
              const ItemIcon =
                categoryIcons[
                  item.name as keyof typeof categoryIcons
                ] ?? Cpu;

              const isActive = active === item.name;

              return (
                <motion.button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(item.name)}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-3 border px-4 py-3 font-mono text-[10px] tracking-wider transition-all duration-300 sm:px-5 sm:text-xs ${
                    isActive
                      ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.08)]"
                      : "border-white/10 bg-[#111629]/50 text-slate-400 hover:border-purple-400/40 hover:text-white"
                  }`}
                >
                  <ItemIcon
                    size={15}
                    className={
                      isActive ? "text-cyan-400" : "text-slate-500"
                    }
                  />

                  {item.name.toUpperCase()}

                  {isActive && (
                    <motion.span
                      layoutId="active-category-indicator"
                      className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Technology dashboard */}
        <div className="mt-10 border border-white/10 bg-[#111629]/50 p-5 sm:p-8 md:p-10">
          {/* Dashboard header */}
          <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center border ${colors.border} ${colors.background}`}
              >
                <Icon size={23} className={colors.text} />
              </div>

              <div>
                <p className={`font-display text-xl font-bold ${colors.text}`}>
                  {category?.name.toUpperCase()}
                </p>

                <p className="mt-1 font-mono text-[9px] tracking-widest text-slate-600">
                  ACTIVE TECHNOLOGY CATEGORY
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              SYSTEM ONLINE

              <span className="ml-2 border border-white/10 px-3 py-2 text-cyan-400">
                {category?.technologies.length.toString().padStart(2, "0")} MODULES
              </span>
            </div>
          </div>

          {/* Animated technology cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid gap-3 pt-7 sm:grid-cols-2 lg:grid-cols-3"
            >
              {category?.technologies.map((technology, index) => (
                <motion.div
                  key={technology}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.045,
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className={`group relative flex min-h-[90px] items-center justify-between overflow-hidden border border-white/[0.08] bg-[#080a12]/70 p-5 transition-all duration-300 hover:border-white/20 ${colors.glow}`}
                >
                  <div className="absolute left-0 top-0 h-full w-[2px] scale-y-0 bg-cyan-400 transition-transform duration-300 group-hover:scale-y-100" />

                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-xs ${colors.text}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="font-mono text-sm text-slate-300 transition-colors group-hover:text-white">
                      {technology}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={15}
                    className="text-slate-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Dashboard footer */}
          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-5 font-mono text-[9px] tracking-widest text-slate-600 sm:flex-row">
            <span>MODULES LOADED SUCCESSFULLY</span>
            <span> DANNY.DEV // TECHNOLOGY DATABASE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
