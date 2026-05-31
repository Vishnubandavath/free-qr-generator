import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Event QR Code Generator | Create Calendar Event QR Codes",
  description: "Create custom event QR codes for free. Let guests scan to immediately add conferences, weddings, concerts, or meetings to their mobile calendar.",
  url: "/event-qr-code",
  keywords: ["event qr code", "calendar event qr generator", "rsvp qr code maker", "custom event qr code", "vsnexos event qr"],
});

const CONTENT = {
  type: "event" as const,
  title: "Calendar Sync",
  subtitle: "Event QR Generator",
  description: "Convert event names, start/end dates, locations, and descriptions into scannable calendar files. Ensure guests block their schedules with a single scan.",
  content: `
    <h3>Boost Attendance with Event QR Codes</h3>
    <p>Managing event reminders and RSVPs can be a massive challenge. Often, guests intend to attend an event but forget to add it to their personal schedules. An Event QR code solves this friction. By encoding event details (name, date, time, venue, and description) directly into a vEvent-compliant QR code, you enable guests to scan the code and instantly save the event to their Google Calendar, Apple Calendar, or Outlook schedule.</p>
    
    <h3>Prime Use Cases for Event QR Codes</h3>
    <ul>
      <li><strong>Concerts and Festivals:</strong> Print event codes on ticket confirmations and promotional posters, letting buyers import date details.</li>
      <li><strong>Corporate Webinars and Seminars:</strong> Place event QR codes in digital brochures or email signatures so registrants save meeting schedules.</li>
      <li><strong>Weddings and Birthday Parties:</strong> Embed calendar codes directly on printed RSVPs, making it easy for family members to block the date.</li>
      <li><strong>Store Openings and Sales:</strong> Use promotional posters with calendar triggers to prompt shoppers to save limited-time sale events.</li>
    </ul>

    <h3>How to Create Your Event QR Code</h3>
    <p>Generating your calendar event code is simple. Enter the title of your event, pick the starting and ending dates and times, input the venue location, and add a brief description (such as access codes or web links). The generator encodes this information using standard iCalendar guidelines, which are natively parsed by iOS and Android operating systems.</p>
    
    <h3>Testing and Print Recommendations</h3>
    <p>Because calendar codes contain multiple fields (dates, details, and description), they have a higher pixel density than simple URL links. To ensure fast recognition, customize your code with a clean, high-contrast style and choose high-resolution vector downloads (like SVG or PDF). Test the code with default mobile scanners to confirm dates and times align correctly across time zones.</p>
  `,
  faqs: [
    {
      question: "Which calendar apps support this event QR code?",
      answer: "All major calendar apps, including Google Calendar, Apple Calendar, Microsoft Outlook, and Yahoo Calendar, support this standard format."
    },
    {
      question: "Does it work offline for the user scanning it?",
      answer: "Yes. The event details are stored inside the QR matrix, meaning the calendar import file is created locally on the user's phone, even without internet access."
    },
    {
      question: "Can I track how many people scanned the event QR code?",
      answer: "Our static calendar codes process data locally, so they cannot track individual scan metrics. If tracking is required, consider linking a URL QR code to a tracked registration landing page."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Event QR Code Generator | VSNEXOS",
  "description": "Create custom event QR codes for free. Let guests scan to immediately add events to their calendar.",
  "url": `${BASE_URL}/event-qr-code`,
  "applicationCategory": "UtilityApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": BASE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Event QR Code",
        "item": `${BASE_URL}/event-qr-code`
      }
    ]
  }
};

export default function EventQrCodePage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
