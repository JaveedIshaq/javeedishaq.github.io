import Link from "next/link";

import { Logo } from "@/components/site/site-header";
import { routesConfig } from "@/config/routes";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const socials = [
    { name: "GitHub", href: siteConfig.links.github },
    { name: "LinkedIn", href: siteConfig.links.linkedin },
    { name: "Stack Overflow", href: siteConfig.links.stackoverflow },
    { name: "dev.to", href: siteConfig.links.devto },
    { name: "X", href: siteConfig.links.twitter },
  ];

  const linkCls =
    "py-1 text-[15px] text-body transition-colors duration-200 hover:text-foreground";

  return (
    <footer className="mt-32 border-t border-border">
      <div className="mx-auto flex max-w-page flex-wrap justify-between gap-12 px-6 py-16">
        <div className="flex max-w-xs flex-col gap-3">
          <Logo />
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Senior Flutter engineer in Sahiwal, Pakistan. Working remotely with
            teams worldwide since 2020.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-[15px] text-foreground underline underline-offset-4"
          >
            {siteConfig.email}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-16">
          <div className="flex flex-col gap-1.5">
            <span className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
              Site
            </span>
            {routesConfig.footerNav.map((item) => (
              <Link key={item.href} href={item.href} className={linkCls}>
                {item.title}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
              Elsewhere
            </span>
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className={linkCls}>
                {s.name}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-page flex-wrap justify-between gap-3 px-6 py-6 text-[13px] text-muted-foreground">
          <span>
            © {new Date().getFullYear()} {siteConfig.authorName}
          </span>
          <span>
            Founder of{" "}
            <a
              href={siteConfig.company.url}
              target="_blank"
              rel="noopener"
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              {siteConfig.company.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
