import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "SMS QR Code Generator - Create QR Codes for Text Messages | VSNEXOS",
  description: "Generate QR codes for SMS text messages. Create scannable QR codes that open the messaging app with a pre-filled recipient and message.",
  keywords: ["SMS QR Code", "Text Message QR", "SMS Generator", "Scannable SMS", "Free SMS QR Creator", "VSNEXOS"],
  openGraph: {
    title: "SMS QR Code Generator - Create QR Codes for Text Messages | VSNEXOS",
    description: "Generate QR codes for SMS text messages. Create scannable QR codes that open the messaging app with a pre-filled recipient and message.",
    url: `${baseUrl}/sms-qr-code`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SMS QR Code Generator - Create QR Codes for Text Messages | VSNEXOS",
    description: "Generate QR codes for SMS text messages. Create scannable QR codes that open the messaging app with a pre-filled recipient and message.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/sms-qr-code` },
};

export default function SmsQrCodePage() {
  return (
    <section className="bg-white pt-28 pb-12 sm:pt-32 sm:pb-16 md:pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl md:text-4xl">
            SMS QR Code Generator
          </h1>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">
            Create QR codes for SMS text messages. Scan to open the messaging app with a pre-filled recipient phone number and message text.
          </p>
        </div>
        <section className="container mx-auto py-8 sm:py-12 md:py-16">
          <QRGenerator defaultType="sms" />
        </section>
      </div>
    </section>
  );
}
