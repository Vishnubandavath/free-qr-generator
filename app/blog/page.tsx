import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Insights Blog | Free QR Generator - VSNEXOS",
  description: "Explore the latest trends, guides, and insights on QR technology, digital marketing, and secure payments. Stay ahead with VSNEXOS.",
  keywords: ["QR Code Blog", "Digital Marketing Guides", "VSNEXOS Insights", "QR Technology Trends", "Secure QR Codes"],
  openGraph: {
    title: "Insights Blog | Free QR Generator - VSNEXOS",
    description: "Explore the latest trends, guides, and insights on QR technology and digital marketing.",
    url: `${baseUrl}/blog`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "VSNEXOS Blog" }],
  },
  alternates: { canonical: `${baseUrl}/blog` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "VSNEXOS Insights Blog",
  "description": "Guides and articles about QR technology and digital marketing.",
  "url": `${baseUrl}/blog`,
  "publisher": {
    "@type": "Organization",
    "name": "VSNEXOS",
    "logo": {
      "@type": "ImageObject",
      "url": `${baseUrl}/logo_color.png`
    }
  },
  "blogPost": BLOG_POSTS.map(post => ({
    "@type": "BlogPosting",
    "headline": post.title,
    "url": `${baseUrl}/blog/${post.slug}`,
    "datePublished": post.date,
    "image": post.image,
    "author": {
      "@type": "Person",
      "name": post.author
    }
  }))
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
            <BookOpen className="w-4 h-4" />
            Insights & Guides
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            The <span className="gradient-text">VSNEXOS Blog</span>
          </h1>
          <p className="text-xl text-slate-600">
            Deep dives into the world of AI-powered QR technology, secure payments, and modern marketing strategies.
          </p>
        </ScrollReveal>

        {/* Featured Post */}
        <ScrollReveal className="mb-16">
          <Link href={`/blog/${BLOG_POSTS[0].slug}`} className="group block relative overflow-hidden rounded-[3rem] bg-white shadow-premium border border-slate-100">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-80 lg:h-auto overflow-hidden">
                <Image 
                  src={BLOG_POSTS[0].image} 
                  alt={BLOG_POSTS[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm font-bold text-indigo-600 mb-6">
                  <span className="px-3 py-1 rounded-full bg-indigo-50">{BLOG_POSTS[0].category}</span>
                  <span className="text-slate-400">|</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {BLOG_POSTS[0].date}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors">
                  {BLOG_POSTS[0].title}
                </h2>
                <p className="text-lg text-slate-600 mb-8 line-clamp-3">
                  {BLOG_POSTS[0].excerpt}
                </p>
                <div className="flex items-center gap-2 text-indigo-600 font-bold group-hover:gap-4 transition-all">
                  Read Full Article <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </Link>
        </ScrollReveal>

        {/* Post Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(1).map((post, idx) => (
            <ScrollReveal key={post.id} delay={idx * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full premium-card !p-0 border border-slate-100 bg-white overflow-hidden">
                <div className="relative h-60 overflow-hidden">
                  <Image 
                    src={post.image} 
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700">
                      {post.category}
                    </span>
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 mb-8 line-clamp-2 text-sm leading-relaxed flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-bold text-indigo-600">
                    Read More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
