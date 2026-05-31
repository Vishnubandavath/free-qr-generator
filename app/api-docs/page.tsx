import type { Metadata } from "next";
import { Code, Terminal, Webhook, Zap } from "lucide-react";
import CTABanner from "@/components/sections/cta-banner";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "API Documentation - Free QR Code Generator | VSNEXOS",
  description: "Integrate VSNEXOS QR Code Generator into your application. Explore our REST API for dynamic QR generation, tracking, and management.",
  alternates: { canonical: `${baseUrl}/api-docs` },
};

export default function APIDocsPage() {
  return (
    <>
      <section className="bg-slate-900 py-16 sm:py-20 md:py-20 sm:py-24 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-3xl" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Powerful <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">REST API</span>
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
              Integrate world-class QR code generation directly into your application. Coming soon.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Developer Features</h2>
            <p className="text-lg text-slate-600">Everything you need to automate QR code generation.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass-panel p-8 rounded-3xl border border-slate-200 bg-white">
              <Code className="w-10 h-10 text-indigo-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Simple Integration</h3>
              <p className="text-slate-600">Well-documented RESTful endpoints that return standard JSON. SDKs for popular languages coming soon.</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-slate-200 bg-white">
              <Zap className="w-10 h-10 text-pink-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">High Performance</h3>
              <p className="text-slate-600">Global edge network ensures sub-50ms response times for QR generation globally.</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-slate-200 bg-white">
              <Terminal className="w-10 h-10 text-cyan-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Batch Generation</h3>
              <p className="text-slate-600">Generate thousands of unique QR codes in a single API call. Perfect for events and ticketing.</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-slate-200 bg-white">
              <Webhook className="w-10 h-10 text-emerald-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Webhooks</h3>
              <p className="text-slate-600">Receive real-time notifications when your dynamic QR codes are scanned.</p>
            </div>
          </div>

          <div className="glass-panel p-10 rounded-3xl border border-indigo-200 bg-indigo-50 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">API Coming Q4 2026</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              We are currently finalizing our public API infrastructure. Join the waitlist to get early access and free beta credits.
            </p>
            <form className="max-w-md mx-auto flex gap-2">
              <input type="email" placeholder="Developer Email" className="flex-1 rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:border-indigo-500" />
              <button type="button" className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
                Join Waitlist
              </button>
            </form>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
