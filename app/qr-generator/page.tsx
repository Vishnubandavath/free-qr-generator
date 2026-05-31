import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "QR Generator Free | Custom Online QR Code Maker",
  description: "Use the best free online QR generator. Design custom, high-scannability QR codes for URLs, social profiles, WiFi, and vCards. Fully customizable with logo support.",
  url: "/qr-generator",
  keywords: ["qr generator free", "online qr maker", "custom qr code builder", "vsnexos qr creator", "free qr tools"],
});

const CONTENT = {
  type: "url" as const,
  title: "Premium Free",
  subtitle: "QR Generator",
  description: "A fast, clean, and highly customizable free online QR generator. Perfect for marketing campaigns, physical retail signage, and business cards.",
  content: `
    <h3>Generate Custom QR Codes Without Restrictions</h3>
    <p>Finding a reliable online QR generator that is both free and feature-rich can be challenging. Many platforms hide key customization options behind expensive paywalls or place short validation times on generated codes. VSNEXOS solves this by offering a completely open-access utility that generates robust, production-ready QR codes for any use case.</p>
    
    <h3>Key Functions of Our Free QR Maker</h3>
    <ul>
      <li><strong>Multiple QR Templates:</strong> Create specific codes for website links (URL), raw text, emails, SMS texts, WhatsApp chats, WiFi networks, maps locations, and UPI payments.</li>
      <li><strong>Local Processing Safety:</strong> Your input data is handled locally using client-side JavaScript. This means your private configurations and passwords never cross our network servers, maximizing data security.</li>
      <li><strong>Rich Design Configurations:</strong> Choose between square, dot, rounded, diamond, or classy dot styles to match your design theme. You can also pick solid custom background colors or leave them transparent.</li>
      <li><strong>High-Resolution Exports:</strong> Save files in print-ready vector formats like SVG and PDF, or raster-based PNG for web usage.</li>
    </ul>

    <h3>Why Static QR Codes Are Ideal</h3>
    <p>Static QR codes embed the destination payload directly into the matrix of the code. This means the code acts like a direct label and does not rely on third-party redirection servers. As long as your destination URL or WiFi network details remain the same, your QR code will scan and work for years to come, making them incredibly stable and cost-effective.</p>
    
    <h3>Tips for Commercial Deployments</h3>
    <p>When displaying QR codes in storefronts, flyers, or magazines, we recommend downloading the SVG format. Vector images do not pixelate when stretched, allowing your print shop to scale the design to any size without losing crisp scanning lines. Additionally, check the contrast to ensure easy recognition by older smartphone lenses.</p>
  `,
  faqs: [
    {
      question: "Will my static QR codes expire?",
      answer: "No, static QR codes contain direct data and never expire. They will function indefinitely."
    },
    {
      question: "Can I edit the destination URL after generating the code?",
      answer: "For static QR codes, the destination is encoded directly into the pattern, so it cannot be altered. If you require editable destinations, look out for our dynamic QR analytics integrations."
    },
    {
      question: "Can I upload custom logos?",
      answer: "Yes, our customization panel supports uploading any image file (PNG, JPG, or SVG) to serve as a central logo badge."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "QR Generator Free | VSNEXOS",
  "description": "Design custom, high-scannability QR codes for URLs, WiFi, and vCards for free.",
  "url": `${BASE_URL}/qr-generator`,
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
        "name": "QR Generator",
        "item": `${BASE_URL}/qr-generator`
      }
    ]
  }
};

export default function QrGeneratorPage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
