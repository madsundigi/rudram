import type { Metadata } from "next";
import PortfolioClient from "./client";
import content from "@/app/content/portfolio.json";

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  keywords: [
    "web development portfolio Australia", "app development portfolio Perth",
    "Rudram projects", "Australian web developer work", "custom software examples",
    "CRM development case study", "Perth website design examples",
    "mobile app portfolio Australia", "data solutions Perth"
  ],
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    type: "website",
    locale: "en_AU",
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
