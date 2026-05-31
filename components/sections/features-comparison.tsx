'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function FeaturesComparison() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Why We Are <span className="gradient-text">Different</span>
          </h2>
          <p className="text-lg text-slate-600">
            See how VSNEXOS QR compares to typical QR code generators.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="glass-panel rounded-3xl overflow-hidden shadow-xl border border-slate-200">
            <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200">
              <div className="p-6 text-left font-bold text-slate-500 uppercase tracking-wider text-sm">Feature</div>
              <div className="p-6 text-center font-bold text-slate-900 text-lg bg-indigo-50/50">VSNEXOS QR</div>
              <div className="p-6 text-center font-bold text-slate-500 text-lg">Others</div>
            </div>
            
            {[
              { name: 'Cost', us: '100% Free Forever', them: 'Free Trial / Paid' },
              { name: 'High-Res Export (SVG/PDF)', us: true, them: 'Paid Only' },
              { name: 'Custom Logos', us: true, them: 'Paid Only' },
              { name: 'Gradient Colors', us: true, them: false },
              { name: 'No Signup Required', us: true, them: false },
              { name: 'Data Privacy', us: 'Strict (Local)', them: 'Data Collection' },
            ].map((feature, i) => (
              <div key={i} className="grid grid-cols-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                <div className="p-4 sm:p-6 text-sm sm:text-base font-medium text-slate-700 flex items-center">{feature.name}</div>
                <div className="p-4 sm:p-6 text-center bg-indigo-50/20 border-x border-slate-100 flex items-center justify-center">
                  {typeof feature.us === 'boolean' ? (
                    feature.us ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <XCircle className="w-6 h-6 text-red-500" />
                  ) : (
                    <span className="font-semibold text-emerald-600 text-sm sm:text-base">{feature.us}</span>
                  )}
                </div>
                <div className="p-4 sm:p-6 text-center flex items-center justify-center">
                  {typeof feature.them === 'boolean' ? (
                    feature.them ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <XCircle className="w-6 h-6 text-slate-300" />
                  ) : (
                    <span className="font-medium text-slate-500 text-sm sm:text-base">{feature.them}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
