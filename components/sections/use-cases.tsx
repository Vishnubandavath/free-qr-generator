'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { QrCode, Wifi, UtensilsCrossed, Camera, CreditCard, Calendar } from 'lucide-react';

const useCases = [
  {
    icon: QrCode,
    title: 'Business Card QR',
    description: 'Share your contact information instantly with a scannable QR code.',
    href: '/vcard-qr-code',
  },
  {
    icon: Wifi,
    title: 'WiFi QR',
    description: 'Let guests connect to your WiFi network without typing passwords.',
    href: '/wifi-qr-code',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant Menu QR',
    description: 'Display your digital menu for customers to scan and browse.',
    href: '/menu-qr-code',
  },
  {
    icon: Camera,
    title: 'Instagram QR',
    description: 'Grow your social media following with easy profile access.',
    href: '/url-qr-code',
  },
  {
    icon: CreditCard,
    title: 'UPI Payment QR',
    description: 'Accept payments seamlessly with UPI QR codes.',
    href: '/payment-qr-code',
  },
  {
    icon: Calendar,
    title: 'Event QR',
    description: 'Share event details and add them to calendars instantly.',
    href: '/event',
  },
];

export default function UseCases() {
  return (
    <section className="bg-white py-16 sm:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 text-slate-500 text-xs font-black uppercase tracking-widest mb-6 border border-slate-100">
            Use Case Gallery
          </div>
          <h2 className="text-4xl md:text-4xl font-black tracking-tight text-slate-900 mb-6">
            Endless <span className="gradient-text">Possibilities</span>
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Discover the many ways to use intelligent QR codes for your business and personal needs. Built for the future of scannable tech.
          </p>
        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={useCase.href}
                className="group block h-full premium-card border border-slate-100 bg-white"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-slate-900 transition-colors duration-500">
                  <useCase.icon className="h-8 w-8 text-indigo-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors leading-tight">
                  {useCase.title}
                </h3>
                <p className="text-slate-500 font-medium leading-relaxed mb-6">
                  {useCase.description}
                </p>
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 opacity-0 group-hover:opacity-100 transition-all group-hover:gap-4">
                  Explore Now <span className="text-lg">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
