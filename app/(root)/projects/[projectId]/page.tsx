import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { CaseStudyView } from "@/components/projects/case-study";
import { Eyebrow } from "@/components/site/section-heading";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

interface ProjectPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export function generateStaticParams() {
  return Projects.map((project) => ({
    projectId: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const project = Projects.find((p) => p.id === projectId);
  if (!project) return {};
  const title = project.caseStudy
    ? `${project.companyName} — Case Study`
    : project.companyName;
  const description = project.caseStudy?.intro ?? project.shortDescription;
  const image = project.companyLogoImg.startsWith("/")
    ? `${siteConfig.url}${project.companyLogoImg}`
    : siteConfig.ogImage;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${title} | ${siteConfig.authorName}`,
      description,
      url: `${siteConfig.url}/projects/${project.id}`,
      type: "article",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Project({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const project = Projects.find((val) => val.id === projectId);
  if (!project) {
    redirect("/projects");
  }

  if (project.caseStudy) {
    return <CaseStudyView project={project} />;
  }

  const [name, subtitle] = project.companyName.split(" — ");
  const links = [
    ...(project.storeLinks ?? []),
    ...(!project.storeLinks && project.websiteLink ? [{ label: "Live site", href: project.websiteLink }] : []),
    ...(project.githubLink ? [{ label: "Source code", href: project.githubLink }] : []),
  ];

  return (
    <article className="mx-auto max-w-[760px] pb-10 pt-10">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 py-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All work
      </Link>

      <header className="flex flex-col gap-6 pb-12 pt-10">
        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-[22px] border border-border bg-card">
          <Image
            src={project.icon ?? project.companyLogoImg}
            alt={`${name} logo`}
            width={80}
            height={80}
            className="h-full w-full object-cover"
            priority
          />
        </div>
        <h1 className="font-heading text-[44px] font-normal leading-[1.05] tracking-[-0.025em] sm:text-[56px]">
          {name}
        </h1>
        {subtitle && <p className="-mt-3 text-xl text-muted-foreground">{subtitle}</p>}
        <p className="text-lg leading-relaxed text-body sm:text-xl">{project.shortDescription}</p>
        <dl className="grid gap-6 border-t border-border pt-8 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="text-[13px] text-muted-foreground">Stack</dt>
            <dd className="text-[15px] font-medium">{project.techStack.join(" · ")}</dd>
          </div>
          {links.length > 0 && (
            <div className="flex flex-col gap-1">
              <dt className="text-[13px] text-muted-foreground">Links</dt>
              <dd className="flex flex-wrap gap-x-4 text-[15px] font-medium">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 underline-offset-4 hover:underline"
                  >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <section className="flex flex-col gap-5 border-t border-border pt-12">
        <Eyebrow>What I built</Eyebrow>
        {project.descriptionDetails.paragraphs.map((p, i) => (
          <p key={i} className="text-[18px] leading-relaxed text-body">
            {p}
          </p>
        ))}
        <ul className="mt-2 flex flex-col">
          {project.descriptionDetails.bullets.map((b, i) => (
            <li key={i} className="border-t border-border py-4 text-[16px] leading-relaxed text-body">
              {b}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-col gap-6 rounded-[28px] bg-[#1C1917] p-8 text-[#FAFAF9] sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <span className="font-heading text-[28px] leading-tight">Need this on your team?</span>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-[#FAFAF9] px-6 py-3.5 text-[15px] font-medium text-[#1C1917] transition-opacity hover:opacity-90"
        >
          Let&apos;s talk
        </Link>
      </div>
    </article>
  );
}
