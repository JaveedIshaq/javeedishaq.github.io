import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import { Eyebrow } from "@/components/site/section-heading";
import { skillGroups } from "@/config/home";
import { pagesConfig } from "@/config/pages";
import { skills } from "@/config/skills";

export const metadata: Metadata = {
  title: pagesConfig.skills.metadata.title,
  description: pagesConfig.skills.metadata.description,
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <PageContainer title={pagesConfig.skills.title} description={pagesConfig.skills.description}>
      <dl className="flex flex-col">
        {skillGroups.map((g) => (
          <div
            key={g.title}
            className="grid gap-2 border-t border-border py-8 last:border-b md:grid-cols-[240px_1fr] md:gap-10"
          >
            <dt className="font-heading text-[24px] leading-tight">{g.title}</dt>
            <dd className="text-[17px] leading-relaxed text-body">{g.items}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="where-h" className="mt-24 flex flex-col gap-8">
        <h2 id="where-h">
          <Eyebrow>Where I&apos;ve used them</Eyebrow>
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <li
              key={s.name}
              className="flex flex-col gap-4 rounded-[24px] border border-border bg-card p-7"
            >
              <s.icon size={32} aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[16px] font-medium">{s.name}</h3>
                <p className="text-[15px] leading-relaxed text-body">{s.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PageContainer>
  );
}
