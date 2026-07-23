import type { Metadata } from "next";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import { siteConfig } from "@/lib/site";

const SEO = {
  title:
    "SilverRay Villa | Luxury Private Pool Villa in Lonavala with Mountain View & Home Theatre",
  description:
    "Discover SilverRay Villa, a private luxury villa in Lonavala with a pristine pool, an exclusive home theatre lounge, and breathtaking mountain views. Perfect for a serene getaway or a lavish celebration, our villa offers unparalleled comfort, modern amenities, and easy access to local attractions. Book your stay for an unforgettable experience of elegance and tranquility.",
  keywords: [
    "private villa Lonavala",
    "luxury villa with pool",
    "villa with home theatre",
    "mountain view villa",
    "Lonavala holiday stay",
    "SilverRay Villa",
    "weekend getaway Lonavala",
    "family vacation villa",
    "luxury accommodation",
    "Lonavala tourism",
  ],
  url: "https://www.silverrayvilla.com",
  image: "/opengraph-image.png",
  twitterHandle: "@silverrayvilla",
};

export const metadata: Metadata = {
  metadataBase: new URL(SEO.url),
  title: {
    default: SEO.title,
    template: `%s | SilverRay Villa`,
  },
  description: SEO.description,
  keywords: SEO.keywords,
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    url: SEO.url,
    siteName: "SilverRay Villa",
    images: [
      {
        url: SEO.image,
        width: 1200,
        height: 630,
        alt: "Luxury Private Pool Villa in Lonavala with Mountain View & Home Theatre",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
    images: [SEO.image],
    creator: SEO.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SEO.url,
  },
  icons: {
  icon: [
    { url: "/favicon.ico" },
    {
      url: "/favicon-32x32.png",
      sizes: "32x32",
      type: "image/png",
    },
    {
      url: "/favicon-16x16.png",
      sizes: "16x16",
      type: "image/png",
    },
  ],
  shortcut: "/favicon.ico",
  apple: [
    {
      url: "/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  ],
},

manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "SilverRay Villa",
    description: SEO.description,
    url: SEO.url,
    telephone: "+91-9876543210",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lonavala, Maharashtra",
      addressLocality: "Lonavala",
      addressRegion: "MH",
      postalCode: "410401",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.7551,
      longitude: 73.4095,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    image: SEO.image,
    priceRange: "₹₹₹",
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
