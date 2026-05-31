import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Text to QR Code Generator | Convert Plain Text to QR Codes",
  description: "Convert raw text, messages, passwords, and alphanumeric strings into secure, scannable QR codes for free. Offline capability with client-side processing.",
  url: "/text-to-qr",
  keywords: ["text to qr", "convert text to qr code", "plain text qr generator", "offline qr maker", "vsnexos text qr"],
});

const CONTENT = {
  type: "text" as const,
  title: "Offline Secure",
  subtitle: "Text to QR Generator",
  description: "Encode plain text, offline data, secret keys, or messages into custom QR codes. High data density, fully customizable styles, and instant local generation.",
  content: `
    <h3>Encoding Alphanumeric Text into QR Codes</h3>
    <p>A Text to QR code is one of the most flexible and widely used offline communication formats. Unlike URL QR codes that require an active internet connection to load website links, a plain text QR code embeds the actual characters directly inside the matrix. When scanned, the smartphone reader immediately displays the text on screen—completely offline, making it highly secure and independent of internet connectivity.</p>
    
    <h3>Popular Use Cases for Text QR Codes</h3>
    <ul>
      <li><strong>Industrial Part Tracking:</strong> Encode serial codes, inventory IDs, manufacturing batch numbers, or product SKU strings directly on industrial components.</li>
      <li><strong>Offline WiFi or Password Keys:</strong> Share system recovery codes, complex API keys, or long alphanumeric keys securely in print form.</li>
      <li><strong>Physical Logbook Scanning:</strong> Speed up warehouse logging by letting staff scan pre-filled text entries rather than manually typing strings.</li>
      <li><strong>Secure Note Transfer:</strong> Pass plain text instructions or secret keys physically without exposing data to network sniffing.</li>
    </ul>

    <h3>Data Capacity and Density Limits</h3>
    <p>While QR codes have high storage capacity, the amount of text you encode affects the visual density of the QR pattern. More characters create smaller, more complex blocks. To maintain optimal scannability with budget mobile phone cameras, we recommend keeping text payloads under 300 characters. If you need to share longer texts, consider using higher error correction settings (Q or H level) to protect against print smudges.</p>
    
    <h3>Branding and Customization Options</h3>
    <p>Make your text codes visually engaging by custom-tailoring dot styles, gradients, and margins. Ensure you test your text codes offline using default camera scanners to guarantee that the text parses cleanly as raw characters, not as a broken web redirect.</p>
  `,
  faqs: [
    {
      question: "Do I need internet access to scan a Text QR code?",
      answer: "No. Since the text payload is encoded directly into the QR pattern itself, the camera app parses it completely offline without needing mobile data."
    },
    {
      question: "How many characters can I encode in a text QR code?",
      answer: "A standard QR code can support up to 4,296 alphanumeric characters, but we recommend keeping it under 300 characters to ensure easy scannability at standard print sizes."
    },
    {
      question: "Will scanning a text QR code automatically search the web?",
      answer: "Most smartphone scanner apps will display the text on screen with a prompt option to copy the text or search it on Google."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Text to QR Code Generator | VSNEXOS",
  "description": "Convert raw text, messages, passwords, and alphanumeric strings into secure, scannable QR codes for free.",
  "url": `${BASE_URL}/text-to-qr`,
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
        "name": "Text to QR Code",
        "item": `${BASE_URL}/text-to-qr`
      }
    ]
  }
};

export default function TextToQrPage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
