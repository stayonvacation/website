// Build an optimized Unsplash URL from a photo id. Pass a full URL to leave it untouched.
export const img = (id, w = 1200, q = 75) =>
  /^https?:/.test(id) ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const srcSet = (id, widths = [480, 800, 1200, 1600]) =>
  widths.map((w) => `${img(id, w)} ${w}w`).join(', ')
