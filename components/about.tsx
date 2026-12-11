export function About() {
  return (
    <section id="o-nama" className="section about" aria-labelledby="o-nama-naslov">
      <div className="wrap about__grid">
        <h2 id="o-nama-naslov" className="section-title about__title">
          O nama
        </h2>
        {/* Tekst klijenta, sažet bez promjene smisla */}
        <p className="about__lead">Digitalni marketing isključivo na društvenim mrežama</p>
        <div className="about__body">
          <p>
            Radimo isključivo organski, putem influencera. Pod sobom imamo više od 700 influencera u Republici
            Hrvatskoj, pa kampanje dolaze do pravih ljudi, a ne do kupljenih brojki.
          </p>
          <p>
            Gradimo profile, osmišljavamo sadržaj i vodimo kampanje koje ljudi stvarno gledaju, komentiraju i pamte.
            Svaki klijent dobiva pristup prilagođen njemu, a ne gotov predložak.
          </p>
        </div>
      </div>
    </section>
  );
}
