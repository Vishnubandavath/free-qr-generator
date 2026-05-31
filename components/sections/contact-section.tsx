'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Mail, MessageSquare, Send, Zap } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-white relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-50/50 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <ScrollReveal direction="right">
              <div className="space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6">
                    <MessageSquare className="w-4 h-4" />
                    Get in Touch
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                    Let&apos;s Build the <span className="gradient-text">Future of QR</span> Together.
                  </h2>
                  <p className="mt-6 text-xl text-slate-600 leading-relaxed max-w-lg">
                    Have questions about our enterprise solutions or need custom AI features? Our team is ready to help you scale.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email Us</p>
                      <a href="mailto:business@vsnexos.com" className="text-xl font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                        business@vsnexos.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-all duration-300">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Support</p>
                      <p className="text-xl font-bold text-slate-900">24/7 Global Assistance</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Card */}
            <ScrollReveal direction="left" delay={0.2}>
              <div className="premium-card p-1 shadow-2xl shadow-indigo-500/10">
                <div className="bg-white rounded-[2.2rem] p-8 md:p-12">
                  <h3 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h3>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                        <input 
                          type="text" 
                          placeholder="John Doe"
                          className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                        <input 
                          type="email" 
                          placeholder="john@example.com"
                          className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                      <textarea 
                        rows={4}
                        placeholder="How can we help you?"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white transition-all resize-none"
                      />
                    </div>
                    <button className="w-full py-5 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-[0.98]">
                      Send Message <Send className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
