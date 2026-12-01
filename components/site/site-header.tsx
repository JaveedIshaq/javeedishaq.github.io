"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { routesConfig } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-baseline gap-2 text-foreground"
      aria-label={`${siteConfig.authorName}, home`}
    >
      <span className="font-heading text-[22px] font-medium tracking-[-0.01em]">
        {siteConfig.authorName}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-5"
      >
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {routesConfig.mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-[15px] transition-colors duration-200 hover:text-foreground",
                isActive(item.href)
                  ? "bg-subtle text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {item.title}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={siteConfig.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-4 py-2 text-[15px] text-foreground underline-offset-4 transition-colors hover:underline"
          >
            Resume
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-primary px-5 py-2.5 text-[15px] font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-85"
          >
            Hire me
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background px-6 pb-6 pt-2 md:hidden"
        >
          <div className="flex flex-col">
            {routesConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "border-b border-border py-4 font-heading text-2xl",
                  isActive(item.href) ? "text-foreground" : "text-body"
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-input px-4 py-3 text-center text-[15px]"
            >
              Resume
            </a>
            <Link
              href="/contact"
              className="rounded-full bg-primary px-4 py-3 text-center text-[15px] font-medium text-primary-foreground"
            >
              Hire me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
