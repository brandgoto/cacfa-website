import { About } from "@/components/About";
import { AnnouncementBar, ComingSoon } from "@/components/ComingSoon";
import { Contact } from "@/components/Contact";
import { Give } from "@/components/Give";
import { Hero } from "@/components/Hero";
import { Locations } from "@/components/Locations";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Worship } from "@/components/Worship";
import { about, campuses, contact, site, social } from "@/content/church";

function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}/icon.png`,
    image: `${site.url}/opengraph-image.jpg`,
    description: site.description,
    foundingDate: String(about.founded),
    telephone: "+1-718-284-7479",
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.locality,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: "US",
    },
    sameAs: social.map((s) => s.href),
    subOrganization: campuses.slice(1).map((c) => ({
      "@type": "Church",
      name: `${site.shortName}: ${c.name}`,
      address: `${c.street}, ${c.cityLine}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // Static data from this repository only; "<" is escaped so the JSON
      // can never close the script element.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-burgundy px-5 py-3 font-bold text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to main content
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ComingSoon />
        <About />
        <Worship />
        <Locations />
        <Give />
        <Contact />
      </main>
      <SiteFooter />
      <StructuredData />
    </>
  );
}
