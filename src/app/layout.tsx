import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteChrome from "@/components/SiteChrome";
import { SITE_INFO } from "@/data/siteData";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ozciceklermobilya.com"),
  title: {
    default: "Özçiçekler Mobilya | 30 Yıllık Tecrübe ile Özel Mobilya Üretimi",
    template: "%s | Özçiçekler Mobilya",
  },
  description:
    "Özçiçekler Mobilya; mutfak dolabı, banyo dolabı ve özel mobilya tasarımları sunar. Marangoz ve tadilat hizmetleri için hemen iletişime geçin.",
  keywords: [
    "mobilya",
    "marangoz",
    "mutfak dolabı",
    "banyo dolabı",
    "tadilat",
    "özel mobilya",
    "Özçiçekler Mobilya",
    "Karamürsel mobilya",
    "Kocaeli mutfak dolabı",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://www.ozciceklermobilya.com",
    siteName: "Özçiçekler Mobilya",
    title: "Özçiçekler Mobilya | 30 Yıllık Tecrübe ile Özel Mobilya Üretimi",
    description:
      "Kocaeli Karamürsel'de 30 yılı aşkın tecrübeyle ölçülerinize özel mutfak dolabı, banyo dolabı, gardırop, portmanto, oda kapısı ve TV ünitesi üretimi.",
    images: [
      {
        url: "/img/carousel-1.jpg",
        width: 1200,
        height: 630,
        alt: "Özçiçekler Mobilya Özel Mobilya Üretimi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Özçiçekler Mobilya | Özel Mobilya Üretimi",
    description:
      "Karamürsel, Kocaeli merkezli 30 yıllık tecrübe ile ölçülerinize özel mutfak ve mobilya tasarımları.",
    images: ["/img/carousel-1.jpg"],
  },
  icons: {
    icon: "/img/logo.jpg",
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: SITE_INFO.name,
  url: "https://www.ozciceklermobilya.com",
  logo: "https://www.ozciceklermobilya.com/img/ozcicekler.jpg",
  image: "https://www.ozciceklermobilya.com/img/ofis.jpg",
  description:
    "30 yılı aşkın süredir Kocaeli Karamürsel'de ölçüye özel mutfak dolabı, banyo dolabı, portmanto, gardırop, oda kapısı ve TV ünitesi üretimi.",
  telephone: "+905374959077",
  email: SITE_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "4 Temmuz, 1148. Sk. NO: 8",
    addressLocality: "Karamürsel",
    addressRegion: "Kocaeli",
    postalCode: "41500",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.691753,
    longitude: 29.620292,
  },
  areaServed: SITE_INFO.serviceRegions.map((city) => ({
    "@type": "City",
    name: city,
  })),
  sameAs: [
    SITE_INFO.socials.instagram,
    SITE_INFO.socials.facebook,
    SITE_INFO.socials.sahibinden,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen w-full flex flex-col bg-white text-ink selection:bg-oak/20 selection:text-walnut">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
