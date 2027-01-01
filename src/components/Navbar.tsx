"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Phone, Mail, Menu, X, ArrowRight, ShoppingBag } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

const NAV_LINKS = [
  { href: "/", label: "Anasayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/calismalarimiz", label: "Çalışmalarımız" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center shrink-0 focus:outline-none">
          <img
            src="/img/ozcicekler.jpg"
            alt="Özçiçekler Mobilya"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Right: Desktop Links + Hairline + CTA */}
        <div className="hidden md:flex items-center gap-8">
          <nav aria-label="Ana menü" className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium relative py-2 transition-colors ${
                    isActive
                      ? "text-walnut"
                      : "text-muted hover:text-walnut"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-oak rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <span className="h-6 w-px bg-stone-200" aria-hidden="true" />

          <Link
            href="/iletisim"
            className="inline-flex items-center gap-2 bg-walnut hover:bg-oak text-white rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 shrink-0"
          >
            <span>Teklif Al</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 text-walnut hover:bg-cream transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Full-Width Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden w-full bg-white border-t border-stone-200 px-5 py-6 space-y-5 shadow-lg">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-cream text-oak font-semibold"
                      : "text-walnut hover:bg-cream/60 hover:text-oak"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/iletisim"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-walnut text-white text-sm font-medium hover:bg-oak transition-colors"
          >
            <span>Teklif Al</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="pt-4 border-t border-stone-200 space-y-3 text-sm">
            {SITE_INFO.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="flex items-center gap-2.5 text-walnut hover:text-oak transition-colors"
              >
                <Phone className="w-4 h-4 text-oak shrink-0" />
                <span className="font-medium">{phone.display}</span>
                <span className="text-xs text-muted">({phone.person})</span>
              </a>
            ))}
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="flex items-center gap-2.5 text-muted hover:text-oak transition-colors"
            >
              <Mail className="w-4 h-4 text-oak shrink-0" />
              <span>{SITE_INFO.email}</span>
            </a>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg border border-stone-200 bg-cream/60 flex items-center justify-center text-walnut hover:bg-walnut hover:text-white hover:border-walnut transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg border border-stone-200 bg-cream/60 flex items-center justify-center text-walnut hover:bg-walnut hover:text-white hover:border-walnut transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.socials.sahibinden}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sahibinden Mağazamız"
                title="Sahibinden Mağazamız"
                className="w-9 h-9 rounded-lg border border-stone-200 bg-cream/60 flex items-center justify-center text-walnut hover:bg-walnut hover:text-white hover:border-walnut transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
