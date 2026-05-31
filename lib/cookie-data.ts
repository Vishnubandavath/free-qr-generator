import { Shield, BarChart3, Settings2, Target, Zap } from 'lucide-react';
import React from 'react';

export interface CookieCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  isEssential?: boolean;
  cookies: {
    name: string;
    provider: string;
    purpose: string;
    duration: string;
  }[];
}

export const COOKIE_CATEGORIES: CookieCategory[] = [
  {
    id: 'essential',
    title: 'Essential Cookies',
    description: 'Strictly necessary for the website to function. They provide basic features like security, network management, and accessibility.',
    icon: React.createElement(Shield, { className: "w-5 h-5" }),
    isEssential: true,
    cookies: [
      { name: 'vsnexos-consent', provider: 'VSNEXOS', purpose: 'Stores your cookie consent preferences.', duration: '1 year' },
      { name: 'next-auth.session', provider: 'VSNEXOS', purpose: 'Used for secure authentication and session management.', duration: 'Session' },
      { name: '__cf_bm', provider: 'Cloudflare', purpose: 'Used to distinguish between humans and bots for security.', duration: '30 minutes' }
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics Cookies',
    description: 'Help us understand how visitors interact with our website by collecting and reporting information anonymously.',
    icon: React.createElement(BarChart3, { className: "w-5 h-5" }),
    cookies: [
      { name: '_ga', provider: 'Google', purpose: 'Used to distinguish users for traffic analysis.', duration: '2 years' },
      { name: '_gid', provider: 'Google', purpose: 'Used to group user behavior for each user.', duration: '24 hours' }
    ]
  },
  {
    id: 'functional',
    title: 'Functional Cookies',
    description: 'Enable advanced features like theme preferences, language settings, and social media integrations.',
    icon: React.createElement(Settings2, { className: "w-5 h-5" }),
    cookies: [
      { name: 'vsnexos-theme', provider: 'VSNEXOS', purpose: 'Stores your light/dark mode preference.', duration: 'Persistent' },
      { name: 'vsnexos-lang', provider: 'VSNEXOS', purpose: 'Stores your selected language preference.', duration: '1 year' }
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing Cookies',
    description: 'Used to track visitors across websites to deliver more relevant ads and measure campaign performance.',
    icon: React.createElement(Target, { className: "w-5 h-5" }),
    cookies: [
      { name: '_fbp', provider: 'Facebook', purpose: 'Used to deliver advertisement products such as real-time bidding.', duration: '3 months' },
      { name: 'ads/ga-audiences', provider: 'Google', purpose: 'Used by Google AdWords to re-engage visitors.', duration: 'Session' }
    ]
  },
  {
    id: 'performance',
    title: 'Performance Cookies',
    description: 'Allow us to optimize the website speed and performance by tracking technical metrics and error reports.',
    icon: React.createElement(Zap, { className: "w-5 h-5" }),
    cookies: [
      { name: '_sentry', provider: 'Sentry', purpose: 'Used for error tracking and performance monitoring.', duration: 'Session' }
    ]
  }
];
