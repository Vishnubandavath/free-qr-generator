'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface PageContentProps {
  title: string;
  subtitle: string;
  description: string;
  content: string;
  faqs: FAQItem[];
}

export default function PageContent({ title, subtitle, description, content, faqs }: PageContentProps) {
  return (
    <div className="space-y-24 pb-24">
      {/* Intro Section */}
      <section className="container mx-auto px-4">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              {title} <span className="gradient-text">{subtitle}</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-10">
              {description}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Content Section */}
      <section className="container mx-auto px-4">
        <ScrollReveal delay={0.2}>
          <div className="max-w-4xl mx-auto prose prose-slate prose-lg lg:prose-xl">
            <div 
              className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-premium border border-slate-100"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </ScrollReveal>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="container mx-auto px-4 bg-slate-50/50 py-16 sm:py-20 rounded-[3rem]">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-4">
                <HelpCircle className="w-4 h-4" />
                Frequently Asked Questions
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Got Questions? <span className="text-indigo-600">We Have Answers.</span>
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details 
                  key={index} 
                  className="group premium-card !p-0 border border-slate-200/50 bg-white"
                >
                  <summary className="flex cursor-pointer items-center justify-between p-6 text-lg font-bold text-slate-900 list-none">
                    {faq.question}
                    <span className="ml-4 flex-shrink-0 transition-transform duration-300 group-open:rotate-180">
                      <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
