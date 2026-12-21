import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(s));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const EASE = "expo.out";

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) driven by GSAP's ticker                       */
/* ------------------------------------------------------------------ */
let lenis: Lenis | null = null;
if (!reduceMotion) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) lenis.scrollTo(target as any, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else if (typeof target === "number") window.scrollTo({ top: target });
  else (typeof target === "string" ? $(target) : target)?.scrollIntoView();
}

/* ------------------------------------------------------------------ */
/* Small utilities that work with or without motion                    */
/* ------------------------------------------------------------------ */
function initUtilities() {
  // Same-page anchors scroll with Lenis; other internal pages get the curtain transition
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || a.hasAttribute("download") || /\.[a-z0-9]+$/i.test(url.pathname)) return;

    if (url.pathname === location.pathname) {
      const target = !url.hash || url.hash === "#top" ? 0 : $(url.hash);
      if (target === null) return;
      e.preventDefault();
      closeMenu();
      scrollToTarget(target as any);
      return;
    }
    e.preventDefault();
    closeMenu();
    leaveTo(url.href);
  });

  // Coming back via the back button restores a frozen page: make sure the curtain is gone
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) gsap.set(".curtain", { yPercent: 100 });
  });

  // Local time in Pakistan
  const clock = $("[data-clock]");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick();
    setInterval(tick, 20_000);
  }

  // Copy email
  $$<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy!);
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = "Copy"), 1800);
      } catch {
        /* clipboard blocked: the mailto link still works */
      }
    });
  });
}

/* ------------------------------------------------------------------ */
/* Fullscreen menu (mobile)                                            */
/* ------------------------------------------------------------------ */
let menuTl: gsap.core.Timeline | null = null;
let menuOpen = false;

function buildMenu() {
  const menu = $("#menu")!;
  menuTl = gsap
    .timeline({ paused: true, defaults: { ease: "expo.inOut" } })
    .set(menu, { visibility: "visible" })
    .to(".menu__bg", { clipPath: "circle(150% at calc(100% - 3rem) 2.75rem)", duration: 1 })
    .from(".menu__word", { yPercent: 110, duration: 0.9, stagger: 0.06, ease: EASE }, 0.35)
    .from(".menu__no, .menu__foot", { autoAlpha: 0, y: 12, duration: 0.6, stagger: 0.04, ease: "power2.out" }, 0.6);
}

function toggleMenu(force?: boolean) {
  const next = force ?? !menuOpen;
  if (next === menuOpen || !menuTl) return;
  menuOpen = next;
  const btn = $(".nav__menu")!;
  btn.setAttribute("aria-expanded", String(next));
  $(".nav__menu-text")!.textContent = next ? "Close" : "Menu";
  $("#menu")!.setAttribute("aria-hidden", String(!next));
  document.documentElement.classList.toggle("menu-open", next);
  if (next) {
    lenis?.stop();
    menuTl.timeScale(1).play();
  } else {
    lenis?.start();
    menuTl.timeScale(1.6).reverse();
  }
}
function closeMenu() {
  toggleMenu(false);
}

/* ------------------------------------------------------------------ */
/* Preloader → hero intro                                              */
/* ------------------------------------------------------------------ */
function leaveTo(href: string) {
  if (reduceMotion) {
    location.href = href;
    return;
  }
  try {
    sessionStorage.setItem("pt", "1");
  } catch {}
  lenis?.stop();
  gsap
    .timeline({ onComplete: () => (location.href = href) })
    .fromTo(".curtain", { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: "expo.inOut" })
    .from(".curtain__mark", { autoAlpha: 0, y: 20, duration: 0.4, ease: "power2.out" }, 0.45);
}

