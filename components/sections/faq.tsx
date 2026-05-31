'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is a QR code?',
    answer: 'A QR (Quick Response) code is a two-dimensional barcode that stores information which can be quickly scanned and read by smartphones or QR scanners. It can contain URLs, text, contact information, WiFi credentials, and more.',
  },
  {
    question: 'How do I scan a QR code?',
    answer: 'Most modern smartphones have built-in QR code scanners in their camera apps. Simply open your camera, point it at the QR code, and tap the notification that appears. You can also download dedicated QR scanner apps from your app store.',
  },
  {
    question: 'Can I add my logo to the QR code?',
    answer: 'Yes! Our QR code generator allows you to upload your logo or brand image and place it in the center of the QR code. This helps with brand recognition while maintaining scannability.',
  },
  {
    question: 'Is this QR code generator free?',
    answer: 'Absolutely! VSNEXOS QR Code Generator is completely free to use. There are no hidden fees, no signup required, and no limitations on the number of QR codes you can create.',
  },
  {
    question: 'Can I print the QR codes?',
    answer: 'Yes, you can print QR codes in any format. Download them in high-resolution PNG, SVG, JPG, or PDF format and use them for business cards, flyers, posters, packaging, or any printed material.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-pink-100/50 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about our QR Code Generator.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl glass-panel border border-slate-200 transition-all duration-300 hover:border-indigo-300 hover:shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
              >
                <span className="text-sm sm:text-base font-bold text-slate-900 pr-4">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
