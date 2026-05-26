import type { Metadata } from "next";
import AppDevelopmentClient from "./client";
import content from "@/app/content/app-development.json";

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
  return <AppDevelopmentClient />;
}
