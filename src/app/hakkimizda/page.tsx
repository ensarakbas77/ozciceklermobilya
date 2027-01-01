import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Box,
  DoorClosed,
  MoveHorizontal,
  Settings2,
  Layers,
  Ruler,
  Palette,
  Truck,
  Headset,
} from "lucide-react";
import { ABOUT_CONTENT, SITE_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Özçiçekler Mobilya hakkında detaylı bilgi edinin. Yılların tecrübesiyle mutfak dolabı, banyo dolabı ve özel mobilya tasarımlarında kaliteli ve güvenilir çözümler sunuyoruz.",
};

const MATERIAL_ICONS = [Box, DoorClosed, MoveHorizontal, Settings2, Layers];
const WHY_US_ICONS = [Ruler, Palette, Truck, Headset];

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Section 1: Warm Intro + Storefront */}
      <section className="w-full bg-cream border-b border-stone-200 pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 7 cols */}
            <div className="lg:col-span-7 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs text-muted"
              >
                <Link href="/" className="hover:text-oak transition-colors">
                  Anasayfa
                </Link>
                <span className="text-stone-400">/</span>
                <span className="text-walnut font-medium">Hakkımızda</span>
              </nav>

              <div className="space-y-2.5">
                <p className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                  {ABOUT_CONTENT.eyebrow}
                </p>
                <h1 className="font-display text-4xl lg:text-5xl text-walnut font-medium leading-tight">
                  {ABOUT_CONTENT.title}
                </h1>
                <p className="font-display text-xl text-oak-dark font-medium leading-snug pt-1">
                  Karamürsel’deki Atölyemizden Çevre İllere Uzanan Kalite
                </p>
              </div>

              <div className="space-y-4 text-base text-muted leading-relaxed pt-1">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* 3-Column Stat Row on Crisp White Surface */}
              <div className="bg-white/85 rounded-xl border border-stone-200 grid grid-cols-3 divide-x divide-stone-200 p-5 shadow-2xs">
                <div className="pr-3 sm:pr-5">
                  <p className="font-display text-3xl sm:text-4xl text-walnut font-medium leading-none">
                    30+
                  </p>
                  <p className="text-xs text-muted mt-1.5">Yıllık Tecrübe</p>
                </div>
                <div className="px-3 sm:px-5">
                  <p className="font-display text-3xl sm:text-4xl text-oak font-medium leading-none">
                    %100
                  </p>
                  <p className="text-xs text-muted mt-1.5">
                    1. Sınıf MDF Gövde
                  </p>
                </div>
                <div className="pl-3 sm:pl-5">
                  <p className="font-display text-3xl sm:text-4xl text-walnut font-medium leading-none">
                    {SITE_INFO.serviceRegions.length}
                  </p>
                  <p className="text-xs text-muted mt-1.5">İlde Hizmet</p>
                </div>
              </div>

              {/* Service Regions Line */}
              <p className="flex items-start sm:items-center gap-2 text-sm text-muted leading-relaxed pt-1">
                <MapPin className="w-4 h-4 text-oak shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  <strong className="font-semibold text-walnut">
                    Hizmet Bölgelerimiz:
                  </strong>{" "}
                  {SITE_INFO.serviceRegions.join(", ")}
                </span>
              </p>
            </div>

            {/* Right 5 cols: Storefront Photo */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-md border border-stone-200 bg-stone-100">
                <img
                  src="/img/ofis.jpg"
                  alt="Özçiçekler Mobilya Karamürsel Mağazası"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 flex items-center gap-2 text-xs text-muted">
                <MapPin className="w-3.5 h-3.5 text-oak shrink-0" />
                <span>Atölye ve Mağazamız, 4 Temmuz Mah., Karamürsel</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Malzeme Seçenekleri (Clean White, No Extra Photo) */}
      <section className="w-full bg-white border-b border-stone-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 4 cols: Title & Quality Summary */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-oak rounded-full" />
                <span className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                  Üretim Standartlarımız
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-walnut font-medium leading-tight">
                {ABOUT_CONTENT.materialsTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                %100 1. sınıf MDF gövde ve yavaş kapanır mekanizma
                standartlarıyla uzun ömürlü mobilyalar üretiyoruz.
              </p>
            </div>

            {/* Right 8 cols: Crisp 5-Row Spec List Card */}
            <div className="lg:col-span-8">
              <div className="bg-cream/60 border border-stone-200 rounded-xl divide-y divide-stone-200">
                {ABOUT_CONTENT.materials.map((item, idx) => {
                  const Icon = MATERIAL_ICONS[idx % MATERIAL_ICONS.length];
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 p-5 sm:px-6"
                    >
                      <div className="w-10 h-10 rounded-lg bg-white border border-sand-deep text-oak flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm sm:text-base font-semibold text-walnut">
                          {item.label}
                        </p>
                        <p className="text-sm text-muted leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Neden Özçiçekler Mobilya? (Warm Cream) */}
      <section className="w-full bg-cream py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
              Güven ve Memnuniyet
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-walnut font-medium">
              {ABOUT_CONTENT.whyUsTitle}
            </h2>
          </div>

          {/* 4 Equal White Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {ABOUT_CONTENT.whyUs.map((reason, idx) => {
              const Icon = WHY_US_ICONS[idx % WHY_US_ICONS.length];
              return (
                <div
                  key={reason}
                  className="bg-white border border-stone-200 rounded-xl p-6 space-y-4 shadow-2xs"
                >
                  <div className="w-11 h-11 rounded-lg bg-cream border border-sand-deep text-oak flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-display text-lg text-walnut font-medium leading-snug">
                    {reason}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Centered Contact Note + Dual Buttons */}
          <div className="mt-12 text-center space-y-6">
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-muted leading-relaxed">
              {ABOUT_CONTENT.contactNote}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-walnut text-white text-sm font-medium hover:bg-oak transition-colors duration-200"
              >
                <span>İletişime Geçin</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/calismalarimiz"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border border-walnut bg-white text-walnut text-sm font-medium hover:bg-walnut hover:text-white transition-colors duration-200"
              >
                <span>Çalışmalarımızı İnceleyin</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
