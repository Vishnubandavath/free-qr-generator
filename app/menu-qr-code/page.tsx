import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";

export const metadata: Metadata = {
  title: "Restaurant Menu QR Code Generator | VSNEXOS",
  description: "Create QR codes for restaurant menus. Display your digital menu for customers. Free menu QR generator.",
  keywords: ["Menu QR Code", "Restaurant QR", "Digital Menu QR", "Free Menu QR", "VSNEXOS"],
};

export default function MenuQRPage() {
  return (
    <section className="container mx-auto px-4 pt-28 pb-16 sm:pt-32 md:px-6 md:py-16 sm:py-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-black md:text-4xl">
          Restaurant Menu QR Code Generator
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Create QR codes for your restaurant menu. Let customers browse digitally with a simple scan.
        </p>
      </div>
      <QRGenerator defaultType="url" />
    </section>
  );
}
