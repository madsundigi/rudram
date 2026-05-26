"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle, ChevronRight, ChevronDown, ChevronUp,
  Search, Phone, Image, Star, MapPin, Shield, Lock,
  DollarSign, Globe, BarChart, Users, Clock, AlertTriangle,
  Puzzle, Database, TrendingDown, Layers, Inbox,
  FileCheck, Zap, ArrowRight, Quote
} from "lucide-react";
import { useState } from "react";

/* ─── Types ─────────────────────────────────────────── */
export type IndustryContent = {
  meta: { title: string; description: string; keywords: string[] };
  breadcrumb: { label: string; href: string }[];
  hero: { badge: string; headline: string; subheadline: string; stat1: { value: string; label: string }; stat2: { value: string; label: string }; stat3: { value: string; label: string } };
  painPoints: { headline: string; items: { icon: string; title: string; description: string }[] };
  solutions: { headline: string; items: { title: string; description: string; features: string[] }[] };
  recommendedPackage: { name: string; price: string; priceNote: string; who: string; features: string[]; upgrade: { name: string; price: string; who: string; extra: string }; cta: { text: string; href: string } };
  outcomes: { metric: string; label: string }[];
  testimonial: { quote: string; name: string; role: string; company: string };
  faq: { question: string; answer: string }[];
  cta: { headline: string; subheadline: string; primaryCta: { text: string; href: string }; secondaryCta: { text: string; href: string } };
};

/* ─── Icon map ───────────────────────────────────────── */
const painIcons: Record<string, React.ReactNode> = {
  Search: <Search className="h-6 w-6 text-primary" />,
  Phone: <Phone className="h-6 w-6 text-primary" />,
  Image: <Image className="h-6 w-6 text-primary" />,
  Star: <Star className="h-6 w-6 text-primary" />,
  MapPin: <MapPin className="h-6 w-6 text-primary" />,
  Shield: <Shield className="h-6 w-6 text-primary" />,
  Lock: <Lock className="h-6 w-6 text-primary" />,
  DollarSign: <DollarSign className="h-6 w-6 text-primary" />,
  Globe: <Globe className="h-6 w-6 text-primary" />,
  BarChart: <BarChart className="h-6 w-6 text-primary" />,
  Users: <Users className="h-6 w-6 text-primary" />,
  Clock: <Clock className="h-6 w-6 text-primary" />,
  AlertTriangle: <AlertTriangle className="h-6 w-6 text-primary" />,
  Puzzle: <Puzzle className="h-6 w-6 text-primary" />,
  Database: <Database className="h-6 w-6 text-primary" />,
  TrendingDown: <TrendingDown className="h-6 w-6 text-primary" />,
  Layers: <Layers className="h-6 w-6 text-primary" />,
  Inbox: <Inbox className="h-6 w-6 text-primary" />,
  FileCheck: <FileCheck className="h-6 w-6 text-primary" />,
};

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setOpen(!open)} className="glass-morphic border border-primary/20 rounded-xl p-6 cursor-pointer select-none">
      <div className="flex justify-between items-start gap-4">
        <p className="font-semibold text-foreground">{q}</p>
        {open ? <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" /> : <ChevronDown className="h-5 w-5 text-primary flex-shrink-0" />}
      </div>
      {open && <p className="mt-4 text-muted-foreground leading-relaxed text-sm">{a}</p>}
    </div>
  );
}

