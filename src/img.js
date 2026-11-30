// Builds an image path that respects Vite's base URL (needed for GitHub Pages).
export function img(name) {
  return import.meta.env.BASE_URL + 'images/' + name
}
