"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle, ChevronRight, MapPin, Phone, ArrowRight,
  Globe, Smartphone, Quote, Zap
} from "lucide-react";

/* ─── Types ─────────────────────────────────────────── */
export type CityContent = {
  cityName: string;
  state: string;
  slug: string;
  meta: { title: string; description: string };
  hero: { headline: string; subheadline: string; localBadge: string };
  localPresence: { headline: string; description: string; points: string[] };
  industries: { headline: string; items: { name: string; description: string; href: string }[] };
  suburbs: { headline: string; description: string; list: string[] };
  phoneNumber: string;
  address: string;
  testimonial: { quote: string; name: string; role: string; company: string };
  cta: { headline: string; subheadline: string };
};

type Props = {
  content: CityContent;
  serviceType: "web" | "app";
  parentLabel: string;
  parentHref: string;
  pricingHref: string;
  pricingLabel: string;
  icon: "web" | "app";
};

const ServiceIcon = ({ type }: { type: "web" | "app" }) =>
  type === "web"
    ? <Globe className="h-14 w-14 text-primary animate-float text-glow" />
    : <Smartphone className="h-14 w-14 text-primary animate-float text-glow" />;

/* ─── Pricing cards (inline — same for all city pages) ── */
const WEB_TIERS = [
  { name: "Web Starter", price: "$1,499", note: "Fixed price", tag: null, features: ["5-page mobile-first site", "SEO foundations", "Contact & quote form", "Google Business integration", "3 months free support"] },
  { name: "Web Business", price: "$3,999", note: "Fixed price", tag: "Most Popular", features: ["Up to 15 pages + CMS", "Advanced SEO + keyword research", "Booking & lead system", "Live performance dashboard", "City-specific suburb pages"] },
  { name: "Web Enterprise", price: "From $8,999", note: "Custom quote", tag: null, features: ["Fully custom design", "User auth & portals", "API integrations", "AI-powered dashboards", "Dedicated project manager"] },
];

const APP_TIERS = [
  { name: "App MVP", price: "From $14,999", note: "Fixed scope", tag: null, features: ["iOS & Android (React Native)", "Up to 8 screens", "User authentication", "Analytics built-in", "App Store submission"] },
  { name: "Business CRM / Software", price: "From $24,999", note: "Fixed scope", tag: "Most Popular", features: ["Custom CRM or software", "Role-based access", "Xero / MYOB integration", "Real-time dashboards", "6 months full support"] },
  { name: "Enterprise", price: "Custom Quote", note: "Scoped to requirements", tag: null, features: ["Full enterprise architecture", "ERP / legacy integration", "AI & ML features", "AWS / Azure cloud", "12-month SLA"] },
];

