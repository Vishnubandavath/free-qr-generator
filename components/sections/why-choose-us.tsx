'use client';

import { motion } from 'framer-motion';
import { Zap, UserX, Monitor, Download, Palette, Shield } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast Generation',
    description: 'Generate QR codes instantly with real-time preview as you type.',
  },
  {
    icon: UserX,
    title: 'No Signup Required',
    description: 'Start creating QR codes immediately without creating an account.',
  },
  {
    icon: Monitor,
    title: 'Works on All Devices',
    description: 'Fully responsive design that works perfectly on any screen size.',
  },
  {
    icon: Download,
    title: 'High Quality Downloads',
    description: 'Download in PNG, SVG, JPG, or PDF formats for any use case.',
  },
  {
    icon: Palette,
    title: 'Easy Customization',
    description: 'Customize colors, shapes, logos, and styles to match your brand.',
  },
  {
    icon: Shield,
    title: 'Secure & Local',
    description: 'All QR codes generated locally in your browser for maximum privacy.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-500 text-xs font-black uppercase tracking-widest mb-6 border border-slate-200 shadow-sm">
            Core Advantage
          </div>
          <h2 className="text-4xl md:text-4xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Why Choose <span className="gradient-text">VSNEXOS QR?</span>
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            The premium choice for professional QR code generation. Built for performance, designed for privacy, and 100% AdSense friendly.
          </p>
        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="premium-card border border-slate-200 bg-white h-full">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-slate-900 transition-colors duration-500 border border-slate-100 group-hover:border-transparent">
                  <feature.icon className="h-8 w-8 text-indigo-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight">{feature.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
