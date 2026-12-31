import type { Project } from "@/data/projects";

import BrieflyPreview from "./previews/BrieflyPreview";
import GridlyPreview from "./previews/GridlyPreview";
import JarvisPreview from "./previews/JarvisPreview";
import CravePreview from "./previews/CravePreview";
import TemplateFoundryPreview from "./previews/TemplateFoundryPreview";

type ProjectPreviewProps = {
  project: Project;
};

export default function ProjectPreview({ project }: ProjectPreviewProps) {
  switch (project.name) {
    case "Briefly AI":
      return <BrieflyPreview />;
    case "Gridly":
      return <GridlyPreview />;
    case "JARVIS":
      return <JarvisPreview />;
    case "Crave":
      return <CravePreview />;
    case "Template Foundry":
      return <TemplateFoundryPreview />;
    default:
      return (
        <div className="border border-white/10 bg-[#111629]/70 p-8">
          <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-400">
            PROJECT CASE STUDY
          </p>
          <h3 className="mt-3 text-2xl font-bold text-white">{project.name}</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span key={technology} className="border border-white/10 px-3 py-2 font-mono text-[10px] text-slate-300">
                {technology}
              </span>
            ))}
          </div>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-cyan-400 hover:text-cyan-300">
              VIEW LIVE PROJECT ↗
            </a>
          )}
        </div>
      );
  }
}