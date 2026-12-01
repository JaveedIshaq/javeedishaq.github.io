import { CalendarDays, Linkedin, Mail } from "lucide-react";
import { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";

import { ContactForm } from "@/components/forms/contact-form";
import { CommunityStrip } from "@/components/site/community-strip";
import { HireCta } from "@/components/site/hire-cta";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { WHATSAPP_GREETING, whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: pagesConfig.contact.metadata.title,
  description: pagesConfig.contact.metadata.description,
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: siteConfig.whatsapp.display,
    href: whatsappLink(WHATSAPP_GREETING),
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: CalendarDays,
    label: "Book a call",
    value: "15-minute intro on Calendly",
    href: siteConfig.links.calendly,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/javeed-ishaq",
    href: siteConfig.links.linkedin,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="flex max-w-[720px] flex-col gap-5 pb-14 pt-14 sm:pt-20">
        <h1 className="font-heading text-[44px] font-normal leading-[1.05] tracking-[-0.025em] sm:text-[60px]">
          {pagesConfig.contact.title}
        </h1>
        <p className="text-lg leading-relaxed text-body sm:text-xl">
          Hiring a senior Flutter engineer, or need an app built, extended or released? Send a
          message. I reply within a day (UTC+5).
        </p>
      </section>

      <div className="flex flex-wrap gap-8 pb-8">
        <div className="min-w-0 flex-[999_1_520px] rounded-[28px] border border-border bg-card p-6 sm:p-10">
          <ContactForm />
        </div>

        <aside aria-label="Other ways to reach me" className="flex min-w-0 flex-[1_1_300px] flex-col gap-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors duration-200 hover:border-foreground/30"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-subtle text-foreground">
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="font-medium">{c.label}</span>
                <span className="truncate text-sm text-muted-foreground">{c.value}</span>
              </span>
            </a>
          ))}
          <p className="px-1 pt-2 text-sm text-muted-foreground">
            WhatsApp is the business line of {siteConfig.company.name}, my Flutter + AI app studio.
          </p>
        </aside>
      </div>

      <div className="pt-24">
        <HireCta
          id="call-h"
          eyebrow="Prefer to talk?"
          title="Book a 15-minute call."
          text="Tell me about the role or the app, and we'll see if it's a fit. Based in Sahiwal, Pakistan (UTC+5), working with teams across time zones."
        />
      </div>

      <div className="pt-24">
        <CommunityStrip />
      </div>
    </>
  );
}
