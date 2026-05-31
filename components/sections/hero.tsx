'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-24 sm:pt-32 pb-16 sm:pb-24 lg:pb-32">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-pink-200/50 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.05)_0,transparent_50%)] blur-2xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/50 px-4 py-1.5 text-xs font-semibold text-indigo-700 backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Professional Free QR Generator | VSNEXOS</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-4xl text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
          >
            Generate <span className="gradient-text">Professional QR Codes</span> for Free
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-slate-600 font-medium"
          >
            Create high-quality, customizable QR codes for your business, social media, and more. No registration required, fast and secure.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 sm:mt-10 flex flex-col w-full sm:w-auto gap-4 sm:flex-row sm:justify-center items-center"
          >
            <Link
              href="/#generator"
              className="relative w-full sm:w-auto group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-pink-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-1 overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-pink-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center gap-2">
                Start Creating Free <Zap className="h-4 w-4" />
              </span>
            </Link>
            
            <Link
              href="/templates"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border-2 border-slate-200 bg-white/50 backdrop-blur-sm px-8 py-4 text-base font-bold text-slate-700 shadow-sm transition-all hover:border-indigo-300 hover:bg-white hover:text-indigo-600 hover:shadow-md hover:-translate-y-1"
            >
              View Templates
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-10 text-sm font-semibold text-slate-600"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Free Forever
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              No Signup Required
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-emerald-500" />
              Privacy Focused
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