/* ─── Template ───────────────────────────────────────── */
export default function CityPageTemplate({ content, serviceType, parentLabel, parentHref, pricingHref, pricingLabel, icon }: Props) {
  const tiers = serviceType === "web" ? WEB_TIERS : APP_TIERS;

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* BG */}
      <div className="fixed inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-accent/10" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat"
          style={{ maskImage: "radial-gradient(ellipse at center, white 20%, transparent 70%)" }} />
      </div>

      {/* ── BREADCRUMB ── */}
      <div className="container mx-auto px-4 md:px-6 pt-6">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4 text-primary/40" />
          <Link href={parentHref} className="hover:text-primary transition-colors">{parentLabel}</Link>
          <ChevronRight className="h-4 w-4 text-primary/40" />
          <span className="text-foreground font-medium">{content.cityName}</span>
        </nav>
      </div>

      {/* ── HERO ── */}
      <section className="w-full pt-10 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-8">
          <Badge className="inline-flex items-center gap-2 px-4 py-2 text-sm glass-morphic border border-primary/30 text-primary">
            <MapPin className="h-4 w-4" /> {content.hero.localBadge}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter max-w-5xl mx-auto bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60 text-glow leading-tight">
            {content.hero.headline}
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl leading-relaxed">
            {content.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="btn-glow px-8 py-6 text-lg w-full sm:w-auto">
                Get a Free Quote — {content.cityName}
              </Button>
            </Link>
            <Link href={pricingHref}>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg w-full sm:w-auto border-primary/40 hover:bg-primary/10">
                {pricingLabel}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── LOCAL PRESENCE ── */}
      <section className="w-full py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">{content.localPresence.headline}</h2>
              <p className="text-muted-foreground leading-relaxed">{content.localPresence.description}</p>
              <ul className="space-y-3 pt-2">
                {content.localPresence.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-morphic border border-primary/20 rounded-2xl p-8 space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Location</p>
                  <p className="text-sm font-medium text-foreground">{content.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Phone</p>
                  <a href={`tel:${content.phoneNumber}`} className="text-sm font-medium text-foreground hover:text-primary">{content.phoneNumber}</a>
                </div>
              </div>
              <div className="pt-2">
                <Link href="/contact">
                  <Button className="w-full btn-glow">
                    Book a Free Discovery Call <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INDUSTRY FOCUS ── */}
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            {content.industries.headline}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {content.industries.items.map((item, i) => (
              <Link key={i} href={item.href} className="group">
                <div className="glass-morphic border border-primary/20 rounded-xl p-6 h-full space-y-3 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                    {item.name} <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="w-full py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-3 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
              {content.cityName} Pricing — Same Fixed Rates, Nationwide
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">No Sydney surcharge. No Melbourne premium. Every Australian business gets the same honest, fixed price.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier, i) => (
              <Card key={i} className={`glass-morphic border flex flex-col ${tier.tag ? "border-primary/60 shadow-lg shadow-primary/20 scale-105" : "border-primary/20"}`}>
                {tier.tag && (
                  <div className="bg-primary text-primary-foreground text-center text-sm font-bold py-2 rounded-t-xl">⭐ {tier.tag}</div>
                )}
                <CardContent className="flex flex-col flex-1 p-6 space-y-4">
                  <div>
                    <p className="text-lg font-bold text-foreground">{tier.name}</p>
                    <p className="text-3xl font-black text-primary text-glow mt-1">{tier.price}</p>
                    <p className="text-xs text-muted-foreground">{tier.note}</p>
                  </div>
                  <ul className="space-y-2 flex-1">
                    {tier.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="block">
                    <Button className={`w-full ${tier.tag ? "btn-glow" : ""}`} variant={tier.tag ? "default" : "outline"}>
                      Get a {content.cityName} Quote <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBURBS ── */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center space-y-3 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">{content.suburbs.headline}</h2>
            <p className="text-muted-foreground">{content.suburbs.description}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {content.suburbs.list.map((suburb, i) => (
              <Badge key={i} variant="outline" className="px-3 py-1.5 border-primary/20 text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-default">
                <MapPin className="h-3 w-3 mr-1" /> {suburb}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="w-full py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="glass-morphic border border-primary/30 rounded-3xl p-8 md:p-12 text-center space-y-6">
            <Quote className="h-10 w-10 text-primary/40 mx-auto" />
            <blockquote className="text-lg md:text-xl text-foreground italic leading-relaxed">
              "{content.testimonial.quote}"
            </blockquote>
            <div>
              <p className="font-bold text-foreground">{content.testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{content.testimonial.role}, {content.testimonial.company}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY RUDRAM (3 pillars) ── */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Why {content.cityName} Businesses Choose Rudram</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "🇦🇺", title: "Australian-Built", desc: "100% built in Australia — no offshore outsourcing, ever. Your data stays in Australian infrastructure." },
              { icon: "📋", title: "Fixed-Price Contract", desc: "What we quote is what you pay. No scope creep, no surprise invoices at the end of the project." },
              { icon: "📊", title: "Data & Analytics Included", desc: "Every website and app includes analytics and reporting as standard — so you can measure results from day one." },
            ].map((p, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-6 text-center space-y-3">
                <div className="text-4xl">{p.icon}</div>
                <h3 className="font-bold text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="w-full py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="glass-morphic border border-primary/30 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-2xl shadow-primary/10">
            <ServiceIcon type={icon} />
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60 max-w-3xl mx-auto">
              {content.cta.headline}
            </h2>
            <p className="text-muted-foreground md:text-xl max-w-2xl mx-auto">{content.cta.subheadline}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/contact">
                <Button size="lg" className="btn-glow px-10 py-6 text-lg w-full sm:w-auto">
                  Get a Free {content.cityName} Quote
                </Button>
              </Link>
              <Link href={pricingHref}>
                <Button size="lg" variant="outline" className="px-10 py-6 text-lg border-primary/40 hover:bg-primary/10 w-full sm:w-auto">
                  See Full {pricingLabel}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
