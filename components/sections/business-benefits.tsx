'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { TrendingUp, Users, Smartphone, Globe2 } from 'lucide-react';

export default function BusinessBenefits() {
  const benefits = [
    {
      title: 'Drive Offline to Online',
      desc: 'Seamlessly bridge the gap between physical marketing materials and your digital presence.',
      icon: Smartphone,
    },
    {
      title: 'Increase Engagement',
      desc: 'Make it effortless for customers to interact with your brand, leave reviews, or make payments.',
      icon: Users,
    },
    {
      title: 'Track Performance',
      desc: 'Use dynamic QR codes to measure scan rates and optimize your marketing campaigns.',
      icon: TrendingUp,
    },
    {
      title: 'Global Reach',
      desc: 'Connect with an international audience by providing instant access to localized content.',
      icon: Globe2,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="right">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
              Empower Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Business Growth</span>
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              QR codes are more than just shortcuts. They are powerful marketing tools that drive engagement, increase conversions, and provide measurable insights into customer behavior.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 rounded-xl bg-white text-slate-900 font-bold hover:bg-slate-100 transition-colors">
                Start Creating
              </button>
              <button className="px-8 py-4 rounded-xl border border-slate-700 hover:border-slate-500 transition-colors font-bold">
                Learn More
              </button>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <ScrollReveal key={i} delay={i * 0.1} direction="up">
                  <div className="glass-panel !bg-slate-800/50 !border-slate-700 p-6 rounded-2xl hover:!border-indigo-500 transition-colors h-full">
                    <Icon className="w-8 h-8 text-indigo-400 mb-4" />
                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-slate-400">{benefit.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