/** Lift the curtain left down by the previous page. */
function curtainIn(): Promise<void> {
  if (!document.documentElement.classList.contains("pt-in")) return Promise.resolve();
  return new Promise((resolve) => {
    gsap
      .timeline({ onComplete: () => document.documentElement.classList.remove("pt-in") })
      .set(".curtain", { yPercent: 0 })
      .to(".curtain__mark", { autoAlpha: 0, y: -20, duration: 0.35, ease: "power2.in" })
      .add(() => resolve(), "+=0.05")
      .to(".curtain", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.05")
      .set(".curtain", { yPercent: 100 });
  });
}

function runLoader(): Promise<void> {
  const loader = $(".loader");
  const seen = document.documentElement.classList.contains("seen");
  try {
    sessionStorage.setItem("seen", "1");
  } catch {}
  if (!loader || seen) {
    loader?.remove();
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    lenis?.stop();
    const num = $(".loader__num")!;
    const counter = { v: 0 };
    gsap
      .timeline({
        onComplete: () => {
          $(".loader")?.remove();
          lenis?.start();
        },
      })
      .to(counter, {
        v: 100,
        duration: 1.8,
        ease: "power3.inOut",
        onUpdate: () => (num.textContent = String(Math.round(counter.v))),
      })
      .to(".loader__bar span", { scaleX: 1, duration: 1.8, ease: "power3.inOut" }, 0)
      .to(".loader__inner", { yPercent: -30, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, "+=0.1")
      .add(() => resolve(), "-=0.1")
      .to(".loader", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "-=0.25");
  });
}

function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: EASE } });

  $$("[data-hero-chars]").forEach((el, i) => {
    gsap.set(el, { visibility: "visible" });
    const split = SplitText.create(el, { type: "chars" });
    tl.from(split.chars, { yPercent: 115, rotate: 6, duration: 1.4, stagger: 0.045 }, 0.15 + i * 0.12);
  });

  if ($(".hero__portrait")) {
    tl.to(".hero__portrait", { clipPath: "inset(0 0% 0 0% round 999px)", duration: 1.5, ease: "expo.inOut" }, 0.45).from(
      ".hero__portrait img",
      { scale: 1.6, duration: 1.8 },
      0.45,
    );
  }
  if ($("[data-stage]")) {
    tl.fromTo(
      "[data-stage]",
      { clipPath: "inset(30% 8% 0% 8% round 32px)", y: 80 },
      { clipPath: "inset(0% 0% 0% 0% round 32px)", y: 0, duration: 1.8, ease: "expo.inOut" },
      0.35,
    );
  }
  tl.fromTo(
      "[data-hero-fade]",
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08 },
      0.8,
    )
    .from(".nav__inner > *", { autoAlpha: 0, y: -16, duration: 1, stagger: 0.08 }, 0.9);

  return tl;
}

/* ------------------------------------------------------------------ */
/* Scroll-driven effects                                               */
/* ------------------------------------------------------------------ */
function initScrollEffects() {
  // Hero drifts away as you scroll past it
  if ($(".hero")) {
    gsap.to(".hero__title", {
      yPercent: -18,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
    gsap.to(".hero__glow", {
      scale: 1.6,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }

  // Project page: architecture diagram draws itself node by node
  $$("[data-flow]").forEach((flow) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: flow, start: "top 75%", once: true } });
    flow.querySelectorAll(":scope > li").forEach((li) => {
      if (li.classList.contains("flow__link")) {
        tl.from(li.querySelector(".flow__line"), { scale: 0, duration: 0.5, ease: "power2.inOut" }, "-=0.2");
      } else {
        tl.from(li, { autoAlpha: 0, y: 30, scale: 0.96, duration: 0.8, ease: EASE }, "-=0.15");
      }
    });
  });

  // Headings: masked line reveal
  $$("[data-split]").forEach((el) => {
    gsap.set(el, { visibility: "visible" });
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.3,
          stagger: 0.1,
          ease: EASE,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }),
    });
  });

  // Generic fade-up, batched so siblings stagger together
  gsap.set("[data-reveal]", { autoAlpha: 0, y: 40 });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: EASE }),
  });

  // Statement: words light up as you read
  $$("[data-scrub-words]").forEach((el) => {
    const split = SplitText.create(el, { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
      },
    );
  });

  // Number counters
  $$("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count!);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const obj = { v: 0 };
    el.textContent = (0).toFixed(decimals);
    gsap.to(obj, {
      v: end,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => (el.textContent = obj.v.toFixed(decimals)),
    });
  });

  // Image clip reveal + inner parallax
  $$("[data-clip-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(18% 12% 18% 12% round 24px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 24px)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: true },
      },
    );
  });
  $$("[data-parallax]").forEach((el) => {
    const amount = parseFloat(el.dataset.parallax || "-10");
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  initMarquee();
  initCards();
  initSkills();
  initExperience();
  initContact();
}

/* Marquee: endless loop whose speed and direction follow scroll velocity */
function initMarquee() {
  const track = $("[data-marquee]");
  if (!track) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
  loop.totalTime(loop.duration() * 100); // headroom so reverse playback never hits 0
  let dir = 1;
  ScrollTrigger.create({
    trigger: track,
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      const v = self.getVelocity();
      if (Math.abs(v) < 5) return;
      dir = v > 0 ? 1 : -1;
      gsap
        .timeline()
        .to(loop, { timeScale: dir * Math.min(6, 1 + Math.abs(v) / 300), duration: 0.2, overwrite: true })
        .to(loop, { timeScale: dir, duration: 1.2, ease: "power2.out" });
    },
  });
}

