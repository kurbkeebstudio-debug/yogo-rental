import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_SUPABASE_URL || "";
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_SUPABASE_ANON_KEY ||
  "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export function isSupabaseConfigured(): boolean {
  return (
    Boolean(url) &&
    Boolean(anonKey) &&
    !url.includes("YOUR-PROJECT-ID") &&
    !anonKey.includes("YOUR-ANON")
  );
}

export function isSupabaseAdminConfigured(): boolean {
  return (
    isSupabaseConfigured() &&
    Boolean(serviceRoleKey) &&
    !serviceRoleKey.includes("YOUR-SERVICE-ROLE")
  );
}

export function getPublicSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false },
  });
}

export function getAdminSupabase(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured()) return null;
  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
