import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteChrome from "@/components/SiteChrome";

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
  icons: {
    icon: "/img/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen w-full flex flex-col bg-white text-ink selection:bg-oak/20 selection:text-walnut">
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
