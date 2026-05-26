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
  const content = cityPages.web[city as City];
  return {
    title: content.meta.title,
    description: content.meta.description,
    keywords: [
      `web development ${content.cityName}`,
      `website design ${content.cityName}`,
      `web developer ${content.cityName}`,
      `web design company ${content.cityName}`,
      `small business website ${content.cityName}`,
      `Australian web developer ${content.state}`,
    ],
    openGraph: { title: content.meta.title, description: content.meta.description, type: "website", locale: "en_AU" },
    alternates: { canonical: `https://rudramdata.com/services/web-development/${city}` },
  };
}

export default async function WebDevCityPage({ params }: Props) {
  const { city } = await params;
  if (!VALID_CITIES.includes(city as City)) notFound();
  const content = cityPages.web[city as City];
  return (
    <CityPageTemplate
      content={content}
      serviceType="web"
      parentLabel="Web Development"
      parentHref="/services/web-development"
      pricingHref="/services/web-development"
      pricingLabel="See Pricing"
      icon="web"
    />
  );
}
