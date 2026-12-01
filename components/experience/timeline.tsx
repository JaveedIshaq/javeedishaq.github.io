import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { ExperienceInterface } from "@/config/experience";

const fmt = (d: Date | "Present") =>
  d === "Present"
    ? "Present"
    : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });

interface TimelineProps {
  experiences: ExperienceInterface[];
}

const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  const sorted = [...experiences].sort((a, b) => {
    const dateA = a.endDate === "Present" ? new Date() : a.endDate;
    const dateB = b.endDate === "Present" ? new Date() : b.endDate;
    return dateB.getTime() - dateA.getTime() || b.startDate.getTime() - a.startDate.getTime();
  });

  return (
    <ol className="flex flex-col">
      {sorted.map((job) => (
        <li key={job.id} className="border-t border-border last:border-b">
          <Link
            href={`/experience/${job.id}`}
            className="group grid gap-x-10 gap-y-4 py-10 md:grid-cols-[200px_1fr]"
          >
            <div className="flex items-center gap-4 md:flex-col md:items-start">
              {job.logo ? (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
                  <Image
                    src={job.logo}
                    alt=""
                    width={48}
                    height={48}
                    className="h-full w-full object-contain p-1.5"
                  />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card font-heading text-lg"
                >
                  {job.company.charAt(0)}
                </span>
              )}
              <span className="text-[14px] tabular-nums text-muted-foreground">
                {fmt(job.startDate)} — {fmt(job.endDate)}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="font-heading text-[28px] leading-tight tracking-[-0.01em] transition-colors group-hover:text-accent">
                    {job.position}
                  </h2>
                  <span className="text-[15px] text-body">
                    {job.company} · {job.location}
                  </span>
                </div>
                <ArrowUpRight
                  className="mt-2 h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </div>
              <ul className="flex max-w-[680px] flex-col gap-2">
                {job.description.slice(0, 2).map((d) => (
                  <li key={d} className="text-[16px] leading-relaxed text-body">
                    {d}
                  </li>
                ))}
              </ul>
              <p className="pt-1 text-[13px] text-muted-foreground">{job.skills.join("  ·  ")}</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;
