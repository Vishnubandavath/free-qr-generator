'use client';

import QRGenerator from "@/features/qr/qr-generator";
import PageContent from "@/components/sections/page-content";
import { QRType } from "@/types/qr";

interface QRTypePageProps {
  type: QRType;
  title: string;
  subtitle: string;
  description: string;
  content: string;
  faqs: { question: string; answer: string }[];
  jsonLd: Record<string, unknown> | Record<string, unknown>[];
}

export default function QRTypePage({
  type,
  title,
  subtitle,
  description,
  content,
  faqs,
  jsonLd
}: QRTypePageProps) {
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-slate-50 pt-28 pb-20 sm:pt-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <QRGenerator defaultType={type} />
          </div>
        </div>
      </section>

      <PageContent 
        title={title}
        subtitle={subtitle}
        description={description}
        content={content}
        faqs={faqs}
      />
    </main>
  );
}
