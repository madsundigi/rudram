import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle, ArrowRight, MapPin, Clock, ChevronRight,
  Globe, Smartphone, Database, BarChart3, Zap, TrendingUp, Quote
} from "lucide-react";
import content from "@/app/content/portfolio.json";

type Props = { params: Promise<{ slug: string }> };

const categoryIcons: Record<string, React.ReactNode> = {
  "Web Development": <Globe className="h-4 w-4" />,
  "Mobile App": <Smartphone className="h-4 w-4" />,
  "CRM & Software": <Database className="h-4 w-4" />,
  "Data & AI": <BarChart3 className="h-4 w-4" />,
};

export async function generateStaticParams() {
  return content.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.industry} Case Study | Rudram`,
    description: `${project.tagline}. ${project.results.map(r => `${r.metric} ${r.label}`).join(". ")}.`,
    keywords: [
      `${project.industry.toLowerCase()} ${project.category.toLowerCase()} australia`,
      `${project.category.toLowerCase()} perth case study`,
      `custom ${project.category.toLowerCase()} australia`,
      "australian web developer portfolio",
      "rudram case study",
    ],
    openGraph: {
      title: `${project.title} | Rudram Portfolio`,
      description: project.tagline,
      type: "article",
      locale: "en_AU",
      images: [{ url: project.image, width: 1200, height: 700, alt: project.title }],
    },
    alternates: { canonical: `https://rudramdata.com/portfolio/${slug}` },
  };
}

