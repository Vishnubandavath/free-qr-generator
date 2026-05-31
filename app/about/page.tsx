import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Shield, Target, Users, Zap, Globe, Sparkles } from "lucide-react";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "About Us | Free QR Generator - VSNEXOS",
  description: "Learn about the mission behind Free QR Generator by VSNEXOS. We provide professional-grade, secure, and customizable QR tools for everyone, for free.",
  alternates: { canonical: `${baseUrl}/about` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "mainEntity": {
    "@type": "Organization",
    "name": "VSNEXOS",
    "url": baseUrl,
    "logo": `${baseUrl}/logo_color.png`,
    "description": "Premium Free QR Code Generator platform by VSNEXOS."
  },
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About Us",
        "item": `${baseUrl}/about`
      }
    ]
  }
};

const VALUES = [
  {
    icon: <Shield className="w-8 h-8 text-indigo-600" />,
    title: "Security First",
    description: "In an era of rising cyber threats, we prioritize user safety with SafeScan AI technology."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-pink-600" />,
    title: "Creative Innovation",
    description: "We bridge the gap between utility and art with AI-generated artistic QR codes."
  },
  {
    icon: <Zap className="w-8 h-8 text-emerald-600" />,
    title: "Frictionless Speed",
    description: "Our infrastructure is optimized for lightning-fast generation and instant redirection."
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
            <Users className="w-4 h-4" />
            Our Mission
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            Empowering the World with <span className="gradient-text">Smarter Connections</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            VSNEXOS was founded in 2026 to redefine how humans and machines interact through scannable technology. We believe a QR code should be more than just a link—it should be an intelligent, secure, and beautiful gateway.
          </p>
        </ScrollReveal>

        {/* Story Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-32">
          <ScrollReveal direction="right">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-premium border border-slate-100 bg-slate-50">
               <div className="absolute inset-0 flex items-center justify-center">
                  <Globe className="w-32 h-32 text-indigo-200 animate-pulse-glow" />
               </div>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left" delay={0.2}>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Why We Built VSNEXOS</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Most QR tools today are outdated, filled with ads, and lack basic security features. We saw a need for a professional-grade platform that combines AI artistic capabilities with enterprise-level security.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Whether you are a small business owner, a marketing professional, or a tech enthusiast, VSNEXOS provides you with the tools to create QR codes that aren&apos;t just functional—they are future-proof.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-3xl font-black text-indigo-600 mb-1">100%</div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Free Forever</p>
                </div>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-3xl font-black text-pink-600 mb-1">AI</div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Powered Tech</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Values Section */}
        <section className="bg-slate-50/50 py-16 sm:py-20 rounded-[3rem] border border-slate-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-16">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {VALUES.map((value, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1} className="premium-card bg-white border-none shadow-sm">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
