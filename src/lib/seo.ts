import type { Metadata } from "next";
import { site } from "../content/site";

export const pageMeta = (title: string, description: string, path: string, image = "marquee-light-chandeliers"): Metadata => ({
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.short, type: "website", locale: "en_PK", images: [`/images/${image}.webp`] },
  twitter: { card: "summary_large_image", title, description, images: [`/images/${image}.webp`] },
});

export const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "LocalBusiness", "@id": `${site.url}/#business`, name: site.name, url: site.url,
      logo: `${site.url}/brand/logo.jpg`, image: `${site.url}/images/marquee-light-chandeliers.webp`,
      telephone: site.phoneIntl,
      address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, postalCode: site.postalCode, addressCountry: "PK" },
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "09:00", closes: "19:00" },
      sameAs: [site.instagram, site.facebook] },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.short, inLanguage: "en" },
  ],
};

export const breadcrumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], n) => ({ "@type": "ListItem", position: n + 1, name, item: `${site.url}${path}` })),
});
