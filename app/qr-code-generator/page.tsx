import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";
import dynamic from "next/dynamic";
import { constructMetadata } from "@/lib/metadata";
import { BASE_URL } from "@/lib/constants";

const UseCases = dynamic(() => import("@/components/sections/use-cases"), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
});
const WhyChooseUs = dynamic(() => import("@/components/sections/why-choose-us"), {
  loading: () => <div className="h-96 bg-gray-50 animate-pulse" />
});

export const metadata: Metadata = constructMetadata({
  title: "Professional QR Code Generator | Free QR Generator - VSNEXOS",
  description: "Generate professional QR codes for free. Support for URLs, text, WiFi, vCards, payments, and more. Customize with your logo and brand colors. High-quality downloads.",
  url: "/qr-code-generator",
  keywords: ["Professional QR Code Generator", "Free QR Generator", "Custom QR Code Maker", "VSNEXOS", "QR Code with Logo", "High Resolution QR Code"],
});

const faqItems = [
  {
    question: "What is a QR code?",
    answer: "A QR code (Quick Response code) is a two-dimensional barcode that stores information in a square grid of pixels. It can be scanned using a smartphone camera or QR code reader to quickly access the encoded data, such as website URLs, contact information, or WiFi network details."
  },
  {
    question: "How do QR codes work?",
    answer: "QR codes work by encoding data in a pattern of black and white squares. When scanned, a QR code reader interprets this pattern and converts it back into the original data. The three large squares in the corners help the scanner detect and orient the code correctly."
  },
  {
    question: "What types of data can I encode in a QR code?",
    answer: "You can encode various types of data including website URLs, plain text, email addresses, phone numbers, SMS messages, WiFi network credentials, vCard contact information, event details, and payment information (UPI, PayPal, etc.)."
  },
  {
    question: "Are QR codes free to use?",
    answer: "Yes, QR codes are an open standard and free to use. Our QR code generator is completely free with no hidden costs, registration requirements, or usage limits."
  },
  {
    question: "Can I customize the appearance of my QR code?",
    answer: "Absolutely! Our QR code generator allows you to customize the foreground and background colors, add a logo or image in the center, adjust the size, set error correction levels, and choose between different QR code styles (square, rounded dots, etc.)."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${BASE_URL}/qr-code-generator#webapp`,
      url: `${BASE_URL}/qr-code-generator`,
      name: "QR Code Generator",
      applicationCategory: "WebApplication",
      operatingSystem: "All",
      description: "Free online QR code generator with customization options.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}/qr-code-generator#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, item: { "@id": BASE_URL, name: "Home" } },
        { "@type": "ListItem", position: 2, item: { "@id": `${BASE_URL}/qr-code-generator`, name: "QR Code Generator" } },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/qr-code-generator#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function QrCodeGeneratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-slate-50 py-20 min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Professional <span className="gradient-text">QR Generator</span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-600 font-medium">
              Create high-quality, customizable QR codes for any purpose. Whether it&apos;s a website, WiFi, or payment, our professional tool has you covered.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <QRGenerator />
          </div>
          <UseCases />
          <WhyChooseUs />

        </div>
      </section>
    </>
  );
}
