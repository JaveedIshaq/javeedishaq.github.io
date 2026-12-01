import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Eyebrow } from "@/components/site/section-heading";
import { experiences } from "@/config/experience";
import { siteConfig } from "@/config/site";

interface ExperienceDetailPageProps {
  params: Promise<{
    expId: string;
  }>;
}

const fmt = (d: Date | "Present") =>
  d === "Present"
    ? "Present"
    : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });

export function generateStaticParams() {
  return experiences.map((exp) => ({
    expId: exp.id,
  }));
}

export async function generateMetadata({
  params,
}: ExperienceDetailPageProps): Promise<Metadata> {
  const { expId } = await params;
  const experience = experiences.find((c) => c.id === expId);

  if (!experience) {
    return {
      title: "Experience Not Found",
    };
  }

  return {
    title: `${experience.position} at ${experience.company} | Experience`,
    description: experience.description[0],
    alternates: {
      canonical: `${siteConfig.url}/experience/${expId}`,
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: ExperienceDetailPageProps) {
  const { expId } = await params;
  const experience = experiences.find((c) => c.id === expId);

  if (!experience) {
    redirect("/experience");
  }

  return (
    <article className="mx-auto max-w-[760px] pb-10 pt-10">
      <Link
        href="/experience"
        className="inline-flex items-center gap-1.5 py-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All experience
      </Link>

      <header className="flex flex-col gap-5 pb-12 pt-10">
        {experience.logo && (
          <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card">
            <Image
              src={experience.logo}
              alt={`${experience.company} logo`}
              width={64}
              height={64}
              className="h-full w-full object-contain p-2"
            />
          </span>
        )}
        <Eyebrow>
          {fmt(experience.startDate)} — {fmt(experience.endDate)}
        </Eyebrow>
        <h1 className="font-heading text-[40px] font-normal leading-[1.06] tracking-[-0.025em] sm:text-[52px]">
          {experience.position}
        </h1>
        <p className="text-xl text-body">
          {experience.companyUrl ? (
            <a
              href={experience.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-foreground underline-offset-4 hover:underline"
            >
              {experience.company}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            experience.company
          )}{" "}
          · {experience.location}
        </p>
      </header>

      <section className="flex flex-col gap-4 border-t border-border pt-12">
        <Eyebrow>What I did</Eyebrow>
        <ul className="flex flex-col gap-4">
          {experience.description.map((d) => (
            <li key={d} className="text-[18px] leading-relaxed text-body">
              {d}
            </li>
          ))}
        </ul>
      </section>

      {experience.achievements.length > 0 && (
        <section className="mt-14 flex flex-col gap-4">
          <Eyebrow>Highlights</Eyebrow>
          <ul className="flex flex-col">
            {experience.achievements.map((a) => (
              <li key={a} className="border-t border-border py-4 text-[16px] leading-relaxed text-body">
                {a}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-14 flex flex-col gap-3">
        <Eyebrow>Stack</Eyebrow>
        <p className="text-[16px] text-body">{experience.skills.join("  ·  ")}</p>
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
