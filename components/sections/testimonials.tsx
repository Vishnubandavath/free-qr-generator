'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    name: 'Nilesh Kumar Singh',
    role: 'Product Manager',
    content: 'VSNEXOS QR transformed our print campaigns. The ability to customize the design to match our brand guidelines is a game-changer.',
    avatar: 'NS'
  },
  {
    name: 'Nanduu',
    role: 'Creative Lead',
    content: 'We use their PDF QR codes for our digital menus. It is incredibly fast, and my customers love the instant loading speed. Best of all, it is free!',
    avatar: 'N'
  },
  {
    name: 'Yashwanth Sukumar',
    role: 'Tech Consultant',
    content: 'I generate hundreds of vCard and Event QR codes for conferences. The UI is sleek, modern, and it never crashes. Highly recommended.',
    avatar: 'YS'
  },
  {
    name: 'Nilesh Kumar Singh',
    role: 'Digital Strategist',
    content: 'The SafeScan AI feature gives our users peace of mind. It is rare to find such high-level security in a free tool.',
    avatar: 'NS'
  },
  {
    name: 'Nanduu',
    role: 'UX Designer',
    content: 'The artistic QR generation is pure magic. Our scan rates increased by 40% after switching to these designs.',
    avatar: 'N'
  },
  {
    name: 'Yashwanth Sukumar',
    role: 'Business Owner',
    content: 'Reliable, fast, and beautifully designed. VSNEXOS is the only QR platform we trust for our enterprise needs.',
    avatar: 'YS'
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-50/50 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-50/50 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
            <Star className="w-4 h-4 fill-current" />
            Trusted by Thousands
          </div>
          <h2 className="text-4xl md:text-4xl font-extrabold text-slate-900 mb-6">
            Loved by <span className="gradient-text">Professionals</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See why leading businesses and creative teams choose VSNEXOS for their intelligent QR solutions.
          </p>
        </ScrollReveal>

        {/* Carousel Container */}
        <div className="relative overflow-hidden py-10">
          <motion.div 
            className="flex gap-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 30, 
              ease: "linear", 
              repeat: Infinity 
            }}
            style={{ width: "max-content" }}
          >
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div 
                key={i} 
                className="w-[350px] md:w-[450px] premium-card border border-slate-100 bg-white p-10 relative group"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-50 group-hover:text-indigo-50 transition-colors" />
                
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, starIdx) => (
                    <Star key={starIdx} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-slate-700 italic text-lg leading-relaxed mb-10 relative z-10">
                  &quot;{t.content}&quot;
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-black text-lg shadow-lg">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-indigo-600 font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          
          {/* Gradient Overlays */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
