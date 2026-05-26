import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Twitter, Linkedin, ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import blogContent from "@/app/content/blog.json";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogContent.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogContent.posts.find((p) => p.slug === slug);
  if (!post) return {};
  const author = blogContent.authors.find((a) => a.id === post.authorId);
  return {
    title: post.title,
    description: post.excerpt,
    authors: author ? [{ name: author.name }] : [],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      locale: "en_AU",
      images: [{ url: post.image, width: 800, height: 600, alt: post.title }],
    },
    alternates: { canonical: `https://rudramdata.com/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogContent.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const author = blogContent.authors.find((a) => a.id === post.authorId);
  const formattedDate = new Date(post.date).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  /* Related posts — same category, exclude self */
  const related = blogContent.posts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 2);

  /* JSON-LD article schema */
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image,
    "datePublished": post.date,
    "author": author
      ? { "@type": "Person", "name": author.name, "jobTitle": author.role }
      : undefined,
    "publisher": {
      "@type": "Organization",
      "name": "Rudram Data Solutions",
      "logo": { "@type": "ImageObject", "url": "https://rudramdata.com/images/logo.png" }
    },
    "mainEntityOfPage": { "@type": "WebPage", "@id": `https://rudramdata.com/blog/${slug}` }
  };

  return (
    <article className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* ── HERO IMAGE ── */}
      <header className="relative w-full h-[55vh] text-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 z-10" />
        </div>
        <div className="container px-4 md:px-6 relative z-20 flex flex-col justify-end h-full pb-16">
          <div className="space-y-4 max-w-4xl mx-auto text-left">
            <Badge className="bg-primary/80 text-primary-foreground border-none">{post.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-neutral-300 text-sm">
              {author && (
                <div className="flex items-center gap-2">
                  <Image src={author.avatar} alt={author.name} width={28} height={28} className="rounded-full" />
                  <User className="h-3.5 w-3.5" />
                  <span>{author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={post.date}>{formattedDate}</time>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── BODY ── */}
      <div className="relative bg-background py-14 lg:py-20">
        <div className="absolute inset-0 -z-10 opacity-25 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/10 to-accent/10" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat"
            style={{ maskImage: "radial-gradient(ellipse at center, white 20%, transparent 70%)" }} />
        </div>

        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto">

            {/* ── MAIN CONTENT ── */}
            <main className="lg:col-span-8">
              {/* Back link */}
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="h-4 w-4" /> Back to Blog
              </Link>

              <Card className="glass-morphic border-primary/20 p-6 md:p-10">
                <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground
                  prose-headings:text-foreground prose-a:text-primary prose-strong:text-foreground
                  prose-p:leading-relaxed prose-p:mb-5">
                  {post.content.split("\n\n").map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </Card>

              {/* ── INTERNAL LINKS ── */}
              <div className="mt-10 p-6 glass-morphic border border-primary/20 rounded-2xl">
                <p className="text-sm font-semibold text-primary mb-4 uppercase tracking-wide">Related Services</p>
                <div className="flex flex-wrap gap-3">
                  {post.category === "Web Development" && (
                    <>
                      <Link href="/services/web-development"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">Web Development Packages <ArrowRight className="h-3.5 w-3.5 ml-1" /></Button></Link>
                      <Link href="/services/web-development/perth"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">Web Development Perth</Button></Link>
                      <Link href="/services/web-development/trades"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">Tradie Websites</Button></Link>
                    </>
                  )}
                  {(post.category === "Software" || post.category === "App Development") && (
                    <>
                      <Link href="/services/app-development"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">App & Software Packages <ArrowRight className="h-3.5 w-3.5 ml-1" /></Button></Link>
                      <Link href="/services/app-development/crm"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">Custom CRM</Button></Link>
                      <Link href="/services/app-development/perth"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">App Development Perth</Button></Link>
                    </>
                  )}
                  {post.category === "Case Study" && (
                    <>
                      <Link href="/portfolio"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">View Our Portfolio <ArrowRight className="h-3.5 w-3.5 ml-1" /></Button></Link>
                      <Link href="/services/app-development/ios-android"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">iOS & Android Apps</Button></Link>
                    </>
                  )}
                  {(post.category === "Strategy" || post.category === "Tips" || post.category === "Trends") && (
                    <>
                      <Link href="/services"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">All Services <ArrowRight className="h-3.5 w-3.5 ml-1" /></Button></Link>
                      <Link href="/contact"><Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">Book a Free Call</Button></Link>
                    </>
                  )}
                </div>
              </div>
            </main>

            {/* ── SIDEBAR ── */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                {/* Author card */}
                {author && (
                  <Card className="glass-morphic border-primary/20 p-5 text-center">
                    <Image src={author.avatar} alt={author.name} width={72} height={72} className="rounded-full mx-auto mb-3" />
                    <p className="font-bold text-foreground">{author.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{author.role}</p>
                  </Card>
                )}

                {/* Share */}
                <Card className="glass-morphic border-primary/20 p-5">
                  <p className="font-semibold text-center text-primary mb-3 text-sm">Share This Post</p>
                  <div className="flex justify-center gap-3">
                    <Button variant="outline" size="icon" className="glass-morphic border-primary/20">
                      <Twitter className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="glass-morphic border-primary/20">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>

                {/* CTA */}
                <Card className="glass-morphic border-primary/30 p-5 text-center space-y-3">
                  <p className="font-bold text-foreground text-sm">Ready to get started?</p>
                  <p className="text-xs text-muted-foreground">Free quote. No obligation. Australian-built.</p>
                  <Link href="/contact" className="block">
                    <Button className="w-full btn-glow text-sm">
                      Get a Free Quote <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </Card>
              </div>
            </aside>
          </div>

          {/* ── RELATED POSTS ── */}
          {related.length > 0 && (
            <div className="mt-16 max-w-6xl mx-auto">
              <h2 className="text-xl font-bold text-foreground mb-6">Related Articles</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="group">
                    <Card className="glass-morphic border-primary/20 overflow-hidden hover:border-primary/50 transition-colors">
                      <div className="relative h-40">
                        <Image src={r.image} alt={r.title} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <Badge className="absolute top-3 left-3 bg-primary/80 text-primary-foreground border-none text-xs">{r.category}</Badge>
                      </div>
                      <div className="p-4 space-y-1">
                        <p className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm leading-snug">{r.title}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">{r.excerpt}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ── BOTTOM CTA ── */}
          <div className="mt-16 max-w-3xl mx-auto text-center p-8 md:p-12 rounded-3xl glass-morphic border border-primary/30 shadow-2xl shadow-primary/10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">{blogContent.postCta.headline}</h2>
            <p className="text-muted-foreground mb-6">Fixed price. Australian-built. Free discovery call.</p>
            <Link href="/contact">
              <Button size="lg" className="btn-glow px-8 py-6 text-lg">
                {blogContent.postCta.ctaText} <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
