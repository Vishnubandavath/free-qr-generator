import type { Metadata } from "next";

import LastUpdated from "@/components/ui/last-updated";

const baseUrl = "https://free-qr-generator.vsnexos.com";


export const metadata: Metadata = {
  title: "Privacy Policy | Free QR Generator - VSNEXOS",
  description: "Read the privacy policy for Free QR Generator by VSNEXOS. Learn how we handle your data and our commitment to privacy and security.",
  openGraph: {
    title: "Privacy Policy | Free QR Generator - VSNEXOS",
    description: "Read our privacy policy to understand how we protect your data.",
    url: `${baseUrl}/privacy-policy`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Free QR Generator - VSNEXOS",
    description: "Read our privacy policy to understand how we protect your data.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200 bg-white shadow-sm">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900">Privacy Policy</h1>
          <p className="text-slate-500 font-medium mb-10 pb-6 border-b border-slate-100">Last updated: <LastUpdated /></p>
          
          <div className="prose prose-slate prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. Introduction</h2>
            <p className="text-slate-600 leading-relaxed">
              Welcome to VSNEXOS QR (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your personal information and your right to privacy. 
              This Privacy Policy explains how we collect, use, and share your data when you use our website, in compliance with the General Data Protection Regulation (GDPR) and other applicable privacy laws.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. Information We Collect</h2>
            <p className="text-slate-600 leading-relaxed">
              <strong>Local Processing:</strong> For static QR codes (URL, WiFi, vCard, etc.), VSNEXOS QR processes the data entirely in your local browser. 
              We do not transmit, intercept, or store the contents of your static QR codes on our servers.
            </p>
            <p className="text-slate-600 leading-relaxed mt-4">
              <strong>Analytics and Tracking:</strong> If you utilize our dynamic QR code services (when available), we may collect non-personally identifiable information regarding scan events, including:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-2">
              <li>Time and date of the scan</li>
              <li>Approximate geographic location (city level, via masked IP addresses)</li>
              <li>Device and browser type</li>
            </ul>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Legal Basis for Processing (GDPR)</h2>
            <p className="text-slate-600 leading-relaxed">
              If you are a resident of the European Economic Area (EEA) or UK, our legal basis for collecting and using the personal information described above depends on the specific context:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-2">
              <li><strong>Consent:</strong> You have given us permission to do so (e.g., via our cookie consent banner).</li>
              <li><strong>Legitimate Interests:</strong> The processing is in our legitimate interests to operate our service securely, which is not overridden by your rights.</li>
            </ul>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. Your Data Protection Rights</h2>
            <p className="text-slate-600 leading-relaxed">
              Under the GDPR, you have the following rights regarding your personal data:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2 mt-2">
              <li><strong>The right to access:</strong> You can request copies of your personal data.</li>
              <li><strong>The right to rectification:</strong> You can request that we correct inaccurate information.</li>
              <li><strong>The right to erasure (&quot;Right to be forgotten&quot;):</strong> You can request that we erase your personal data under certain conditions.</li>
              <li><strong>The right to restrict processing:</strong> You can request that we restrict the processing of your data.</li>
            </ul>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Cookies and Web Beacons</h2>
            <p className="text-slate-600 leading-relaxed">
              Like any other website, VSNEXOS QR uses &apos;cookies&apos;. These cookies are used to store information including visitors&apos; preferences, 
              and the pages on the website that the visitor accessed or visited. We provide a Cookie Consent tool that allows you to manage these preferences at any time.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. Third-Party Services</h2>
            <p className="text-slate-600 leading-relaxed">
              We may employ third-party companies (such as Google AdSense) to facilitate our Service. 
              These third parties may have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">7. Contact Us</h2>
            <p className="text-slate-600 leading-relaxed">
              If you have any questions about this Privacy Policy or wish to exercise your GDPR rights, please contact us at:{' '}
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