"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ImageName } from "@/lib/utils";
import { formatHr, prefersReducedMotion } from "@/lib/utils";
import { useLightbox } from "../lightbox";

gsap.registerPlugin(ScrollTrigger);

type Props = { id: string; name: string; value: number; label: string; shot: ImageName };

/** Jedna velika brojka na svom ekranu; odbrojava se kad uđe u kadar (jednom). */
export function BigNumber({ id, name, value, label, shot }: Props) {
  const numRef = useRef<HTMLSpanElement>(null);
  const { open } = useLightbox();

  useEffect(() => {
    const el = numRef.current;
    if (!el || prefersReducedMotion()) return;
    // već u kadru (npr. povratak na sidro) → ostavi konačnu brojku
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    const state = { v: 0 };
    el.textContent = "0";
    const tween = gsap.to(state, {
      v: value,
      duration: 2.2,
      ease: "power3.out",
      paused: true,
      onUpdate: () => {
        el.textContent = formatHr(state.v);
      },
    });
    const st = ScrollTrigger.create({ trigger: el, start: "top 78%", once: true, onEnter: () => tween.play() });
    return () => {
      st.kill();
      tween.kill();
      el.textContent = formatHr(value);
    };
  }, [value]);

  const final = formatHr(value);

  return (
    <article id={`rezultat-${id}`} className="big" aria-labelledby={`big-${id}`}>
      <p className="big__number">
        <span className="sr-only">{final}</span>
        {/* nevidljiva konačna brojka drži širinu dok se odbrojava */}
        <span className="big__sizer" aria-hidden="true">
          {final}
        </span>
        <span ref={numRef} className="big__count" aria-hidden="true">
          {final}
        </span>
      </p>
      <h3 id={`big-${id}`} className="big__name">
        {name}
      </h3>
      <p className="big__label">{label}</p>
      <button type="button" className="link-quiet big__shot" onClick={() => open([{ name: shot, alt: `${name}: snimka analitike, ${final} ${label}` }])}>
        Pogledajte snimku analitike
      </button>
    </article>
  );
}
