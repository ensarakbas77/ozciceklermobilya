import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FullBleedHero from "@/components/FullBleedHero";
import OverlapImages from "@/components/OverlapImages";
import { HOME_PILLARS, PRODUCT_CATEGORIES, SITE_INFO } from "@/data/siteData";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 1. Grounded Full-Width Hero */}
      <FullBleedHero />

      {/* 2. Three Value Pillars */}
      <section className="w-full bg-cream border-b border-stone-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white border border-stone-200 rounded-xl p-7 flex flex-col gap-4 shadow-2xs"
              >
                <span className="w-10 h-10 rounded-lg bg-cream border border-sand-deep text-oak font-mono text-xs font-semibold tracking-wider flex items-center justify-center shrink-0">
                  {pillar.number}
                </span>
                <h2 className="font-display text-xl sm:text-[1.35rem] text-walnut font-medium leading-snug">
                  {pillar.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Story Band 1 */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 6 cols: Overlapping Editorial Photography */}
            <div className="lg:col-span-6">
              <OverlapImages
                front={{
                  src: "/img/mutfak.jpg",
                  alt: "Mutfak Dolabı",
                  label: "Mutfak Dolabı",
                }}
                back={{
                  src: "/img/banyo.png",
                  alt: "Banyo Dolabı",
                  label: "Banyo Dolabı",
                }}
                frontPosition="object-[50%_50%]"
              />
            </div>

            {/* Right 6 cols: Editorial Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-oak rounded-full" />
                <span className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                  Özçiçekler Mobilya
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl text-walnut leading-[1.16] font-medium">
                Hayalinizdeki Tasarımları Gerçeğe Dönüştürüyoruz
              </h2>

              <div className="space-y-4 text-muted text-base leading-relaxed">
                <p>
                  Mobilya yalnızca bir eşya değil, yaşam alanınızı yansıtan en
                  önemli detaylardan biridir. Biz, estetik ile işlevselliği
                  birleştirerek size özel çözümler sunuyoruz. Mutfak dolabından
                  banyo mobilyasına, portmantodan TV ünitesine kadar her üründe
                  modern ve dayanıklı tasarımlar üretiyoruz.
                </p>
                <p>
                  Her projede ölçünüze özel üretim, kaliteli malzeme seçimi ve
                  uzun ömür hedeflenir. İster küçük bir mutfak, ister geniş bir
                  salon tasarımı olsun, her detayı özenle planlıyor ve hayata
                  geçiriyoruz. Özçiçekler Mobilya ile yaşam alanlarınızda hem
                  şıklığı hem de konforu bir arada yaşayabilirsiniz.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/hakkimizda"
                  className="inline-flex items-center gap-2 text-sm font-medium text-walnut hover:text-oak transition-colors group"
                >
                  <span className="border-b border-walnut/40 group-hover:border-oak pb-0.5 transition-colors">
                    Hakkımızda ve Malzeme Standartlarımız
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Story Band 2 */}
      <section className="w-full bg-cream border-y border-stone-200 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 6 cols: Copy + Stats Card */}
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-oak rounded-full" />
                <span className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                  Bizim Farkımız
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl text-walnut leading-[1.16] font-medium">
                Her Ev İçin Özel Üretim
              </h2>

              <div className="space-y-4 text-muted text-base leading-relaxed">
                <p>
                  Hazır mobilyalardan farklı olarak, her projemiz tamamen sizin
                  ihtiyaçlarınıza ve zevkinize göre kişiselleştirilir. Kalite,
                  estetik ve uzun ömür bizim için vazgeçilmezdir. Modern ve
                  klasik tasarım seçeneklerimiz ile her ev için özel çözümler
                  sunuyoruz.
                </p>
                <p>
                  Müşteri memnuniyetini ön planda tutuyor, zamanında teslimat ve
                  satış sonrası destek hizmetlerimiz ile güvenilir bir çözüm
                  ortağı olmayı hedefliyoruz. Özçiçekler Mobilya ile evinizde
                  estetik ve fonksiyonel bir yaşam alanı yaratmak mümkün.
                </p>
              </div>

              {/* Grounded Stats Card */}
              <div className="pt-2">
                <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 grid grid-cols-3 divide-x divide-stone-200 shadow-2xs">
                  <div className="pr-3 sm:pr-5">
                    <p className="font-display text-3xl sm:text-4xl text-walnut font-medium leading-none">
                      30
                    </p>
                    <p className="text-xs text-muted mt-2 leading-snug">
                      Yıllık Tecrübe ve Güven
                    </p>
                  </div>
                  <div className="px-3 sm:px-5">
                    <p className="font-display text-3xl sm:text-4xl text-oak font-medium leading-none">
                      %100
                    </p>
                    <p className="text-xs text-muted mt-2 leading-snug">
                      1. Sınıf MDF Gövde
                    </p>
                  </div>
                  <div className="pl-3 sm:pl-5">
                    <p className="font-display text-3xl sm:text-4xl text-walnut font-medium leading-none">
                      {SITE_INFO.serviceRegions.length}
                    </p>
                    <p className="text-xs text-muted mt-2 leading-snug">
                      İlde Aktif Hizmet
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 6 cols: Balanced Side-by-Side Photo Pair */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 shadow-xs">
                  <img
                    src="/img/kapi.jpg"
                    alt="Oda Kapısı"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-walnut/80 via-walnut/30 to-transparent">
                    <span className="text-xs font-medium tracking-wide text-white/95">
                      Oda Kapısı
                    </span>
                  </div>
                </div>

                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 shadow-xs">
                  <img
                    src="/img/portmanto.jpg"
                    alt="Portmanto"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-walnut/80 via-walnut/30 to-transparent">
                    <span className="text-xs font-medium tracking-wide text-white/95">
                      Portmanto
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Product Showcase */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-stone-200 mb-12">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-oak rounded-full" />
                <span className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
                  Ürünlerimiz
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-walnut font-medium leading-tight">
                Özel ve Kaliteli Mobilya Çözümleri
              </h2>
            </div>

            <Link
              href="/calismalarimiz"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-walnut text-walnut text-sm font-medium hover:bg-walnut hover:text-white transition-colors self-start md:self-auto"
            >
              <span>Tüm Çalışmaları Gör</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3x2 Refined Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/calismalarimiz?kategori=${category.slug}`}
                className="group flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-oak/60 hover:shadow-md transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={category.coverImage}
                    alt={category.coverAlt}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      category.slug === "mutfak"
                        ? "object-[50%_46%]"
                        : "object-center"
                    }`}
                  />
                  <div className="absolute top-3 left-3 bg-walnut/90 backdrop-blur-xs text-oak-light px-2.5 py-1 rounded-md text-xs font-mono tracking-wider">
                    {category.number}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl text-walnut font-medium group-hover:text-oak transition-colors">
                        {category.name}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-oak group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {category.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                    <span className="font-semibold text-walnut group-hover:text-oak transition-colors">
                      Detaylar
                    </span>
                    <span className="text-muted">
                      {category.gallery.length} Proje Fotoğrafı
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
