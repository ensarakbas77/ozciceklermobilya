"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ArrowRight,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/siteData";

export default function GalleryShowcase() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialParam = searchParams.get("kategori");

  const validInitialSlug =
    PRODUCT_CATEGORIES.find((c) => c.slug === initialParam)?.slug ??
    PRODUCT_CATEGORIES[0].slug;

  const [activeSlug, setActiveSlug] = useState(validInitialSlug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (
      initialParam &&
      PRODUCT_CATEGORIES.some((c) => c.slug === initialParam)
    ) {
      setActiveSlug(initialParam);
      setLightboxIndex(null);
    }
  }, [initialParam]);

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.slug === activeSlug) ??
    PRODUCT_CATEGORIES[0];

  const handleSelectCategory = (slug: string) => {
    setActiveSlug(slug);
    setLightboxIndex(null);
    router.replace(`/calismalarimiz?kategori=${slug}`, { scroll: false });
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + activeCategory.gallery.length) %
          activeCategory.gallery.length
    );
  }, [activeCategory.gallery.length]);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % activeCategory.gallery.length
    );
  }, [activeCategory.gallery.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, prevImage, nextImage]);

  return (
    <div className="w-full">
      {/* 1. Centered Warm Intro + 6 Text-Only Category Buttons */}
      <section className="w-full bg-gradient-to-b from-sand/70 via-cream to-cream border-b border-stone-200 pt-9 pb-8 lg:pt-11 lg:pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-2.5 mb-7">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-muted mb-2"
            >
              <Link href="/" className="hover:text-oak transition-colors">
                Anasayfa
              </Link>
              <span className="text-stone-400">/</span>
              <span className="text-walnut font-medium">Çalışmalarımız</span>
            </nav>

            <p className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
              Hizmetlerimiz
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-walnut font-medium leading-tight text-balance">
              Yenilikçi Çalışmalarımızı Ziyaret Edin
            </h1>
            <div className="pt-1.5">
              <span
                className="block w-12 h-[2px] bg-oak/70 mx-auto rounded-full"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 6 Clean Centered Text-Only Category Buttons */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = category.slug === activeCategory.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => handleSelectCategory(category.slug)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-oak ${
                    isActive
                      ? "bg-walnut text-white border border-walnut shadow-2xs"
                      : "bg-white border border-stone-200 text-walnut hover:border-oak hover:text-oak"
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${
                      isActive ? "text-oak-light" : "text-oak"
                    }`}
                  >
                    {category.number}
                  </span>
                  <span>{category.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Side-by-Side 3x2 Gallery First, Descriptions & Highlights Underneath */}
      <section className="w-full bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Compact Category Header Bar */}
          <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-stone-200">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-oak rounded-full" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.14em] text-walnut font-semibold">
                <span className="font-mono text-oak mr-1.5">
                  {activeCategory.number} /
                </span>
                {activeCategory.name}
              </span>
            </div>
            <span className="text-xs font-medium text-muted">
              {activeCategory.gallery.length} Proje Fotoğrafı
            </span>
          </div>

          {/* 3-Column x 2-Row Square Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeCategory.gallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${item.alt} büyüt`}
                className="group relative aspect-square rounded-xl overflow-hidden bg-stone-100 border border-stone-200 hover:border-oak hover:shadow-md transition-all duration-300 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-oak"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-walnut/0 group-hover:bg-walnut/15 transition-colors duration-300" />
                <div className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-white/90 backdrop-blur-xs text-walnut shadow-xs flex items-center justify-center group-hover:bg-oak group-hover:text-white transition-colors duration-200">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>

          {/* Description & Highlights Card Underneath Photos */}
          <div className="mt-10 bg-cream border border-stone-200 rounded-xl p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-oak rounded-full" />
                <span className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                  {activeCategory.number} / {activeCategory.name}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-walnut font-medium leading-tight">
                {activeCategory.detailTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {activeCategory.detailDescription}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-stone-200 lg:pl-8">
              <ul className="space-y-3">
                {activeCategory.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-white border border-sand-deep text-oak flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-sm font-medium text-walnut">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-walnut hover:bg-oak text-white text-sm font-medium transition-colors duration-200"
              >
                <span>Detaylı Bilgi İçin Bizimle İletişime Geçin</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Screen Interactive Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Proje fotoğrafı büyük görünüm"
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] bg-walnut/95 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl flex items-center justify-between gap-4"
          >
            <div className="text-xs uppercase tracking-[0.14em] text-stone-300 flex items-center gap-3">
              <span className="font-medium text-white">
                {activeCategory.name}
              </span>
              <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
              <span className="font-mono text-oak-light">
                0{lightboxIndex + 1} / 0{activeCategory.gallery.length}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Kapat"
              className="w-10 h-10 rounded-lg border border-white/25 text-white hover:bg-oak hover:border-oak transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image & Prev/Next Controls */}
          <div className="relative w-full max-w-6xl flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              aria-label="Önceki fotoğraf"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-lg border border-white/25 bg-walnut/70 text-white hover:bg-oak hover:border-oak transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-full px-14 flex items-center justify-center"
            >
              <img
                src={activeCategory.gallery[lightboxIndex].src}
                alt={activeCategory.gallery[lightboxIndex].alt}
                className="max-h-[68vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              aria-label="Sonraki fotoğraf"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-lg border border-white/25 bg-walnut/70 text-white hover:bg-oak hover:border-oak transition-colors flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* 6-Thumbnail Switcher Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto max-w-full py-1 no-scrollbar"
          >
            {activeCategory.gallery.map((thumb, idx) => {
              const isSelected = idx === lightboxIndex;
              return (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${thumb.alt} görüntüle`}
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "border-oak-light opacity-100 scale-105"
                      : "border-white/15 opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
