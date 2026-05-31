import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Email QR Code Generator - Create QR Codes for Email Addresses | VSNEXOS",
  description: "Generate QR codes for email addresses. Create scannable QR codes that open the email client with a pre-filled recipient, subject, and message.",
  keywords: ["Email QR Code", "Email Address QR", "Mailto QR Code", "Email Contact QR", "Free Email QR Generator", "VSNEXOS"],
  openGraph: {
    title: "Email QR Code Generator - Create QR Codes for Email Addresses | VSNEXOS",
    description: "Generate QR codes for email addresses. Create scannable QR codes that open the email client with a pre-filled recipient, subject, and message.",
    url: `${baseUrl}/email-qr-code`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Email QR Code Generator - Create QR Codes for Email Addresses | VSNEXOS",
    description: "Generate QR codes for email addresses. Create scannable QR codes that open the email client with a pre-filled recipient, subject, and message.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/email-qr-code` },
};

export default function EmailQrCodePage() {
  return (
    <section className="bg-white pt-28 pb-12 sm:pt-32 sm:pb-16 md:pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl md:text-4xl">
            Email QR Code Generator
          </h1>
          <p className="mt-4 text-base text-gray-600 sm:text-lg">
            Create QR codes for email addresses. Scan to open email client with pre-filled recipient, subject, and message - perfect for business cards and marketing materials.
          </p>
        </div>
        <section className="container mx-auto py-8 sm:py-12 md:py-16">
          <QRGenerator defaultType="email" />
        </section>
      </div>
    </section>
  );
}
