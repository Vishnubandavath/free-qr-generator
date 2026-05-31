import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import FeaturesComparison from "@/components/sections/features-comparison";
import QRTypesGrid from "@/components/sections/qr-types-grid";

export const metadata: Metadata = constructMetadata({
  title: "Premium Features - Free QR Code Generator | VSNEXOS",
  description: "Explore all features of VSNEXOS QR Code Generator. 12+ QR types, advanced customization, multiple download formats (PNG, SVG, PDF), dynamic tracking, and more.",
  url: "/features",
  keywords: ["QR Code Features", "Custom QR Generator", "Vector QR Codes", "Professional QR Tools"],
});

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-slate-900 py-16 sm:py-20 md:py-20 sm:py-24 relative overflow-hidden text-white">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 -mr-40 -mt-40 h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-40 -mb-40 h-[600px] w-[600px] rounded-full bg-pink-500/20 blur-3xl" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
              Enterprise-Grade Features, <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Completely Free</span>
            </h1>
            <p className="mt-8 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
              Everything you need to create, manage, and track professional QR codes without limitations or hidden fees.
            </p>
          </div>
        </div>
      </section>
      
      <QRTypesGrid />
      <FeaturesComparison />
    </>
  );
}