/* Featured work: each card recedes as the next one stacks over it */
function initCards() {
  const mm = gsap.matchMedia();
  mm.add("(min-width: 960px) and (min-height: 701px)", () => {
    const cards = $$("[data-card]");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card.querySelector(".card__inner"), {
        scale: 0.9 + i * 0.02,
        filter: "brightness(0.45)",
        ease: "none",
        scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=120", scrub: true },
      });
    });
  });

  // "Earlier apps" list: floating logo that follows the cursor
  const float = $(".more__float");
  if (!float || !finePointer) return;
  const img = float.querySelector("img")!;
  const xTo = gsap.quickTo(float, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(float, "y", { duration: 0.6, ease: "power3" });
  const rotTo = gsap.quickTo(float, "rotation", { duration: 0.8, ease: "power3" });
  let lastX = 0;

  window.addEventListener("mousemove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    rotTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
    lastX = e.clientX;
  });
  $$(".more__row").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      img.src = row.dataset.hoverImg!;
      gsap.to(float, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    });
    row.addEventListener("mouseleave", () => {
      gsap.to(float, { opacity: 0, scale: 0.6, duration: 0.4, ease: "power3.out", overwrite: "auto" });
    });
  });
}

/* Skills: pinned horizontal scroll on desktop */
function initSkills() {
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    const section = $("[data-hscroll]");
    const track = $("[data-hscroll-track]");
    if (!section || !track) return;
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    gsap.from(".skill-card", {
      yPercent: 30,
      rotate: 3,
      autoAlpha: 0,
      stagger: 0.08,
      duration: 1.2,
      ease: EASE,
      scrollTrigger: { trigger: section, start: "top 70%", once: true },
    });
  });
}

/* Experience: rail fills as you scroll, dots light up */
function initExperience() {
  const list = $("[data-xp]");
  if (!list) return;
  gsap.to(".xp__progress", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: true },
  });
  $$("[data-xp-item]").forEach((item) => {
    ScrollTrigger.create({
      trigger: item,
      start: "top 60%",
      onEnter: () => item.classList.add("is-active"),
      onLeaveBack: () => item.classList.remove("is-active"),
    });
    gsap.from(item.children, {
      autoAlpha: 0,
      y: 30,
      stagger: 0.06,
      duration: 1,
      ease: EASE,
      scrollTrigger: { trigger: item, start: "top 85%", once: true },
    });
  });
}

/* Contact: giant headline slides in from opposite sides */
function initContact() {
  const lines = $$(".contact__line > span");
  lines.forEach((span, i) => {
    gsap.fromTo(
      span,
      { xPercent: i % 2 ? 30 : -30 },
      {
        xPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: ".contact", start: "top bottom", end: "top 20%", scrub: true },
      },
    );
  });
}

/* ------------------------------------------------------------------ */
/* Pointer: custom cursor, magnetic buttons, hero glow                 */
/* ------------------------------------------------------------------ */
function initPointer() {
  if (!finePointer) return;
  const root = $(".cursor")!;
  const dot = $(".cursor__dot")!;
  const ring = $(".cursor__ring")!;
  const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
  const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
  const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
  const ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });

  let shown = false;
  window.addEventListener("mousemove", (e) => {
    if (!shown) {
      gsap.to([dot, ring], { opacity: 1, duration: 0.4 });
      shown = true;
    }
    dx(e.clientX);
    dy(e.clientY);
    rx(e.clientX);
    ry(e.clientY);
  });
  document.addEventListener("mouseleave", () => {
    gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    shown = false;
  });
  document.addEventListener("mouseover", (e) => {
    const t = e.target as HTMLElement;
    const view = t.closest('[data-cursor="view"]');
    const link = t.closest("a, button, [data-cursor='link']");
    root.classList.toggle("cursor--view", !!view);
    root.classList.toggle("cursor--link", !view && !!link);
  });

  // Magnetic elements
  $$("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || "") || 0.3;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.4)" });
    });
  });

  // Hero glow trails the pointer
  const glow = $(".hero__glow");
  const hero = $(".hero");
  if (glow && hero) {
    const gx = gsap.quickTo(glow, "x", { duration: 2, ease: "power2" });
    const gy = gsap.quickTo(glow, "y", { duration: 2, ease: "power2" });
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      gx((e.clientX - r.width / 2) * 0.35);
      gy((e.clientY - r.height / 2) * 0.35);
    });
  }
}

/* Nav hides on scroll down, returns on scroll up */
function initNav() {
  const nav = $(".nav")!;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      if (menuOpen) return;
      nav.classList.toggle("nav--hidden", self.direction === 1 && self.scroll() > 200);
    },
  });
  $(".nav__menu")!.addEventListener("click", () => toggleMenu());
  window.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */
async function boot() {
  initUtilities();
  buildMenu();

  if (reduceMotion) {
    $(".loader")?.remove();
    document.documentElement.classList.remove("pt-in");
    initNav();
    return;
  }

  await document.fonts.ready;
  initPointer();
  initNav();
  await curtainIn();
  await runLoader();
  heroIntro();
  initScrollEffects();
  ScrollTrigger.refresh();

  // Arrived with a hash (e.g. /#work from a project page): jump there once layout is final
  if (location.hash && $(location.hash)) {
    lenis?.scrollTo(location.hash, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }
}

boot();
