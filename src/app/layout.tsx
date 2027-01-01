
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://zamprint.net"),
  // Google Search Console verification - re-deployed 2026-12-22
  verification: {
    google: "9EazrXx2GoiTYKpCRyPJAbcfJKqms8CrFtVAqOlGVfc",
  },
  title: {
    default: "Printing Services in Dubai | ZamPrint",
    template: "%s",
  },
  description:
    "Looking for professional printing services in Dubai? ZamPrint offers business cards, flyers, stickers, stamps, T-shirts and custom printing solutions.",
  keywords: [
    "printing services in Dubai",
    "digital printing services in Dubai",
    "printing company in Dubai",
    "printing companies in Dubai",
    "digital printing Dubai",
    "printing shop in Dubai",
    "printing Dubai",
    "custom printing services Dubai",
  ],
  alternates: {
    canonical: "https://zamprint.net/",
  },
  openGraph: {
    title: "Printing Services in Dubai | ZamPrint",
    description:
      "Looking for professional printing services in Dubai? ZamPrint offers business cards, flyers, stickers, stamps, T-shirts and custom printing solutions.",
    url: "https://zamprint.net/",
    images: [{ url: "https://zamprint.net/Images/zamprint-logo.png", alt: "ZamPrint printing services in Dubai" }],
    siteName: "ZamPrint",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Printing Services in Dubai | ZamPrint",
    description:
      "Looking for professional printing services in Dubai? ZamPrint offers business cards, flyers, stickers, stamps, T-shirts and custom printing solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "ZamPrint",
  url: "https://zamprint.net/",
  telephone: "+971551837995",
  description:
    "Professional printing services in Dubai, including business cards, flyers, brochures, stickers, stamps, T-shirts and custom printing.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: "Dubai",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AE"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
