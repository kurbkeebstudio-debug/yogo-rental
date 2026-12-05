export type Lang = "th" | "en" | "zh" | "ru";
export type AreaKey = "pratumnak" | "jomtien" | "east" | "wongamat";

export interface Home {
  id: number;
  name_th: string;
  name_en: string;
  name_zh?: string | null;
  name_ru?: string | null;
  desc_th?: string | null;
  desc_en?: string | null;
  desc_zh?: string | null;
  desc_ru?: string | null;
  area: AreaKey;
  bed: number;
  bath: number;
  sqm: number;
  price: number;
  image: string;
  images?: string[] | null;
  map_url?: string | null;
  position?: string | null;
  sort?: number | null;
  is_active: boolean;
  created_at?: string;
}

export interface Inquiry {
  id: number;
  name: string;
  contact: string;
  home_id?: number | null;
  home_name?: string | null;
  viewing_date?: string | null;
  message?: string | null;
  lang?: string | null;
  status?: string | null;
  created_at?: string;
}

export function normalizeImage(img?: string | null): string {
  if (!img) return "/img/villa.jpg";
  if (img === "villa") return "/img/villa.jpg";
  if (img === "living") return "/img/living.jpg";
  if (img.startsWith("http://") || img.startsWith("https://") || img.startsWith("/")) {
    return img;
  }
  return `/img/${img}`;
}

export function getHomeGallery(home: Home): string[] {
  const list: string[] = [];
  if (Array.isArray(home.images) && home.images.length > 0) {
    for (const u of home.images) {
      const norm = normalizeImage(u);
      if (norm && !list.includes(norm)) list.push(norm);
    }
  }
  const cover = normalizeImage(home.image);
  if (cover && !list.includes(cover)) {
    list.unshift(cover);
  }
  return list.length > 0 ? list : ["/img/villa.jpg"];
}
