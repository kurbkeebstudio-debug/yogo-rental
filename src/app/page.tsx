import HomePortal from "@/components/HomePortal";
import { FALLBACK_HOMES } from "@/lib/i18n";
import { getPublicSupabase } from "@/lib/supabase";
import { Home } from "@/lib/types";

export const dynamic = "force-dynamic";

async function loadHomes(): Promise<Home[]> {
  const sb = getPublicSupabase();
  if (!sb) return FALLBACK_HOMES;
  const { data, error } = await sb
    .from("homes")
    .select("*")
    .eq("is_active", true)
    .order("sort", { ascending: true })
    .order("id", { ascending: false });

  if (error || !data || data.length === 0) return FALLBACK_HOMES;
  return data as Home[];
}

export default async function Page() {
  const homes = await loadHomes();
  const whatsappUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    process.env.NEXT_WHATSAPP_URL ||
    "https://wa.me/qr/VHMENREN4S6WK1";
  const lineUrl =
    process.env.NEXT_PUBLIC_LINE_URL ||
    process.env.NEXT_LINE_URL ||
    "https://line.me/R/ti/p/@yogo-pattaya";

  return (
    <HomePortal
      initialHomes={homes}
      whatsappUrl={whatsappUrl}
      lineUrl={lineUrl}
    />
  );
}
