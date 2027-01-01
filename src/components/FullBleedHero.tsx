"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/data/siteData";

export default function FullBleedHero() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [next]);

  const current = HERO_SLIDES[active];

  return (
    <section className="relative w-full h-[560px] sm:h-[600px] lg:h-[640px] bg-walnut overflow-hidden">
      {/* Full-Width Background Photography */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === active
              ? "opacity-100 z-0"
              : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
              idx === active ? "scale-105" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-walnut/85 via-walnut/45 to-walnut/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-walnut/75 via-walnut/30 to-transparent" />
        </div>
      ))}

      {/* Grounded Centered Inner Frame */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-full flex items-end pb-12 lg:pb-16">
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Left Copy */}
          <div className="max-w-2xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-oak-light rounded-full" />
              <span className="text-xs uppercase tracking-[0.14em] text-oak-light font-semibold">
                {current.tag}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] text-white leading-[1.12] font-medium tracking-tight">
              {current.title}
            </h1>

            <p className="text-base sm:text-lg text-stone-200 max-w-xl leading-relaxed">
              {current.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/calismalarimiz"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-oak text-white text-sm font-medium hover:bg-oak-dark transition-colors duration-200"
              >
                <span>Çalışmalarımızı İncele</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/iletisim"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg border border-white/40 bg-white/10 backdrop-blur-xs text-white text-sm font-medium hover:bg-white hover:text-walnut hover:border-white transition-colors duration-200"
              >
                <span>Ücretsiz Keşif</span>
              </Link>
            </div>
          </div>

          {/* Right Compact Slide Controls */}
          <div className="flex items-center justify-between lg:flex-col lg:items-end gap-4 shrink-0">
            <div className="flex items-center gap-3">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Slayt ${idx + 1}`}
                  className="group flex flex-col items-start gap-1.5 cursor-pointer"
                >
                  <span
                    className={`text-xs font-mono tracking-wider transition-colors ${
                      idx === active
                        ? "text-white font-semibold"
                        : "text-white/50 group-hover:text-white/80"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`h-0.5 rounded-full transition-all duration-500 ${
                      idx === active
                        ? "w-10 bg-oak-light"
                        : "w-5 bg-white/30 group-hover:bg-white/60"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Önceki slayt"
                className="w-10 h-10 rounded-lg border border-white/30 bg-walnut/30 backdrop-blur-xs text-white hover:bg-white hover:text-walnut hover:border-white transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Sonraki slayt"
                className="w-10 h-10 rounded-lg border border-white/30 bg-walnut/30 backdrop-blur-xs text-white hover:bg-white hover:text-walnut hover:border-white transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
