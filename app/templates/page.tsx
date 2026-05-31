import type { Metadata } from "next";
import Link from "next/link";
import QRGenerator from "@/features/qr/qr-generator";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "QR Code Templates - Ready-to-Use QR Code Designs | VSNEXOS",
  description: "Browse and use pre-designed QR code templates for common use cases like WiFi, vCard, payments, URLs, and more. Customize and download instantly.",
  keywords: ["QR Code Templates", "QR Code Designs", "Pre-made QR Codes", "QR Template Generator", "Free QR Templates", "VSNEXOS"],
  openGraph: {
    title: "QR Code Templates - Ready-to-Use QR Code Designs | VSNEXOS",
    description: "Browse and use pre-designed QR code templates for common use cases like WiFi, vCard, payments, URLs, and more.",
    url: `${baseUrl}/templates`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "QR Code Templates - Ready-to-Use QR Code Designs | VSNEXOS",
    description: "Browse and use pre-designed QR code templates for common use cases like WiFi, vCard, payments, URLs, and more.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/templates` },
};

export default function TemplatesPage() {
  return (
    <>
      <section className="bg-white pt-28 pb-12 sm:pt-32 sm:pb-16 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
            <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl md:text-4xl">
              QR Code Templates
            </h1>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">
              Browse our collection of ready-to-use QR code templates for common scenarios. Select a template, customize it, and download instantly.
            </p>
          </div>
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Template Cards */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="mb-3 text-xl font-semibold text-black">WiFi Network</h3>
              <p className="text-gray-600 mb-4">
                Share your WiFi password easily with a scannable QR code. No more typing complex passwords.
              </p>
              <Link href="/wifi-qr-code" className="inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800">
                Create WiFi QR
              </Link>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="mb-3 text-xl font-semibold text-black">Contact Information</h3>
              <p className="text-gray-600 mb-4">
                Save contact details directly to smartphones with a vCard QR code. Perfect for business cards.
              </p>
              <Link href="/vcard-qr-code" className="inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800">
                Create vCard QR
              </Link>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="mb-3 text-xl font-semibold text-black">Payment Links</h3>
              <p className="text-gray-600 mb-4">
                Accept UPI payments seamlessly with scannable payment QR codes. Works with all UPI apps.
              </p>
              <Link href="/upi-qr-code" className="inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800">
                Create Payment QR
              </Link>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="mb-3 text-xl font-semibold text-black">Website Links</h3>
              <p className="text-gray-600 mb-4">
                Share your website URL with a simple scan. Perfect for marketing and social media.
              </p>
              <Link href="/url-qr-code" className="inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800">
                Create URL QR
              </Link>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="mb-3 text-xl font-semibold text-black">Menu & Restaurant</h3>
              <p className="text-gray-600 mb-4">
                Display your menu digitally with a QR code. Customers can view menus on their smartphones.
              </p>
              <Link href="/menu-qr-code" className="inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800">
                Create Menu QR
              </Link>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="mb-3 text-xl font-semibold text-black">Events & Tickets</h3>
              <p className="text-gray-600 mb-4">
                Share event details, tickets, and RSVPs with a scannable QR code. Great for conferences and parties.
              </p>
              <Link href="/#" className="inline-block rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800">
                Create Event QR
              </Link>
            </div>
          </section>
          <section className="container mx-auto py-8 sm:py-12 md:py-16">
            <QRGenerator />
          </section>
        </div>
      </section>
    </>
  );
}