/* ─── Template ───────────────────────────────────────── */
export default function IndustryPageTemplate({ content }: { content: IndustryContent }) {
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
          {content.breadcrumb.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <ChevronRight className="h-4 w-4 text-primary/40" />}
              {i < content.breadcrumb.length - 1
                ? <Link href={crumb.href} className="hover:text-primary transition-colors">{crumb.label}</Link>
                : <span className="text-foreground font-medium">{crumb.label}</span>
              }
            </span>
          ))}
        </nav>
      </div>

      {/* ── HERO ── */}
      <section className="w-full pt-10 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-8">
          <Badge className="inline-flex items-center gap-2 px-4 py-2 text-sm glass-morphic border border-primary/30 text-primary">
            {content.hero.badge}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter max-w-5xl mx-auto bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60 text-glow leading-tight">
            {content.hero.headline}
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl leading-relaxed">
            {content.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={content.cta.primaryCta.href}>
              <Button size="lg" className="btn-glow px-8 py-6 text-lg w-full sm:w-auto">
                {content.cta.primaryCta.text}
              </Button>
            </Link>
            <Link href={content.cta.secondaryCta.href}>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg w-full sm:w-auto border-primary/40 hover:bg-primary/10">
                {content.cta.secondaryCta.text}
              </Button>
            </Link>
          </div>
          {/* 3 stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
            {[content.hero.stat1, content.hero.stat2, content.hero.stat3].map((s, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-4 text-center">
                <div className="text-xl md:text-2xl font-bold text-primary text-glow">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="w-full py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            {content.painPoints.headline}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {content.painPoints.items.map((item, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-xl glass-morphic border border-primary/30 flex items-center justify-center flex-shrink-0">
                  {painIcons[item.icon] ?? <Zap className="h-6 w-6 text-primary" />}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTIONS ── */}
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            {content.solutions.headline}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {content.solutions.items.map((sol, i) => (
              <Card key={i} className="glass-morphic border border-primary/20 card-glow flex flex-col">
                <CardHeader>
                  <div className="w-10 h-10 rounded-full glass-morphic border border-primary/30 flex items-center justify-center text-primary font-bold mb-3">
                    {i + 1}
                  </div>
                  <CardTitle className="text-lg text-foreground">{sol.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 gap-4">
                  <p className="text-sm text-muted-foreground">{sol.description}</p>
                  <ul className="space-y-2 mt-auto">
                    {sol.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECOMMENDED PACKAGE ── */}
      <section className="w-full py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            Recommended Package
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Main package */}
            <Card className="glass-morphic border-2 border-primary/50 shadow-lg shadow-primary/20">
              <div className="bg-primary text-primary-foreground text-center text-sm font-bold py-2 rounded-t-xl">
                ⭐ Best Fit for {content.recommendedPackage.who}
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">{content.recommendedPackage.name}</CardTitle>
                <div>
                  <span className="text-4xl font-bold text-primary text-glow">{content.recommendedPackage.price}</span>
                  <p className="text-xs text-muted-foreground mt-1">{content.recommendedPackage.priceNote}</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {content.recommendedPackage.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href={content.recommendedPackage.cta.href} className="block">
                  <Button className="w-full btn-glow">
                    {content.recommendedPackage.cta.text} <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Upgrade path */}
            <Card className="glass-morphic border border-primary/20 flex flex-col">
              <CardHeader>
                <Badge className="w-fit border-primary/30 text-primary">Scale Up</Badge>
                <CardTitle className="text-xl text-foreground">{content.recommendedPackage.upgrade.name}</CardTitle>
                <span className="text-2xl font-bold text-primary/80">{content.recommendedPackage.upgrade.price}</span>
              </CardHeader>
              <CardContent className="flex flex-col flex-1 gap-4">
                <p className="text-sm font-medium text-muted-foreground">
                  <span className="text-foreground">For: </span>{content.recommendedPackage.upgrade.who}
                </p>
                <p className="text-sm text-muted-foreground flex-1">{content.recommendedPackage.upgrade.extra}</p>
                <Link href="/contact" className="block">
                  <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10">
                    Get a Quote <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ── OUTCOMES ── */}
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            What to Expect
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {content.outcomes.map((o, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-2xl p-6 text-center space-y-2">
                <div className="text-3xl md:text-4xl font-black text-primary text-glow">{o.metric}</div>
                <p className="text-xs text-muted-foreground">{o.label}</p>
              </div>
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

      {/* ── FAQ ── */}
      <section className="w-full py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            Common Questions
          </h2>
          <div className="space-y-4">
            {content.faq.map((item, i) => (
              <FaqItem key={i} q={item.question} a={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="w-full py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="glass-morphic border border-primary/30 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-2xl shadow-primary/10">
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60 max-w-3xl mx-auto">
              {content.cta.headline}
            </h2>
            <p className="text-muted-foreground md:text-xl max-w-2xl mx-auto">{content.cta.subheadline}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href={content.cta.primaryCta.href}>
                <Button size="lg" className="btn-glow px-10 py-6 text-lg w-full sm:w-auto">
                  {content.cta.primaryCta.text}
                </Button>
              </Link>
              <Link href={content.cta.secondaryCta.href}>
                <Button size="lg" variant="outline" className="px-10 py-6 text-lg border-primary/40 hover:bg-primary/10 w-full sm:w-auto">
                  {content.cta.secondaryCta.text}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
