import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Free URL QR Code Generator | VSNEXOS - Create Custom Link QR Codes",
  description: "Generate professional URL QR codes for free. Perfect for websites, social media, and marketing. Fully customizable with logos and brand colors. No signup required.",
  url: "/url-qr-code",
  keywords: ["URL QR Code", "Link QR Generator", "Free Website QR Code", "VSNEXOS", "Custom QR Code with Logo", "Professional QR Maker"],
});

const URL_CONTENT = {
  type: "url" as const,
  title: "Professional",
  subtitle: "URL QR Generator",
  description: "Transform your website links into powerful marketing tools. Our URL QR code generator provides high-scannability and full customization for your brand.",
  content: `
    <h3>Why use a URL QR Code?</h3>
    <p>In today's mobile-first world, URL QR codes are the bridge between physical marketing and digital experiences. Whether it's a restaurant menu, a product landing page, or your social media profile, a QR code makes it effortless for users to visit your site with a single scan.</p>
    
    <h3>Key Benefits of VSNEXOS URL QR Codes:</h3>
    <ul>
      <li><strong>Instant Redirection:</strong> Lightning-fast redirects to any destination URL.</li>
      <li><strong>Full Customization:</strong> Match your brand colors, add logos, and choose unique dot styles.</li>
      <li><strong>High Resolution:</strong> Download in SVG or PDF for high-quality printing on posters and billboards.</li>
      <li><strong>Mobile Optimized:</strong> Our codes are engineered for maximum scannability on all smartphone devices.</li>
    </ul>
    
    <h3>How to Create Your URL QR Code:</h3>
    <p>Simply enter your website address (starting with http:// or https://) in the generator above, customize the design to match your style, and download your free QR code instantly.</p>
  `,
  faqs: [
    {
      question: "Are these URL QR codes free to use forever?",
      answer: "Yes, our URL QR codes are 100% free and do not expire. You can use them for personal or commercial purposes without any hidden fees."
    },
    {
      question: "Can I add my logo to the QR code?",
      answer: "Absolutely! You can upload your brand logo in the customization panel and it will be placed in the center of the QR code while maintaining scannability."
    },
    {
      question: "What format should I download for printing?",
      answer: "For professional printing, we highly recommend the SVG or PDF format as they are vector-based and can be scaled to any size without losing quality."
    },
    {
      question: "Do I need to sign up to download?",
      answer: "No registration is required. We believe in providing a seamless experience, so you can generate and download your QR codes instantly."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "URL QR Code Generator | VSNEXOS",
  "description": "Create professional URL QR codes for free. Fully customizable and production-ready.",
  "url": `${BASE_URL}/url-qr-code`,
  "applicationCategory": "UtilityApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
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
        "name": "URL QR Code",
        "item": `${BASE_URL}/url-qr-code`
      }
    ]
  }
};

export default function UrlQrCodePage() {
  return <QRTypePage {...URL_CONTENT} jsonLd={jsonLd} />;
}
