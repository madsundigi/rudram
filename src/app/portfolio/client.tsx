"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle, ArrowRight, MapPin, Zap, TrendingUp,
  Globe, Smartphone, Database, BarChart3
} from "lucide-react";
import content from "@/app/content/portfolio.json";

const categoryIcons: Record<string, React.ReactNode> = {
  "Web Development": <Globe className="h-4 w-4" />,
  "Mobile App": <Smartphone className="h-4 w-4" />,
  "CRM & Software": <Database className="h-4 w-4" />,
  "Data & AI": <BarChart3 className="h-4 w-4" />,
};

const gradientMap: Record<string, string> = {
  "from-orange-500/20 to-amber-500/20": "from-orange-500/20 to-amber-500/20",
  "from-blue-500/20 to-cyan-500/20": "from-blue-500/20 to-cyan-500/20",
  "from-emerald-500/20 to-teal-500/20": "from-emerald-500/20 to-teal-500/20",
  "from-violet-500/20 to-purple-500/20": "from-violet-500/20 to-purple-500/20",
  "from-rose-500/20 to-pink-500/20": "from-rose-500/20 to-pink-500/20",
  "from-yellow-500/20 to-amber-600/20": "from-yellow-500/20 to-amber-600/20",
};

export default function PortfolioClient() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? content.projects
    : content.projects.filter((p) => p.category === activeFilter);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-accent/10" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat"
          style={{ maskImage: "radial-gradient(ellipse at center, white 20%, transparent 70%)" }} />
      </div>

      {/* ── HERO ── */}
      <section className="w-full pt-20 pb-16 lg:pt-32 lg:pb-20">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60 text-glow">
            {content.hero.headline}
          </h1>
          <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl">{content.hero.subheadline}</p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-6">
            {content.stats.map((stat, i) => (
              <div key={i} className="glass-morphic border border-primary/20 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-primary text-glow">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTERS ── */}
      <section className="w-full pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {content.filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeFilter === f
                    ? "bg-primary text-primary-foreground border-primary"
                    : "glass-morphic border-primary/30 text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {categoryIcons[f]} {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECT GRID ── */}
      <section className="w-full py-8 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <Card key={project.slug} className="glass-morphic border border-primary/20 card-glow overflow-hidden flex flex-col group hover:border-primary/50 transition-colors">
                {/* Visual header */}
                <Link href={`/portfolio/${project.slug}`} className="block">
                <div className={`relative h-48 bg-gradient-to-br ${gradientMap[project.gradient] || "from-primary/20 to-accent/20"} flex items-center justify-center overflow-hidden cursor-pointer`}>
                  <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-repeat" />
                  <div className="text-center space-y-2 z-10 px-4">
                    <div className="text-4xl font-black text-foreground/20 tracking-tighter leading-none">
                      {project.title.split(" ").map(w => w[0]).join("")}
                    </div>
                    <p className="text-xs font-medium text-primary/80 uppercase tracking-widest">{project.type}</p>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <Badge className="glass-morphic border border-primary/30 text-primary text-xs flex items-center gap-1">
                      {categoryIcons[project.category]} {project.category}
                    </Badge>
                  </div>
                  {/* Location */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {project.location}
                  </div>
                </div>
                </Link>

                <CardContent className="flex flex-col flex-1 p-6 space-y-4">
                  {/* Title & industry */}
                  <div>
                    <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">{project.industry}</p>
                    <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 italic">{project.tagline}</p>
                  </div>

                  {/* Challenge → Solution */}
                  <div className="space-y-2">
                    <div>
                      <span className="text-xs font-semibold text-foreground uppercase tracking-wide">Challenge</span>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{project.challenge}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-foreground uppercase tracking-wide">Solution</span>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{project.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="grid grid-cols-3 gap-2">
                    {project.results.map((r, i) => (
                      <div key={i} className="glass-morphic border border-primary/20 rounded-lg p-2 text-center">
                        <div className="text-sm font-bold text-primary">{r.metric}</div>
                        <div className="text-xs text-muted-foreground leading-tight mt-0.5">{r.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-xs border-primary/20 text-muted-foreground">{tech}</Badge>
                    ))}
                  </div>

                  {/* Package + CTA */}
                  <div className="flex items-center justify-between pt-2 border-t border-primary/20 mt-auto">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Zap className="h-3.5 w-3.5 text-accent" />
                      <span>{project.package} — {(project as any).price}</span>
                    </div>
                    <Link href={`/portfolio/${project.slug}`}>
                      <Button size="sm" variant="outline" className="border-primary/30 hover:bg-primary/10 text-xs gap-1">
                        View Case Study <ArrowRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="w-full py-24 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="glass-morphic border border-primary/30 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-2xl shadow-primary/10">
            <TrendingUp className="h-14 w-14 text-primary mx-auto animate-float text-glow" />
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
