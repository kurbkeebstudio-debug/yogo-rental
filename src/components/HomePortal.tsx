"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AreaKey, Home, Lang, getHomeGallery } from "@/lib/types";
import {
  AREAS,
  LANG_LABELS,
  UI_TEXT,
  getHomeDesc,
  getHomeName,
} from "@/lib/i18n";

interface Props {
  initialHomes: Home[];
  whatsappUrl: string;
  lineUrl: string;
}

export default function HomePortal({
  initialHomes,
  whatsappUrl,
  lineUrl,
}: Props) {
  const [lang, setLang] = useState<Lang>("th");
  const [area, setArea] = useState<string>("all");
  const [minBed, setMinBed] = useState<number>(0);
  const [priceRange, setPriceRange] = useState<string>("all");
  const [keyword, setKeyword] = useState<string>("");

  // Inquiry form state
  const [custName, setCustName] = useState("");
  const [custContact, setCustContact] = useState("");
  const [selectedHomeId, setSelectedHomeId] = useState<string>("");
  const [viewingDate, setViewingDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "ok" | "err">("idle");

  const t = UI_TEXT[lang];

  const filteredHomes = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return initialHomes.filter((h) => {
      if (area !== "all" && h.area !== area) return false;
      if (minBed > 0 && h.bed < minBed) return false;
      if (priceRange === "under50" && h.price > 50000) return false;
      if (priceRange === "under100" && h.price > 100000) return false;
      if (priceRange === "over100" && h.price <= 100000) return false;
      if (q) {
        const hay = `${h.name_th} ${h.name_en} ${h.name_zh || ""} ${
          h.name_ru || ""
        } ${AREAS[h.area]?.[lang] || h.area}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialHomes, area, minBed, priceRange, keyword, lang]);

  const handleQuickBook = (home: Home) => {
    setSelectedHomeId(String(home.id));
    setSubmitStatus("idle");
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim() || !custContact.trim()) return;
    setSubmitting(true);
    setSubmitStatus("idle");

    const chosen = initialHomes.find((h) => String(h.id) === selectedHomeId);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: custName.trim(),
          contact: custContact.trim(),
          home_id: chosen ? chosen.id : null,
          home_name: chosen ? getHomeName(chosen, lang) : null,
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
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-deep/95 backdrop-blur border-b border-gold/25 text-sand">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <a href="#" className="flex items-baseline gap-2">
            <span className="text-2xl font-serif font-bold tracking-wide text-gold">
              YoGo
            </span>
            <span className="text-xs text-sand/70 hidden sm:inline">
              {t.brandSub}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-sand/85">
            <a href="#homes" className="hover:text-gold transition">
              {t.navHomes}
            </a>
            <a href="#areas" className="hover:text-gold transition">
              {t.navAreas}
            </a>
            <a href="#steps" className="hover:text-gold transition">
              {t.navSteps}
            </a>
            <a href="#contact" className="hover:text-gold transition">
              {t.navContact}
            </a>
            <Link
              href="/admin"
              className="text-xs px-2.5 py-1 rounded border border-gold/30 text-gold hover:bg-gold/10 transition"
            >
              {t.navAdmin}
            </Link>
          </nav>

          {/* 4-Language Switcher */}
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

      {/* Hero */}
      <section className="bg-night text-sand border-b border-gold/25 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-[1fr_1.3fr_1fr] gap-6 items-center text-center">
          <img
            src="/img/villa.jpg"
            alt="Pool villa"
            className="w-full aspect-[380/439] object-cover rounded-sm shadow-lg"
          />
          <div className="col-span-2 md:col-span-1 order-first md:order-none flex flex-col items-center">
            <svg
              viewBox="0 0 200 190"
              fill="none"
              stroke="#c9a45c"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-label="YoGo logo"
              className="w-44 sm:w-48 mx-auto mb-2"
            >
              <path d="M32 128A82 82 0 1 1 174 128M26 128H174M40 139H160M50 149H150M62 159H138M74 169H126" />
              <circle cx="138" cy="50" r="10" fill="#c9a45c" />
              <path d="M45 128Q54 105 49 76M53 128Q61 105 54 76M51 74Q38 60 26 76Q40 70 51 76Q36 80 36 95Q45 82 52 77Q60 82 60 95Q68 80 54 75Q68 70 76 80Q70 62 52 73Q54 58 68 56Q54 52 51 72Q46 56 33 60Q46 62 51 74" />
              <path d="M62 100H164V108H62zM76 108V128M150 108V128M90 108V128M102 108V128M112 108V128M124 108V128M137 108V128M82 100V77H128V100M82 85L152 78L128 90M100 85V100M114 87V100" />
            </svg>
            <h1 className="text-5xl sm:text-6xl font-serif text-sand leading-none">
              YoGo
            </h1>
            <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.2em] text-gold">
              LUXURY HOUSE RENTALS PATTAYA
            </p>
            <p className="mt-1 text-sm sm:text-base text-sand/90 max-w-md">
              {t.heroTitle}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="#homes"
                className="px-6 py-2.5 rounded-lg bg-gold text-deep font-semibold hover:brightness-110 transition"
              >
                {t.heroCta}
              </a>
              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#06C755] text-white font-semibold hover:brightness-110 transition"
              >
                {t.chatLine}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#25D366] text-deep font-semibold hover:brightness-110 transition"
              >
                {t.chatWhatsapp}
              </a>
            </div>
          </div>
          <img
            src="/img/living.jpg"
            alt="Living room"
            className="w-full aspect-[380/439] object-cover rounded-sm shadow-lg"
          />
        </div>
      </section>

      {/* Homes & Filters */}
      <section id="homes" className="max-w-6xl mx-auto w-full px-4 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {t.homesTitle}
            </h2>
            <p className="text-sm text-ink/65 mt-1">
              {filteredHomes.length} / {initialHomes.length}
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-night p-4 rounded-xl border border-gold/20 mb-8">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full px-3.5 py-2.5 rounded-lg bg-ink border border-gold/25 text-sm text-sand placeholder:text-sand/40 focus:outline-none focus:border-gold"
          />

          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-ink border border-gold/25 text-sm text-sand focus:outline-none focus:border-gold"
          >
            <option value="all">{t.filterAllAreas}</option>
            {(Object.keys(AREAS) as AreaKey[]).map((k) => (
              <option key={k} value={k}>
                {AREAS[k][lang]}
              </option>
            ))}
          </select>

          <select
            value={minBed}
            onChange={(e) => setMinBed(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-lg bg-ink border border-gold/25 text-sm text-sand focus:outline-none focus:border-gold"
          >
            <option value={0}>{t.filterAnyBed}</option>
            <option value={2}>2 {t.filterBedPlus}</option>
            <option value={3}>3 {t.filterBedPlus}</option>
            <option value={4}>4 {t.filterBedPlus}</option>
            <option value={5}>5 {t.filterBedPlus}</option>
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-ink border border-gold/25 text-sm text-sand focus:outline-none focus:border-gold"
          >
            <option value="all">{t.filterAnyPrice}</option>
            <option value="under50">{t.filterUnder50k}</option>
            <option value="under100">{t.filterUnder100k}</option>
            <option value="over100">{t.filterOver100k}</option>
          </select>
        </div>

        {/* Grid */}
        {filteredHomes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gold/25 text-ink/70">
            {t.noResults}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHomes.map((home) => {
              const gallery = getHomeGallery(home);
              const title = getHomeName(home, lang);
              const desc = getHomeDesc(home, lang);
              return (
                <article
                  key={home.id}
                  className="bg-night rounded-xl overflow-hidden border border-gold/20 hover:border-gold/50 transition flex flex-col"
                >
                  <Link
                    href={`/homes/${home.id}?lang=${lang}`}
                    className="relative block aspect-[16/10] bg-ink overflow-hidden group"
                  >
                    <img
                      src={gallery[0]}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-ink/80 text-gold text-xs font-medium border border-gold/30">
                      {AREAS[home.area]?.[lang] || home.area}
                    </span>
                    {gallery.length > 1 && (
                      <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-ink/80 text-sand text-xs">
                        📷 {gallery.length}
                      </span>
                    )}
                  </Link>

                  <div className="p-5 flex-1 flex flex-col">
                    <Link
                      href={`/homes/${home.id}?lang=${lang}`}
                      className="text-lg font-serif font-bold text-white hover:text-gold transition"
                    >
                      {title}
                    </Link>

                    <p className="mt-1 text-xl font-bold text-gold">
                      ฿{home.price.toLocaleString("en-US")}{" "}
                      <span className="text-xs font-normal text-sand/70">
                        {t.perMonth}
                      </span>
                    </p>

                    <div className="mt-3 flex items-center gap-4 text-xs text-sand/75 border-y border-gold/15 py-2.5">
                      <span>
                        🛏 {home.bed} {t.bedLabel}
                      </span>
                      <span>
                        🛁 {home.bath} {t.bathLabel}
                      </span>
                      <span>
                        📐 {home.sqm} {t.sqmLabel}
                      </span>
                      {home.map_url && (
                        <a
                          href={home.map_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto text-gold hover:underline"
                          title="Google Maps"
                        >
                          📍 Map
                        </a>
                      )}
                    </div>

                    {desc && (
                      <p className="mt-3 text-sm text-sand/75 line-clamp-2">
                        {desc}
                      </p>
                    )}

                    <div className="mt-auto pt-4 flex gap-2">
                      <Link
                        href={`/homes/${home.id}?lang=${lang}`}
                        className="flex-1 text-center py-2 rounded-lg border border-gold/40 text-gold text-sm font-medium hover:bg-gold/10 transition"
                      >
                        {t.viewDetails}
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleQuickBook(home)}
                        className="flex-1 py-2 rounded-lg bg-gold text-ink text-sm font-semibold hover:brightness-110 transition"
                      >
                        {t.bookViewing}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Popular Areas */}
      <section id="areas" className="bg-night text-sand border-y border-gold/25 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-6">
            {t.areasTitle}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {(Object.keys(AREAS) as AreaKey[]).map((k) => {
              const count = initialHomes.filter((h) => h.area === k).length;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setArea(k);
                    document
                      .getElementById("homes")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-left p-5 rounded-xl bg-ink border border-gold/20 hover:border-gold transition"
                >
                  <div className="text-lg font-serif font-bold text-gold">
                    {AREAS[k][lang]}
                  </div>
                  <div className="text-xs text-sand/65 mt-1">
                    {count} {t.navHomes}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Steps */}
      <section id="steps" className="max-w-6xl mx-auto w-full px-4 py-14">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-6">
          {t.stepsTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.steps.map((s) => (
            <div
              key={s.title}
              className="p-5 rounded-xl bg-white border border-gold/25 shadow-sm"
            >
              <h3 className="font-semibold text-gold">{s.title}</h3>
              <p className="text-sm text-sand/75 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Viewing Form */}
      <section id="contact" className="bg-white border-t border-gold/25 py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {t.contactTitle}
            </h2>
            <p className="mt-2 text-sand/75">{t.contactSub}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-lg bg-[#06C755] text-white font-semibold hover:brightness-110 transition"
              >
                💬 {t.chatLine}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-lg bg-[#25D366] text-ink font-semibold hover:brightness-110 transition"
              >
                📱 {t.chatWhatsapp}
              </a>
            </div>

            <div className="mt-6 inline-block p-3 rounded-xl bg-white">
              <img
                src="/img/whatsapp-qr.png"
                alt="WhatsApp QR Code"
                className="w-40 h-40 object-contain"
              />
            </div>
            <p className="text-xs text-sand/65 mt-2">{t.scanQr}</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-cream p-6 rounded-xl border border-gold/30 space-y-4"
          >
            <div>
              <label className="block text-xs text-sand/75 mb-1">
                {t.formName} *
              </label>
              <input
                type="text"
                required
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-night border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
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
                className="w-full px-3.5 py-2.5 rounded-lg bg-night border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-sand/75 mb-1">
                  {t.formHome}
                </label>
                <select
                  value={selectedHomeId}
                  onChange={(e) => setSelectedHomeId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-night border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
                >
                  <option value="">{t.formSelectHome}</option>
                  {initialHomes.map((h) => (
                    <option key={h.id} value={h.id}>
                      {getHomeName(h, lang)} (฿{h.price.toLocaleString("en-US")})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-sand/75 mb-1">
                  {t.formDate}
                </label>
                <input
                  type="date"
                  value={viewingDate}
                  onChange={(e) => setViewingDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-night border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-sand/75 mb-1">
                {t.formMessage}
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-night border border-gold/25 text-sm text-white focus:outline-none focus:border-gold"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-gold text-ink font-semibold hover:brightness-110 transition disabled:opacity-50"
            >
              {submitting ? t.formSubmitting : t.formSubmit}
            </button>

            {submitStatus === "ok" && (
              <p className="text-sm text-emerald-400 font-medium">
                ✅ {t.formSuccess}
              </p>
            )}
            {submitStatus === "err" && (
              <p className="text-sm text-rose-400 font-medium">
                ❌ {t.formError}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-sand/50 border-t border-gold/10">
        © {new Date().getFullYear()} YoGo Pattaya Rental •{" "}
        <Link href="/admin" className="underline hover:text-gold">
          Admin
        </Link>
      </footer>

      {/* Floating Contact Buttons */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-full bg-[#06C755] text-white text-sm font-bold shadow-lg hover:scale-105 transition"
        >
          LINE
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-full bg-[#25D366] text-ink text-sm font-bold shadow-lg hover:scale-105 transition"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
