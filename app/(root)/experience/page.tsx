import { Metadata } from "next";

import PageContainer from "@/components/common/page-container";
import Timeline from "@/components/experience/timeline";
import { Eyebrow } from "@/components/site/section-heading";
import { education, experiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: pagesConfig.experience.metadata.title,
  description: pagesConfig.experience.metadata.description,
  keywords: [
    "experience timeline",
    "professional experience",
    "software developer experience",
    "developer portfolio",
    "work experience",
  ],
  alternates: {
    canonical: `${siteConfig.url}/experience`,
  },
};

export default function ExperiencePage() {
  return (
    <PageContainer
      title={pagesConfig.experience.title}
      description={pagesConfig.experience.description}
    >
      <Timeline experiences={experiences} />

      <section aria-labelledby="edu-h" className="mt-24 flex flex-col gap-6">
        <h2 id="edu-h">
          <Eyebrow>Education</Eyebrow>
        </h2>
        <ul className="flex flex-col">
          {education.map((e) => (
            <li
              key={e.school}
              className="grid gap-1 border-t border-border py-6 last:border-b md:grid-cols-[200px_1fr] md:gap-10"
            >
              <span className="text-[14px] tabular-nums text-muted-foreground">{e.years}</span>
              <span className="flex flex-col gap-0.5">
                <span className="font-heading text-[22px] leading-snug">{e.school}</span>
                <span className="text-[15px] text-body">{e.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </PageContainer>
  );
}
