"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ImageName } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/utils";
import { Picture } from "../picture";
import { useLightbox } from "../lightbox";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  before: ImageName;
  after: ImageName;
  name: string;
  size?: "lg" | "sm";
};

/**
 * Okvir mobitela sa stvarnim snimkama analitike i ručkom za povlačenje.
 * Lijevo od ručke je „prije“, desno „poslije“. Radi mišem, dodirom (vodoravno povlačenje,
 * okomito i dalje skrola stranicu) i tipkovnicom (strelice, Home/End).
 */
export function PhoneCompare({ before, after, name, size = "lg" }: Props) {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // čim korisnik sam pomakne ručku, nagovještaj se više ne miješa
  const touched = useRef(false);
  const { open } = useLightbox();

  const setFromX = useCallback((clientX: number) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  // jednokratni nagovještaj da se ručka može pomicati
  useEffect(() => {
    const el = frameRef.current;
    if (!el || prefersReducedMotion()) return;
    const state = { p: 50 };
    const tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        if (!touched.current) setPos(state.p);
      },
    });
    tl.to(state, { p: 30, duration: 0.6, ease: "power2.inOut" })
      .to(state, { p: 68, duration: 0.8, ease: "power2.inOut" })
      .to(state, { p: 50, duration: 0.6, ease: "power2.inOut" });
    const st = ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: () => tl.play() });
    return () => {
      st.kill();
      tl.kill();
    };
  }, []);

  const shots = [
    { name: before, alt: `${name}: snimka analitike prije` },
    { name: after, alt: `${name}: snimka analitike poslije` },
  ];

  return (
    <figure className={`phone phone--${size}`}>
      <div
        ref={frameRef}
        className="phone__frame"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest(".phone__open")) return;
          dragging.current = true;
          touched.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          setFromX(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && setFromX(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <div className="phone__screen">
          <Picture name={after} alt={shots[1].alt} sizes="(min-width: 900px) 20rem, 72vw" className="phone__shot" draggable={false} />
          <div className="phone__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Picture name={before} alt={shots[0].alt} sizes="(min-width: 900px) 20rem, 72vw" className="phone__shot" draggable={false} />
          </div>
          <span className="phone__tag phone__tag--before" style={{ opacity: pos > 18 ? 1 : 0 }} aria-hidden="true">
            Prije
          </span>
          <span className="phone__tag phone__tag--after" style={{ opacity: pos < 82 ? 1 : 0 }} aria-hidden="true">
            Poslije
          </span>
          <div className="phone__divider" style={{ left: `${pos}%` }}>
            <span
              className="phone__handle"
              role="slider"
              tabIndex={0}
              aria-label={`${name}: usporedba snimki prije i poslije`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              aria-valuetext={`${Math.round(pos)} % snimke „prije“ vidljivo`}
              onKeyDown={(e) => {
                touched.current = true;
                const k = e.key;
                if (k === "ArrowLeft" || k === "ArrowDown") setPos((p) => Math.max(0, p - 5));
                else if (k === "ArrowRight" || k === "ArrowUp") setPos((p) => Math.min(100, p + 5));
                else if (k === "Home") setPos(0);
                else if (k === "End") setPos(100);
                else return;
                e.preventDefault();
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      <figcaption className="phone__caption">
        <span>Povucite ručku za usporedbu</span>
        <button type="button" className="link-quiet phone__open" onClick={() => open(shots, 0)}>
          Otvori snimke
        </button>
      </figcaption>
    </figure>
  );
}
