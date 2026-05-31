'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X, ChevronDown, Check, Info } from 'lucide-react';
import Link from 'next/link';
import { COOKIE_CATEGORIES, CookieCategory } from '@/lib/cookie-data';

const CONSENT_VERSION = '1.0';
const STORAGE_KEY = 'vsnexos-cookie-consent-v1';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() => {
    const initialPrefs: Record<string, boolean> = {};
    COOKIE_CATEGORIES.forEach(cat => {
      initialPrefs[cat.id] = cat.isEssential || false;
    });
    return initialPrefs;
  });

  useEffect(() => {
    const handleOpenPrefs = () => {
      setIsPreferencesOpen(true);
    };
    window.addEventListener('vsnexos-open-cookie-prefs', handleOpenPrefs);
    return () => window.removeEventListener('vsnexos-open-cookie-prefs', handleOpenPrefs);
  }, []);

  useEffect(() => {
    const savedConsent = localStorage.getItem(STORAGE_KEY);
    if (!savedConsent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    } else {
      try {
        const { version, prefs } = JSON.parse(savedConsent);
        if (version === CONSENT_VERSION) {
          setPreferences(prefs);
        } else {
          setIsVisible(true);
        }
      } catch (e) {
        setIsVisible(true);
      }
    }
  }, []);

  const saveConsent = (prefs: Record<string, boolean>) => {
    const consentData = {
      version: CONSENT_VERSION,
      timestamp: new Date().toISOString(),
      prefs
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consentData));
    setPreferences(prefs);
    setIsVisible(false);
    setIsPreferencesOpen(false);
  };

  const handleAcceptAll = () => {
    const allPrefs: Record<string, boolean> = {};
    COOKIE_CATEGORIES.forEach(cat => {
      allPrefs[cat.id] = true;
    });
    saveConsent(allPrefs);
  };

  const handleRejectAll = () => {
    const essentialOnly: Record<string, boolean> = {};
    COOKIE_CATEGORIES.forEach(cat => {
      essentialOnly[cat.id] = cat.isEssential || false;
    });
    saveConsent(essentialOnly);
  };

  const togglePreference = (id: string) => {
    if (COOKIE_CATEGORIES.find(c => c.id === id)?.isEssential) return;
    setPreferences(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && !isPreferencesOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 pointer-events-none"
          >
            <div className="container mx-auto flex justify-center md:justify-end">
              <div className="glass-panel pointer-events-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/20 bg-white/80 p-6 shadow-2xl backdrop-blur-xl md:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                      <Cookie className="h-6 w-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-slate-900">Cookie Preferences</h3>
                      <p className="text-sm font-medium leading-relaxed text-slate-600">
                        We use cookies to enhance your experience, analyze traffic, and serve personalized content. 
                        By clicking &quot;Accept All&quot;, you consent to our use of all cookies.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={handleAcceptAll}
                      className="flex-1 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-[0.98]"
                    >
                      Accept All
                    </button>
                    <button
                      onClick={() => setIsPreferencesOpen(true)}
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
                    >
                      Manage
                    </button>
                    <button
                      onClick={handleRejectAll}
                      className="rounded-xl px-4 py-3.5 text-xs font-bold text-slate-400 transition-all hover:text-slate-600"
                    >
                      Reject All
                    </button>
                  </div>

                  <div className="flex justify-center gap-4 border-t border-slate-100 pt-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    <Link href="/privacy-policy" className="hover:text-indigo-600">Privacy Policy</Link>
                    <span>•</span>
                    <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPreferencesOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={() => setIsPreferencesOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-100 p-6 md:px-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Settings2 className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Privacy Preference Center</h2>
                </div>
                <button
                  onClick={() => setIsPreferencesOpen(false)}
                  className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="max-h-[60vh] overflow-y-auto p-6 md:p-8 custom-scrollbar">
                <div className="space-y-4">
                  {COOKIE_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className={`rounded-2xl border transition-all duration-300 ${
                        expandedCategory === cat.id ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between p-4 md:p-5">
                        <button
                          onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
                          className="flex flex-1 items-center gap-4 text-left"
                        >
                          <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                            expandedCategory === cat.id ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400 shadow-sm'
                          }`}>
                            {cat.icon}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-slate-900">{cat.title}</h4>
                            <p className="text-xs font-medium text-slate-500 line-clamp-1">{cat.description}</p>
                          </div>
                          <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
                            expandedCategory === cat.id ? 'rotate-180 text-indigo-600' : ''
                          }`} />
                        </button>

                        <div className="ml-4 pl-4 border-l border-slate-200">
                          <button
                            onClick={() => togglePreference(cat.id)}
                            disabled={cat.isEssential}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                              preferences[cat.id] ? 'bg-indigo-600' : 'bg-slate-200'
                            } ${cat.isEssential ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                preferences[cat.id] ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <AnimatePresence>
                        {expandedCategory === cat.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-indigo-100 p-5 pt-0">
                              <p className="text-sm text-slate-600 leading-relaxed mb-6 mt-4">
                                {cat.description}
                              </p>
                              
                              <div className="rounded-xl bg-white p-1 border border-indigo-50">
                                <table className="w-full text-left text-xs">
                                  <thead>
                                    <tr className="text-slate-400 font-bold uppercase tracking-wider">
                                      <th className="px-3 py-2">Cookie</th>
                                      <th className="px-3 py-2">Provider</th>
                                      <th className="px-3 py-2">Duration</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-50">
                                    {cat.cookies.map((cookie, i) => (
                                      <tr key={i} className="text-slate-600">
                                        <td className="px-3 py-2 font-bold text-slate-900">{cookie.name}</td>
                                        <td className="px-3 py-2 font-medium">{cookie.provider}</td>
                                        <td className="px-3 py-2">{cookie.duration}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="border-t border-slate-100 bg-slate-50 p-6 md:px-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <button
                    onClick={handleAcceptAll}
                    className="rounded-xl bg-slate-900 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-[0.98]"
                  >
                    Allow All
                  </button>
                  <button
                    onClick={() => saveConsent(preferences)}
                    className="rounded-xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-[0.98]"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

// Add these Lucide icons that were used
function Settings2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </svg>
  );
}
