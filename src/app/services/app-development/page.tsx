import type { Metadata } from "next";
import AppDevelopmentClient from "./client";
import content from "@/app/content/app-development.json";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Mobile App & Custom Software Development",
  "name": "App & Software Development — Perth & Australia",
  "description": "iOS, Android and custom business software development for Australian companies. Custom CRM, bespoke software, fixed-price from $14,999. Australian-built, no offshore outsourcing.",
  "url": "https://rudramdata.com/services/app-development",
  "provider": {
    "@type": "LocalBusiness",
    "@id": "https://rudramdata.com/#business",
    "name": "Rudram Data Solutions"
  },
  "areaServed": ["Perth WA", "Sydney NSW", "Melbourne VIC", "Brisbane QLD", "Adelaide SA"],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "App & Software Packages",
    "itemListElement": [
      { "@type": "Offer", "name": "App MVP", "price": "14999", "priceCurrency": "AUD", "description": "iOS & Android app with up to 8 screens, user auth and App Store submission." },
      { "@type": "Offer", "name": "Business CRM / Software", "price": "24999", "priceCurrency": "AUD", "description": "Custom CRM or business software with role-based access and Xero integration." },
      { "@type": "Offer", "name": "Enterprise", "description": "Full enterprise architecture, ERP integration, AI features and 12-month SLA." }
    ]
  }
};

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  keywords: [
    "app development Perth", "mobile app development Australia", "iOS Android app developer Perth",
    "custom CRM development Australia", "business software development Perth",
    "app development company Perth", "React Native developer Australia",
    "custom software development Perth WA", "CRM development Perth",
    "bespoke software Australia", "tradie app Perth", "healthcare app Australia",
    "mining software Perth", "enterprise software development Australia"
  ],
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    type: "website",
    locale: "en_AU",
  },
  alternates: {
    canonical: "https://rudramdata.com/services/app-development",
  },
};

export default function AppDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <AppDevelopmentClient />
    </>
  );
}
