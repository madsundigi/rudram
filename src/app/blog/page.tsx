import type { Metadata } from "next";
import BlogHero from "@/components/sections/blog/blog-hero";
import PostGrid from "@/components/sections/blog/post-grid";
import CtaBanner from "@/components/sections/shared/cta-banner";

export const metadata: Metadata = {
  title: "Blog — Web, App & Data Insights for Australian Businesses",
  description: "Practical guides and honest advice on web development, custom apps, CRM software, and data strategy for Perth and Australian business owners.",
  keywords: [
    "web development perth blog", "app development australia guide", "custom crm advice",
    "perth business technology", "website cost perth", "tradie app australia",
    "business software guide australia", "data strategy small business"
  ],
  openGraph: {
    title: "Blog | Rudram — Insights for Australian Businesses",
    description: "Practical web, app, and data guides written for Perth and Australian business owners.",
    type: "website",
    locale: "en_AU",
  },
  alternates: { canonical: "https://rudramdata.com/blog" },
};

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
       <div className="relative z-10 bg-background">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-background via-primary/10 to-accent/10"></div>
          <div 
            className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] bg-repeat"
            style={{ maskImage: 'radial-gradient(ellipse at center, white 20%, transparent 70%)' }}
          ></div>
        </div>
        <BlogHero />
        <PostGrid />
        <CtaBanner />
      </div>
    </div>
  );
}
