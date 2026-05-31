import type { Metadata } from "next";
import LastUpdated from "@/components/ui/last-updated";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Terms and Conditions | Free QR Generator - VSNEXOS",
  description: "Read the Terms and Conditions for using Free QR Generator by VSNEXOS. Learn about our service offerings, acceptable use policies, and liability terms.",
  openGraph: {
    title: "Terms and Conditions | Free QR Generator - VSNEXOS",
    description: "Read our full Terms and Conditions to understand the user agreement and guidelines.",
    url: `${baseUrl}/terms-and-conditions`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "Terms and Conditions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | Free QR Generator - VSNEXOS",
    description: "Read our terms and conditions.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/terms-and-conditions` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Terms and Conditions - Free QR Generator | VSNEXOS",
  "description": "User agreement and acceptable use policy for generating custom QR codes on the VSNEXOS platform.",
  "url": `${baseUrl}/terms-and-conditions`,
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Terms & Conditions",
        "item": `${baseUrl}/terms-and-conditions`
      }
    ]
  }
};

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200 bg-white shadow-sm">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900">Terms and Conditions</h1>
          <p className="text-slate-500 font-medium mb-10 pb-6 border-b border-slate-100">Last updated: <LastUpdated /></p>
          
          <div className="prose prose-slate prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="text-slate-600 leading-relaxed">
              By accessing and using VSNEXOS QR (&quot;the Service&quot;), you accept and agree to be bound by the terms and provisions of this agreement. 
              If you do not agree to abide by these terms, please do not use this service.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Description of Service</h2>
            <p className="text-slate-600 leading-relaxed">
              VSNEXOS QR provides users with tools to generate, customize, and download QR codes. 
              The basic generation of static QR codes is provided free of charge for both personal and commercial use.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Acceptable Use</h2>
            <p className="text-slate-600 leading-relaxed">
              You agree not to use the Service to generate QR codes that:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-2">
              <li>Direct users to malicious websites, malware, or phishing schemes (Quishing).</li>
              <li>Promote illegal activities, hate speech, or explicit content.</li>
              <li>Violate the intellectual property rights of others.</li>
              <li>Attempt to bypass or exploit the Service infrastructure.</li>
            </ul>
            <p className="text-slate-600 leading-relaxed mt-4">
              We reserve the right to disable or block any QR codes that violate these terms without prior notice.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Intellectual Property</h2>
            <p className="text-slate-600 leading-relaxed">
              The Service and its original content, features, and functionality are owned by VSNEXOS and are protected by international copyright, trademark, and other intellectual property laws. 
              However, you retain all ownership rights to the specific content and destinations you encode within your QR codes.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Disclaimer of Warranties</h2>
            <p className="text-slate-600 leading-relaxed">
              The Service is provided on an &quot;as is&quot; and &quot;as available&quot; basis. VSNEXOS makes no warranties, expressed or implied, 
              and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, 
              fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. Limitation of Liability</h2>
            <p className="text-slate-600 leading-relaxed">
              In no event shall VSNEXOS or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, 
              or due to business interruption) arising out of the use or inability to use the materials on VSNEXOS&apos;s website, even if VSNEXOS or a VSNEXOS authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">7. Contact Information</h2>
            <p className="text-slate-600 leading-relaxed">
              If you have any questions about these Terms, please contact us at:{' '}
              <a href="mailto:business@vsnexos.com" className="text-indigo-600 font-bold hover:underline">
                business@vsnexos.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
