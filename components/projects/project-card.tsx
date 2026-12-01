import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { MoreApp, ProjectInterface } from "@/config/projects";

interface AppCardProps {
  name: string;
  subtitle?: string;
  description: string;
  icon: string;
  stores?: string[];
  badge?: string;
  footnote?: string;
  href: string;
  external?: boolean;
}

/** One card style for every app: icon on a quiet panel, then name, text and store status. */
export function AppCard({ name, subtitle, description, icon, stores, badge, footnote, href, external }: AppCardProps) {
  const className =
    "group flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card transition-colors duration-200 hover:border-foreground/30";

  const body = (
    <>
      <div className="flex h-[220px] items-center justify-center bg-subtle">
        <Image
          src={icon}
          alt={`${name} app icon`}
          width={112}
          height={112}
          className="h-28 w-28 rounded-[26px] object-cover shadow-[0_20px_40px_-16px_rgba(28,25,23,0.35)] transition-transform duration-300 group-hover:-translate-y-1"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <h3 className="font-heading text-[26px] leading-tight tracking-[-0.01em]">{name}</h3>
            {subtitle && <span className="text-[15px] text-muted-foreground">{subtitle}</span>}
          </div>
          <ArrowUpRight
            className="mt-1.5 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
            aria-hidden="true"
          />
        </div>
        <p className="line-clamp-3 text-[15px] leading-relaxed text-body">{description}</p>
        <div className="mt-auto flex flex-col gap-3 pt-2">
          {((stores && stores.length > 0) || badge) && (
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-subtle px-3 py-1 text-[12.5px] text-body">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              {stores && stores.length > 0 ? `Live on ${stores.join(" & ")}` : badge}
            </span>
          )}
          {footnote && <p className="text-[13px] text-muted-foreground">{footnote}</p>}
        </div>
      </div>
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}

export default function ProjectCard({ project }: { project: ProjectInterface }) {
  const [name, subtitle] = project.companyName.split(" — ");
  return (
    <AppCard
      name={name}
      subtitle={subtitle}
      description={project.shortDescription}
      icon={project.icon ?? project.companyLogoImg}
      stores={project.storeLinks?.map((l) => l.label)}
      badge={project.badge}
      footnote={project.techStack.slice(0, 4).join("  ·  ")}
      href={`/projects/${project.id}`}
    />
  );
}

export function MoreAppCard({ app }: { app: MoreApp }) {
  return (
    <AppCard
      name={app.name}
      subtitle={app.subtitle}
      description={app.description}
      icon={app.icon}
      stores={app.links.map((l) => l.label)}
      footnote="Crunch Africa"
      href={app.links[0].href}
      external
    />
  );
}
