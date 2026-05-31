import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { CookieConsent } from "@/components/ui/cookie-consent";
import Preloader from "@/components/ui/preloader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

import { BASE_URL, SITE_NAME, DEFAULT_METADATA } from "@/lib/constants";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: DEFAULT_METADATA.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_METADATA.description,
  keywords: DEFAULT_METADATA.keywords,
  authors: [{ name: "VSNEXOS" }],
  creator: "VSNEXOS",
  publisher: "VSNEXOS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Free QR Generator | VSNEXOS",
    title: "Free QR Generator | VSNEXOS - Create Professional QR Codes Instantly",
    description: "Generate high-quality, professional QR codes for free. Support for URL, WiFi, vCard, PDF, and more.",
    images: [{ url: `${BASE_URL}/logo_color.png`, width: 1200, height: 630, alt: "Free QR Generator | VSNEXOS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free QR Generator | VSNEXOS - Create Professional QR Codes Instantly",
    description: "Generate high-quality, professional QR codes for free. Support for URL, WiFi, vCard, PDF, and more.",
    images: [`${BASE_URL}/logo_color.png`],
    creator: "@vsnexos",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.svg", type: "image/svg+xml" }
    ],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "VSNEXOS",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${BASE_URL}/#logo`,
        url: `${BASE_URL}/logo_color.png`,
        contentUrl: `${BASE_URL}/logo_color.png`,
        width: 512,
        height: 512,
        caption: "VSNEXOS",
      },
      image: { "@id": `${BASE_URL}/#logo` },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Free QR Generator | VSNEXOS",
      publisher: { "@id": `${BASE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${BASE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebApplication",
      "@id": `${BASE_URL}/#webapp`,
      url: BASE_URL,
      name: "Free QR Generator | VSNEXOS",
      applicationCategory: "UtilityApplication",
      operatingSystem: "All",
      description: "Professional free online custom QR code generator for URLs, WiFi, vCards, and more.",
      browserRequirements: "Requires JavaScript",
      permissions: "No special permissions required",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Preloader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
