import { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/lib/blog-data';
import { BASE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    '',
    '/url-qr-code',
    '/wifi-qr-code',
    '/vcard-qr-code',
    '/pdf-qr-code',
    '/upi-qr-code',
    '/email-qr-code',
    '/sms-qr-code',
    '/whatsapp-qr-code',
    '/free-qr-code-generator',
    '/qr-generator',
    '/create-qr-code',
    '/text-to-qr',
    '/url-to-qr',
    '/location-qr-code',
    '/event-qr-code',
    '/blog',
    '/about',
    '/contact',
    '/pricing',
    '/privacy-policy',
    '/terms-and-conditions',
    '/cookie-policy',
    '/disclaimer',
    '/templates',
  ];

  const blogRoutes = BLOG_POSTS.map(post => `/blog/${post.slug}`);

  return [...routes, ...blogRoutes].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'daily' : 'weekly' as any,
    priority: route === '' ? 1 : 0.8,
  }));
}
