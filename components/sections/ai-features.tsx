'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Sparkles, Zap, ShieldCheck, MapPin, Smartphone, Languages, Clock, Palette, Eye, ShieldAlert, BadgeCheck, Search, Globe } from 'lucide-react';

const FEATURES = [
  {
    title: "AI Context-Aware Smart QR",
    badge: "Enterprise Trend",
    icon: <Globe className="w-8 h-8 text-indigo-600" />,
    description: "One QR code that intelligently changes behavior based on the scanner's context. Perfect for global campaigns and dynamic routing.",
    subFeatures: [
      { icon: <MapPin className="w-4 h-4" />, label: "Location-based" },
      { icon: <Smartphone className="w-4 h-4" />, label: "Device-aware" },
      { icon: <Languages className="w-4 h-4" />, label: "Auto-Language" },
      { icon: <Clock className="w-4 h-4" />, label: "Time-sensitive" },
    ],
    color: "indigo"
  },
  {
    title: "AI Artistic QR Generator",
    badge: "Viral Potential",
    icon: <Palette className="w-8 h-8 text-pink-600" />,
    description: "Transform boring QR codes into stunning visual art. Generate Anime, Cyberpunk, or Brand-themed designs that stay 100% scannable.",
    subFeatures: [
      { icon: <Sparkles className="w-4 h-4" />, label: "Aesthetic Design" },
      { icon: <Zap className="w-4 h-4" />, label: "High Engagement" },
      { icon: <Eye className="w-4 h-4" />, label: "Brand Visuals" },
      { icon: <Search className="w-4 h-4" />, label: "Full Scanability" },
    ],
    color: "pink"
  },
  {
    title: "SafeScan AI Security",
    badge: "Anti-Phishing",
    icon: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
    description: "The world's first secure AI QR platform. We scan every destination URL for phishing, malware, and domain reputation before redirecting.",
    subFeatures: [
      { icon: <ShieldAlert className="w-4 h-4" />, label: "Phishing Warn" },
      { icon: <BadgeCheck className="w-4 h-4" />, label: "Safe Badge" },
      { icon: <Zap className="w-4 h-4" />, label: "Malware Detect" },
      { icon: <Search className="w-4 h-4" />, label: "URL Scoring" },
    ],
    color: "emerald"
  }
];

export default function AIFeatures() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden bg-white">
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100/30 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-100/30 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            Next-Gen AI Capabilities
          </div>
          <h2 className="text-4xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
            The World&apos;s Most <span className="gradient-text">Intelligent QR Ecosystem</span>
          </h2>
          <p className="text-lg text-slate-600">
            We&apos;re redefining what a QR code can do. Move beyond simple links with our AI-powered routing, artistic generation, and enterprise-grade security.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="premium-card h-full flex flex-col group border border-slate-100">
                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  {feature.icon}
                </div>
                
                <div className="mb-4">
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-${feature.color}-100 text-${feature.color}-700`}>
                    {feature.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                  {feature.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-50">
                  {feature.subFeatures.map((sub, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <span className={`p-1 rounded-md bg-${feature.color}-50 text-${feature.color}-600`}>
                        {sub.icon}
                      </span>
                      {sub.label}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
