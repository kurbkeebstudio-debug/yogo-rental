import { notFound } from "next/navigation";
import HomeDetailClient from "@/components/HomeDetailClient";
import { FALLBACK_HOMES } from "@/lib/i18n";
import { getPublicSupabase } from "@/lib/supabase";
import { Home, Lang } from "@/lib/types";

export const dynamic = "force-dynamic";

async function loadHome(id: number): Promise<Home | null> {
  const sb = getPublicSupabase();
  if (sb) {
    const { data } = await sb.from("homes").select("*").eq("id", id).single();
    if (data) return data as Home;
  }
  return FALLBACK_HOMES.find((h) => h.id === id) || null;
}

export default async function HomeDetailPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { lang?: string };
}) {
  const idNum = Number(params.id);
  if (!idNum) notFound();

  const home = await loadHome(idNum);
  if (!home) notFound();

  const rawLang = searchParams?.lang;
  const initialLang: Lang =
    rawLang === "en" || rawLang === "zh" || rawLang === "ru" ? rawLang : "th";

  const whatsappUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_URL ||
    process.env.NEXT_WHATSAPP_URL ||
    "https://wa.me/qr/VHMENREN4S6WK1";
  const lineUrl =
    process.env.NEXT_PUBLIC_LINE_URL ||
    process.env.NEXT_LINE_URL ||
    "https://line.me/R/ti/p/@yogo-pattaya";

  return (
    <HomeDetailClient
      home={home}
      initialLang={initialLang}
      whatsappUrl={whatsappUrl}
      lineUrl={lineUrl}
    />
  );
}
