import { COMPANY } from "@/lib/site";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <section id="kontakt" className="section contact" aria-labelledby="kontakt-naslov">
      <div className="wrap contact__grid">
        <div className="contact__info">
          <h2 id="kontakt-naslov" className="section-title">
            Kontakt
          </h2>
          <p className="contact__lead">Pošaljite upit ili nazovite.</p>
          <ul className="contact__list">
            <li>
              <span className="contact__key">Telefon</span>
              <a href={COMPANY.phoneHref} className="contact__value contact__phone">
                {COMPANY.phoneDisplay}
              </a>
            </li>
            <li>
              <span className="contact__key">E-mail</span>
              <a href={`mailto:${COMPANY.email}`} className="contact__value contact__mail">
                {COMPANY.email}
              </a>
            </li>
            <li>
              <span className="contact__key">Adresa</span>
              <span className="contact__value">
                {COMPANY.street}
                <br />
                {COMPANY.postalCode} {COMPANY.city}
              </span>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
