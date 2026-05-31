import type { Metadata } from "next";
import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Pricing | Free QR Generator - VSNEXOS",
  description: "VSNEXOS QR is 100% free forever. No subscriptions, no hidden fees, no credit card required. Get enterprise-grade QR generation for free.",
  url: "/pricing",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Pricing - Free QR Generator | VSNEXOS",
  "description": "VSNEXOS QR is 100% free forever. No subscriptions, no hidden fees, no credit card required.",
  "url": `${BASE_URL}/pricing`,
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": BASE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Pricing",
        "item": `${BASE_URL}/pricing`
      }
    ]
  }
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-slate-50 py-16 sm:py-20 md:py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-indigo-100 to-transparent rounded-full blur-3xl opacity-50" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Simple Pricing. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">Always Free.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
              Why pay for basic QR codes? We believe professional QR generation should be accessible to everyone.
            </p>
          </div>
          
          <div className="mt-16 mx-auto max-w-lg">
            <div className="glass-panel border-2 border-indigo-500 rounded-3xl p-8 sm:p-10 text-center relative shadow-2xl shadow-indigo-500/10 bg-white">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white font-bold px-4 py-1 rounded-full text-sm uppercase tracking-widest shadow-md">
                Pro Plan
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Everything Included</h3>
              <div className="flex justify-center items-end gap-1 mb-8">
                <span className="text-4xl font-extrabold text-slate-900">$0</span>
                <span className="text-slate-500 font-medium pb-1">/ forever</span>
              </div>
              
              <ul className="space-y-4 text-left mb-10">
                {[
                  'Unlimited QR Codes',
                  'High-Res Downloads (PNG, SVG, WEBP, PDF)',
                  'Custom Colors & Gradients',
                  'Logo Uploads',
                  '12+ Dynamic QR Types',
                  'No Expiration Date',
                  'Commercial Use Allowed'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link href="/#generator" className="block w-full rounded-2xl bg-slate-900 py-4 font-bold text-white transition-all hover:bg-slate-800 hover:shadow-lg active:scale-95 text-center">
                Start Creating Free
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
