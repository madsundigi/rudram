import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityPageTemplate from "@/components/templates/CityPageTemplate";
import cityPages from "@/app/content/city-pages.json";

const VALID_CITIES = ["perth", "sydney", "melbourne", "brisbane", "adelaide"] as const;
type City = typeof VALID_CITIES[number];

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  return VALID_CITIES.map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  if (!VALID_CITIES.includes(city as City)) return {};
  const content = cityPages.app[city as City];
  return {
    title: content.meta.title,
    description: content.meta.description,
    keywords: [
      `app development ${content.cityName}`,
      `mobile app developer ${content.cityName}`,
      `custom software ${content.cityName}`,
      `CRM development ${content.cityName}`,
      `iOS Android app ${content.cityName}`,
      `software development company ${content.state}`,
    ],
    openGraph: { title: content.meta.title, description: content.meta.description, type: "website", locale: "en_AU" },
    alternates: { canonical: `https://rudramdata.com/services/app-development/${city}` },
  };
}

export default async function AppDevCityPage({ params }: Props) {
  const { city } = await params;
  if (!VALID_CITIES.includes(city as City)) notFound();
  const content = cityPages.app[city as City];
  return (
    <CityPageTemplate
      content={content}
      serviceType="app"
      parentLabel="App & Software Development"
      parentHref="/services/app-development"
      pricingHref="/services/app-development"
      pricingLabel="See Pricing"
      icon="app"
    />
  );
}
