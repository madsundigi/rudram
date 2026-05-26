"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle, Smartphone, Users, Settings, Cpu,
  Wrench, Heart, Home, Flag, Lock, Shield, Key,
  Clock, FileText, Headphones, TrendingUp, ArrowRight,
  Star, MapPin, Zap, ChevronDown, ChevronUp, HardHat,
  Code, Database, Cloud
} from "lucide-react";
import content from "@/app/content/app-development.json";
import { useState } from "react";

const subServiceIcons: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="h-8 w-8 text-primary" />,
  Users: <Users className="h-8 w-8 text-primary" />,
  Settings: <Settings className="h-8 w-8 text-primary" />,
  Cpu: <Cpu className="h-8 w-8 text-primary" />,
};

const industryIcons: Record<string, React.ReactNode> = {
  Wrench: <Wrench className="h-7 w-7 text-primary" />,
  Heart: <Heart className="h-7 w-7 text-primary" />,
  Home: <Home className="h-7 w-7 text-primary" />,
  HardHat: <HardHat className="h-7 w-7 text-primary" />,
};

const commitmentIcons: Record<string, React.ReactNode> = {
  FileText: <FileText className="h-6 w-6 text-accent" />,
  Key: <Key className="h-6 w-6 text-accent" />,
  Shield: <Shield className="h-6 w-6 text-accent" />,
  Clock: <Clock className="h-6 w-6 text-accent" />,
  Headphones: <Headphones className="h-6 w-6 text-accent" />,
  TrendingUp: <TrendingUp className="h-6 w-6 text-accent" />,
};

const trustBarIcons: Record<string, React.ReactNode> = {
  Flag: <Flag className="h-5 w-5 text-primary" />,
  Lock: <Lock className="h-5 w-5 text-primary" />,
  Shield: <Shield className="h-5 w-5 text-primary" />,
  Key: <Key className="h-5 w-5 text-primary" />,
  Clock: <Clock className="h-5 w-5 text-primary" />,
};

const techCategoryIcons: Record<string, React.ReactNode> = {
  Mobile: <Smartphone className="h-5 w-5 text-primary" />,
  "Web Backend": <Code className="h-5 w-5 text-primary" />,
  Database: <Database className="h-5 w-5 text-primary" />,
  Cloud: <Cloud className="h-5 w-5 text-primary" />,
  Integrations: <Zap className="h-5 w-5 text-primary" />,
};

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="glass-morphic border border-primary/20 rounded-xl p-6 cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex justify-between items-start gap-4">
        <p className="font-semibold text-foreground">{question}</p>
        {open ? <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" /> : <ChevronDown className="h-5 w-5 text-primary flex-shrink-0" />}
      </div>
      {open && <p className="mt-4 text-muted-foreground leading-relaxed">{answer}</p>}
    </div>
  );
}

