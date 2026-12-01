import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import ProjectCard, { MoreAppCard } from "@/components/projects/project-card";
import { Eyebrow } from "@/components/site/section-heading";
import { pagesConfig } from "@/config/pages";
import { moreApps, Projects } from "@/config/projects";

export const metadata: Metadata = {
  title: pagesConfig.projects.metadata.title,
  description: pagesConfig.projects.metadata.description,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const flutter = Projects.filter((p) => p.category.includes("Mobile Dev"));
  const other = Projects.filter(
    (p) => !p.category.includes("Mobile Dev") && p.type === "Professional"
  );
  const side = Projects.filter((p) => !p.category.includes("Mobile Dev") && p.type === "Personal");

  return (
    <PageContainer
      title={pagesConfig.projects.title}
      description={pagesConfig.projects.description}
    >
      <section aria-labelledby="flutter-h" className="flex flex-col gap-8">
        <h2 id="flutter-h">
          <Eyebrow>Apps I&apos;ve shipped</Eyebrow>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {flutter.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
          {moreApps.map((app) => (
            <MoreAppCard app={app} key={app.name} />
          ))}
        </div>
      </section>

      {other.length > 0 && (
        <section aria-labelledby="other-h" className="mt-24 flex flex-col gap-8">
          <h2 id="other-h">
            <Eyebrow>Backend & AI work</Eyebrow>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {other.map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
          </div>
        </section>
      )}

      {side.length > 0 && (
        <section aria-labelledby="side-h" className="mt-24 flex flex-col gap-8">
          <h2 id="side-h">
            <Eyebrow>Side project</Eyebrow>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {side.map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
          </div>
        </section>
      )}
    </PageContainer>
  );
}
