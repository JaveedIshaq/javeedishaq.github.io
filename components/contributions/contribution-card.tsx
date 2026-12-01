import { ArrowUpRight } from "lucide-react";

import { Eyebrow } from "@/components/site/section-heading";
import { contributionsInterface } from "@/config/contributions";

interface ContributionCardProps {
  contributions: contributionsInterface[];
}

function Row({ c }: { c: contributionsInterface }) {
  return (
    <li className="border-t border-border last:border-b">
      <a
        href={c.link}
        target="_blank"
        rel="noreferrer"
        className="group grid gap-2 py-7 md:grid-cols-[320px_1fr_auto] md:gap-10"
      >
        <span className="flex flex-col">
          <span className="font-heading text-[22px] leading-snug transition-colors group-hover:text-accent">
            {c.repo}
          </span>
          <span className="text-[13px] text-muted-foreground">{c.repoOwner}</span>
        </span>
        <span className="text-[16px] leading-relaxed text-body">{c.contibutionDescription}</span>
        <ArrowUpRight
          className="hidden h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground md:block"
          aria-hidden="true"
        />
      </a>
    </li>
  );
}

export default function ContributionCard({ contributions }: ContributionCardProps) {
  const merged = contributions.filter((c) => c.repoOwner !== "JaveedIshaq");
  const own = contributions.filter((c) => c.repoOwner === "JaveedIshaq");

  return (
    <div className="flex flex-col gap-20">
      <section aria-labelledby="own-h" className="flex flex-col gap-6">
        <h2 id="own-h">
          <Eyebrow>My open-source code</Eyebrow>
        </h2>
        <ul className="flex flex-col">
          {own.map((c) => (
            <Row key={c.link} c={c} />
          ))}
        </ul>
      </section>
      {merged.length > 0 && (
        <section aria-labelledby="merged-h" className="flex flex-col gap-6">
          <h2 id="merged-h">
            <Eyebrow>Merged into other projects</Eyebrow>
          </h2>
          <ul className="flex flex-col">
            {merged.map((c) => (
              <Row key={c.link} c={c} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
