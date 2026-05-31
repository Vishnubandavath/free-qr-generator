'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import Link from 'next/link';

export default function CTABanner() {
  return (
    <section className="py-16 sm:py-20 bg-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <ScrollReveal>
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 px-8 py-16 sm:px-16 sm:py-20 text-center shadow-2xl">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-50"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
                Ready to Upgrade Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">QR Strategy?</span>
              </h2>
              <p className="text-lg text-slate-300 mb-10">
                Join thousands of professionals generating high-quality, customizable QR codes instantly. No credit card required.
              </p>
              
              <Link 
                href="/#generator"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-transform hover:scale-105 hover:shadow-xl active:scale-95"
              >
                Create Your First QR Code
              </Link>
              <p className="mt-4 text-sm text-slate-400 font-medium">It&apos;s 100% free forever.</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
