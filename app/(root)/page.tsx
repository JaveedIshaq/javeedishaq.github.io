import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

import { AnimatedSection } from "@/components/common/animated-section";
import { btnOutline, btnPrimary } from "@/components/site/buttons";
import { CommunityStrip } from "@/components/site/community-strip";
import { HireCta } from "@/components/site/hire-cta";
import { PhoneFrame } from "@/components/site/phone-frame";
import { Eyebrow, SectionHeading } from "@/components/site/section-heading";
import { experiences } from "@/config/experience";
import { featuredWork, heroStats, services, workedWith } from "@/config/home";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import profileImg from "@/public/javeed-desk.jpg";

export const metadata: Metadata = {
  title: {
    absolute: "Javeed Ishaq — Senior Flutter Engineer (Full-Stack)",
  },
  description:
    "Senior Flutter engineer with 6+ years of Flutter. Production iOS and Android apps with payments, bookings, real-time tracking and AI features, plus the Supabase or Node.js backend behind them.",
  alternates: {
    canonical: "/",
  },
};

function year(d: Date | "Present") {
  return d === "Present" ? "Now" : d.getFullYear().toString();
}

export default function IndexPage() {
  const company = {
    "@type": "Organization",
    "@id": `${siteConfig.company.url}/#organization`,
    name: siteConfig.company.name,
    legalName: siteConfig.company.legalName,
    description: siteConfig.company.description,
    url: siteConfig.company.url,
    foundingDate: siteConfig.company.foundingDate,
    founder: { "@id": `${siteConfig.url}/#person` },
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.authorName,
        publisher: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profile`,
        url: siteConfig.url,
        mainEntity: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.authorName,
        url: siteConfig.url,
        image: `${siteConfig.url}/javeed-desk.jpg`,
        jobTitle: "Senior Flutter Engineer",
        description: siteConfig.description,
        email: `mailto:${siteConfig.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sahiwal",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        worksFor: { "@id": `${siteConfig.company.url}/#organization` },
        knowsAbout: [
          "Flutter", "Dart", "Riverpod", "BLoC", "Clean Architecture", "Mobile App Development",
          "iOS", "Android", "Supabase", "Firebase", "PostgreSQL", "Node.js", "REST APIs",
          "Payment Gateway Integration", "Gemini API",
        ],
        sameAs: [
          siteConfig.links.github,
          siteConfig.links.linkedin,
          siteConfig.links.twitter,
          siteConfig.links.stackoverflow,
          siteConfig.links.devto,
        ],
      },
      company,
    ],
  };

  const timeline = experiences.slice(0, 4);

  return (
    <>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="grid items-center gap-14 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pb-28">
        <div className="flex flex-col gap-8">
          {siteConfig.availability && (
            <span className="inline-flex items-center gap-2.5 self-start rounded-full border border-border bg-card px-4 py-1.5 text-[13px] text-body">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {siteConfig.availability}
            </span>
          )}

          <h1 className="font-heading text-[44px] font-normal leading-[1.04] tracking-[-0.025em] sm:text-[60px] lg:text-[68px]">
            Senior Flutter engineer.{" "}
            <span className="italic text-muted-foreground">
              Apps people use, and the backend behind them.
            </span>
          </h1>

          <p className="max-w-[560px] text-lg leading-relaxed text-body sm:text-xl">
            Six years of Flutter. I build production iOS and Android apps with
            payments, bookings, real-time tracking and AI, for teams in the UK, South Africa,
            South Korea and beyond.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="#work" className={btnPrimary}>
              See my work <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={siteConfig.resume} target="_blank" rel="noreferrer" className={btnOutline}>
              <Download className="h-4 w-4" aria-hidden="true" /> Resume (PDF)
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[380px] lg:max-w-none">
          <div className="overflow-hidden rounded-[28px] border border-border bg-subtle">
            <Image
              src={profileImg}
              alt="Javeed Ishaq at the desk in Sahiwal, Pakistan"
              priority
              sizes="(min-width: 1024px) 420px, 380px"
              className="aspect-[5/4] w-full object-cover object-[60%_30%]"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-border bg-card/95 px-5 py-4 shadow-[0_16px_40px_-16px_rgba(28,25,23,0.25)] backdrop-blur sm:left-6 sm:right-6">
            <div className="flex flex-col">
              <span className="text-[15px] font-medium">Sahiwal, Pakistan</span>
              <span className="text-[13px] text-muted-foreground">UTC+5 · remote since 2020</span>
            </div>
            <div className="hidden flex-col items-end text-right sm:flex">
              <span className="text-[15px] font-medium">Full-time or contract</span>
              <span className="text-[13px] text-muted-foreground">iOS · Android · backend</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROOF STRIP ──────────────────────────────────────── */}
      <section aria-label="At a glance" className="border-y border-border py-10">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-heading text-[40px] leading-none tracking-[-0.02em] sm:text-[48px]">
                {s.value}
              </dd>
              <dd className="text-[15px] text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-muted-foreground">
          <span className="text-body">Shipped with</span>
          {workedWith.map((w, i) => (
            <span key={w} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-input" />}
              <span className={i < 3 ? "font-medium text-foreground" : ""}>{w}</span>
            </span>
          ))}
        </p>
      </section>

      {/* ── SELECTED WORK ────────────────────────────────────── */}
      <section id="work" aria-labelledby="work-h" className="scroll-mt-24 pt-28 sm:pt-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected work" title="Apps in people's pockets." id="work-h" />
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground"
          >
            All work
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 flex flex-col gap-8">
          {featuredWork.map((w, i) => (
            <AnimatedSection key={w.id}>
              <article className="grid overflow-hidden rounded-[28px] border border-border bg-card md:grid-cols-2">
                <div
                  className={cn(
                    "flex items-end justify-center bg-subtle px-10 pt-12 md:min-h-[520px]",
                    i % 2 === 1 && "md:order-2"
                  )}
                >
                  {w.image ? (
                    <PhoneFrame
                      src={w.image}
                      alt={w.imageAlt}
                      className="-mb-16 max-w-[250px] md:-mb-24 md:max-w-[270px]"
                      sizes="270px"
                    />
                  ) : (
                    w.logo && (
                      <div className="flex h-full w-full items-center justify-center pb-12">
                        <Image
                          src={w.logo}
                          alt={w.imageAlt}
                          width={176}
                          height={176}
                          className="h-36 w-36 rounded-[36px] shadow-[0_30px_60px_-20px_rgba(28,25,23,0.35)] md:h-44 md:w-44 md:rounded-[42px]"
                        />
                      </div>
                    )
                  )}
                </div>
                <div className="flex flex-col justify-center gap-5 p-8 pt-24 sm:p-12 md:pt-12">
                  <Eyebrow>{w.status}</Eyebrow>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading text-[36px] leading-tight tracking-[-0.02em] sm:text-[44px]">
                      {w.name}
                    </h3>
                    <span className="text-[17px] text-muted-foreground">{w.tagline}</span>
                  </div>
                  <p className="text-[17px] leading-relaxed text-body">{w.summary}</p>
                  <p className="border-l-2 border-foreground pl-4 font-heading text-[22px] italic leading-snug">
                    {w.result}
                  </p>
                  <p className="text-[14px] text-muted-foreground">{w.stack.join("  ·  ")}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href={w.href} className={btnPrimary}>
                      Read the case study
                    </Link>
                    {w.links?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[15px] font-medium underline-offset-4 hover:underline"
                      >
                        {l.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── WHAT I DO ────────────────────────────────────────── */}
      <section aria-labelledby="do-h" className="pt-28 sm:pt-36">
        <SectionHeading eyebrow="What I do" title="One engineer for the whole app." id="do-h" />
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
          {services.map((s, i) => (
            <div key={s.title} className="flex flex-col gap-3 border-t border-foreground pt-6">
              <span className="font-heading text-[15px] italic text-muted-foreground">
                0{i + 1}
              </span>
              <h3 className="font-heading text-[26px] leading-tight tracking-[-0.01em]">{s.title}</h3>
              <p className="text-[16px] leading-relaxed text-body">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────── */}
      <section aria-labelledby="exp-h" className="pt-28 sm:pt-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <SectionHeading eyebrow="Experience" title="Remote since 2020, on three continents." id="exp-h" />
            <p className="text-[17px] leading-relaxed text-body">
              Long engagements, not one-off gigs: three and a half years at Crunch Africa (rejoined part-time in 2024), a year
              placed with Hyperhire in South Korea, and my own studio,{" "}
              <a
                href={siteConfig.company.url}
                target="_blank"
                rel="noopener"
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.company.name}
              </a>
              .
            </p>
            <Link
              href="/experience"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium"
            >
              Full experience
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <ol className="flex flex-col">
            {timeline.map((job) => (
              <li key={job.id} className="border-b border-border first:border-t">
                <Link
                  href={`/experience/${job.id}`}
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6"
                >
                  <span className="font-heading text-[22px] leading-snug transition-colors group-hover:text-accent">
                    {job.position}
                  </span>
                  <span className="text-[14px] tabular-nums text-muted-foreground">
                    {year(job.startDate)} — {year(job.endDate)}
                  </span>
                  <span className="text-[15px] text-body">
                    {job.company} · {job.location}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── COMMUNITY ────────────────────────────────────────── */}
      <div className="pt-28 sm:pt-32">
        <CommunityStrip />
      </div>

      {/* ── CONTACT ──────────────────────────────────────────── */}
      <div className="pt-20 sm:pt-24">
        <HireCta />
      </div>
    </>
  );
}
