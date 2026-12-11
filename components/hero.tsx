import { Picture } from "./picture";
import { MARQUEE } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-naslov">
      <div className="hero__media" aria-hidden="true">
        <div className="hero__bg" data-hero-bg>
          <Picture
            name="hero"
            alt=""
            sizes="100vw"
            priority
            className="hero__picture"
            imgClassName="hero__img"
          />
        </div>
        <div className="hero__shade" />
      </div>

      <div className="hero__inner wrap">
        {/* PRIJEDLOG: rečenica naslova (sažeto iz teksta klijenta) — potvrditi s klijentom */}
        <h1 id="hero-naslov" className="hero__title" data-hero>
          Influencer kampanje koje ljudi stvarno gledaju
        </h1>

        <p className="hero__stat" data-hero>
          <span className="hero__number">700+</span>
          <span className="hero__stat-text">
            <span className="hero__stat-word">influencera</span>
            <span className="hero__stat-where">u Republici Hrvatskoj</span>
          </span>
        </p>

        <div className="hero__actions" data-hero>
          <a href="#kontakt" className="btn">
            Pošaljite upit
          </a>
          <a href="#rezultati" className="link-quiet">
            Pogledajte rezultate
          </a>
        </div>
      </div>

      <div className="marquee" data-hero>
        <p className="sr-only">Klijenti i suradnje: {MARQUEE.join(", ")}.</p>
        <div className="marquee__track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee__group">
              {MARQUEE.map((name) => (
                <li key={name} className="marquee__item">
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
