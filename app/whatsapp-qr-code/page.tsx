import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "WhatsApp QR Code Generator - Create Direct Chat Links | VSNEXOS",
  description: "Generate QR codes for WhatsApp direct chat. Create scannable QR codes that open a WhatsApp conversation with a pre-filled message.",
  keywords: ["WhatsApp QR Code", "WhatsApp Chat QR", "WhatsApp Link Generator", "Direct WhatsApp QR", "Free WhatsApp QR Creator", "VSNEXOS"],
  openGraph: {
    title: "WhatsApp QR Code Generator - Create Direct Chat Links | VSNEXOS",
    description: "Generate QR codes for WhatsApp direct chat. Create scannable QR codes that open a WhatsApp conversation with a pre-filled message.",
    url: `${baseUrl}/whatsapp-qr-code`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp QR Code Generator - Create Direct Chat Links | VSNEXOS",
    description: "Generate QR codes for WhatsApp direct chat. Create scannable QR codes that open a WhatsApp conversation with a pre-filled message.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/whatsapp-qr-code` },
};

export default function WhatsappQrCodePage() {
  return (
    <section className="bg-white pt-28 pb-12 sm:pt-32 sm:pb-16 md:pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl md:text-4xl">
            WhatsApp QR Code Generator
          </h1>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">
            Create QR codes for WhatsApp direct chat. Scan to open a WhatsApp conversation with a specific phone number and pre-filled message.
          </p>
        </div>
        <section className="container mx-auto py-8 sm:py-12 md:py-16">
          <QRGenerator defaultType="whatsapp" />
        </section>
      </div>
    </section>
  );
}
