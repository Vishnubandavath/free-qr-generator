import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";

export const metadata: Metadata = {
  title: "Payment QR Code Generator - UPI Payments | VSNEXOS",
  description: "Create UPI payment QR codes for easy transactions. Accept payments seamlessly. Free payment QR generator.",
  keywords: ["Payment QR Code", "UPI QR Code", "Payment Link QR", "Free Payment QR", "VSNEXOS"],
};

export default function PaymentQRPage() {
  return (
    <section className="container mx-auto px-4 pt-28 pb-16 sm:pt-32 md:px-6 md:py-16 sm:py-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-black md:text-4xl">
          Payment QR Code Generator
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Generate UPI payment QR codes for seamless transactions and easy payments.
        </p>
      </div>
      <QRGenerator defaultType="payment" />
    </section>
  );
}
