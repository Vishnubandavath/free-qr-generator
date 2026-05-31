import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Free UPI QR Code Generator | VSNEXOS - Payment QR Maker",
  description: "Generate UPI QR codes for instant payments. Create scannable UPI codes for Google Pay, PhonePe, and Paytm. Free, secure, and professional. No signup required.",
  url: "/upi-qr-code",
  keywords: ["UPI QR Code", "UPI Payment QR", "Payment QR Generator", "Free UPI QR", "VSNEXOS", "Google Pay QR"],
});

const UPI_CONTENT = {
  type: "payment" as const,
  title: "UPI",
  subtitle: "QR Generator",
  description: "Create UPI payment QR codes for instant transactions. Works with Google Pay, PhonePe, Paytm, and all UPI apps. Simply enter your UPI ID and generate a scannable QR code.",
  content: `
    <h3>Why use a UPI QR Code?</h3>
    <p>UPI (Unified Payments Interface) has revolutionized the way we handle money. A UPI QR code allows your customers or friends to pay you instantly by scanning a code, eliminating the need to share phone numbers or bank details manually.</p>
    
    <h3>Key Benefits of VSNEXOS UPI QR Codes:</h3>
    <ul>
      <li><strong>Zero Fees:</strong> Our generator is free, and UPI transactions are typically free for users.</li>
      <li><strong>Interoperable:</strong> Works with all major UPI apps including GPay, PhonePe, and BHIM.</li>
      <li><strong>Secure:</strong> No sensitive bank information is stored in the QR code itself.</li>
      <li><strong>Instant:</strong> Payments are settled in real-time directly into your bank account.</li>
    </ul>
  `,
  faqs: [
    {
      question: "Is it safe to share my UPI ID via QR code?",
      answer: "Yes, sharing your UPI ID is safe. It only allows people to send you money. They cannot access your account or withdraw funds using just your UPI ID."
    },
    {
      question: "Which apps support these UPI QR codes?",
      answer: "All major Indian payment apps support these codes, including Google Pay, PhonePe, Paytm, Amazon Pay, and BHIM."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "UPI QR Code Generator | VSNEXOS",
  "description": "Generate UPI QR codes for instant payments. Create scannable UPI codes for all UPI apps.",
  "url": `${BASE_URL}/upi-qr-code`,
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
        "name": "UPI QR Code",
        "item": `${BASE_URL}/upi-qr-code`
      }
    ]
  }
};

export default function UpiQrCodePage() {
  return <QRTypePage {...UPI_CONTENT} jsonLd={jsonLd} />;
}
