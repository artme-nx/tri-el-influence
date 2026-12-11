import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { COMPANY, SITE_URL } from "@/lib/site";
import "./globals.css";

// Tanki geometrijski grotesk, blizak slovima iz loga (široko razmaknuti verzal)
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  display: "swap",
});

const TITLE = "TRI EL INFLUENCE | Influencer marketing na društvenim mrežama";
const DESCRIPTION =
  "Digitalni marketing isključivo na društvenim mrežama. Organske kampanje putem više od 700 influencera u Hrvatskoj: gradimo profile, sadržaj i kampanje.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: TITLE, template: "%s | TRI EL INFLUENCE" },
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    type: "website",
    locale: "hr_HR",
    url: SITE_URL + "/",
    siteName: "TRI EL INFLUENCE",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: SITE_URL + "/og.jpg", width: 1200, height: 630, alt: "TRI EL INFLUENCE, 700+ influencera u Hrvatskoj" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SITE_URL + "/og.jpg"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: SITE_URL + "/",
  logo: SITE_URL + "/icon.svg",
  image: SITE_URL + "/og.jpg",
  description: DESCRIPTION,
  email: COMPANY.email,
  telephone: COMPANY.phoneIntl,
  taxID: COMPANY.oib,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.postalCode,
    addressLocality: COMPANY.city,
    addressCountry: "HR",
  },
};

// Prije prvog iscrtavanja: označi da JS radi (sakriva elemente uvodne animacije bez treptaja).
const NO_FLASH = `document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hr" className={jost.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a href="#sadrzaj" className="skip-link">
          Preskoči na sadržaj
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
