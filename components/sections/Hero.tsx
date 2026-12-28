"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import SystemHUD from "@/components/three/SystemHUD";

const EnergyCore = dynamic(
  () => import("@/components/three/EnergyCore"),
  { ssr: false }
);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      <div className="cyber-grid absolute inset-0 opacity-50" />

      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-10 inline-flex items-center gap-3 border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_12px_#00e5ff]" />

              <span className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
                SOFTWARE ENGINEER / BUILDING INNOVATION
              </span>
            </div>

            <p className="mb-5 font-mono text-xs tracking-[0.35em] text-slate-500">
              DANNY / SALESFORCE DEVELOPER & SOFTWARE ENGINEER
            </p>

            <h1 className="font-display text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl xl:text-[88px]">
              ENGINEERING
              <span className="mt-3 block neon-text">
                THE FUTURE.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Software developer at Recon Engines, building new
              software solutions and maintaining business technology.
              Outside of work, exploring AI-powered applications,
              interactive experiences and modern web development.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="group flex items-center gap-4 bg-cyan-400 px-7 py-4 font-mono text-xs font-bold tracking-widest text-[#080a12] transition-all hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.3)]"
              >
                EXPLORE PROJECTS

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#experience"
                className="flex items-center gap-3 border border-purple-400/40 bg-purple-400/5 px-7 py-4 font-mono text-xs tracking-widest text-purple-300 transition-all hover:bg-purple-400/10"
              >
                MY EXPERIENCE
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-10 border-t border-white/10 pt-8">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-slate-600">
                  PROFESSIONAL ROLE
                </p>

                <p className="mt-2 text-sm text-slate-300">
                  Salesforce / Software Engineering
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-widest text-slate-600">
                  CURRENT FOCUS
                </p>

                <p className="mt-2 text-sm text-slate-300">
                  AI / Full Stack / Interactive Web
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative"
          >
            <div className="pointer-events-none absolute inset-0 rounded-full bg-cyan-500/5 blur-[100px]" />

            <EnergyCore />

            <SystemHUD />
          </motion.div>
        </div>

        <div className="mt-12 flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-slate-500">
          <ArrowDown
            size={15}
            className="animate-bounce text-cyan-400"
          />

          SCROLL TO EXPLORE
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
    </section>
  );
}