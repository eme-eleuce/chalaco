/** Categorías guardadas en page.category como texto separado por comas, ej: "Comerciales,Fotos" */

const VIDEO_CATEGORIES = ['Comerciales', 'Videoclips', 'Institucional'];

export function parseCategories(category) {
  if (!category || typeof category !== 'string') return [];
  return category
    .split(',')
    .map((c) => c.trim())
    .filter(Boolean);
}

/** Texto para UI: "Comerciales · Fotos" */
export function formatCategories(category) {
  return parseCategories(category).join(' · ');
}

export function hasCategory(category, name) {
  return parseCategories(category).includes(name);
}

export function hasVideoCategory(category) {
  return parseCategories(category).some((c) => VIDEO_CATEGORIES.includes(c));
}
