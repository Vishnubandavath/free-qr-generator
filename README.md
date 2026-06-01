# VSNEXOS QR Code Generator

A premium, production-ready QR Code Generator built with Next.js, React, TypeScript, and Tailwind CSS. Generate professional QR codes with advanced customization options, all running locally in the browser.

## Features

- **12+ QR Code Types**: URL, Text, WiFi, Email, Phone, SMS, WhatsApp, vCard, Google Maps, Event, Social Link, Payment
- **Live Preview**: Real-time QR code generation as you type
- **Advanced Customization**: Colors, shapes, logos, gradients, eye styles, and more
- **Multiple Download Formats**: PNG, SVG, JPG, PDF
- **Print & Share**: Built-in print and share functionality
- **Fully Responsive**: Works perfectly on desktop, laptop, tablet, and mobile
- **SEO Optimized**: Dedicated pages for each QR type with metadata
- **Privacy-First**: All QR codes generated locally in your browser
- **Zero Signup**: Start creating QR codes immediately

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Form Handling**: React Hook Form + Zod
- **QR Generation**: qr-code-styling
- **Icons**: Lucide React
- **PDF Export**: jsPDF

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd qr-generator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

The static export will be available in the `out` directory, ready for deployment on Vercel, Netlify, Cloudflare Pages, or any static hosting service.

## Deployment

### Vercel
```bash
vercel --prod
```

### Netlify
```bash
netlify deploy --prod
```

### Manual Deployment
The `out` directory contains all static files. Upload to any static hosting service.

## Project Structure

```
qr-generator/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage
│   ├── wifi-qr-code/        # WiFi QR page
│   ├── url-qr-code/         # URL QR page
│   ├── vcard-qr-code/       # vCard QR page
│   ├── payment-qr-code/     # Payment QR page
│   ├── menu-qr-code/        # Menu QR page
│   ├── templates/           # Templates page
│   ├── features/            # Features page
│   ├── contact/             # Contact page
│   ├── privacy-policy/      # Privacy Policy
│   └── terms/               # Terms of Service
├── components/
│   ├── layout/              # Header, Footer
│   └── sections/            # Hero, UseCases, FAQ, etc.
├── features/qr/             # QR Generator components
│   ├── qr-generator.tsx     # Main generator
│   ├── qr-type-selector.tsx # Type selection
│   ├── qr-controls.tsx      # Input forms
│   ├── qr-customization.tsx # Design options
│   ├── qr-preview.tsx       # QR preview
│   └── qr-actions.tsx       # Download/Print/Share
├── lib/                     # Core utilities
│   ├── qr-generator.ts      # QR generation logic
│   └── utils.ts             # Helper functions
├── hooks/                   # Custom React hooks
├── utils/                   # Validators, formatters, sanitizers
├── types/                   # TypeScript type definitions
└── public/                  # Static assets (logos, etc.)
```

## QR Code Types

1. **URL**: Link to any website
2. **Text**: Plain text messages
3. **WiFi**: Connect to WiFi networks
4. **Email**: Pre-filled email messages
5. **Phone**: Direct phone calls
6. **SMS**: Send text messages
7. **WhatsApp**: Open WhatsApp chats
8. **vCard**: Digital business cards
9. **Google Maps**: Share locations
10. **Event**: Calendar events
11. **Social Link**: Social media profiles
12. **Payment**: UPI payment links

## Customization Options

- **Dot Styles**: Square, Dots, Rounded, Classy
- **Eye Styles**: Square, Circle, Rounded
- **Colors**: Preset colors or custom color picker
- **Background**: White or transparent
- **Logo Upload**: Add your brand logo (PNG, JPG, SVG)
- **Size**: 200px to 1000px
- **Margin**: 0px to 50px
- **Error Correction**: L, M, Q, H levels

## SEO Pages

Optimized routes with unique metadata:
- `/wifi-qr-code` - WiFi QR Generator
- `/url-qr-code` - URL QR Generator
- `/vcard-qr-code` - Contact QR Generator
- `/payment-qr-code` - Payment QR Generator
- `/menu-qr-code` - Menu QR Generator

## Security

- All QR codes generated locally in the browser
- No data transmitted to servers
- Input sanitization
- Safe file upload handling (2MB max, validated types)
- No eval() or unsafe scripts

## Performance

- Lazy loading and code splitting
- Optimized bundle size
- Debounced QR generation (150ms)
- High Lighthouse scores

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is proprietary software owned by VSNEXOS.

## Contact

For inquiries and support: [business@vsnexos.com](mailto:business@vsnexos.com)

## Developed by

**VSNEXOS** - [https://free-qr-generator.vsnexos.com](https://free-qr-generator.vsnexos.com)

---

© 2026 VSNEXOS QR Code Generator. All rights reserved.
"# free-qr-generator" 
