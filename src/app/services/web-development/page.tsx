import type { Metadata } from "next";
import WebDevelopmentClient from "./client";
import content from "@/app/content/web-development.json";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Web Design & Development",
  "name": "Web Design & Development — Perth & Australia",
  "description": "Custom website design and development for Australian businesses. Fixed-price packages from $1,499. Mobile-first, SEO-optimised, Australian-built.",
  "url": "https://rudramdata.com/services/web-development",
  "provider": {
    "@type": "LocalBusiness",
    "@id": "https://rudramdata.com/#business",
    "name": "Rudram Data Solutions"
  },
  "areaServed": ["Perth WA", "Sydney NSW", "Melbourne VIC", "Brisbane QLD", "Adelaide SA"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Web Development Packages",
    "itemListElement": [
      { "@type": "Offer", "name": "Web Starter", "price": "1499", "priceCurrency": "AUD", "description": "5-page mobile-first website with SEO foundations." },
      { "@type": "Offer", "name": "Web Business", "price": "3999", "priceCurrency": "AUD", "description": "Up to 15 pages with CMS, advanced SEO and booking system." },
      { "@type": "Offer", "name": "Web Enterprise", "price": "8999", "priceCurrency": "AUD", "description": "Fully custom design with user auth, API integrations and AI dashboards." }
    ]
  }
};

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  keywords: [
    "web development Perth", "website design Perth", "web developer Perth",
    "small business website Perth", "tradie website Perth", "healthcare website Perth",
    "real estate website Perth", "affordable web development Australia",
    "Australian web developer", "web design Perth WA", "Next.js developer Australia",
    "SEO website Perth", "custom website Australia", "web development company Perth"
  ],
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    type: "website",
    locale: "en_AU",
  },
  alternates: {
    canonical: "https://rudramdata.com/services/web-development",
  },
};

export default function WebDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <WebDevelopmentClient />
    </>
  );
}
