import type { Metadata } from "next";
import WebDevelopmentClient from "./client";
import content from "@/app/content/web-development.json";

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
  return <WebDevelopmentClient />;
}
