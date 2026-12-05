import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase, getPublicSupabase } from "@/lib/supabase";
import { FALLBACK_HOMES } from "@/lib/i18n";
import { isAdminRequest } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const idNum = Number(params.id);
  if (!idNum) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  const sb = getPublicSupabase();
  if (!sb) {
    const found = FALLBACK_HOMES.find((h) => h.id === idNum);
    if (!found) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ home: found, mode: "fallback" });
  }

  const { data, error } = await sb
    .from("homes")
    .select("*")
    .eq("id", idNum)
    .single();

  if (error || !data) {
    const found = FALLBACK_HOMES.find((h) => h.id === idNum);
    if (found) return NextResponse.json({ home: found, mode: "fallback" });
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ home: data, mode: "supabase" });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminSb = getAdminSupabase();
  if (!adminSb) {
    return NextResponse.json(
      { error: "ยังไม่ได้ตั้งค่า SUPABASE_SERVICE_ROLE_KEY" },
      { status: 503 }
    );
  }

  const idNum = Number(params.id);
  const body = await req.json();
  const images: string[] | undefined = Array.isArray(body.images)
    ? body.images.filter((u: unknown) => typeof u === "string" && u.trim())
    : undefined;

  const updates: Record<string, unknown> = {};
  const fields = [
    "name_th",
    "name_en",
    "name_zh",
    "name_ru",
    "desc_th",
    "desc_en",
    "desc_zh",
    "desc_ru",
    "area",
    "map_url",
    "position",
    "is_active",
  ];
  for (const f of fields) {
    if (body[f] !== undefined) updates[f] = body[f];
  }
  if (body.bed !== undefined) updates.bed = Number(body.bed);
  if (body.bath !== undefined) updates.bath = Number(body.bath);
  if (body.sqm !== undefined) updates.sqm = Number(body.sqm);
  if (body.price !== undefined) updates.price = Number(body.price);
  if (body.sort !== undefined) updates.sort = Number(body.sort);
  if (images !== undefined) {
    updates.images = images;
    if (images.length > 0 && !body.image) {
      updates.image = images[0];
    }
  }
  if (body.image !== undefined) updates.image = body.image;

  const { data, error } = await adminSb
    .from("homes")
    .update(updates)
    .eq("id", idNum)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ home: data });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminSb = getAdminSupabase();
  if (!adminSb) {
    return NextResponse.json(
      { error: "ยังไม่ได้ตั้งค่า SUPABASE_SERVICE_ROLE_KEY" },
      { status: 503 }
    );
  }

  const idNum = Number(params.id);
  const { error } = await adminSb.from("homes").delete().eq("id", idNum);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
