import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { Clients } from "@/components/clients";
import { Results } from "@/components/results/results";
import { Gallery } from "@/components/gallery";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { LightboxProvider } from "@/components/lightbox";

// Redoslijed iz zadatka: HERO → KLIJENTI → REZULTATI → GALERIJA → O NAMA → KONTAKT → footer
export default function Home() {
  return (
    <LightboxProvider>
      <SiteNav />
      <main id="sadrzaj">
        <Hero />
        <Clients />
        <Results />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
