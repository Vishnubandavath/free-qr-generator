import type { Metadata } from "next";
import ContactSection from "@/components/sections/contact-section";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Contact Us | Free QR Generator - VSNEXOS",
  description: "Have questions or feedback? Contact the VSNEXOS team for support and business inquiries regarding our free QR generator platform.",
  openGraph: {
    title: "Contact Us | Free QR Generator - VSNEXOS",
    description: "Have questions or feedback? Contact the VSNEXOS team for support and business inquiries.",
    url: `${baseUrl}/contact`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "Contact VSNEXOS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Free QR Generator - VSNEXOS",
    description: "Have questions or feedback? Contact the VSNEXOS team.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/contact` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact VSNEXOS",
  "description": "Contact page for VSNEXOS free QR generator support and inquiries.",
  "url": `${baseUrl}/contact`,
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
        "name": "Contact",
        "item": `${baseUrl}/contact`
      }
    ]
  }
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactSection />
    </>
  );
}