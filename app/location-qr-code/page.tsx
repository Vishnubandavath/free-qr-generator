import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import QRTypePage from "@/components/sections/qr-type-page";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = constructMetadata({
  title: "Location QR Code Generator | Create Maps Location QR Codes",
  description: "Generate a custom location QR code for Google Maps. Let clients navigate directly to your shop, restaurant, office, or event space with a single scan.",
  url: "/location-qr-code",
  keywords: ["location qr code", "google maps qr generator", "navigation qr code", "gps qr code maker", "vsnexos maps qr"],
});

const CONTENT = {
  type: "maps" as const,
  title: "Easy Navigation",
  subtitle: "Location QR Generator",
  description: "Convert GPS coordinates or Google Maps links into scannable QR codes. Help your store customers, guests, or delivery agents navigate directly to your coordinates.",
  content: `
    <h3>Seamless Navigation with Location QR Codes</h3>
    <p>A Location QR code is a powerful offline utility that helps users find your physical address without typing addresses or spelling complex road names. By encoding geographic coordinates or map URLs directly into a QR code, you allow scanners to open their default maps application (like Google Maps or Apple Maps) immediately, showing precise location badges and offering step-by-step driving directions.</p>
    
    <h3>Best Applications for Location QR Codes</h3>
    <ul>
      <li><strong>Retail Stores and Restaurants:</strong> Place location codes on flyers, leaflets, and print directories so readers can easily locate your store front.</li>
      <li><strong>Real Estate Listings:</strong> Print location codes on real estate signs, letting home buyers pull up driving directions to open house locations immediately.</li>
      <li><strong>Corporate Offices:</strong> Include maps QR codes on contact pages or digital brochures to guide business partners and visitors.</li>
      <li><strong>Wedding and Event Invitations:</strong> Embed location details directly into print invitation cards, making it simple for wedding guests to find the venue.</li>
    </ul>

    <h3>How to Retrieve GPS Coordinates for Your QR Code</h3>
    <p>To generate your location QR code, you can use exact latitude and longitude values or paste a direct map URL. To find your GPS coordinates on Google Maps, right-click on your business location on the map. A pop-up window will show the latitude and longitude numbers (e.g., 37.7749, -122.4194). Simply copy these values and paste them into our generator fields above.</p>
    
    <h3>Branding Customization and Print Tips</h3>
    <p>Give your maps codes a professional look by adding custom colors, selecting eye shapes, and uploading a custom pin icon or business logo badge for the center. If printing on signs, verify that the code size matches standard viewing distances so drivers or walking visitors can scan it easily.</p>
  `,
  faqs: [
    {
      question: "Will scanning this open Google Maps or Apple Maps?",
      answer: "Yes. When a user scans the location QR code, their smartphone will offer to open the address directly in their native maps app (such as Google Maps or Apple Maps) based on their settings."
    },
    {
      question: "Are these location QR codes free and unlimited?",
      answer: "Yes, our static location QR codes are completely free to generate, have no scan limits, and never expire."
    },
    {
      question: "Can I use this for hidden or off-road locations?",
      answer: "Absolutely. By inputting exact latitude and longitude GPS coordinates, you can guide users to precise off-road venues, park areas, or trail entrances."
    }
  ]
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Location QR Code Generator | VSNEXOS",
  "description": "Generate a custom location QR code for Google Maps. Help customers navigate directly to your shop.",
  "url": `${BASE_URL}/location-qr-code`,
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
        "name": "Location QR Code",
        "item": `${BASE_URL}/location-qr-code`
      }
    ]
  }
};

export default function LocationQrCodePage() {
  return <QRTypePage {...CONTENT} jsonLd={jsonLd} />;
}
