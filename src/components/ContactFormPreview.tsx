"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

export default function ContactFormPreview() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          subject,
          message,
          website,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        setError(
          data.error ||
            "Mesajınız gönderilemedi. Lütfen bilgilerinizi kontrol edip tekrar deneyin."
        );
        return;
      }

      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setError(
        "Bağlantı hatası oluştu. Lütfen internet bağlantınızı kontrol edip tekrar deneyin."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-stone-200 rounded-xl p-7 sm:p-10 h-full shadow-xs flex flex-col items-start justify-center space-y-5 min-h-[420px]">
        <div className="w-12 h-12 rounded-lg bg-walnut text-oak-light flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl text-walnut font-medium">
          Mesajınız Başarıyla Gönderildi
        </h3>
        <p className="text-sm sm:text-base text-muted max-w-md leading-relaxed">
          Bizimle iletişime geçtiğiniz için teşekkür ederiz. Mesajınız ekibimize
          ulaştı; en kısa sürede telefon veya e-posta üzerinden dönüş yapacağız.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-6 py-3 rounded-lg border border-walnut text-sm font-medium text-walnut hover:bg-walnut hover:text-white transition-colors cursor-pointer"
        >
          Yeni Mesaj Yaz
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-7 sm:p-10 h-full shadow-xs">
      <div className="mb-7 space-y-2">
        <div className="flex items-center gap-3">
          <span className="w-8 h-[2px] bg-oak rounded-full" />
          <span className="text-xs uppercase tracking-[0.14em] text-oak font-semibold">
            Mesaj Gönderin
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl text-walnut font-medium">
          Teklif ve Bilgi Formu
        </h2>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Hidden spam honeypot */}
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-2"
            >
              Adınız
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınız Soyadınız"
              className="w-full px-4 py-3 rounded-lg bg-cream border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-2"
            >
              Telefon
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              minLength={7}
              maxLength={30}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05XX XXX XX XX"
              className="w-full px-4 py-3 rounded-lg bg-cream border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-2"
            >
              Mail Adresiniz
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@email.com"
              className="w-full px-4 py-3 rounded-lg bg-cream border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-2"
            >
              Konu
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              minLength={2}
              maxLength={160}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Örn: Mutfak Dolabı Fiyat Teklifi"
              className="w-full px-4 py-3 rounded-lg bg-cream border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-2"
          >
            Mesajınız
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={5}
            maxLength={3000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Projeniz, ölçüleriniz veya merak ettikleriniz hakkında kısaca bilgi verebilirsiniz..."
            className="w-full px-4 py-3 rounded-lg bg-cream border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak focus:bg-white transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-walnut text-white text-sm font-medium hover:bg-oak disabled:opacity-65 disabled:cursor-not-allowed transition-colors duration-200 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Gönderiliyor...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Gönder</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
