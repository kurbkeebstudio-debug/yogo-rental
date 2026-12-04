import { NextRequest, NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { isAdminRequest } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isAdminRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const adminSb = getAdminSupabase();
  if (!adminSb) {
    return NextResponse.json(
      { error: "ยังไม่ได้ตั้งค่า SUPABASE_SERVICE_ROLE_KEY สำหรับอัปโหลดรูป" },
      { status: 503 }
    );
  }

  const formData = await req.formData();
  const files = formData.getAll("files") as File[];
  if (!files || files.length === 0) {
    return NextResponse.json({ error: "ไม่พบไฟล์รูปภาพ" }, { status: 400 });
  }

  const urls: string[] = [];

  for (const file of files) {
    const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
    const filePath = `homes/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error } = await adminSb.storage
      .from("home-images")
      .upload(filePath, buffer, {
        contentType: file.type || "image/jpeg",
        upsert: false,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const { data: pub } = adminSb.storage
      .from("home-images")
      .getPublicUrl(filePath);
    if (pub?.publicUrl) {
      urls.push(pub.publicUrl);
    }
  }

  return NextResponse.json({ urls });
}
