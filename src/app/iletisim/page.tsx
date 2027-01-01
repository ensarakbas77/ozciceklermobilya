import type { Metadata } from "next";
import { MapPin, Phone, Mail, ShoppingBag, Navigation } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import ContactFormPreview from "@/components/ContactFormPreview";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Özçiçekler Mobilya iletişim sayfası. Telefon, adres ve e-posta bilgilerimizden bize kolayca ulaşabilir, mutfak dolabı, banyo dolabı ve özel mobilya projeleriniz için teklif alabilirsiniz.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      {/* 1. Split Contact Panel & Form */}
      <section className="w-full bg-cream py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left 5 cols: Solid Dark Walnut Contact Panel */}
            <div className="lg:col-span-5 bg-walnut text-white rounded-xl p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-8">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-oak-light font-semibold">
                    Bizimle İletişime Geçin
                  </p>
                  <h1 className="font-display text-3xl lg:text-[2.1rem] text-white font-medium leading-tight">
                    Herhangi Bir Sorunuz Varsa, Lütfen Bize Ulaşmaktan
                    Çekinmeyin
                  </h1>
                </div>

                {/* 3 Contact Rows */}
                <div className="space-y-6">
                  {/* Adres */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 text-oak-light flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-oak-light font-semibold mb-1">
                        Adres
                      </p>
                      <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
                        {SITE_INFO.address}
                      </p>
                    </div>
                  </div>

                  {/* Bize Ulaşın */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 text-oak-light flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs uppercase tracking-[0.14em] text-oak-light font-semibold">
                        Bize Ulaşın
                      </p>
                      {SITE_INFO.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="block text-sm sm:text-base text-white hover:text-oak-light transition-colors"
                        >
                          {phone.display}{" "}
                          <span className="text-stone-400 text-xs sm:text-sm">
                            ({phone.person})
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* E-Posta */}
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 text-oak-light flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-oak-light font-semibold mb-1">
                        E-Posta
                      </p>
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="text-sm sm:text-base text-white hover:text-oak-light transition-colors break-all"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Social Buttons */}
              <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={SITE_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-stone-200 hover:bg-oak hover:border-oak hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={SITE_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-stone-200 hover:bg-oak hover:border-oak hover:text-white transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={SITE_INFO.socials.sahibinden}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-stone-200 hover:bg-oak hover:border-oak hover:text-white transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Sahibinden</span>
                </a>
              </div>
            </div>

            {/* Right 7 cols: Form Card */}
            <div className="lg:col-span-7">
              <ContactFormPreview />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Framed Google Map */}
      <section className="w-full bg-white py-14 lg:py-16 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                Atölye ve Mağaza
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-walnut font-medium">
                Mağaza Konumumuz
              </h2>
              <p className="text-sm text-muted">{SITE_INFO.address}</p>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=40.691753,29.620292"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-walnut hover:bg-oak text-white text-sm font-medium transition-colors self-start sm:self-auto shrink-0"
            >
              <Navigation className="w-4 h-4" />
              <span>Yol Tarifi Al</span>
            </a>
          </div>

          <div className="rounded-xl overflow-hidden border border-stone-200 shadow-xs bg-stone-100">
            <iframe
              title="Özçiçekler Mobilya Konumu"
              src={SITE_INFO.mapsEmbedUrl}
              className="w-full h-[420px] border-0 block"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
