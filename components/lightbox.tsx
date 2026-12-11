"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ImageName } from "@/lib/utils";
import { Picture } from "./picture";
import { getLenis } from "./smooth-scroll";

type Item = { name: ImageName; alt: string };
type Ctx = { open: (items: readonly Item[], index?: number) => void };

const LightboxContext = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxContext);

/** Prikaz preko cijelog ekrana (fotografije galerije i snimke analitike). Nativni <dialog>. */
export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<readonly Item[]>([]);
  const [index, setIndex] = useState(0);

  const open = useCallback((list: readonly Item[], i = 0) => {
    setItems(list);
    setIndex(i);
    const d = ref.current;
    if (d && !d.open) {
      d.showModal();
      getLenis()?.stop();
      document.documentElement.classList.add("has-dialog");
    }
  }, []);

  const close = useCallback(() => ref.current?.close(), []);
  const step = useCallback(
    (dir: number) => setIndex((i) => (items.length ? (i + dir + items.length) % items.length : 0)),
    [items.length],
  );

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      getLenis()?.start();
      document.documentElement.classList.remove("has-dialog");
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const item = items[index];
  const many = items.length > 1;

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={ref}
        className="lightbox"
        aria-label={item ? item.alt : "Prikaz preko cijelog ekrana"}
        onClick={(e) => {
          // klik na pozadinu (izvan slike i gumba) zatvara
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop) close();
        }}
      >
        <div className="lightbox__stage" data-backdrop="1">
          {item && (
            <Picture
              key={item.name}
              name={item.name}
              alt={item.alt}
              sizes="100vw"
              className="lightbox__picture"
              imgClassName="lightbox__img"
              priority
            />
          )}
        </div>
        <div className="lightbox__bar">
          {many && (
            <p className="lightbox__count" aria-live="polite">
              {index + 1} / {items.length}
            </p>
          )}
          {many && (
            <button type="button" className="lightbox__btn" onClick={() => step(-1)}>
              Prethodna
            </button>
          )}
          {many && (
            <button type="button" className="lightbox__btn" onClick={() => step(1)}>
              Sljedeća
            </button>
          )}
          <button type="button" className="lightbox__btn" onClick={close} autoFocus>
            Zatvori
          </button>
        </div>
      </dialog>
    </LightboxContext.Provider>
  );
}
