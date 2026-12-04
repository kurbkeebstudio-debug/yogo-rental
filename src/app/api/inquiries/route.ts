import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase, getPublicSupabase } from "@/lib/supabase";
import { isAdminRequest } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminSb = getAdminSupabase();
  if (!adminSb) {
    return NextResponse.json({ inquiries: [], mode: "fallback" });
  }

  const { data, error } = await adminSb
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ inquiries: data || [], mode: "supabase" });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const name = String(body.name || "").trim();
  const contact = String(body.contact || "").trim();

  if (!name || !contact) {
    return NextResponse.json(
      { error: "กรุณากรอกชื่อและช่องทางติดต่อ" },
      { status: 400 }
    );
  }

  const sb = getPublicSupabase();
  if (!sb) {
    // Fallback เมื่อยังไม่ได้ต่อ Supabase จริง
    return NextResponse.json({ ok: true, mode: "fallback" }, { status: 201 });
  }

  const { error } = await sb.from("inquiries").insert({
    name: name.slice(0, 190),
    contact: contact.slice(0, 190),
    home_id: body.home_id ? Number(body.home_id) : null,
    home_name: body.home_name ? String(body.home_name).slice(0, 190) : null,
    viewing_date: body.viewing_date || null,
    message: body.message ? String(body.message).slice(0, 1000) : "",
    lang: body.lang || "th",
    status: "new",
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, mode: "supabase" }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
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

  const body = await req.json();
  const id = Number(body.id);
  const status = String(body.status || "contacted");

  const { error } = await adminSb
    .from("inquiries")
    .update({ status })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
