import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "URL to QR Code Generator | Convert Links to QR Codes",
  description: "Convert website links, landing pages, and online files into customizable QR codes. 100% free with logo integration, color settings, and vector exports.",
  url: "/url-to-qr",
  keywords: ["url to qr", "link to qr code converter", "convert website link to qr", "free url qr code maker", "vsnexos url qr"],
});

const CONTENT = {
  type: "url" as const,
  title: "Instant Direct",
  subtitle: "URL to QR Converter",
  description: "Easily convert any destination link, document url, or web address into a scannable QR code. Fully customizable, high speed, and print ready.",
  content: `
    <h3>Connecting Print Audiences to Web Destinations</h3>
    <p>A URL to QR code is the most popular type of QR code deployment. It allows you to redirect smartphone users who scan your code in the physical world directly to an online destination. Instead of forcing clients to type long, complex web addresses, they can scan the printed code to access landing pages, contact forms, social pages, digital flyers, or online checkouts in a second.</p>
    
    <h3>Key Advantages of VSNEXOS URL QR Codes</h3>
    <ul>
      <li><strong>Direct Raw Redirection:</strong> Our generator maps the web address directly into the QR code matrix. This means there is no proxy server middleman to slow down loading speeds or display unwanted ads.</li>
      <li><strong>Custom Design Presets:</strong> Brand your link QR code to fit your marketing guide. Swap square blocks for smooth, modern dots, add gradient fill colors, and select custom shapes.</li>
      <li><strong>Logo Badge Uploads:</strong> Insert your website favicon or corporate logo in the center of the code to maximize trust and scanner click-through rates.</li>
      <li><strong>High Print Scalability:</strong> Download vector SVG or PDF files that allow you to expand your QR code to billboard size without losing crisp scanning lines.</li>
    </ul>

    <h3>How to Correctly Set Up Your URL Code</h3>
    <p>When entering website addresses, always include the full protocol prefix: <strong>https://</strong> or <strong>http://</strong>. This ensures that the smartphone scanner parses the code as a valid URL link, opening it directly in Chrome, Safari, or the default web browser instead of showing it as simple raw text. Additionally, make sure your destination page is mobile-responsive to guarantee a positive user journey.</p>
    
    <h3>Maximizing Marketing Campaign Results</h3>
    <p>If you plan to use these codes on flyers, brochures, or posters, we recommend appending tracking parameters (like UTM tags) to your destination link. This allows you to identify exactly how many visitors arrived from a specific printed material using standard tools like Google Analytics, providing full transparency for your offline advertising campaigns.</p>
  `,
  faqs: [
    {
      question: "Can I use any website link with this converter?",
      answer: "Yes, you can convert any valid website URL, including shop pages, landing pages, social media profiles, Google Drive files, or YouTube videos."
    },
    {
      question: "Are there scan limits on the generated URL codes?",
      answer: "No. Our static URL codes map the link directly, so they have unlimited scans and will function forever."
    },
    {
      question: "What is the best size to print a URL QR code?",
      answer: "For standard print handouts (like business cards), the QR code should be at least 2cm x 2cm (0.8 inches) to ensure easy scannability by smartphone cameras."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "URL to QR Code Generator | VSNEXOS",
  "description": "Convert website links, landing pages, and online files into customizable QR codes for free.",
  "url": `${BASE_URL}/url-to-qr`,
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
        "name": "URL to QR Code",
        "item": `${BASE_URL}/url-to-qr`
      }
    ]
  }
};

export default function UrlToQrPage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
