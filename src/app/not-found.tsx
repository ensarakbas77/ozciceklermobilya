import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="w-full bg-cream py-24 lg:py-32">
      <div className="max-w-xl mx-auto px-5 sm:px-6 text-center space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-md bg-white border border-stone-200 text-oak font-mono text-xs font-semibold tracking-widest">
          404
        </span>

        <h1 className="font-display text-4xl sm:text-5xl text-walnut font-medium leading-tight">
          Aradığınız Sayfa Bulunamadı
        </h1>

        <p className="text-base text-muted leading-relaxed">
          Bağlantı değişmiş veya kaldırılmış olabilir. Anasayfaya dönebilir ya
          da özel mobilya çalışmalarımıza göz atabilirsiniz.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-walnut hover:bg-oak text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anasayfaya Dön</span>
          </Link>
          <Link
            href="/calismalarimiz"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-stone-300 hover:border-walnut text-walnut text-sm font-medium transition-colors"
          >
            <span>Çalışmalarımız</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
