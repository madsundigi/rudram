import { MetadataRoute } from "next";
import blogContent from "@/app/content/blog.json";
import portfolioContent from "@/app/content/portfolio.json";

const BASE = "https://rudramdata.com";
const CITIES = ["perth", "sydney", "melbourne", "brisbane", "adelaide"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  /* ── Core pages ─────────────────────────────────────── */
  const core: MetadataRoute.Sitemap = [
    { url: BASE,                         priority: 1.0,  changeFrequency: "weekly"  },
    { url: `${BASE}/services`,           priority: 0.9,  changeFrequency: "monthly" },
    { url: `${BASE}/portfolio`,          priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/blog`,               priority: 0.75, changeFrequency: "weekly"  },
    { url: `${BASE}/about`,              priority: 0.6,  changeFrequency: "monthly" },
    { url: `${BASE}/contact`,            priority: 0.75, changeFrequency: "monthly" },
    { url: `${BASE}/case-studies`,       priority: 0.65, changeFrequency: "monthly" },
    { url: `${BASE}/privacy`,            priority: 0.3,  changeFrequency: "yearly"  },
  ];

  /* ── Service parent pages ───────────────────────────── */
  const services: MetadataRoute.Sitemap = [
    { url: `${BASE}/services/web-development`,                         priority: 0.9,  changeFrequency: "monthly" },
    { url: `${BASE}/services/app-development`,                         priority: 0.9,  changeFrequency: "monthly" },
    { url: `${BASE}/services/web-development/trades`,                  priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/services/web-development/healthcare`,              priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/services/web-development/real-estate`,             priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/services/web-development/professional-services`,   priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/services/app-development/ios-android`,             priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/services/app-development/crm`,                     priority: 0.8,  changeFrequency: "monthly" },
    { url: `${BASE}/services/app-development/custom-software`,         priority: 0.8,  changeFrequency: "monthly" },
  ];

  /* ── City landing pages (10 pages × 2 services) ──── */
  const cities: MetadataRoute.Sitemap = CITIES.flatMap((city) => [
    { url: `${BASE}/services/web-development/${city}`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${BASE}/services/app-development/${city}`, priority: 0.85, changeFrequency: "monthly" as const },
  ]);

  /* ── Blog posts ─────────────────────────────────────── */
  const posts: MetadataRoute.Sitemap = blogContent.posts.map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    priority: 0.65,
    changeFrequency: "monthly" as const,
  }));

  /* ── Portfolio case studies ──────────────────────────── */
  const projects: MetadataRoute.Sitemap = portfolioContent.projects.map((p) => ({
    url: `${BASE}/portfolio/${p.slug}`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  return [
    ...core,
    ...services,
    ...cities,
    ...posts,
    ...projects,
  ].map((entry) => ({ lastModified: now, ...entry }));
}
