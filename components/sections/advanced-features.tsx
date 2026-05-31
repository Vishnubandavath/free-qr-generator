'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { 
  RefreshCw, PlayCircle, WifiOff, Edit3, Calendar, BarChart3, 
  Smartphone, Monitor, Zap, Layout, Cloud, Save, Layers
} from 'lucide-react';

const ADVANCED_FEATURES = [
  {
    title: "Dynamic Content Engine",
    badge: "Revenue Driver",
    icon: <RefreshCw className="w-8 h-8 text-indigo-600" />,
    description: "Update your QR destination anytime without reprinting. Switch from a website to a PDF or payment page instantly.",
    subFeatures: [
      { icon: <Edit3 className="w-4 h-4" />, label: "Live Editing" },
      { icon: <Calendar className="w-4 h-4" />, label: "Scheduled Redirects" },
      { icon: <Layers className="w-4 h-4" />, label: "A/B Testing" },
      { icon: <BarChart3 className="w-4 h-4" />, label: "Analytics" },
    ],
    color: "indigo"
  },
  {
    title: "Video QR Experience",
    badge: "Viral Engagement",
    icon: <PlayCircle className="w-8 h-8 text-pink-600" />,
    description: "Transform static scans into immersive video experiences. Autoplay product demos or video resumes instantly.",
    subFeatures: [
      { icon: <Smartphone className="w-4 h-4" />, label: "Reels Format" },
      { icon: <Zap className="w-4 h-4" />, label: "Autoplay Intro" },
      { icon: <Monitor className="w-4 h-4" />, label: "Fullscreen Mode" },
      { icon: <Layout className="w-4 h-4" />, label: "Custom CTA" },
    ],
    color: "pink"
  },
  {
    title: "Offline Smart QR",
    badge: "Unique Tech",
    icon: <WifiOff className="w-8 h-8 text-emerald-600" />,
    description: "Built with PWA technology to ensure your QR content works perfectly even in areas with poor internet connection.",
    subFeatures: [
      { icon: <Cloud className="w-4 h-4" />, label: "Cached Data" },
      { icon: <Smartphone className="w-4 h-4" />, label: "Lightweight PWA" },
      { icon: <Save className="w-4 h-4" />, label: "Offline Menu" },
      { icon: <Zap className="w-4 h-4" />, label: "Instant Load" },
    ],
    color: "emerald"
  }
];

export default function AdvancedFeatures() {
  return (
    <section className="py-16 sm:py-20 relative overflow-hidden bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-bold mb-6 shadow-xl">
            <Zap className="w-4 h-4 text-amber-400" />
            2026 Enterprise Standards
          </div>
          <h2 className="text-4xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
            Future-Proof Your <span className="gradient-text">Digital Presence</span>
          </h2>
          <p className="text-lg text-slate-600">
            Reprinting is expensive. Connectivity is unreliable. Static is boring. Our advanced features solve real-world business challenges.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {ADVANCED_FEATURES.map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="premium-card h-full flex flex-col group border border-slate-200 bg-white">
                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  {feature.icon}
                </div>
                
                <div className="mb-4">
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-${feature.color}-100 text-${feature.color}-700`}>
                    {feature.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow text-sm font-medium">
                  {feature.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-50">
                  {feature.subFeatures.map((sub, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-tight text-slate-400">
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
