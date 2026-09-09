import { Footer } from "@/components/2.sections/footer";
import { Hero } from "@/components/2.sections/hero";
import { SectionAppelFinal } from "@/components/2.sections/sectionAppelActionFinal";
import { SectionAutorite } from "@/components/2.sections/sectionAutorite";
import { SectionBenefice } from "@/components/2.sections/sectionBenefice";
import { SectionCommunity } from "@/components/2.sections/sectionCommunity";
import { SectionOffre } from "@/components/2.sections/sectionOffre";
import { SectionPlayers } from "@/components/2.sections/sectionPlayers";
import { SectionProbleme } from "@/components/2.sections/sectionProbleme";
import SectionSchedule from "@/components/2.sections/sectionSchedule";
import { SectionSponsoring } from "@/components/2.sections/sectionSponsoring";

const description =
  "Baseball à Martigny, en Valais. Juniors dès 9 ans et adultes de tous niveaux, depuis 2008. Matériel fourni, 2 entraînements d'essai offerts.";
const ogDescription =
  "Baseball à Martigny (Valais), dès 9 ans et tous niveaux. Matériel fourni, 2 entraînements d'essai offerts.";

export const metadata = {
  title: { absolute: "Baseball en Valais | 2 Entraînements Offerts" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Les Minotaures de Martigny",
    locale: "fr_CH",
    title: "Baseball en Valais | 2 Entraînements Offerts",
    description: ogDescription,
    images: [
      {
        url: "/minotaures-opengraph.jpg",
        width: 1200,
        height: 628,
        alt: "Les Minotaures de Martigny | Club de Baseball en Valais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2 entraînements offerts · Baseball en Valais",
    description: ogDescription,
    images: ["/minotaures-opengraph.jpg"],
  },
};

// Données structurées (schema.org) — multi-type [SportsClub, SportsOrganization] :
// SportsClub (LocalBusiness) porte adresse/géo/priceRange ; "sport" n'existe QUE sur SportsOrganization.
// NAP repris tel quel du site (footer + config/adresses.js). Coordonnées géo :
// Stade d'Octodure, Rue du Levant 97, géocodage réel recoupé (Google + OSM).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["SportsClub", "SportsOrganization"],
  "@id": "https://www.minotaures.ch/#club",
  name: "Les Minotaures de Martigny",
  alternateName: [
    "Minotaures de Martigny",
    "Martigny District Baseball",
    "Les Minotaures",
  ],
  slogan: "La référence du Baseball en Valais",
  url: "https://www.minotaures.ch",
  logo: "https://www.minotaures.ch/hero/logotype-minotaures.png",
  image: "https://www.minotaures.ch/minotaures-opengraph.jpg",
  description:
    "Club de baseball à Martigny, en Valais, fondé en 2008. Juniors dès 9 ans et adultes de tous niveaux, de la découverte à la 1ère ligue du Championnat suisse.",
  sport: "Baseball",
  foundingDate: "2008",
  priceRange: "200",
  email: "president@minotaures.ch",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rue du Levant 97",
    postalCode: "1920",
    addressLocality: "Martigny",
    addressRegion: "VS",
    addressCountry: "CH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 46.0997,
    longitude: 7.0809,
  },
  areaServed: { "@type": "AdministrativeArea", name: "Valais" },
  award: [
    "Champions romands 2023",
    "3e du championnat suisse de 1ère ligue 2024",
    "Mérite sportif de la Ville de Martigny",
  ],
  memberOf: [
    {
      "@type": "SportsOrganization",
      name: "Fédération suisse de baseball et softball",
      alternateName: "SBSF",
    },
    {
      "@type": "SportsOrganization",
      name: "Ligue suisse romande de baseball",
      alternateName: "LSRB",
    },
  ],
  sameAs: [
    "https://www.instagram.com/martigny_baseball",
    "https://www.facebook.com/martignyminotaures",
    "https://www.linkedin.com/company/baseball-valais",
  ],
};

const Page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD échappé (<)
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main className="w-full h-full">
        <Hero />
        <SectionProbleme />
        <SectionAutorite />
        <SectionBenefice />
        <SectionOffre />
        <SectionPlayers />
        <SectionSchedule />
        <SectionCommunity />
        <SectionAppelFinal />
        <SectionSponsoring />
        <Footer />
      </main>
    </>
  );
};

export default Page;
