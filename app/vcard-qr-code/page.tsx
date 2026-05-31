import type { Metadata } from "next";
import QRGenerator from "@/features/qr/qr-generator";
import PageContent from "@/components/sections/page-content";

const baseUrl = "https://free-qr-generator.vsnexos.com";

export const metadata: Metadata = {
  title: "Free vCard QR Code Generator | VSNEXOS - Digital Business Cards",
  description: "Generate professional vCard QR codes for your business cards. Save contact details directly to smartphones. Free, customizable, and high-quality. No signup required.",
  keywords: ["vCard QR Code", "Digital Business Card", "Contact QR Generator", "Free vCard QR", "VSNEXOS", "Electronic Business Card"],
  openGraph: {
    title: "Free vCard QR Code Generator | VSNEXOS",
    description: "Upgrade your networking with digital business cards. Save contacts instantly with a scan.",
    url: `${baseUrl}/vcard-qr-code`,
    images: [{ url: `${baseUrl}/logo_color.png`, width: 1200, height: 630, alt: "vCard QR Code Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free vCard QR Code Generator | VSNEXOS",
    description: "Upgrade your networking with digital business cards.",
    images: [`${baseUrl}/logo_color.png`],
  },
  alternates: { canonical: `${baseUrl}/vcard-qr-code` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "vCard QR Code Generator | VSNEXOS",
  "description": "Upgrade your networking with digital business cards. Save contacts instantly with a scan.",
  "url": `${baseUrl}/vcard-qr-code`,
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
        "name": "vCard QR Code",
        "item": `${baseUrl}/vcard-qr-code`
      }
    ]
  }
};

const VCARD_CONTENT = {
  title: "Smart",
  subtitle: "vCard Solutions",
  description: "Networking in the digital age requires digital solutions. vCard QR codes ensure your contact information is saved accurately and instantly to any smartphone.",
  content: `
    <h3>The Evolution of the Business Card</h3>
    <p>Physical business cards are easily lost or forgotten. A vCard QR code bridges the gap between a handshake and a saved contact. By scanning your code, prospects can save your name, title, company, phone, and email in seconds.</p>
    
    <h3>Why VSNEXOS for vCards?</h3>
    <ul>
      <li><strong>Complete Information:</strong> Include full name, organization, multiple phone numbers, emails, and website URLs.</li>
      <li><strong>No Manual Entry:</strong> Eliminates typos and the friction of manually typing contact details.</li>
      <li><strong>Professional Design:</strong> Customize your QR code with brand colors and logos to stand out.</li>
      <li><strong>Print Ready:</strong> High-resolution exports (SVG/PDF) perfect for premium business cards.</li>
    </ul>
    
    <h3>How to use your vCard QR:</h3>
    <p>Fill in the contact fields in the generator above. Once generated, download the image and place it on your physical business cards, email signatures, or even your phone's lock screen for quick sharing.</p>
  `,
  faqs: [
    {
      question: "What information can I include in a vCard QR?",
      answer: "You can include your first and last name, job title, company name, mobile and work phone numbers, email addresses, website, and physical address."
    },
    {
      question: "Do I need a special app to scan vCard QR codes?",
      answer: "No, almost all modern smartphone cameras (iOS and Android) natively recognize vCard data and will prompt the user to 'Add to Contacts'."
    },
    {
      question: "Can I update my info after the QR is printed?",
      answer: "For static vCard QR codes, the info is hardcoded. To update your info without changing the code, you would need a 'Dynamic QR' which we offer through our premium routing system."
    },
    {
      question: "Are vCard QR codes secure?",
      answer: "Yes, they simply contain text data formatted according to the vCard standard. No executable code is involved."
    }
  ]
};

export default function VcardQrCodePage() {
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <QRGenerator defaultType="vcard" />
          </div>
        </div>
      </section>

      <PageContent {...VCARD_CONTENT} />
    </main>
  );
}
