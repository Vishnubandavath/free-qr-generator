import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Free WiFi QR Code Generator | VSNEXOS - Connect Instantly",
  description: "Generate professional WiFi QR codes for free. Share your network credentials securely without typing passwords. Support for WPA/WPA2, WEP, and hidden networks.",
  url: "/wifi-qr-code",
  keywords: ["WiFi QR Code", "WiFi Password QR", "Share WiFi QR", "Free WiFi Generator", "VSNEXOS", "Secure WiFi QR"],
});

const WIFI_CONTENT = {
  type: "wifi" as const,
  title: "WiFi",
  subtitle: "QR Generator",
  description: "Share your WiFi network instantly with a scannable QR code. Perfect for home, offices, and cafes. No more sharing long, complex passwords manually.",
  content: `
    <h3>Why use a WiFi QR Code?</h3>
    <p>Sharing WiFi passwords can be frustrating and insecure. A WiFi QR code allows guests to connect to your network with a single scan, improving their experience and keeping your password private from being written down on paper.</p>
    
    <h3>Key Benefits of VSNEXOS WiFi QR Codes:</h3>
    <ul>
      <li><strong>Frictionless Connection:</strong> Scan and connect in seconds—no typing required.</li>
      <li><strong>Support for All Security:</strong> Works with WPA/WPA2, WEP, and even unencrypted networks.</li>
      <li><strong>Hidden Networks:</strong> Support for networks that don't broadcast their SSID.</li>
      <li><strong>Professional Design:</strong> Create beautiful WiFi signs for your business or home.</li>
    </ul>
    
    <h3>How to use:</h3>
    <p>Enter your network name (SSID), password, and security type. Generate the code, print it out, and place it where your guests can easily scan it.</p>
  `,
  faqs: [
    {
      question: "Is it safe to use a WiFi QR code?",
      answer: "Yes, the QR code simply stores the network credentials. It is as safe as sharing the password verbally, but much more convenient."
    },
    {
      question: "Does it work on both iPhone and Android?",
      answer: "Yes, both iOS and Android have native support for WiFi QR codes in their camera apps."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "WiFi QR Code Generator | VSNEXOS",
  "description": "Generate professional WiFi QR codes for free. Share your network credentials securely.",
  "url": `${BASE_URL}/wifi-qr-code`,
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
        "name": "WiFi QR Code",
        "item": `${BASE_URL}/wifi-qr-code`
      }
    ]
  }
};

export default function WifiQrCodePage() {
  return <QRTypePage {...WIFI_CONTENT} jsonLd={jsonLd} />;
}
