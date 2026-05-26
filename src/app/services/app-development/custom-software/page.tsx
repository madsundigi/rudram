import type { Metadata } from "next";
import IndustryPageTemplate from "@/components/templates/IndustryPageTemplate";
import industryPages from "@/app/content/industry-pages.json";

const content = industryPages["app-custom-software"];

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  keywords: content.meta.keywords,
  openGraph: { title: content.meta.title, description: content.meta.description, type: "website", locale: "en_AU" },
  alternates: { canonical: "https://rudramdata.com/services/app-development/custom-software" },
};

export default function CustomSoftwarePage() {
  return <IndustryPageTemplate content={content as any} />;
}
