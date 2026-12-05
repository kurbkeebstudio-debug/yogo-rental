"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Home, Lang, getHomeGallery } from "@/lib/types";
import { AREAS, LANG_LABELS, UI_TEXT, getHomeDesc, getHomeName } from "@/lib/i18n";

interface Props {
  home: Home;
  initialLang: Lang;
  whatsappUrl: string;
  lineUrl: string;
}

export default function HomeDetailClient({
  home,
  initialLang,
  whatsappUrl,
  lineUrl,
}: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const gallery = getHomeGallery(home);
  const [activeIdx, setActiveIdx] = useState(0);

  const [custName, setCustName] = useState("");
  const [custContact, setCustContact] = useState("");
  const [viewingDate, setViewingDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "ok" | "err">("idle");

  const t = UI_TEXT[lang];
  const title = getHomeName(home, lang);
  const desc = getHomeDesc(home, lang);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custContact.trim()) return;
    setSubmitting(true);
    setSubmitStatus("idle");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: custName.trim(),
          contact: custContact.trim(),
          home_id: home.id,
          home_name: title,
          viewing_date: viewingDate || null,
          message: message.trim(),
          lang,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitStatus("ok");
      setCustName("");
      setCustContact("");
      setViewingDate("");
      setMessage("");
    } catch {
      setSubmitStatus("err");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink text-sand">
      <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur border-b border-gold/20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="text-sm text-gold hover:underline">
            {t.backToList}
          </Link>
          <div className="flex items-center gap-1 bg-night p-1 rounded-lg border border-gold/25">
            {(["th", "en", "zh", "ru"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                  lang === code
                    ? "bg-gold text-ink"
                    : "text-sand/80 hover:text-white"
                }`}
              >
                {LANG_LABELS[code]}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Gallery & Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl overflow-hidden bg-night border border-gold/20">
            <div className="aspect-[16/10] bg-black relative">
              <img
                src={gallery[activeIdx] || gallery[0]}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto bg-night">
                {gallery.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition ${
                      i === activeIdx
                        ? "border-gold"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${title} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-night rounded-xl p-6 border border-gold/20">
            <span className="inline-block px-2.5 py-1 rounded bg-ink text-gold text-xs border border-gold/30 mb-3">
              {AREAS[home.area]?.[lang] || home.area}
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {title}
            </h1>
            <p className="mt-2 text-2xl font-bold text-gold">
              ฿{home.price.toLocaleString("en-US")}{" "}
              <span className="text-sm font-normal text-sand/70">
                {t.perMonth}
              </span>
            </p>

            <div className="mt-4 flex flex-wrap gap-6 text-sm text-sand/85 border-y border-gold/15 py-3">
              <span>
                🛏 {home.bed} {t.bedLabel}
              </span>
              <span>
                🛁 {home.bath} {t.bathLabel}
              </span>
              <span>
                📐 {home.sqm} {t.sqmLabel}
              </span>
            </div>

            {home.map_url && (
              <div className="mt-4">
                <a
                  href={home.map_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ink border border-gold/40 text-gold text-sm font-semibold hover:bg-gold/10 transition"
                >
                  📍{" "}
                  {lang === "th"
                    ? "เปิดดูตำแหน่งบน Google Maps"
                    : lang === "zh"
                    ? "在 Google 地图中查看位置"
                    : lang === "ru"
                    ? "Открыть на Google Картах"
                    : "Open Location in Google Maps"}{" "}
                  ↗
                </a>
              </div>
            )}

            {desc && (
              <div className="mt-5">
                <h2 className="text-sm font-semibold text-gold mb-2">
                  {t.descriptionLabel}
                </h2>
                <p className="text-sand/85 leading-relaxed whitespace-pre-line">
                  {desc}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Booking Form & Chat */}
        <div className="space-y-4">
          <div className="bg-night rounded-xl p-5 border border-gold/25 space-y-3">
            <h2 className="text-lg font-serif font-bold text-white">
              {t.bookViewing}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2.5 rounded-lg bg-[#06C755] text-white text-sm font-semibold hover:brightness-110 transition"
              >
                LINE
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-2.5 rounded-lg bg-[#25D366] text-ink text-sm font-semibold hover:brightness-110 transition"
              >
                WhatsApp
              </a>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <div>
                <label className="block text-xs text-sand/75 mb-1">
                  {t.formName} *
                </label>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-ink border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs text-sand/75 mb-1">
                  {t.formContact} *
                </label>
                <input
                  type="text"
                  required
                  value={custContact}
                  onChange={(e) => setCustContact(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-ink border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs text-sand/75 mb-1">
                  {t.formDate}
                </label>
                <input
                  type="date"
                  value={viewingDate}
                  onChange={(e) => setViewingDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-ink border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs text-sand/75 mb-1">
                  {t.formMessage}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-ink border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-lg bg-gold text-ink font-semibold text-sm hover:brightness-110 transition disabled:opacity-50"
              >
                {submitting ? t.formSubmitting : t.formSubmit}
              </button>

              {submitStatus === "ok" && (
                <p className="text-xs text-emerald-400">✅ {t.formSuccess}</p>
              )}
              {submitStatus === "err" && (
                <p className="text-xs text-rose-400">❌ {t.formError}</p>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
