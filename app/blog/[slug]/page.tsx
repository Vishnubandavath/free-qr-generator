import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Calendar, User, ArrowLeft, HelpCircle } from "lucide-react";

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      images: [{ url: post.image }],
    },
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const baseUrl = "https://free-qr-generator.vsnexos.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": post.image,
    "datePublished": post.date,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "VSNEXOS",
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/logo_color.png`
      }
    },
    "description": post.excerpt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`
    }
  };

  const faqJsonLd = post.faqs ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": post.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Hero Header */}
      <section className="relative h-[60vh] min-h-[400px] w-full">
        <Image 
          src={post.image} 
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <ScrollReveal>
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 text-indigo-300 font-bold mb-8 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Blog
              </Link>
              <div className="flex items-center justify-center gap-4 text-sm font-bold text-indigo-200 mb-6">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20">{post.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                {post.title}
              </h1>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 sm:py-20 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal delay={0.2}>
            <div 
              className="prose prose-slate prose-lg md:prose-xl max-w-none prose-headings:font-extrabold prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </ScrollReveal>

          {/* FAQ Section for Blog */}
          {post.faqs && post.faqs.length > 0 && (
            <ScrollReveal delay={0.3} className="mt-24 pt-24 border-t border-slate-100">
              <div className="flex items-center gap-2 text-indigo-600 font-bold mb-8">
                <HelpCircle className="w-6 h-6" />
                Article FAQ
              </div>
              <div className="space-y-6">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="premium-card bg-slate-50 border-none">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{faq.question}</h4>
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Author Footer */}
          <ScrollReveal delay={0.4} className="mt-24 p-12 rounded-[2.5rem] bg-indigo-50 border border-indigo-100 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-24 h-24 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-600">
              <User className="w-12 h-12" />
            </div>
            <div>
              <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-1">Written By</p>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{post.author}</h3>
              <p className="text-slate-600">Expert in AI technology and digital marketing systems at VSNEXOS.</p>
            </div>
          </ScrollReveal>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-12 text-center">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 3).map((relatedPost, idx) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group premium-card bg-white">
                  <div className="relative h-48 mb-6 overflow-hidden rounded-2xl">
                    <Image src={relatedPost.image} alt={relatedPost.title} fill className="object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{relatedPost.title}</h3>
                  <p className="text-slate-600 text-sm line-clamp-2">{relatedPost.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24 container mx-auto px-4">
        <div className="max-w-4xl mx-auto gradient-bg rounded-[3rem] p-12 md:p-16 text-center text-white shadow-2xl shadow-indigo-500/20">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Ready to Create Your Own Smart QR?</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join thousands of businesses using VSNEXOS to drive engagement and secure their digital presence.
          </p>
          <Link 
            href="/#generator" 
            className="inline-flex h-16 items-center justify-center rounded-2xl bg-white px-10 text-lg font-bold text-indigo-600 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            Generate Free QR Now
          </Link>
        </div>
      </section>
    </main>
  );
}
