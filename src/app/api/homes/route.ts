import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase, getPublicSupabase } from "@/lib/supabase";
import { FALLBACK_HOMES } from "@/lib/i18n";
import { isAdminRequest } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const showAll = req.nextUrl.searchParams.get("all") === "1";

  if (showAll) {
    if (!isAdminRequest(req)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const adminSb = getAdminSupabase();
    if (!adminSb) {
      return NextResponse.json({
        homes: FALLBACK_HOMES,
        mode: "fallback",
      });
    }
    const { data, error } = await adminSb
      .from("homes")
      .select("*")
      .order("sort", { ascending: true })
      .order("id", { ascending: false });
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ homes: data || [], mode: "supabase" });
  }

  const sb = getPublicSupabase();
  if (!sb) {
    return NextResponse.json({
      homes: FALLBACK_HOMES,
      mode: "fallback",
    });
  }

  const { data, error } = await sb
    .from("homes")
    .select("*")
    .eq("is_active", true)
    .order("sort", { ascending: true })
    .order("id", { ascending: false });

  if (error || !data || data.length === 0) {
    return NextResponse.json({
      homes: FALLBACK_HOMES,
      mode: "fallback",
    });
  }

  return NextResponse.json({ homes: data, mode: "supabase" });
}

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminSb = getAdminSupabase();
  if (!adminSb) {
    return NextResponse.json(
      { error: "ยังไม่ได้ตั้งค่า SUPABASE_SERVICE_ROLE_KEY ใน .env.local" },
      { status: 503 }
    );
  }

  const body = await req.json();
  const images: string[] = Array.isArray(body.images)
    ? body.images.filter((u: unknown) => typeof u === "string" && u.trim())
    : [];
  const cover = body.image || images[0] || "/img/villa.jpg";

  const payload = {
    name_th: String(body.name_th || "").trim(),
    name_en: String(body.name_en || body.name_th || "").trim(),
    name_zh: String(body.name_zh || "").trim(),
    name_ru: String(body.name_ru || "").trim(),
    desc_th: String(body.desc_th || "").trim(),
    desc_en: String(body.desc_en || "").trim(),
    desc_zh: String(body.desc_zh || "").trim(),
    desc_ru: String(body.desc_ru || "").trim(),
    area: body.area || "pratumnak",
    bed: Number(body.bed) || 3,
    bath: Number(body.bath) || 3,
    sqm: Number(body.sqm) || 200,
    price: Number(body.price) || 0,
    image: cover,
    images: images.length > 0 ? images : [cover],
    map_url: String(body.map_url || "").trim(),
    position: body.position || "center",
    sort: Number(body.sort) || 0,
    is_active: body.is_active !== false,
  };

  if (!payload.name_th || payload.price <= 0) {
    return NextResponse.json(
      { error: "กรุณากรอกชื่อบ้าน (ไทย) และราคาเช่าต่อเดือน" },
      { status: 400 }
    );
  }

  const { data, error } = await adminSb
    .from("homes")
    .insert(payload)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ home: data }, { status: 201 });
}
