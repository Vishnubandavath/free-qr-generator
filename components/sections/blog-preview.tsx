'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { BLOG_POSTS } from '@/lib/blog-data';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';

export default function BlogPreview() {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(79,70,229,0.03)_0,transparent_50%)] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            Stay Updated
          </div>
          <h2 className="text-4xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Latest from our <span className="gradient-text">Blog</span>
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Expert insights into QR technology, AI trends, and digital marketing strategies to grow your business.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {latestPosts.map((post, idx) => (
            <ScrollReveal key={post.id} delay={idx * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full premium-card !p-0 border border-slate-100 bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative h-56 overflow-hidden">
                  <Image 
                    src={post.image} 
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-black text-indigo-600 shadow-sm uppercase tracking-widest border border-white/20">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                    <span className="mx-2">•</span>
                    <span>5 min read</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-8 flex-grow font-medium">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-black text-indigo-600 group-hover:gap-4 transition-all uppercase tracking-widest">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-50 hover:border-indigo-200 transition-all shadow-sm"
          >
            View All Articles <ArrowRight className="w-5 h-5" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
