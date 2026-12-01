import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { btnPrimary } from "@/components/site/buttons";
import { PhoneFrame } from "@/components/site/phone-frame";
import { Eyebrow } from "@/components/site/section-heading";
import type { ProjectInterface } from "@/config/projects";
import { cn } from "@/lib/utils";

const h2 = "font-heading text-[30px] font-normal leading-[1.12] tracking-[-0.015em] sm:text-[38px]";

export function CaseStudyView({ project }: { project: ProjectInterface }) {
  const cs = project.caseStudy!;
  const [name] = project.companyName.split(" — ");
  const links = [
    ...(project.storeLinks ?? []),
    ...(!project.storeLinks && project.websiteLink ? [{ label: "Live site", href: project.websiteLink }] : []),
    ...(project.githubLink ? [{ label: "Source code", href: project.githubLink }] : []),
  ];

  return (
    <>
      <div className="pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 py-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All work
        </Link>
      </div>

      {/* Header */}
      <header className="flex flex-col gap-7 pb-14 pt-10">
        <div className="flex flex-wrap items-center gap-3">
          {cs.status && (
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[13px] text-body">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              {cs.status}
            </span>
          )}
          <Eyebrow>Case study · {name}</Eyebrow>
        </div>
        <h1 className="max-w-[900px] font-heading text-[40px] font-normal leading-[1.06] tracking-[-0.025em] sm:text-[56px] lg:text-[64px]">
          {cs.headline}
        </h1>
        <p className="max-w-[720px] text-lg leading-relaxed text-body sm:text-xl">{cs.intro}</p>

        <dl className="mt-4 grid gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {cs.meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-1">
              <dt className="text-[13px] text-muted-foreground">{m.label}</dt>
              <dd className="text-[15px] font-medium leading-snug">{m.value}</dd>
            </div>
          ))}
          {links.length > 0 && (
            <div className="flex flex-col gap-1">
              <dt className="text-[13px] text-muted-foreground">Links</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-medium">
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

      {/* Visual */}
      <section aria-label={`${name} screens`} className="pb-20">
        {project.screens && project.screens.length > 0 ? (
          <div className="flex items-end justify-center gap-6 overflow-hidden rounded-[32px] bg-subtle px-6 pt-14 sm:gap-10 sm:px-12 sm:pt-20">
            {project.screens.slice(0, 3).map((src, i) => (
              <PhoneFrame
                key={src}
                src={src}
                alt={`${name} screen ${i + 1}`}
                priority={i === 0}
                sizes="260px"
                className={cn(
                  "max-w-[230px]",
                  i % 2 === 0 ? "-mb-24 sm:-mb-32" : "-mb-12 sm:-mb-16",
                  i > 0 && "hidden sm:block"
                )}
              />
            ))}
          </div>
        ) : project.logoOnly ? (
          <div className="flex items-center justify-center rounded-[32px] bg-subtle py-20 sm:py-28">
            <Image
              src={project.companyLogoImg}
              alt={`${name} app icon`}
              width={192}
              height={192}
              priority
              className="h-36 w-36 rounded-[36px] shadow-[0_30px_60px_-20px_rgba(28,25,23,0.35)] sm:h-48 sm:w-48 sm:rounded-[44px]"
            />
          </div>
        ) : (
          <div className="rounded-[32px] bg-subtle p-4 sm:p-8">
            <Image
              src={project.companyLogoImg}
              alt={`${name} screenshot`}
              width={1080}
              height={600}
              className="block w-full rounded-2xl border border-border"
              priority
            />
          </div>
        )}
      </section>

      {/* Body */}
      <div className="mx-auto flex max-w-[760px] flex-col gap-20 pb-10">
        <section className="flex flex-col gap-4">
          <Eyebrow>The problem</Eyebrow>
          <h2 className={h2}>{cs.problem.title}</h2>
          <p className="text-[18px] leading-relaxed text-body">{cs.problem.body}</p>
        </section>

        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>How it works</Eyebrow>
            <h2 className={h2}>{cs.architecture.title}</h2>
          </div>
          <figure className="flex flex-col gap-6 rounded-[24px] border border-border bg-card p-6 sm:p-8">
            <ol className="flex flex-col gap-3 sm:flex-row sm:items-stretch" aria-label="Flow">
              {cs.architecture.flow.map((node, i) => (
                <li key={node.name} className="flex flex-1 items-center gap-3">
                  <div
                    className={
                      node.highlight
                        ? "flex-1 rounded-2xl bg-[#1C1917] p-4 text-[#FAFAF9]"
                        : "flex-1 rounded-2xl border border-border bg-subtle p-4"
                    }
                  >
                    <div className="text-[15px] font-medium">{node.name}</div>
                    <div className={node.highlight ? "text-[13px] text-[#D6D3D1]" : "text-[13px] text-muted-foreground"}>
                      {node.note}
                    </div>
                  </div>
                  {i < cs.architecture.flow.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            <div className="flex flex-col gap-4 border-t border-border pt-6">
              {cs.architecture.pipelines.map((p) => (
                <div key={p.label} className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-4">
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground sm:pt-0.5">
                    {p.label}
                  </span>
                  <span className="text-[15px] leading-relaxed text-body">{p.text}</span>
                </div>
              ))}
            </div>
          </figure>
        </section>

        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>Key decisions</Eyebrow>
            <h2 className={h2}>Trade-offs I made on purpose.</h2>
          </div>
          <ol className="flex flex-col">
            {cs.decisions.map((d, i) => (
              <li key={d.title} className="grid gap-2 border-t border-border py-6 sm:grid-cols-[48px_1fr]">
                <span className="font-heading text-[17px] italic text-muted-foreground">0{i + 1}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-heading text-[22px] leading-snug">{d.title}</h3>
                  <p className="text-[16px] leading-relaxed text-body">{d.why}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {cs.code && (
          <section className="flex flex-col gap-4">
            <Eyebrow>From the code</Eyebrow>
            <pre className="overflow-x-auto rounded-[20px] bg-[#1C1917] p-6 font-mono text-[13.5px] leading-[1.7] text-[#E7E5E4]">
              <span className="text-[#A8A29E]">{`// ${cs.code.file}\n`}</span>
              {cs.code.snippet}
            </pre>
          </section>
        )}

        <div className="flex flex-col gap-6 rounded-[28px] bg-[#1C1917] p-8 text-[#FAFAF9] sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <span className="font-heading text-[28px] leading-tight">
            Need this on your team?
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#FAFAF9] px-6 py-3.5 text-[15px] font-medium text-[#1C1917] transition-opacity hover:opacity-90"
          >
            Let&apos;s talk
          </Link>
        </div>

        <nav
          aria-label="More case studies"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[15px] text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All work
          </Link>
          {cs.next && (
            <Link href={cs.next.href} className={btnPrimary}>
              Next: {cs.next.label.split(" — ")[0]} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
