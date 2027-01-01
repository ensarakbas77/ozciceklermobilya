"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  RefreshCw,
  ArrowLeft,
  Search,
  Mail,
  Phone,
  Trash2,
  CheckCircle2,
  Circle,
  MessageCircle,
  AlertTriangle,
  Inbox,
  Loader2,
  Database,
} from "lucide-react";
import type { ContactMessage, StorageMode } from "@/lib/messageStore";

type FilterTab = "all" | "unread" | "read";

function formatTurkishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("tr-TR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function normalizeTurkishWhatsAppPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("0090") && digits.length >= 14) return digits.slice(2);
  if (digits.startsWith("90") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 11) return `9${digits}`;
  if (digits.length === 10 && digits.startsWith("5")) return `90${digits}`;
  if (digits.length >= 10) return digits;
  return null;
}

function buildReplyWhatsAppUrl(msg: ContactMessage): string | null {
  const normalized = normalizeTurkishWhatsAppPhone(msg.phone);
  if (!normalized) return null;
  const text = encodeURIComponent(
    `Merhaba ${msg.name}, Özçiçekler Mobilya web sitemiz üzerinden gönderdiğiniz "${msg.subject}" konulu mesajınız için dönüş yapıyoruz.`
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

export default function AdminDashboard() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageMode, setStorageMode] = useState<StorageMode>("local");
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);

  const [filter, setFilter] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    setLoadingMessages(true);
    setDashboardError(null);

    try {
      const response = await fetch("/api/messages", { cache: "no-store" });
      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }

      const data = (await response.json()) as {
        messages?: ContactMessage[];
        storageMode?: StorageMode;
        error?: string;
      };

      if (!response.ok) {
        setDashboardError(data.error || "Mesajlar yüklenemedi.");
        return;
      }

      setMessages(data.messages ?? []);
      if (data.storageMode) {
        setStorageMode(data.storageMode);
      }
    } catch {
      setDashboardError("Sunucuya bağlanırken bir hata oluştu.");
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  const checkSession = useCallback(async () => {
    setCheckingSession(true);
    try {
      const response = await fetch("/api/admin/session", { cache: "no-store" });
      const data = (await response.json()) as {
        authenticated?: boolean;
        storageMode?: StorageMode;
        usingDefaultPassword?: boolean;
      };

      setStorageMode(data.storageMode ?? "local");
      setUsingDefaultPassword(Boolean(data.usingDefaultPassword));
      setAuthenticated(Boolean(data.authenticated));

      if (data.authenticated) {
        await fetchMessages();
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setCheckingSession(false);
    }
  }, [fetchMessages]);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        setLoginError(data.error || "Giriş yapılamadı.");
        return;
      }

      setPassword("");
      setAuthenticated(true);
      await fetchMessages();
    } catch {
      setLoginError("Bağlantı hatası oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setAuthenticated(false);
      setMessages([]);
      setConfirmDeleteId(null);
    }
  };

  const handleToggleRead = async (msg: ContactMessage) => {
    setBusyId(msg.id);
    setDashboardError(null);

    try {
      const response = await fetch(`/api/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !msg.read }),
      });

      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }

      const data = (await response.json()) as {
        message?: ContactMessage;
        error?: string;
      };

      if (!response.ok || !data.message) {
        setDashboardError(data.error || "Mesaj durumu güncellenemedi.");
        return;
      }

      setMessages((prev) =>
        prev.map((item) => (item.id === msg.id ? data.message! : item))
      );
    } catch {
      setDashboardError("Mesaj güncellenirken bir hata oluştu.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setDashboardError(null);

    try {
      const response = await fetch(`/api/messages/${id}`, {
        method: "DELETE",
      });

      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setDashboardError(data.error || "Mesaj silinemedi.");
        return;
      }

      setMessages((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
    } catch {
      setDashboardError("Mesaj silinirken bir hata oluştu.");
    } finally {
      setBusyId(null);
    }
  };

  const stats = useMemo(() => {
    const total = messages.length;
    const unread = messages.filter((m) => !m.read).length;
    const read = total - unread;
    return { total, unread, read };
  }, [messages]);

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return messages.filter((item) => {
      if (filter === "unread" && item.read) return false;
      if (filter === "read" && !item.read) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.phone,
        item.email,
        item.subject,
        item.message,
      ]
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      return haystack.includes(q);
    });
  }, [messages, filter, searchQuery]);

  const storageBadge = useMemo(() => {
    if (storageMode === "redis") {
      return {
        label: "Upstash Redis",
        className:
          "bg-emerald-50 text-emerald-700 border border-emerald-200",
      };
    }
    if (storageMode === "local") {
      return {
        label: "Yerel Depolama",
        className: "bg-cream text-oak-dark border border-sand-deep",
      };
    }
    return {
      label: "Yapılandırılmadı",
      className: "bg-red-50 text-red-700 border border-red-200",
    };
  }, [storageMode]);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center p-5">
        <div className="flex items-center gap-3 text-sm text-muted">
          <Loader2 className="w-5 h-5 animate-spin text-oak" />
          <span>Yönetim paneli yükleniyor...</span>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-5">
        <div className="bg-white border border-stone-200 rounded-xl p-8 max-w-md w-full shadow-xs space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <img
                src="/img/ozcicekler.jpg"
                alt="Özçiçekler Mobilya"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="space-y-1">
              <h1 className="font-display text-2xl sm:text-3xl text-walnut font-medium">
                Yönetim Paneli
              </h1>
              <p className="text-sm text-muted">
                Gelen iletişim mesajlarını yönetmek için giriş yapın.
              </p>
            </div>
          </div>

          {loginError && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
            >
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted mb-2"
              >
                Yönetici Şifresi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifrenizi girin"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-cream border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak focus:bg-white transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-walnut text-white text-sm font-medium hover:bg-oak disabled:opacity-65 transition-colors cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Giriş Yapılıyor...</span>
                </>
              ) : (
                <span>Giriş Yap</span>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-stone-100 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-walnut transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Siteye Dön</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Admin Top Header */}
      <header className="w-full bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 min-h-[72px] py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <Link href="/" className="shrink-0">
              <img
                src="/img/ozcicekler.jpg"
                alt="Özçiçekler Mobilya"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <span className="h-5 w-px bg-stone-200 hidden sm:block" />
            <h1 className="font-display text-lg sm:text-xl text-walnut font-medium">
              Gelen Mesajlar
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${storageBadge.className}`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{storageBadge.label}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs sm:text-sm font-medium text-walnut hover:bg-cream transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Siteye Dön</span>
            </Link>
            <button
              type="button"
              onClick={() => void fetchMessages()}
              disabled={loadingMessages}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs sm:text-sm font-medium text-walnut hover:bg-cream disabled:opacity-60 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${loadingMessages ? "animate-spin" : ""}`}
              />
              <span>Yenile</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-walnut text-white text-xs sm:text-sm font-medium hover:bg-oak transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-8 space-y-6">
        {/* Default Password Reminder (Local Dev Only) */}
        {usingDefaultPassword && (
          <div className="flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3.5 text-sm text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            <p>
              Yerel varsayılan şifre aktif. Canlıya almadan önce{" "}
              <code className="px-1.5 py-0.5 rounded bg-amber-100 text-xs font-mono">
                .env.local
              </code>{" "}
              veya Vercel ortam değişkenlerinde{" "}
              <code className="px-1.5 py-0.5 rounded bg-amber-100 text-xs font-mono">
                ADMIN_PASSWORD
              </code>{" "}
              değerini tanımlayın.
            </p>
          </div>
        )}

        {/* Error Banner */}
        {dashboardError && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 text-sm text-red-700"
          >
            {dashboardError}
          </div>
        )}

        {/* 3 Summary Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-2xs">
            <p className="text-xs uppercase tracking-[0.12em] text-muted font-semibold">
              Toplam Mesaj
            </p>
            <p className="font-display text-3xl text-walnut font-medium mt-1.5">
              {stats.total}
            </p>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-2xs">
            <p className="text-xs uppercase tracking-[0.12em] text-oak font-semibold">
              Okunmamış
            </p>
            <p className="font-display text-3xl text-oak font-medium mt-1.5">
              {stats.unread}
            </p>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-2xs">
            <p className="text-xs uppercase tracking-[0.12em] text-muted font-semibold">
              Okunmuş
            </p>
            <p className="font-display text-3xl text-walnut font-medium mt-1.5">
              {stats.read}
            </p>
          </div>
        </div>

        {/* Filter Tabs + Search Input */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 bg-white border border-stone-200 rounded-xl p-1 self-start">
            {(
              [
                { id: "all", label: `Tümü (${stats.total})` },
                { id: "unread", label: `Okunmamış (${stats.unread})` },
                { id: "read", label: `Okunmuş (${stats.read})` },
              ] as const
            ).map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-walnut text-white"
                      : "text-muted hover:text-walnut hover:bg-cream"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ad, telefon, e-posta veya konu ara..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-stone-200 text-sm text-walnut placeholder:text-stone-400 focus:outline-none focus:border-oak transition-colors"
            />
          </div>
        </div>

        {/* Messages List */}
        {loadingMessages && messages.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-xl p-12 text-center text-sm text-muted flex items-center justify-center gap-2.5">
            <Loader2 className="w-4 h-4 animate-spin text-oak" />
            <span>Mesajlar yükleniyor...</span>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-xl p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-cream border border-sand-deep text-oak flex items-center justify-center mx-auto">
              <Inbox className="w-6 h-6" />
            </div>
            <h2 className="font-display text-xl text-walnut font-medium">
              {messages.length === 0
                ? "Henüz gelen mesaj yok"
                : "Arama kriterlerine uygun mesaj bulunamadı"}
            </h2>
            <p className="text-sm text-muted max-w-md mx-auto">
              {messages.length === 0
                ? "İletişim sayfasındaki form üzerinden gönderilen yeni talepler burada listelenecektir."
                : "Filtre veya arama terimini temizleyerek tüm mesajları görüntüleyebilirsiniz."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map((msg) => {
              const waReplyUrl = buildReplyWhatsAppUrl(msg);
              const isBusy = busyId === msg.id;
              const isConfirmingDelete = confirmDeleteId === msg.id;

              return (
                <article
                  key={msg.id}
                  className={`bg-white border border-stone-200 rounded-xl p-6 shadow-2xs space-y-4 ${
                    !msg.read ? "border-l-4 border-l-oak" : ""
                  }`}
                >
                  {/* Card Top Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {!msg.read && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-oak text-white text-xs font-semibold">
                            Yeni
                          </span>
                        )}
                        <h2 className="font-display text-xl text-walnut font-medium">
                          {msg.name}
                        </h2>
                      </div>
                      <p className="text-sm font-semibold text-walnut">
                        {msg.subject}
                      </p>
                    </div>

                    <time
                      dateTime={msg.createdAt}
                      className="text-xs text-muted shrink-0"
                    >
                      {formatTurkishDate(msg.createdAt)}
                    </time>
                  </div>

                  {/* Message Body */}
                  <p className="text-sm sm:text-base text-muted leading-relaxed whitespace-pre-wrap bg-cream/60 border border-stone-200/70 rounded-lg p-4">
                    {msg.message}
                  </p>

                  {/* Contact Info & Action Controls */}
                  <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-stone-100">
                    {/* Direct Contact Links */}
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <a
                        href={`tel:${msg.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-walnut hover:text-oak font-medium transition-colors"
                      >
                        <Phone className="w-4 h-4 text-oak" />
                        <span>{msg.phone}</span>
                      </a>

                      <span
                        className="h-4 w-px bg-stone-200 hidden sm:inline-block"
                        aria-hidden="true"
                      />

                      <a
                        href={`mailto:${msg.email}`}
                        className="inline-flex items-center gap-1.5 text-muted hover:text-oak transition-colors break-all"
                      >
                        <Mail className="w-4 h-4 text-oak" />
                        <span>{msg.email}</span>
                      </a>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      {waReplyUrl && (
                        <a
                          href={waReplyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366]/12 text-[#168740] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-white text-xs font-medium transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp ile Yanıtla</span>
                        </a>
                      )}

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleRead(msg)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-walnut hover:border-oak hover:text-oak disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {msg.read ? (
                          <>
                            <Circle className="w-3.5 h-3.5" />
                            <span>Okunmadı Yap</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-oak" />
                            <span>Okundu İşaretle</span>
                          </>
                        )}
                      </button>

                      {isConfirmingDelete ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleDelete(msg.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 disabled:opacity-60 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Silmeyi Onayla</span>
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-muted hover:text-walnut transition-colors cursor-pointer"
                          >
                            İptal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(msg.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-red-600 hover:bg-red-50 hover:border-red-200 disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Sil</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
