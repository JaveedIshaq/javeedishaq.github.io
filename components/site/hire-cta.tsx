import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";

import { siteConfig } from "@/config/site";

interface HireCtaProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  text?: string;
}

/** Dark "book a call" block: call, email, and profile links. Used on home and contact. */
export function HireCta({
  id = "hire-h",
  eyebrow = "Available now",
  title = "Need a senior Flutter engineer?",
  text = "A full-time remote role or a contract: new app, new features, performance fixes or a store release. I reply within a day. Based in Sahiwal, Pakistan, working with teams across time zones.",
}: HireCtaProps) {
  const profiles = [
    { name: "GitHub", href: siteConfig.links.github },
    { name: "LinkedIn", href: siteConfig.links.linkedin },
    { name: "Stack Overflow", href: siteConfig.links.stackoverflow },
  ];

  return (
    <section aria-labelledby={id}>
      <div className="flex flex-col gap-10 rounded-[32px] bg-[#1C1917] px-8 py-14 text-[#FAFAF9] sm:px-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-[600px] flex-col gap-5">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A8A29E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
            {eyebrow}
          </span>
          <h2
            id={id}
            className="font-heading text-[40px] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[54px]"
          >
            {title}
          </h2>
          <p className="text-lg leading-relaxed text-[#D6D3D1]">{text}</p>
        </div>

        <div className="flex w-full flex-col gap-3 lg:max-w-[340px]">
          <a
            href={siteConfig.links.calendly}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAFAF9] px-6 py-4 text-[15px] font-medium text-[#1C1917] transition-opacity duration-200 hover:opacity-90"
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Book a 15-min call
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#57534E] px-6 py-4 text-[15px] font-medium transition-colors duration-200 hover:border-[#FAFAF9]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {siteConfig.email}
          </a>
          <div className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {profiles.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 py-1 text-[14px] text-[#D6D3D1] underline-offset-4 transition-colors hover:text-[#FAFAF9] hover:underline"
              >
                {p.name}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
