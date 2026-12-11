"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Monogram } from "./monogram";
import { getLenis } from "./smooth-scroll";
import { NAV } from "@/lib/site";
import { asset, prefersReducedMotion } from "@/lib/utils";

/**
 * Navigacija + uvodna animacija:
 * monogram se iscrtava potez po potez u sredini ekrana, zatim se smanji i „sleti“
 * na mjesto loga u navigaciji. Sadržaj heroja ulazi paralelno s letom.
 * Ništa od toga ne blokira klik (pointer-events: none na uvodu, „Kontakt“ je vidljiv odmah).
 */
export function SiteNav({ home = true }: { home?: boolean }) {
  const introRef = useRef<HTMLDivElement>(null);
  const introMarkRef = useRef<HTMLDivElement>(null);
  const navMarkRef = useRef<HTMLSpanElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const restoreFocus = useRef(true);

  // Uvodna animacija (samo na naslovnici i bez prefers-reduced-motion)
  useEffect(() => {
    const intro = introRef.current;
    const mark = introMarkRef.current;
    const target = navMarkRef.current;
    if (!home || !intro || !mark || !target) return;

    const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]");
    const heroBg = document.querySelector<HTMLElement>("[data-hero-bg]");

    if (prefersReducedMotion()) {
      gsap.set([target, ...heroItems], { opacity: 1, clearProps: "transform" });
      intro.style.display = "none";
      return;
    }

    const paths = mark.querySelectorAll("path");
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
    if (heroBg) tl.fromTo(heroBg, { scale: 1.08 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0);
    tl.to(paths[0], { strokeDashoffset: 0, duration: 0.5 }, 0.1)
      .to(paths[1], { strokeDashoffset: 0, duration: 0.55 }, ">-0.12")
      .to(paths[2], { strokeDashoffset: 0, duration: 0.22 }, ">-0.06")
      .to(paths[3], { strokeDashoffset: 0, duration: 0.3 }, ">-0.02")
      .add(() => {
        const from = mark.getBoundingClientRect();
        const to = target.getBoundingClientRect();
        gsap.to(mark, {
          x: to.left - from.left,
          y: to.top - from.top,
          scale: to.width / from.width,
          transformOrigin: "0 0",
          duration: 0.85,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(target, { opacity: 1 });
            intro.style.display = "none";
          },
        });
      }, "+=0.12")
      .fromTo(
        heroItems,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09 },
        "-=0.05",
      );

    return () => {
      tl.kill();
    };
  }, [home]);

  // Stanje navigacije nakon skrolanja
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobilni izbornik: zaključaj skrol, Esc zatvara, fokus se vraća na gumb
  useEffect(() => {
    if (!menuOpen) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.classList.add("has-dialog");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    restoreFocus.current = true;
    requestAnimationFrame(() => document.querySelector<HTMLElement>("#mobilni-izbornik a")?.focus());
    const btn = menuBtnRef.current;
    return () => {
      lenis?.start();
      document.documentElement.classList.remove("has-dialog");
      window.removeEventListener("keydown", onKey);
      if (restoreFocus.current) btn?.focus();
    };
  }, [menuOpen]);

  const prefix = home ? "" : asset("/");
  const homeHref = home ? "#top" : asset("/");

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    restoreFocus.current = false;
    setMenuOpen(false);
    if (!home) return;
    e.preventDefault();
    requestAnimationFrame(() => {
      const t = document.querySelector<HTMLElement>(href);
      if (!t) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(t);
      else t.scrollIntoView();
      t.setAttribute("tabindex", "-1");
      t.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav__inner">
          <a href={homeHref} className="nav__brand" aria-label="TRI EL INFLUENCE, početak stranice">
            <span ref={navMarkRef} className={`nav__mark ${home ? "nav__mark--intro" : ""}`}>
              <Monogram />
            </span>
            <span className="nav__word" aria-hidden="true">
              TRI EL INFLUENCE
            </span>
          </a>
          <nav aria-label="Glavna navigacija" className="nav__links">
            <ul>
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={prefix + l.href} className="nav__link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={prefix + "#kontakt"} className="btn btn--sm nav__cta">
            Kontakt
          </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="nav__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobilni-izbornik"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? "Zatvori izbornik" : "Otvori izbornik"}</span>
            <span className="nav__burger" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div id="mobilni-izbornik" className={`menu ${menuOpen ? "is-open" : ""}`} hidden={!menuOpen}>
        <nav aria-label="Izbornik">
          <ul>
            {[...NAV, { href: "#kontakt", label: "Kontakt" }].map((l) => (
              <li key={l.href}>
                <a href={prefix + l.href} className="menu__link" onClick={(e) => goTo(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {home && (
        <div ref={introRef} className="intro" aria-hidden="true">
          <div ref={introMarkRef} className="intro__mark">
            <Monogram drawable />
          </div>
        </div>
      )}
    </>
  );
}