export default function AppDevelopmentClient() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-accent/10" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat"
          style={{ maskImage: "radial-gradient(ellipse at center, white 20%, transparent 70%)" }} />
      </div>

      {/* ── HERO ── */}
      <section className="w-full pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-8">
          <Badge className="inline-flex items-center gap-2 px-4 py-2 text-sm glass-morphic border border-primary/30 text-primary">
            <Flag className="h-4 w-4" /> {content.hero.badge}
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter max-w-5xl mx-auto bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60 text-glow leading-tight">
            {content.hero.headline}
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl leading-relaxed">
            {content.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="btn-glow px-8 py-6 text-lg w-full sm:w-auto">
                Get a Free Quote — 48hr Response
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg w-full sm:w-auto border-primary/40 hover:bg-primary/10">
                View Our Work
              </Button>
            </Link>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
            {content.hero.stats.map((stat, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-4 text-center">
                <div className="text-xl font-bold text-primary text-glow">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="w-full py-6 border-y border-primary/20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {content.trustBar.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                {trustBarIcons[item.icon]}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES / PRICING ── */}
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-6">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
              {content.packages.headline}
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">{content.packages.subheadline}</p>
          </div>
          <p className="text-center text-sm text-primary font-semibold mb-12 flex items-center justify-center gap-2">
            <Star className="h-4 w-4" /> {content.packages.comparisonNote}
          </p>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            {content.packages.tiers.map((tier) => (
              <Card key={tier.id} className={`glass-morphic border flex flex-col h-full ${tier.highlighted ? "border-primary/60 shadow-lg shadow-primary/20 scale-105" : "border-primary/20"}`}>
                {tier.highlighted && (
                  <div className="bg-primary text-primary-foreground text-center text-sm font-bold py-2 rounded-t-xl">
                    ⭐ {(tier as any).badge}
                  </div>
                )}
                <CardHeader className="pb-2">
                  <div className="space-y-1">
                    <CardTitle className="text-2xl font-bold text-foreground">{tier.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{tier.tagline}</p>
                  </div>
                  <div className="pt-4">
                    <span className="text-4xl font-bold text-primary text-glow">{tier.price}</span>
                    <p className="text-xs text-muted-foreground mt-1">{tier.priceNote}</p>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col flex-1 gap-6">
                  <ul className="space-y-3 flex-1">
                    {tier.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-2 pt-2 border-t border-primary/20">
                    <p className="text-xs text-muted-foreground"><span className="text-foreground font-medium">Ideal for:</span> {tier.idealFor}</p>
                    <p className="text-xs text-muted-foreground"><span className="text-foreground font-medium">Delivery:</span> {tier.deliveryTime}</p>
                  </div>
                  <Link href="/contact" className="w-full">
                    <Button className={`w-full ${tier.highlighted ? "btn-glow" : "border-primary/40"}`} variant={tier.highlighted ? "default" : "outline"}>
                      {tier.cta.text} <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE BUILD ── */}
      <section className="w-full py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
              {content.subServices.headline}
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">{content.subServices.subheadline}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.subServices.items.map((item) => (
              <Card key={item.id} className="glass-morphic border border-primary/20 card-glow flex flex-col p-6 space-y-4">
                <div className="w-14 h-14 rounded-xl glass-morphic border border-primary/30 flex items-center justify-center">
                  {subServiceIcons[item.icon]}
                </div>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground flex-1">{item.description}</p>
                <ul className="space-y-1">
                  {item.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-accent flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
              {content.industries.headline}
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">{content.industries.subheadline}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {content.industries.items.map((item) => (
              <Card key={item.id} className="glass-morphic border border-primary/20 card-glow p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl glass-morphic border border-primary/30 flex items-center justify-center flex-shrink-0">
                    {industryIcons[item.icon]}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                </div>
                <p className="text-muted-foreground">{item.description}</p>
                <div className="flex items-center gap-2 pt-2 border-t border-primary/20">
                  <Zap className="h-4 w-4 text-accent flex-shrink-0" />
                  <span className="text-sm font-semibold text-accent">{item.outcome}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE DELIVER ── */}
      <section className="w-full py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
              {content.process.headline}
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">{content.process.subheadline}</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-primary/20" />
            <div className="grid md:grid-cols-5 gap-8 relative">
              {content.process.steps.map((step) => (
                <div key={step.step} className="flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full glass-morphic border-2 border-primary/40 flex items-center justify-center text-2xl font-bold text-primary animate-pulse-glow relative z-10 bg-background">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── COMMITMENTS ── */}
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
              {content.commitments.headline}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.commitments.items.map((item, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-6 space-y-3">
                <div className="w-10 h-10 rounded-lg glass-morphic border border-accent/30 flex items-center justify-center">
                  {commitmentIcons[item.icon]}
                </div>
                <h3 className="font-bold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="w-full py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-foreground">{content.techStack.headline}</h2>
            <p className="text-muted-foreground mt-2">{content.techStack.subheadline}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {content.techStack.items.map((cat, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  {techCategoryIcons[cat.category]}
                  <span className="text-sm font-semibold text-foreground">{cat.category}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {cat.techs.map((tech, j) => (
                    <Badge key={j} variant="outline" className="text-xs border-primary/20 text-muted-foreground">{tech}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CITIES ── */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-foreground">{content.cities.headline}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{content.cities.subheadline}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {content.cities.locations.map((loc, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl px-5 py-4 flex items-start gap-3 max-w-xs">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground">{loc.city}, {loc.state}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{loc.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="w-full py-20 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {content.faq.map((item, i) => (
              <FaqItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="w-full py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="glass-morphic border border-primary/30 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-2xl shadow-primary/10">
            <Smartphone className="h-14 w-14 text-primary mx-auto animate-float text-glow" />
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
