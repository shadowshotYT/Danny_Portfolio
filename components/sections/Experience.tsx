"use client";

import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-6 py-32"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 font-mono text-xs tracking-[0.35em] text-cyan-400">
            04 / PROFESSIONAL EXPERIENCE
          </p>

          <h2 className="font-display text-4xl font-black sm:text-6xl">
            BEYOND THE
            <span className="neon-text"> PERSONAL PROJECTS.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-slate-400">
            Building software isn&apos;t just something I do in my spare time.
            I also develop and maintain software in a professional
            business environment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-14 border border-cyan-400/20 bg-[#111629]/70 p-7 sm:p-10"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-cyan-400/20 bg-cyan-400/5">
                <BriefcaseBusiness
                  size={25}
                  className="text-cyan-400"
                />
              </div>

              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-cyan-400">
                  CURRENT POSITION
                </p>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  Salesforce Developer & Software Engineer
                </h3>

                <p className="mt-2 text-slate-400">
                  Recon Engines Ltd
                </p>
              </div>
            </div>

            <span className="inline-flex w-fit items-center gap-2 border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 font-mono text-[10px] tracking-widest text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              PRESENT
            </span>
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
            {[
              {
                title: "SALESFORCE DEVELOPMENT",
                description:
                  "Developing and maintaining Salesforce functionality and business systems.",
              },
              {
                title: "SOFTWARE DEVELOPMENT",
                description:
                  "Working on new software solutions to support business requirements.",
              },
              {
                title: "WEBSITE MAINTENANCE",
                description:
                  "Maintaining and improving the company's existing website and digital presence.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="border-l border-cyan-400/30 pl-5"
              >
                <span className="font-mono text-xs text-cyan-400">
                  0{index + 1}
                </span>

                <h4 className="mt-3 font-mono text-xs tracking-wider text-white">
                  {item.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <a
            href="https://www.reconengines.co.uk/"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-cyan-400 transition-colors hover:text-cyan-300"
          >
            VISIT RECON ENGINES
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}