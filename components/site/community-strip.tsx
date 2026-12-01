import { community } from "@/config/home";

import { Eyebrow } from "./section-heading";

/** Community proof: Stack Overflow, GDG, Remotebase, mentoring. Used on home and contact. */
export function CommunityStrip() {
  return (
    <section aria-labelledby="community-h" className="flex flex-col gap-8">
      <h2 id="community-h">
        <Eyebrow>Community</Eyebrow>
      </h2>
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {community.map((c) => (
          <div key={c.title} className="flex flex-col gap-1.5 border-t border-border pt-5">
            <span className="text-[16px] font-medium">{c.title}</span>
            <span className="text-[14px] leading-relaxed text-muted-foreground">{c.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
