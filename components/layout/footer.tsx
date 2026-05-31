'use client';

import Link from 'next/link';
import { QrCode } from 'lucide-react';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const ThreadsIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.828 16.172a4 4 0 1 0 0-8.344" />
    <path d="M12 12a1 1 0 0 0 1 1h2.38a3.5 3.5 0 0 0 3.5-3.5V8" />
    <path d="M12 2a10 10 0 1 0 10 10c0-2.4-.54-3.7-1.54-4.7" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-50 dark:bg-slate-950 pt-20 pb-12 overflow-hidden border-t border-slate-200/60 dark:border-slate-800/60">
      {/* Background blur effects */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[500px] h-[500px] bg-indigo-100/20 dark:bg-indigo-950/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[500px] h-[500px] bg-pink-100/20 dark:bg-pink-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6 mb-16">
          {/* Column 1: Brand & Social */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group focus:outline-none select-none">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 text-white shadow-md shadow-indigo-500/10 transition-transform group-hover:scale-105 duration-300 group-focus:scale-105">
                <QrCode className="h-6 w-6" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight leading-none">VSNEXOS</span>
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest leading-none mt-1">QR Generator</span>
              </div>
            </Link>
            
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              Create secure, customizable, and professional QR codes instantly for business and personal use.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="https://www.instagram.com/vsnexos/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="https://www.threads.net/@vsnexos" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <ThreadsIcon className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/vsnexos/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href="mailto:business@vsnexos.com" aria-label="Email" className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 dark:hover:border-indigo-800/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <MailIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Product */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link></li>
              <li><Link href="/#generator" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">QR Generator</Link></li>
              <li><Link href="/features" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</Link></li>
              <li><Link href="/templates" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">QR Types</Link></li>
              <li><Link href="/#faq" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/blog" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">QR Code Guide</Link></li>
              <li><Link href="/wifi-qr-code" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">WiFi QR Codes</Link></li>
              <li><Link href="/features" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Business QR Codes</Link></li>
              <li><Link href="/blog" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">QR Marketing Guide</Link></li>
              <li><Link href="/blog" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">API Documentation</Link></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest">Support</h4>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link></li>
              <li><Link href="/about" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Help Center</Link></li>
              <li><Link href="/contact" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Report Issue</Link></li>
              <li><Link href="/contact" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Feature Request</Link></li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-widest">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy-policy" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/cookie-policy" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Cookie Policy</Link></li>
              <li><Link href="/disclaimer" className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & brand row */}
        <div className="pt-8 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500" suppressHydrationWarning>
            © {currentYear} VSNEXOS. All rights reserved.
          </p>
          <span className="text-xs font-black text-slate-700 dark:text-slate-300" suppressHydrationWarning>
            Powered by VSNEXOS
          </span>
        </div>
      </div>
    </footer>
  );
}
