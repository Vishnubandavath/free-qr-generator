import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Free QR Code Generator | Create Custom QR Codes Instantly",
  description: "Generate 100% free customizable QR codes with our advanced online QR maker. Add logos, custom shapes, and gradients with no sign-up or registration required.",
  url: "/free-qr-code-generator",
  keywords: ["free qr code generator", "create free qr code", "custom qr code creator", "qr maker free", "vsnexos free qr"],
});

const CONTENT = {
  type: "url" as const,
  title: "100% Free",
  subtitle: "QR Code Generator",
  description: "Create premium-quality, high-resolution QR codes completely free of charge. Brand your QR code with unique colors, shapes, and logos instantly.",
  content: `
    <h3>The Ultimate Free QR Code Solution</h3>
    <p>In digital marketing, communication, and contactless menus, a QR code acts as the bridge connecting print to pixel. Unfortunately, many online generators place restrictions, hidden charges, or sudden expirations on your codes. VSNEXOS is different. We believe in providing enterprise-grade, high-scannability QR tools completely free, forever.</p>
    
    <h3>Why Choose Our Free QR Code Generator?</h3>
    <ul>
      <li><strong>No Expiry Dates:</strong> All static QR codes generated on our platform are yours forever. They do not expire, and there are no scan limits.</li>
      <li><strong>No Registration Required:</strong> Start creating immediately. We do not require your email, name, or credit card to customize and download codes.</li>
      <li><strong>Vector Export Formats:</strong> Export your creations in PNG, SVG, or high-fidelity PDF, making them suitable for business cards, brochures, or massive billboards.</li>
      <li><strong>Branding Control:</strong> Add custom logos, choose distinct dot types (rounded, dots, classy), change eye shapes, and design smooth linear or radial gradients.</li>
    </ul>

    <h3>How to Create Your Free QR Code</h3>
    <p>Generating your custom QR code takes under a minute. First, select the data type (URL, text, WiFi, or payment). Second, enter your link or information in the input fields. Third, customize the styling: toggle between dot patterns, insert your company logo, and pick custom colors. Finally, select your resolution and download the file.</p>
    
    <h3>Best Practices for Scanning Success</h3>
    <p>To guarantee that your QR codes scan perfectly under any lighting condition, ensure there is high contrast between the background and foreground colors (dark dots on a light background scan best). Additionally, leave a sufficient margin around the outer edges so smartphone cameras can properly align the code.</p>
  `,
  faqs: [
    {
      question: "Are these QR codes really free?",
      answer: "Yes, our static QR codes are 100% free, do not have scan limits, and never expire."
    },
    {
      question: "Do I need to sign up to use the platform?",
      answer: "No, you do not need to register an account or provide any personal details to download high-resolution QR codes."
    },
    {
      question: "Can I use the generated QR codes for commercial projects?",
      answer: "Absolutely. All QR codes created on VSNEXOS are licensed for both personal and commercial business purposes."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Free QR Code Generator | VSNEXOS",
  "description": "Create custom high-resolution QR codes with logos and colors for free.",
  "url": `${BASE_URL}/free-qr-code-generator`,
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
        "name": "Free QR Code Generator",
        "item": `${BASE_URL}/free-qr-code-generator`
      }
    ]
  }
};

export default function FreeQrCodeGeneratorPage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
