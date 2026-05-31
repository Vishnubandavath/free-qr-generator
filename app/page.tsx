import type { Metadata } from "next";
import Hero from "@/components/sections/hero";
import QRGenerator from "@/features/qr/qr-generator";
import dynamic from "next/dynamic";
import ContactSection from "@/components/sections/contact-section";
import { BASE_URL, DEFAULT_METADATA } from "@/lib/constants";

const QRTypesGrid = dynamic(() => import("@/components/sections/qr-types-grid"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const HowItWorks = dynamic(() => import("@/components/sections/how-it-works"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const UseCases = dynamic(() => import("@/components/sections/use-cases"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const FeaturesComparison = dynamic(() => import("@/components/sections/features-comparison"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const BusinessBenefits = dynamic(() => import("@/components/sections/business-benefits"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const WhyChooseUs = dynamic(() => import("@/components/sections/why-choose-us"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const Testimonials = dynamic(() => import("@/components/sections/testimonials"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const FAQ = dynamic(() => import("@/components/sections/faq"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const AIFeatures = dynamic(() => import("@/components/sections/ai-features"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const AdvancedFeatures = dynamic(() => import("@/components/sections/advanced-features"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const BlogPreview = dynamic(() => import("@/components/sections/blog-preview"), {
  loading: () => <div className="h-96 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});
const CTABanner = dynamic(() => import("@/components/sections/cta-banner"), {
  loading: () => <div className="h-64 bg-gray-50 dark:bg-gray-900 animate-pulse rounded-3xl" />,
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  ...DEFAULT_METADATA,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Free QR Generator | VSNEXOS",
    title: DEFAULT_METADATA.title,
    description: DEFAULT_METADATA.description,
    images: [{ url: `${BASE_URL}/logo_color.png`, width: 1200, height: 630, alt: "Free QR Generator | VSNEXOS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_METADATA.title,
    description: DEFAULT_METADATA.description,
    images: [`${BASE_URL}/logo_color.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: { canonical: BASE_URL },
};

export default function Home() {
  return (
    <>
      <Hero />
      <section id="generator" className="container mx-auto py-8 sm:py-12 md:py-16">
        <QRGenerator />
      </section>
      <QRTypesGrid />
      <HowItWorks />
      <UseCases />
      <FeaturesComparison />
      <BusinessBenefits />
      <AIFeatures />
      <AdvancedFeatures />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <BlogPreview />
      <CTABanner />
      <ContactSection />
    </>
  );
}
