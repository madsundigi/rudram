import type { Metadata } from "next";
import IndustryPageTemplate from "@/components/templates/IndustryPageTemplate";
import industryPages from "@/app/content/industry-pages.json";

const content = industryPages["web-real-estate"];

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  keywords: content.meta.keywords,
  openGraph: { title: content.meta.title, description: content.meta.description, type: "website", locale: "en_AU" },
  alternates: { canonical: "https://rudramdata.com/services/web-development/real-estate" },
};

export default function RealEstateWebDevPage() {
  return <IndustryPageTemplate content={content as any} />;
}
