// Pure rules for which reciters the Quran page offers: everyone MP3Quran lists, or only Al-Husary and Al-Minshawi.
import { normalizeArabic } from '../../utils/arabicSearch';

export interface QuranSettings {
  onlyFeatured: boolean;
}

export const EMPTY_QURAN: QuranSettings = { onlyFeatured: false };

// Names are matched without marks or letter forms, so any spelling the catalog uses is found
const FEATURED_NAMES = ['الحصري', 'المنشاوي'].map(normalizeArabic);

export const isFeaturedReciter = (name: string): boolean => {
  const n = normalizeArabic(name);
  return FEATURED_NAMES.some((f) => n.includes(f));
};

export function cleanQuranSettings(data: Partial<QuranSettings> | undefined): QuranSettings {
  return { onlyFeatured: !!data?.onlyFeatured };
}

export function parseQuranSettings(raw: string | null | undefined): QuranSettings {
  if (!raw) return EMPTY_QURAN;
  try {
    const data = JSON.parse(raw);
    return data && typeof data === 'object' ? cleanQuranSettings(data) : EMPTY_QURAN;
  } catch {
    return EMPTY_QURAN;
  }
}

// The reciters to show. If the restriction would leave nobody (names changed upstream), everyone is shown rather than an empty page.
export function visibleReciters<T extends { name: string }>(reciters: T[], settings: QuranSettings): T[] {
  if (!settings.onlyFeatured) return reciters;
  const only = reciters.filter((r) => isFeaturedReciter(r.name));
  return only.length > 0 ? only : reciters;
}
