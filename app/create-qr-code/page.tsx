import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Create QR Code | Design Professional Custom QR Codes",
  description: "Learn how to create a QR code online. Customize with logos, color gradients, and unique frames. Download print-ready high-resolution files instantly.",
  url: "/create-qr-code",
  keywords: ["create qr code", "make a qr code online", "generate custom qr", "custom code generator", "vsnexos qr maker"],
});

const CONTENT = {
  type: "url" as const,
  title: "Professional",
  subtitle: "Create QR Code",
  description: "Create high-performance custom QR codes in a few clicks. Upload your branding assets, select distinct colors, and export in vector SVG format.",
  content: `
    <h3>How to Design and Create a Custom QR Code</h3>
    <p>Creating a QR code is a straightforward process that allows businesses to drive offline audiences to digital platforms. Whether you want to share a product URL, a social network profile, or link directly to a store checkout, a custom QR code ensures high scanner engagement. With VSNEXOS, you have total control over the sizing, styling, and branding of your code.</p>
    
    <h3>Comprehensive Customization Features</h3>
    <ul>
      <li><strong>Flexible Color Gradients:</strong> Instead of simple black-and-white grids, you can add sleek color schemes and linear/radial gradients that align with your corporate branding guides.</li>
      <li><strong>Custom Dot Shapes:</strong> Break away from default blocky designs. Select classy dot patterns, rounded elements, or diamond squares to stand out.</li>
      <li><strong>Adjustable Eye Shapes:</strong> Customize the corner positioning squares (eyes) with rounded, circular, or square options to give your code a modern look.</li>
      <li><strong>Integrated Center Badging:</strong> Upload your company logo or application icon to place it exactly in the center of the grid, reinforcing brand recognition on print media.</li>
    </ul>

    <h3>Best Practices for Creating Print-Ready QR Codes</h3>
    <p>When you create QR codes for physical merchandise, store windows, or banners, resolution is critical. Standard PNG files can appear fuzzy when scaled. To avoid scanning failures, always use our SVG or PDF vector export options, which allow unlimited scaling without quality loss. Additionally, maintain a clear zone (quiet margin) around the code boundaries.</p>
    
    <h3>Testing Your QR Code Performance</h3>
    <p>Before launching print production, test the code with multiple smartphone devices (both iOS and Android) under varying light conditions. Make sure the target link is fully typed with http:// or https:// to ensure it automatically resolves in the default mobile browser without delay.</p>
  `,
  faqs: [
    {
      question: "What files do I need for professional printing?",
      answer: "We recommend downloading the SVG or PDF format, as they are vector files that remain perfectly sharp at any print size."
    },
    {
      question: "Will the logo in the center block the scanner?",
      answer: "No, our generator automatically configures error correction (Medium/High level) so the QR matrix can be read even with a central logo block."
    },
    {
      question: "How long does a static QR code last?",
      answer: "Static QR codes never expire. As long as your destination link remains online, the code will remain functional."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Create QR Code | VSNEXOS",
  "description": "Design custom professional QR codes with logos and colors online.",
  "url": `${BASE_URL}/create-qr-code`,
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
        "name": "Create QR Code",
        "item": `${BASE_URL}/create-qr-code`
      }
    ]
  }
};

export default function CreateQrCodePage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
