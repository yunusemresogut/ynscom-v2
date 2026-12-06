// Quizircle uygulamasındaki kategori renkleri (constants/categoryPalette.ts) ile aynı.
export type CategoryId =
  | "general"
  | "history"
  | "technology"
  | "science"
  | "sports"
  | "mythology"
  | "food"
  | "nature"
  | "gaming";

type CategoryPalette = { face: string; lip: string; light: string; ink: string; inkMuted: string };

const WHITE_INK = { ink: '#FFFFFF', inkMuted: 'rgba(255, 255, 255, 0.8)' };

/**
 * Kategori renkleri: benzer doygunluk ve parlaklıkta, birlikte set gibi duran tonlar.
 * face: karo yüzü · lip: alt dudak ve figür gölgesi · light: figürdeki açık vurgu.
 * Turuncu marka rengine ayrıldığı için kategorilerde kullanılmaz.
 */
export const CATEGORY_PALETTES: Record<CategoryId, CategoryPalette> = {
  general: { face: '#2F7BEA', lip: '#1D5CC0', light: '#86B8FF', ...WHITE_INK },
  history: { face: '#C46A3A', lip: '#984D24', light: '#F2AC84', ...WHITE_INK },
  technology: { face: '#5753E6', lip: '#3E3ABE', light: '#A6A3FF', ...WHITE_INK },
  science: { face: '#8E4BE0', lip: '#6C31B6', light: '#C9A2FF', ...WHITE_INK },
  sports: { face: '#1FA463', lip: '#157E4B', light: '#79E2AE', ...WHITE_INK },
  mythology: {
    face: '#DA9A0C',
    lip: '#A97505',
    light: '#FFD866',
    ink: '#2B1E00',
    inkMuted: 'rgba(43, 30, 0, 0.7)',
  },
  food: { face: '#E2513F', lip: '#B4392A', light: '#FFA08F', ...WHITE_INK },
  nature: { face: '#12998A', lip: '#0B7468', light: '#63DACA', ...WHITE_INK },
  gaming: { face: '#C93D95', lip: '#9E2A73', light: '#F592D0', ...WHITE_INK },
};

export function getCategoryPalette(id: CategoryId): CategoryPalette {
  return CATEGORY_PALETTES[id] ?? CATEGORY_PALETTES.general;
}
