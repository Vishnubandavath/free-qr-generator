import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";
import PageContent from "@/components/sections/page-content";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Free PDF QR Code Generator | VSNEXOS - Share Documents Instantly",
  description: "Create QR codes for your PDF documents, brochures, and menus. Share catalogs and flyers with a simple scan. Free, high-quality, and professional. No signup required.",
  keywords: ["PDF QR Code", "Document QR Generator", "Digital Brochure QR", "Free PDF QR", "VSNEXOS", "Catalog QR Code"],
  openGraph: {
    title: "Free PDF QR Code Generator | VSNEXOS",
    description: "Share your PDF documents instantly with a scannable QR code. Perfect for menus and catalogs.",
    url: `${baseUrl}/pdf-qr-code`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "PDF QR Code Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free PDF QR Code Generator | VSNEXOS",
    description: "Share your PDF documents instantly with a scannable QR code.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/pdf-qr-code` },
};

const PDF_CONTENT = {
  title: "Professional",
  subtitle: "PDF QR Sharing",
  description: "Bridge the gap between your physical marketing and digital documents. PDF QR codes allow you to share brochures, catalogs, and menus effortlessly.",
  content: `
    <h3>The Power of Digital Documents</h3>
    <p>Printing hundreds of brochures is expensive and often wasteful. PDF QR codes allow you to provide the same information digitally, saving costs and the environment while providing a better user experience.</p>
    
    <h3>Why use PDF QR Codes?</h3>
    <ul>
      <li><strong>Space Saving:</strong> Share a 50-page catalog using just 2cm of space on a flyer.</li>
      <li><strong>Instant Access:</strong> Customers can view and save your documents directly to their devices.</li>
      <li><strong>Hygienic:</strong> Perfect for contactless restaurant menus and event programs.</li>
      <li><strong>High Resolution:</strong> Ensure your QR code looks sharp on any printed material with SVG/PDF exports.</li>
    </ul>
    
    <h3>How to generate your PDF QR:</h3>
    <p>Upload your PDF to a cloud service (like Google Drive, Dropbox, or your own server) and paste the public link into the generator above. Customize the design and download your QR code for use in your print materials.</p>
  `,
  faqs: [
    {
      question: "How do I create a QR code for a PDF?",
      answer: "Upload your PDF to a cloud storage service, ensure the link is public, and paste that link into our URL QR generator. It will create a scannable code that opens your PDF."
    },
    {
      question: "Will the QR code work if I move the PDF file?",
      answer: "No, if the URL changes, the QR code will break. Always ensure your PDF link remains permanent or use a dynamic QR code system."
    },
    {
      question: "Is there a limit to how many people can scan the code?",
      answer: "No, there are no limits on scans. Your QR code will work as long as the PDF link is active."
    },
    {
      question: "Can I track how many people scanned my PDF QR?",
      answer: "Yes, by using a dynamic QR code or a tracking URL (like Bitly), you can monitor scan statistics and geographic data."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "PDF QR Code Generator | VSNEXOS",
  "description": "Share your PDF documents instantly with a scannable QR code. Perfect for menus and catalogs.",
  "url": `${baseUrl}/pdf-qr-code`,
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
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "PDF QR Code",
        "item": `${baseUrl}/pdf-qr-code`
      }
    ]
  }
};

export default function PdfQrCodePage() {
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <QRGenerator defaultType="url" />
          </div>
        </div>
      </section>

      <PageContent {...PDF_CONTENT} />
    </main>
  );
}
