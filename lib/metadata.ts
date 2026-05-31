import { Metadata } from "next";
import { BASE_URL } from "./constants";

export function constructMetadata({
  title,
  description,
  url,
  image = "/logo_color.png",
  keywords = [],
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords: [...(keywords || []), "Free QR Generator", "VSNEXOS", "QR Code Maker"],
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${url}`,
      images: [{ url: `${BASE_URL}${image}`, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}${image}`],
    },
    alternates: {
      canonical: `${BASE_URL}${url}`,
    },
  };
}
