import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import LastUpdated from "@/components/ui/last-updated";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Disclaimer - VSNEXOS | Professional QR Solutions",
  description: "Read the disclaimer for VSNEXOS QR code generator. Understand the limitations of liability and the nature of our free AI-powered tools.",
  alternates: { canonical: `${baseUrl}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-16 sm:py-20">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <ScrollReveal className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-amber-50 text-amber-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Disclaimer</h1>
          </div>
          <p className="text-slate-500 font-medium mb-10 pb-6 border-b border-slate-100">Last updated: <LastUpdated /></p>
          
          <div className="prose prose-slate prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. General Information</h2>
            <p className="text-slate-600 leading-relaxed">
              The information provided by VSNEXOS (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) on free-qr-generator.vsnexos.com (the &quot;Site&quot;) is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. External Links Disclaimer</h2>
            <p className="text-slate-600 leading-relaxed">
              The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, reliability, availability, or completeness by us.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Professional Disclaimer</h2>
            <p className="text-slate-600 leading-relaxed">
              The Site cannot and does not contain professional advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of professional advice.
            </p>
    
            <div className="mt-12 p-8 rounded-3xl bg-indigo-50 border border-indigo-100">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
                <h3 className="text-xl font-bold text-slate-900">Limitation of Liability</h3>
              </div>
              <p className="text-slate-600 leading-relaxed italic">
                Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information on the site is solely at your own risk.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
