"use client";

import { useState } from "react";
import { CLIENTS, type Client } from "@/lib/site";
import { formatHr } from "@/lib/utils";
import { Sparkline } from "./sparkline";

/**
 * Popis klijenata u velikom tankom verzalu.
 * Hover (miš) ili dodir/klik (mobitel, tipkovnica): ime zasvijetli magentom,
 * a uz klijente s brojkom pojavi se rezultat i mali graf. Ostali samo zasvijetle.
 */
export function Clients() {
  const [open, setOpen] = useState<string | null>(null);
  const [lit, setLit] = useState<string | null>(null);

  return (
    <section id="klijenti" className="section clients" aria-labelledby="klijenti-naslov">
      <div className="wrap">
        <h2 id="klijenti-naslov" className="section-title">
          Klijenti i suradnje
        </h2>
        <ul className="clients__list">
          {CLIENTS.map((c, i) => (
            <Row
              key={c.name}
              client={c}
              id={`klijent-${i}`}
              open={open === c.name}
              lit={lit === c.name}
              onToggle={() => setOpen((o) => (o === c.name ? null : c.name))}
              onTap={() => {
                setLit(c.name);
                window.setTimeout(() => setLit((l) => (l === c.name ? null : l)), 1200);
              }}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Row({
  client,
  id,
  open,
  lit,
  onToggle,
  onTap,
}: {
  client: Client;
  id: string;
  open: boolean;
  lit: boolean;
  onToggle: () => void;
  onTap: () => void;
}) {
  const r = client.result;
  if (!r) {
    return (
      <li className={`client ${lit ? "is-lit" : ""}`} onPointerDown={onTap}>
        <span className="client__name">{client.name}</span>
      </li>
    );
  }

  return (
    <li className={`client client--has-result ${open ? "is-open" : ""}`}>
      <button type="button" className="client__btn" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span className="client__name">{client.name}</span>
        <span className="client__hint" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      <div id={id} className="client__detail">
        <div className="client__detail-inner">
          {r.kind === "compare" ? (
            <>
              <Sparkline before={r.series.before} after={r.series.after} className="spark" />
              <p className="client__result">
                <span className="client__mult num">{r.multiplier}</span>
                <span className="client__desc">
                  s <span className="num">{formatHr(r.before)}</span> na{" "}
                  <span className="num">{formatHr(r.after)}</span> {r.unit}
                </span>
              </p>
            </>
          ) : (
            <>
              <Sparkline after={r.series} className="spark" />
              <p className="client__result">
                <span className="client__desc">
                  <span className="num num--lg">{formatHr(r.value)}</span> {r.label}
                </span>
              </p>
            </>
          )}
          {client.anchor && (
            <a href={client.anchor} className="link-quiet client__more" tabIndex={open ? 0 : -1}>
              Detaljnije u rezultatima
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
