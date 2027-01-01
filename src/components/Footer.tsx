import Link from "next/link";
import { MapPin, Phone, Mail, ShoppingBag, ArrowRight } from "lucide-react";
import { SITE_INFO, PRODUCT_CATEGORIES } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="w-full bg-walnut text-stone-300 mt-auto border-t border-white/10">
      {/* Top Grounded CTA Band */}
      <div className="w-full border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.14em] text-oak-light font-semibold">
              Özel Ölçü ve %100 1. Sınıf MDF Üretim
            </p>
            <h2 className="font-display text-2xl lg:text-3xl text-white font-medium leading-snug">
              Hayalinizdeki yaşam alanını birlikte tasarlayalım.
            </h2>
          </div>

          <Link
            href="/iletisim"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-oak text-white text-sm font-medium hover:bg-oak-dark transition-colors duration-200 shrink-0 self-start lg:self-auto"
          >
            <span>Ücretsiz Keşif ve Teklif Al</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block bg-white rounded-lg px-3 py-2"
            >
              <img
                src="/img/ozcicekler.jpg"
                alt="Özçiçekler Mobilya"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              30 yılı aşkın tecrübemizle Kocaeli Karamürsel’deki atölyemizden
              başlayarak Yalova, Bursa, Sakarya ve İstanbul’da ölçülerinize özel
              mobilya üretimi yapıyoruz.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-stone-300 hover:bg-oak hover:border-oak hover:text-white transition-colors"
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
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-stone-300 hover:bg-oak hover:border-oak hover:text-white transition-colors"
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
                className="w-10 h-10 rounded-lg border border-white/15 flex items-center justify-center text-stone-300 hover:bg-oak hover:border-oak hover:text-white transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-oak-light font-semibold mb-5 font-sans">
              Ürünlerimiz
            </h3>
            <ul className="space-y-3 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/calismalarimiz?kategori=${category.slug}`}
                    className="text-stone-400 hover:text-white transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.2em] text-oak-light font-semibold mb-5 font-sans">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Anasayfa
                </Link>
              </li>
              <li>
                <Link
                  href="/hakkimizda"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link
                  href="/calismalarimiz"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Çalışmalarımız
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-oak-light font-semibold mb-5 font-sans">
              İletişim
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-oak-light mt-1 shrink-0" />
                <span className="text-stone-400">{SITE_INFO.address}</span>
              </div>
              {SITE_INFO.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center gap-3 text-stone-300 hover:text-oak-light transition-colors"
                >
                  <Phone className="w-4 h-4 text-oak-light shrink-0" />
                  <span>
                    {phone.display}{" "}
                    <span className="text-stone-500">({phone.person})</span>
                  </span>
                </a>
              ))}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-3 text-stone-300 hover:text-oak-light transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-oak-light shrink-0" />
                <span>{SITE_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Row (Centered, No Location Text) */}
      <div className="w-full border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 text-center text-xs text-stone-500">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <Link href="/" className="text-stone-300 hover:text-oak-light">
              Özçiçekler Mobilya
            </Link>
            , Tüm Hakları Saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
