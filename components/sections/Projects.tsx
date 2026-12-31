
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  X,
} from "lucide-react";
import { motion } from "motion/react";

import { projects, type Project } from "@/data/projects";
import ProjectPreview from "@/components/projects/ProjectPreview";

const accentStyles = {
  cyan: {
    text: "text-cyan-400",
    border: "group-hover:border-cyan-400/40",
    glow: "bg-cyan-400/10",
    line: "from-cyan-400",
    dot: "bg-cyan-400",
  },
  purple: {
    text: "text-purple-400",
    border: "group-hover:border-purple-400/40",
    glow: "bg-purple-400/10",
    line: "from-purple-400",
    dot: "bg-purple-400",
  },
  pink: {
    text: "text-pink-400",
    border: "group-hover:border-pink-400/40",
    glow: "bg-pink-400/10",
    line: "from-pink-400",
    dot: "bg-pink-400",
  },
} as const;

const statusStyles = {
  "In Development": {
    text: "text-cyan-400",
    dot: "bg-cyan-400",
    border: "border-cyan-400/20",
  },
  Prototype: {
    text: "text-purple-400",
    dot: "bg-purple-400",
    border: "border-purple-400/20",
  },
  Completed: {
    text: "text-emerald-400",
    dot: "bg-emerald-400",
    border: "border-emerald-400/20",
  },
} as const;

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  // Handle modal opening and closing.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  // Restore the page when the modal closes.
  function closeModal() {
    dialogRef.current?.close();
    setSelectedProject(null);
  }

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/5 px-6 py-28 md:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,229,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/[0.04] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-purple-500/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-cyan-400" />

            <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
              02 / SELECTED PROJECTS
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
                IDEAS INTO
                <br />
                <span className="neon-text">APPLICATIONS.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
                A collection of products, experiments and applications
                I&apos;m developing while exploring modern software engineering.
              </p>
            </div>

            <div className="font-mono text-xs text-slate-500">
              <span className="text-cyan-400">
                {String(projects.length).padStart(2, "0")}
              </span>{" "}
              PROJECTS IDENTIFIED
            </div>
          </div>
        </motion.div>

        {/* Project cards */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const accent = accentStyles[project.accent];
            const status = statusStyles[project.status];

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.12,
                  ease: "easeOut",
                }}
                whileHover={{
                  y: -8,
                  rotateX: 2,
                  rotateY: -1,
                }}
                style={{ transformPerspective: 1000 }}
                className={`group relative overflow-hidden border border-white/10 bg-[#111629]/75 p-7 transition-colors duration-500 md:p-9 ${accent.border}`}
              >
                {/* Top accent line */}
                <div
                  className={`absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r ${accent.line} to-transparent transition-all duration-700 group-hover:w-full`}
                />

                {/* Hover glow */}
                <div
                  className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-0 blur-[90px] transition-opacity duration-700 group-hover:opacity-100 ${accent.glow}`}
                />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs ${accent.text}`}>
                        PROJECT / {project.number}
                      </span>

                      <span className="h-px w-8 bg-white/10" />

                      <span className="font-mono text-[9px] tracking-widest text-slate-600">
                        2026
                      </span>
                    </div>

                    <div
                      className={`flex items-center gap-2 border px-3 py-1.5 ${status.border}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 animate-pulse rounded-full ${status.dot}`}
                      />

                      <span
                        className={`font-mono text-[9px] tracking-wider ${status.text}`}
                      >
                        {project.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Project title */}
                  <div className="mt-12">
                    <p
                      className={`font-mono text-[10px] tracking-[0.25em] ${accent.text}`}
                    >
                      {project.category}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <h3 className="font-display text-3xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-50 md:text-4xl">
                        {project.name}
                        <span className={accent.text}>.</span>
                      </h3>

                      <div
                        className={`flex h-11 w-11 items-center justify-center border border-white/10 transition-all duration-300 group-hover:rotate-45 group-hover:border-white/20 ${accent.text}`}
                      >
                        <ArrowUpRight size={21} />
                      </div>
                    </div>

                    <p className="mt-5 min-h-[72px] max-w-xl text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Technology tags */}
                  <div className="mt-8">
                    <p className="mb-3 font-mono text-[9px] tracking-[0.2em] text-slate-600">
                      TECHNOLOGY STACK
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <motion.span
                          key={technology}
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                          className="border border-white/[0.08] bg-white/[0.025] px-3 py-2 font-mono text-[10px] text-slate-400 transition-colors duration-300 group-hover:border-white/15 group-hover:text-slate-200"
                        >
                          {technology}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-10 flex items-center justify-between border-t border-white/[0.08] pt-5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                      />

                      <span className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
                        PROJECT CASE STUDY
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Explore ${project.name} case study`}
                      className={`flex items-center gap-2 font-mono text-[10px] tracking-wider transition-all duration-300 hover:gap-3 ${accent.text}`}
                    >
                      EXPLORE PROJECT
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 flex flex-col justify-between gap-3 border-t border-white/5 pt-6 font-mono text-[9px] tracking-widest text-slate-600 sm:flex-row"
        >
          <span>END OF PROJECT DATABASE</span>
          <span>MORE EXPERIMENTS IN PROGRESS...</span>
        </motion.div>
      </div>

      {/* Project case study modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="case-study-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeModal();
          }
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[min(900px,calc(100vw-2rem))] max-w-none overflow-y-auto border border-cyan-400/20 bg-[#080A12] p-0 text-white shadow-[0_0_80px_rgba(0,229,255,0.12)] backdrop:bg-black/80"
      >
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            {(() => {
              const accent = accentStyles[selectedProject.accent];
              const status = statusStyles[selectedProject.status];

              return (
                <>
                  {/* Modal header */}
                  <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#080A12]/95 px-6 py-5 backdrop-blur-xl md:px-10">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs ${accent.text}`}>
                        PROJECT / {selectedProject.number}
                      </span>

                      <span className="h-px w-8 bg-white/10" />

                      <span className="font-mono text-[9px] tracking-widest text-slate-500">
                        CASE STUDY
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={closeModal}
                      aria-label="Close project case study"
                      className="flex h-10 w-10 items-center justify-center border border-white/10 text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-400"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Modal content */}
                  <div className="px-6 py-9 md:px-10 md:py-12">
                    {/* Project title */}
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p
                          className={`font-mono text-[10px] tracking-[0.25em] ${accent.text}`}
                        >
                          {selectedProject.category}
                        </p>

                        <span
                          className={`flex items-center gap-2 border px-3 py-1 font-mono text-[9px] ${status.border} ${status.text}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                          />
                          {selectedProject.status.toUpperCase()}
                        </span>
                      </div>

                      <h2
                        id="case-study-title"
                        className="mt-5 font-display text-4xl font-bold text-white md:text-6xl"
                      >
                        {selectedProject.name}
                        <span className={accent.text}>.</span>
                      </h2>

                      <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 md:text-base">
                        {selectedProject.overview}
                      </p>
                    </div>

                    {/* Project interface preview */}
                    <div className="relative mt-10">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                          />

                          <span className="font-mono text-[9px] tracking-[0.2em] text-slate-500">
                            APPLICATION PREVIEW
                          </span>
                        </div>

                        <span className="font-mono text-[8px] tracking-widest text-slate-600">
                          CONCEPT INTERFACE
                        </span>
                      </div>

                      <ProjectPreview project={selectedProject} />
                    </div>

                    {/* Highlights and engineering notes */}
                    <div className="mt-12 grid gap-10 md:grid-cols-2">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="h-px w-6 bg-cyan-400" />

                          <h3 className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                            KEY FEATURES
                          </h3>
                        </div>

                        <ul className="mt-6 space-y-4">
                          {selectedProject.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                            >
                              <CheckCircle2
                                size={16}
                                className={`mt-0.5 shrink-0 ${accent.text}`}
                              />

                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="flex items-center gap-3">
                          <span className="h-px w-6 bg-purple-400" />

                          <h3 className="font-mono text-xs tracking-[0.2em] text-purple-400">
                            ENGINEERING NOTES
                          </h3>
                        </div>

                        <ul className="mt-6 space-y-4">
                          {selectedProject.engineeringNotes.map((note) => (
                            <li
                              key={note}
                              className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />

                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Technology stack */}
                    <div className="mt-12 border-t border-white/10 pt-8">
                      <div className="flex items-center gap-3">
                        <span className="h-px w-6 bg-cyan-400" />

                        <h3 className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                          TECHNOLOGY STACK
                        </h3>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        {selectedProject.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-400"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Current development focus */}
                    <div className="mt-12 border border-white/10 bg-white/[0.02] p-6 md:p-8">
                      <p className="font-mono text-[9px] tracking-[0.25em] text-slate-500">
                        CURRENT DEVELOPMENT FOCUS
                      </p>

                      <p className="mt-4 text-sm leading-7 text-slate-300">
                        {selectedProject.currentFocus}
                      </p>

                      <div className="mt-6 flex items-center gap-2">
                        <span
                          className={`h-2 w-2 animate-pulse rounded-full ${accent.dot}`}
                        />

                        <span
                          className={`font-mono text-[9px] tracking-widest ${accent.text}`}
                        >
                          PROJECT ACTIVE
                        </span>
                      </div>
                    </div>

                    {/* Project links */}
                    {(selectedProject.liveUrl || selectedProject.repositoryUrl) && (
                      <div className="mt-10 flex flex-wrap gap-3 border-t border-white/10 pt-8">
                        {selectedProject.liveUrl && (
                          <a
                            href={selectedProject.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-cyan-400 px-5 py-3 font-mono text-[10px] font-bold tracking-widest text-[#080a12] transition-colors hover:bg-cyan-300"
                          >
                            VIEW LIVE PROJECT <ExternalLink size={14} />
                          </a>
                        )}
                        {selectedProject.repositoryUrl && (
                          <a
                            href={selectedProject.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-mono text-[10px] tracking-widest text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                          >
                            VIEW SOURCE CODE <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    )}

                    {/* Modal footer */}
                    <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                      <p className="font-mono text-[9px] tracking-widest text-slate-600">
                        DANNY.DEV / END OF CASE STUDY
                      </p>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-cyan-400 transition-colors hover:text-white"
                      >
                        CLOSE CASE STUDY <X size={14} />
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
