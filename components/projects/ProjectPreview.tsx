import type { Project } from "@/data/projects";

import BrieflyPreview from "./previews/BrieflyPreview";
import GridlyPreview from "./previews/GridlyPreview";
import JarvisPreview from "./previews/JarvisPreview";
import CravePreview from "./previews/CravePreview";
import TemplateFoundryPreview from "./previews/TemplateFoundryPreview";

type ProjectPreviewProps = {
  project: Project;
};

export default function ProjectPreview({
  project,
}: ProjectPreviewProps) {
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
      return null;
  }
}