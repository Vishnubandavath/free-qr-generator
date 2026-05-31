import type { Metadata } from "next";
import LastUpdated from "@/components/ui/last-updated";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Cookie Policy | Free QR Generator - VSNEXOS",
  description: "Read the cookie policy for Free QR Generator by VSNEXOS. Learn how we use cookies, tracking technologies, and how you can manage your preferences.",
  openGraph: {
    title: "Cookie Policy | Free QR Generator - VSNEXOS",
    description: "Read our cookie policy to understand how we use cookies to improve your experience.",
    url: `${baseUrl}/cookie-policy`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "Cookie Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | Free QR Generator - VSNEXOS",
    description: "Read our cookie policy to understand how we use cookies.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/cookie-policy` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Cookie Policy - Free QR Generator | VSNEXOS",
  "description": "Cookie Policy explaining how we use cookies, tracking tokens, and local web storage on our site.",
  "url": `${baseUrl}/cookie-policy`,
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
        "name": "Cookie Policy",
        "item": `${baseUrl}/cookie-policy`
      }
    ]
  }
};

export default function CookiePolicyPage() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200 bg-white shadow-sm">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900">Cookie Policy</h1>
          <p className="text-slate-500 font-medium mb-10 pb-6 border-b border-slate-100">Last updated: <LastUpdated /></p>
          
          <div className="prose prose-slate prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">1. What Are Cookies?</h2>
            <p className="text-slate-600 leading-relaxed">
              Cookies are small text files that are stored on your computer or mobile device when you visit a website. 
              They are widely used to make websites work, or work more efficiently, as well as to provide reporting information and assist with site personalization.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Cookies</h2>
            <p className="text-slate-600 leading-relaxed">
              We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons for our Website to operate, and we refer to these as &quot;essential&quot; or &quot;strictly necessary&quot; cookies. 
              Other cookies enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Website for advertising, analytics, and other purposes.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">3. Categories of Cookies We Use</h2>
            <p className="text-slate-600 leading-relaxed">
              We group the cookies used on our site into the following categories:
            </p>
            <ul className="list-disc pl-6 text-slate-600 space-y-4 mt-4">
              <li>
                <strong>Essential Cookies:</strong> Strictly necessary to provide you with services available through our Website and to use some of its features, such as security and consent settings.
              </li>
              <li>
                <strong>Analytics Cookies:</strong> Collect information that is used in aggregate form to help us understand how our Website is being used or how effective our marketing campaigns are.
              </li>
              <li>
                <strong>Functional Cookies:</strong> Used to recognize you when you return to our website and remember your settings (such as light/dark mode theme or preferred customization states).
              </li>
              <li>
                <strong>Marketing Cookies:</strong> Used to make advertising messages more relevant to you. They prevent the same ad from continuously reappearing, ensure that ads are properly displayed, and in some cases select advertisements based on your interests.
              </li>
            </ul>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">4. How Can I Control Cookies?</h2>
            <p className="text-slate-600 leading-relaxed">
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in our Cookie Consent Banner or by clicking the Cookie Settings link in the footer of our website. 
              You can also set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website, though your access to some functionality and areas may be restricted.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">5. Updates to This Policy</h2>
            <p className="text-slate-600 leading-relaxed">
              We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal, or regulatory reasons. 
              Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.
            </p>
    
            <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">6. Contact Us</h2>
            <p className="text-slate-600 leading-relaxed">
              If you have any questions about our use of cookies or other technologies, please email us at:{' '}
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
