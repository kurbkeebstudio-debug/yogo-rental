"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AreaKey, Home, Inquiry, getHomeGallery } from "@/lib/types";
import { AREAS } from "@/lib/i18n";

const EMPTY_FORM = {
  id: 0,
  name_th: "",
  name_en: "",
  name_zh: "",
  name_ru: "",
  desc_th: "",
  desc_en: "",
  desc_zh: "",
  desc_ru: "",
  area: "pratumnak" as AreaKey,
  bed: 3,
  bath: 3,
  sqm: 250,
  price: 55000,
  map_url: "",
  images: [] as string[],
  sort: 0,
  is_active: true,
};

/**
 * บีบอัดรูปภาพฝั่งเบราว์เซอร์ก่อนอัปโหลด (ย่อกว้างสุด 1600px + แปลงเป็น WebP คุณภาพ 82%)
 * ช่วยลดขนาดไฟล์ 80-95% แต่ภาพยังคมชัดสวยเหมือนเดิม และประหยัดพื้นที่ Supabase Storage
 */
async function compressImageFile(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  return new Promise((resolve) => {
    const img = new Image();
    const objUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objUrl);
      const maxDim = 1600;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "");
          resolve(new File([blob], `${baseName}.webp`, { type: "image/webp" }));
        },
        "image/webp",
        0.82
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      resolve(file);
    };
    img.src = objUrl;
  });
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState("");

  const [tab, setTab] = useState<"homes" | "inquiries">("homes");
  const [homes, setHomes] = useState<Home[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [mode, setMode] = useState<string>("");

  const [form, setForm] = useState(EMPTY_FORM);
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const loadData = async () => {
    const [hRes, iRes] = await Promise.all([
      fetch("/api/homes?all=1"),
      fetch("/api/inquiries"),
    ]);
    if (hRes.ok) {
      const hJson = await hRes.json();
      setHomes(hJson.homes || []);
      setMode(hJson.mode || "");
    }
    if (iRes.ok) {
      const iJson = await iRes.json();
      setInquiries(iJson.inquiries || []);
    }
  };

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated) {
          setAuthed(true);
          loadData();
        }
      })
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginErr("รหัสผ่านไม่ถูกต้อง");
      return;
    }
    setAuthed(true);
    setPassword("");
    loadData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
  };

  const handleUploadFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setNotice("กำลังบีบอัดและอัปโหลดรูปภาพ...");
    try {
      const origList = Array.from(files);
      const origBytes = origList.reduce((s, f) => s + f.size, 0);
      const compressed = await Promise.all(
        origList.map((f) => compressImageFile(f))
      );
      const newBytes = compressed.reduce((s, f) => s + f.size, 0);

      const fd = new FormData();
      compressed.forEach((f) => fd.append("files", f));
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "อัปโหลดไม่สำเร็จ");
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...(data.urls || [])],
      }));
      const mbOrig = (origBytes / 1024 / 1024).toFixed(2);
      const mbNew = (newBytes / 1024 / 1024).toFixed(2);
      setNotice(
        `อัปโหลดรูปสำเร็จ ${(data.urls || []).length} รูป (บีบอัดจาก ${mbOrig} MB เหลือ ${mbNew} MB)`
      );
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "อัปโหลดไม่สำเร็จ");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAddUrl = () => {
    const u = urlInput.trim();
    if (!u) return;
    setForm((prev) => ({ ...prev, images: [...prev.images, u] }));
    setUrlInput("");
  };

  const handleSaveHome = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice("");
    try {
      const isEdit = form.id > 0;
      const endpoint = isEdit ? `/api/homes/${form.id}` : "/api/homes";
      const res = await fetch(endpoint, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          image: form.images[0] || "/img/villa.jpg",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "บันทึกไม่สำเร็จ");
      setNotice(isEdit ? "อัปเดตข้อมูลบ้านแล้ว" : "เพิ่มบ้านใหม่เรียบร้อยแล้ว");
      setForm(EMPTY_FORM);
      await loadData();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setSaving(false);
    }
  };

  const handleEditHome = (h: Home) => {
    setForm({
      id: h.id,
      name_th: h.name_th || "",
      name_en: h.name_en || "",
      name_zh: h.name_zh || "",
      name_ru: h.name_ru || "",
      desc_th: h.desc_th || "",
      desc_en: h.desc_en || "",
      desc_zh: h.desc_zh || "",
      desc_ru: h.desc_ru || "",
      area: h.area,
      bed: h.bed,
      bath: h.bath,
      sqm: h.sqm,
      price: h.price,
      map_url: h.map_url || "",
      images: getHomeGallery(h),
      sort: h.sort || 0,
      is_active: h.is_active,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteHome = async (id: number) => {
    if (!confirm("ยืนยันการลบบ้านหลังนี้?")) return;
    const res = await fetch(`/api/homes/${id}`, { method: "DELETE" });
    if (res.ok) {
      setNotice("ลบบ้านเรียบร้อยแล้ว");
      loadData();
    }
  };

  const handleToggleActive = async (h: Home) => {
    const res = await fetch(`/api/homes/${h.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !h.is_active }),
    });
    if (res.ok) loadData();
  };

  const handleInquiryStatus = async (id: number, status: string) => {
    const res = await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) loadData();
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sand/70">
        กำลังตรวจสอบสิทธิ์...
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-night p-6 rounded-xl border border-gold/25 space-y-4"
        >
          <h1 className="text-xl font-serif font-bold text-gold">
            YoGo Admin Login
          </h1>
          <input
            type="password"
            placeholder="รหัสผ่านแอดมิน (ADMIN_PASSWORD)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-ink border border-gold/25 text-white text-sm focus:outline-none focus:border-gold"
          />
          {loginErr && <p className="text-xs text-rose-400">{loginErr}</p>}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-gold text-ink font-semibold text-sm"
          >
            เข้าสู่ระบบ
          </button>
          <Link
            href="/"
            className="block text-center text-xs text-sand/60 hover:text-gold"
          >
            ← กลับหน้าเว็บ
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink text-sand pb-16">
      <header className="bg-night border-b border-gold/20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="text-xl font-serif font-bold text-gold">
              YoGo Admin
            </span>
            <Link href="/" className="text-xs text-sand/70 hover:text-gold">
              ดูหน้าเว็บ ↗
            </Link>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs px-3 py-1.5 rounded border border-gold/30 text-sand/80 hover:text-white"
          >
            ออกจากระบบ
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {mode === "fallback" && (
          <div className="p-3 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs">
            ⚠️ ขณะนี้กำลังแสดงข้อมูลตัวอย่าง (Fallback) — กรุณาตั้งค่า{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> และ{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> ใน <code>.env.local</code>{" "}
            หรือ Vercel เพื่อให้บันทึกข้อมูลและอัปโหลดรูปลง Supabase จริงได้
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("homes")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              tab === "homes"
                ? "bg-gold text-ink"
                : "bg-night text-sand/80 border border-gold/20"
            }`}
          >
            🏠 จัดการบ้านเช่า ({homes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("inquiries")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              tab === "inquiries"
                ? "bg-gold text-ink"
                : "bg-night text-sand/80 border border-gold/20"
            }`}
          >
            📩 คำขอนัดชมบ้าน ({inquiries.length})
          </button>
        </div>

        {notice && (
          <div className="p-3 rounded-lg bg-gold/15 border border-gold/40 text-gold text-sm">
            {notice}
          </div>
        )}

        {tab === "homes" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <form
              onSubmit={handleSaveHome}
              className="lg:col-span-1 bg-night p-5 rounded-xl border border-gold/20 space-y-3 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-gold">
                  {form.id ? `แก้ไขบ้าน #${form.id}` : "+ เพิ่มบ้านใหม่"}
                </h2>
                {form.id > 0 && (
                  <button
                    type="button"
                    onClick={() => setForm(EMPTY_FORM)}
                    className="text-xs text-sand/60 hover:text-white"
                  >
                    ยกเลิกแก้ไข
                  </button>
                )}
              </div>

              <input
                required
                placeholder="ชื่อบ้าน (ไทย) *"
                value={form.name_th}
                onChange={(e) => setForm({ ...form, name_th: e.target.value })}
                className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
              />
              <input
                placeholder="Home Name (EN)"
                value={form.name_en}
                onChange={(e) => setForm({ ...form, name_en: e.target.value })}
                className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  placeholder="ชื่อภาษาจีน (中文)"
                  value={form.name_zh}
                  onChange={(e) => setForm({ ...form, name_zh: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-xs text-white"
                />
                <input
                  placeholder="ชื่อภาษารัสเซีย (RU)"
                  value={form.name_ru}
                  onChange={(e) => setForm({ ...form, name_ru: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={form.area}
                  onChange={(e) =>
                    setForm({ ...form, area: e.target.value as AreaKey })
                  }
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
                >
                  {(Object.keys(AREAS) as AreaKey[]).map((k) => (
                    <option key={k} value={k}>
                      {AREAS[k].th}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  required
                  placeholder="ราคา/เดือน (บาท)"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  placeholder="ห้องนอน"
                  value={form.bed}
                  onChange={(e) =>
                    setForm({ ...form, bed: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
                />
                <input
                  type="number"
                  placeholder="ห้องน้ำ"
                  value={form.bath}
                  onChange={(e) =>
                    setForm({ ...form, bath: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
                />
                <input
                  type="number"
                  placeholder="ตร.ม."
                  value={form.sqm}
                  onChange={(e) =>
                    setForm({ ...form, sqm: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-sm text-white"
                />
              </div>

              <input
                type="url"
                placeholder="📍 ลิงก์ Google Maps (https://maps.app.goo.gl/...)"
                value={form.map_url}
                onChange={(e) => setForm({ ...form, map_url: e.target.value })}
                className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-xs text-white"
              />

              <textarea
                rows={2}
                placeholder="รายละเอียด (ไทย)"
                value={form.desc_th}
                onChange={(e) => setForm({ ...form, desc_th: e.target.value })}
                className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-xs text-white"
              />
              <textarea
                rows={2}
                placeholder="Description (EN)"
                value={form.desc_en}
                onChange={(e) => setForm({ ...form, desc_en: e.target.value })}
                className="w-full px-3 py-2 rounded bg-ink border border-gold/25 text-xs text-white"
              />

              {/* Multi-image uploader */}
              <div className="space-y-2 pt-1 border-t border-gold/15">
                <label className="block text-xs font-semibold text-gold">
                  📷 รูปภาพแกลเลอรี ({form.images.length} รูป)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUploadFiles}
                  disabled={uploading}
                  className="block w-full text-xs text-sand/75"
                />
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="หรือวางลิงก์รูป https://..."
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="flex-1 px-2.5 py-1.5 rounded bg-ink border border-gold/25 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddUrl}
                    className="px-3 py-1.5 rounded bg-gold/20 text-gold text-xs font-semibold"
                  >
                    + เพิ่ม
                  </button>
                </div>

                {form.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {form.images.map((u, idx) => (
                      <div
                        key={`${u}-${idx}`}
                        className="relative rounded overflow-hidden border border-gold/30 aspect-video bg-ink"
                      >
                        <img
                          src={u}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== idx),
                            }))
                          }
                          className="absolute top-1 right-1 bg-black/75 text-white text-[10px] px-1.5 rounded"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={saving || uploading}
                className="w-full py-2.5 rounded-lg bg-gold text-ink font-semibold text-sm disabled:opacity-50"
              >
                {saving ? "กำลังบันทึก..." : form.id ? "บันทึกการแก้ไข" : "เพิ่มบ้านเช่า"}
              </button>
            </form>

            {/* List */}
            <div className="lg:col-span-2 space-y-3">
              {homes.map((h) => {
                const gal = getHomeGallery(h);
                return (
                  <div
                    key={h.id}
                    className="bg-night p-4 rounded-xl border border-gold/20 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                  >
                    <img
                      src={gal[0]}
                      alt={h.name_th}
                      className="w-full sm:w-28 h-20 object-cover rounded-lg bg-ink shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-white truncate">
                          {h.name_th}
                        </h3>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded ${
                            h.is_active
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-slate-600/30 text-slate-300"
                          }`}
                        >
                          {h.is_active ? "เปิดแสดง" : "ซ่อนอยู่"}
                        </span>
                      </div>
                      <p className="text-xs text-sand/70 mt-0.5">
                        {AREAS[h.area]?.th} • ฿{h.price.toLocaleString("en-US")}/เดือน •{" "}
                        {h.bed} นอน {h.bath} น้ำ • {gal.length} รูป
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(h)}
                        className="px-2.5 py-1.5 rounded bg-ink border border-gold/25 text-xs"
                      >
                        {h.is_active ? "ซ่อน" : "เปิด"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEditHome(h)}
                        className="px-2.5 py-1.5 rounded bg-gold/20 text-gold text-xs font-semibold"
                      >
                        แก้ไข
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteHome(h.id)}
                        className="px-2.5 py-1.5 rounded bg-rose-500/20 text-rose-300 text-xs"
                      >
                        ลบ
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {inquiries.length === 0 ? (
              <div className="bg-night p-10 rounded-xl border border-gold/15 text-center text-sand/60">
                ยังไม่มีคำขอนัดชมบ้าน
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-night p-4 rounded-xl border border-gold/20 flex flex-col sm:flex-row justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-white">
                      {inq.name}{" "}
                      <span className="text-xs text-gold font-normal">
                        ({inq.contact})
                      </span>
                    </div>
                    <p className="text-xs text-sand/75 mt-1">
                      บ้านที่สนใจ: {inq.home_name || "-"} • วันนัดชม:{" "}
                      {inq.viewing_date || "-"} • ภาษา: {inq.lang || "th"}
                    </p>
                    {inq.message && (
                      <p className="text-xs text-sand/65 mt-1">
                        หมายเหตุ: {inq.message}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={inq.status || "new"}
                      onChange={(e) =>
                        handleInquiryStatus(inq.id, e.target.value)
                      }
                      className="px-2.5 py-1.5 rounded bg-ink border border-gold/30 text-xs text-white"
                    >
                      <option value="new">🆕 ใหม่</option>
                      <option value="contacted">📞 ติดต่อแล้ว</option>
                      <option value="done">✅ เสร็จสิ้น</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
