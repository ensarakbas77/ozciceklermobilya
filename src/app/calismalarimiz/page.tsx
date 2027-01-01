import type { Metadata } from "next";
import { Suspense } from "react";
import GalleryShowcase from "@/components/GalleryShowcase";

export const metadata: Metadata = {
  title: "Çalışmalarımız",
  description:
    "Özçiçekler Mobilya'nın mutfak dolabı, banyo dolabı ve özel mobilya projelerinden örnekler. Kaliteli işçilik ve özgün tasarımlarla gerçekleştirdiğimiz çalışmalara göz atın.",
};

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-muted text-sm">
          Çalışmalar yükleniyor...
        </div>
      }
    >
      <GalleryShowcase />
    </Suspense>
  );
}
