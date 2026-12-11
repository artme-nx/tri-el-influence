"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY } from "@/lib/site";
import { IMAGES } from "@/lib/utils";
import { Picture } from "./picture";
import { useLightbox } from "./lightbox";

gsap.registerPlugin(ScrollTrigger);

/**
 * Vodoravna galerija: sekcija se zaključa (pin), fotografije klize ustranu dok se skrola,
 * svaka s laganim parallaxom vlastitom brzinom. Klik otvara preko cijelog ekrana.
 * Bez JS-a ili uz prefers-reduced-motion: obična vodoravna traka koja se povlači prstom.
 */
export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { open } = useLightbox();

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      viewport.classList.add("is-pinned");
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const move = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      track.querySelectorAll<HTMLElement>("[data-speed]").forEach((pic) => {
        const s = Number(pic.dataset.speed) * 36;
        gsap.fromTo(
          pic,
          { xPercent: s },
          {
            xPercent: -s,
            ease: "none",
            scrollTrigger: { trigger: pic.parentElement, containerAnimation: move, start: "left right", end: "right left", scrub: true },
          },
        );
      });
      return () => viewport.classList.remove("is-pinned");
    });
    return () => mm.revert();
  }, []);

  const items = GALLERY.map((g) => ({ name: g.img, alt: g.alt }));

  return (
    <section ref={sectionRef} id="galerija" className="gallery" aria-labelledby="galerija-naslov">
      <div ref={viewportRef} className="gallery__viewport">
        <div ref={trackRef} className="gallery__track">
          <div className="gallery__intro">
            <h2 id="galerija-naslov" className="section-title">
              Galerija
            </h2>
            <p className="gallery__hint">Odaberite fotografiju za prikaz preko cijelog ekrana.</p>
          </div>
          {GALLERY.map((g, i) => {
            const { w, h } = IMAGES[g.img];
            return (
              // TODO[klijent]: tko je na fotografiji — potpisi namjerno bez imena
              <button
                key={g.img}
                type="button"
                className="gallery__item"
                style={
                  {
                    "--h": g.height,
                    "--offset": g.offset,
                    aspectRatio: `${w} / ${h}`,
                  } as React.CSSProperties
                }
                onClick={() => open(items, i)}
                aria-label={`Otvori fotografiju ${i + 1} od ${GALLERY.length} preko cijelog ekrana: ${g.alt}`}
              >
                <span className="gallery__clip">
                  <span className="gallery__parallax" data-speed={g.speed}>
                    <Picture
                      name={g.img}
                      alt={g.alt}
                      sizes={w > h ? "(min-width: 900px) 60vw, 120vw" : "(min-width: 900px) 32vw, 70vw"}
                      className="gallery__picture"
                      imgClassName="gallery__img"
                      draggable={false}
                    />
                  </span>
                </span>
              </button>
            );
          })}
          <div className="gallery__end" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
