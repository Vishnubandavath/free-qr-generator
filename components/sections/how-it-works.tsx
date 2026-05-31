'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { MousePointer2, Settings2, Download, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    title: "Choose Type",
    description: "Select from URL, WiFi, vCard, or payment QR types to get started.",
    icon: <MousePointer2 className="w-8 h-8 text-indigo-600" />,
    color: "indigo"
  },
  {
    title: "Customize Design",
    description: "Add your logo, pick custom colors, and choose unique dot styles.",
    icon: <Settings2 className="w-8 h-8 text-pink-600" />,
    color: "pink"
  },
  {
    title: "Download & Share",
    description: "Export in high-resolution PNG, SVG, or PDF formats instantly.",
    icon: <Download className="w-8 h-8 text-emerald-600" />,
    color: "emerald"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 text-slate-600 text-sm font-bold mb-6 border border-slate-100">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Simple 3-Step Process
          </div>
          <h2 className="text-4xl md:text-4xl font-extrabold text-slate-900 mb-6">
            How it <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-slate-600">
            Creating a professional QR code has never been easier. Follow our simple workflow to generate scannable assets for your business.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />

          <div className="grid md:grid-cols-3 gap-12 lg:gap-24">
            {STEPS.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="flex flex-col items-center text-center group">
                  <div className={`w-24 h-24 rounded-full bg-white border-8 border-slate-50 flex items-center justify-center mb-8 shadow-xl transition-all duration-500 group-hover:border-${step.color}-50 group-hover:scale-110`}>
                    <div className={`w-16 h-16 rounded-full bg-${step.color}-50 flex items-center justify-center transition-colors duration-500`}>
                      {step.icon}
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-4xl font-black text-slate-50 -z-10 group-hover:text-indigo-50 transition-colors">
                      0{idx + 1}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