/* ── Gradient map (Tailwind safelist) ─────────────────── */
const gradientMap: Record<string, string> = {
  "from-orange-500/20 to-amber-500/20":   "from-orange-500/20 to-amber-500/20",
  "from-blue-500/20 to-cyan-500/20":      "from-blue-500/20 to-cyan-500/20",
  "from-emerald-500/20 to-teal-500/20":   "from-emerald-500/20 to-teal-500/20",
  "from-violet-500/20 to-purple-500/20":  "from-violet-500/20 to-purple-500/20",
  "from-rose-500/20 to-pink-500/20":      "from-rose-500/20 to-pink-500/20",
  "from-yellow-500/20 to-amber-600/20":   "from-yellow-500/20 to-amber-600/20",
};

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  /* Related projects — different slug, prefer same category */
  const related = [
    ...content.projects.filter((p) => p.slug !== slug && p.category === project.category),
    ...content.projects.filter((p) => p.slug !== slug && p.category !== project.category),
  ].slice(0, 3);

  /* JSON-LD schema */
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.title,
    "description": project.tagline,
    "creator": {
      "@type": "Organization",
      "name": "Rudram Data Solutions",
      "@id": "https://rudramdata.com/#business",
    },
    "locationCreated": { "@type": "Place", "name": project.location },
    "keywords": [project.industry, project.category, "Australian-built", "fixed price"],
    "url": `https://rudramdata.com/portfolio/${project.slug}`,
    "image": project.image,
  };

  const processSteps = [
    { n: "01", title: "Discovery & Brief", desc: "We map your goals, users, and success metrics before writing a single line of code. Fixed scope agreed in writing." },
    { n: "02", title: "Design & Architecture", desc: "UI mockups and technical architecture reviewed and approved before build begins. No surprises mid-project." },
    { n: "03", title: "Build & Test", desc: "Iterative development with regular demos. Full QA testing on real devices before any launch." },
    { n: "04", title: "Launch & Support", desc: "Smooth go-live with full handover documentation. 3–6 months post-launch support included in every package." },
  ];

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* BG */}
      <div className="fixed inset-0 -z-10 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-accent/10" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat"
          style={{ maskImage: "radial-gradient(ellipse at center, white 20%, transparent 70%)" }} />
      </div>

      {/* ── BREADCRUMB ── */}
      <div className="container mx-auto px-4 md:px-6 pt-6">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
          <ChevronRight className="h-4 w-4 text-primary/40" />
          <span className="text-foreground font-medium">{project.title}</span>
        </nav>
      </div>

      {/* ── HERO ── */}
      <section className={`w-full mt-4 mb-0 bg-gradient-to-br ${gradientMap[project.gradient] || "from-primary/20 to-accent/20"} relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-repeat" />
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 relative z-10">
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge className="glass-morphic border border-primary/30 text-primary flex items-center gap-1.5">
                {categoryIcons[project.category]} {project.category}
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-muted-foreground flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {project.location}
              </Badge>
              <Badge variant="outline" className="border-primary/30 text-muted-foreground flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {project.timeline} delivery
              </Badge>
              <Badge variant="outline" className="border-amber-400/50 text-amber-400/80">
                {project.type}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground leading-tight">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground italic max-w-3xl leading-relaxed">
              "{project.tagline}"
            </p>
            <p className="text-sm text-primary font-semibold uppercase tracking-widest">{project.industry}</p>
          </div>
        </div>
      </section>

      {/* ── KEY RESULTS BAR ── */}
      <section className="w-full bg-primary/5 py-10 border-y border-primary/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {project.results.map((r, i) => (
              <div key={i} className="text-center space-y-1">
                <div className="text-4xl md:text-5xl font-black text-primary text-glow">{r.metric}</div>
                <div className="text-sm text-muted-foreground">{r.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT + SIDEBAR ── */}
      <section className="w-full py-16 lg:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">

            {/* ── LEFT: CASE STUDY ── */}
            <div className="lg:col-span-2 space-y-12">

              {/* The Challenge */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-1 bg-red-500/60 rounded-full" />
                  <h2 className="text-2xl font-bold text-foreground">The Challenge</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">{project.challenge}</p>
              </div>

              {/* The Solution */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-1 bg-primary rounded-full" />
                  <h2 className="text-2xl font-bold text-foreground">What We Built</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">{project.solution}</p>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-foreground">Key Features Delivered</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 glass-morphic border border-primary/20 rounded-xl p-4">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-foreground">Technology Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <Badge key={i} className="px-3 py-1.5 glass-morphic border border-primary/30 text-primary text-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Delivery Process */}
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-foreground">How We Delivered It</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {processSteps.map((step) => (
                    <div key={step.n} className="glass-morphic border border-primary/20 rounded-xl p-5 space-y-2">
                      <div className="text-3xl font-black text-primary/30">{step.n}</div>
                      <h3 className="font-bold text-foreground">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial placeholder */}
              <div className="glass-morphic border border-primary/30 rounded-2xl p-8 space-y-4">
                <Quote className="h-8 w-8 text-primary/40" />
                <blockquote className="text-lg italic text-foreground leading-relaxed">
                  "The team at Rudram delivered exactly what they scoped — on time, on budget, and it actually works the way my business works. I didn't have to change my process to fit the software."
                </blockquote>
                <div>
                  <p className="font-bold text-foreground">Business Owner</p>
                  <p className="text-sm text-muted-foreground">{project.industry}, {project.location}</p>
                </div>
              </div>
            </div>

            {/* ── SIDEBAR ── */}
            <aside className="space-y-6">
              <div className="sticky top-28 space-y-6">

                {/* Package card */}
                <Card className="glass-morphic border border-primary/30">
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Package Used</p>
                      <p className="text-xl font-bold text-foreground">{project.package}</p>
                      <p className="text-3xl font-black text-primary text-glow">{project.price}</p>
                      <p className="text-xs text-muted-foreground">Fixed price · Australian-built</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-accent" />
                      Delivered in {project.timeline}
                    </div>
                    <Link href="/contact" className="block">
                      <Button className="w-full btn-glow">
                        Get a Similar Solution <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                {/* Trust signals */}
                <Card className="glass-morphic border border-primary/20">
                  <CardContent className="p-6 space-y-3">
                    <p className="text-sm font-bold text-foreground">Why Rudram?</p>
                    {[
                      "🇦🇺 100% Australian-built — no offshore outsourcing",
                      "📋 Fixed price agreed before any work begins",
                      "📊 Analytics included in every build",
                      "🔒 Your IP, your data — always",
                    ].map((item, i) => (
                      <p key={i} className="text-xs text-muted-foreground">{item}</p>
                    ))}
                  </CardContent>
                </Card>

                {/* Related service links */}
                <Card className="glass-morphic border border-primary/20">
                  <CardContent className="p-6 space-y-3">
                    <p className="text-sm font-bold text-foreground">Related Services</p>
                    <Link href={project.relatedServiceHref} className="flex items-center gap-2 text-sm text-primary hover:underline">
                      <ArrowRight className="h-3.5 w-3.5 flex-shrink-0" />
                      {project.relatedServiceLabel}
                    </Link>
                    <Link href={project.relatedIndustryHref} className="flex items-center gap-2 text-sm text-primary hover:underline">
                      <ArrowRight className="h-3.5 w-3.5 flex-shrink-0" />
                      {project.relatedIndustryLabel}
                    </Link>
                    <Link href="/portfolio" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <ArrowRight className="h-3.5 w-3.5 flex-shrink-0" />
                      View all projects
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── RELATED PROJECTS ── */}
      <section className="w-full py-16 bg-primary/5">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">More Projects</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {related.map((p) => (
              <Link key={p.slug} href={`/portfolio/${p.slug}`} className="group">
                <Card className="glass-morphic border border-primary/20 overflow-hidden hover:border-primary/50 transition-all h-full flex flex-col">
                  <div className={`h-32 bg-gradient-to-br ${gradientMap[p.gradient] || "from-primary/20 to-accent/20"} relative flex items-center justify-center`}>
                    <div className="text-5xl font-black text-foreground/15 tracking-tighter">
                      {p.title.split(" ").map((w) => w[0]).join("")}
                    </div>
                    <Badge className="absolute top-3 left-3 glass-morphic border border-primary/30 text-primary text-xs flex items-center gap-1">
                      {categoryIcons[p.category]} {p.category}
                    </Badge>
                  </div>
                  <CardContent className="p-5 flex flex-col flex-1 space-y-2">
                    <p className="text-xs text-primary font-semibold uppercase tracking-wide">{p.industry}</p>
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-xs text-muted-foreground flex-1">{p.tagline}</p>
                    <div className="flex items-center gap-1 text-xs text-primary mt-auto pt-2">
                      View case study <ArrowRight className="h-3 w-3" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="w-full py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="glass-morphic border border-primary/30 rounded-3xl p-10 md:p-16 text-center space-y-6 shadow-2xl shadow-primary/10 max-w-4xl mx-auto">
            <TrendingUp className="h-14 w-14 text-primary mx-auto animate-float text-glow" />
            <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground/60">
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
