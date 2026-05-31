'use client';

import { QR_TYPES } from '@/types/qr';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

export default function QRTypesGrid() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Everything You Need, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">All in One Place</span>
          </h2>
          <p className="text-lg text-slate-600">
            From basic URLs to complex WiFi configurations and crypto payments, generate exactly the type of QR code you need.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {QR_TYPES.map((type, index) => {
            const Icon = type.icon;
            return (
              <ScrollReveal key={type.value} delay={index * 0.05} direction="up">
                <div className="group h-full glass-panel border border-slate-200 hover:border-indigo-300 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-slate-50 hover:bg-white cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-pink-500 group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{type.label}</h3>
                  <p className="text-sm text-slate-600">{type.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
