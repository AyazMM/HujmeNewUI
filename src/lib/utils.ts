/**
 * Merge class names conditionally (shadcn cn() pattern).
 * Usage: cn("base", condition && "extra", "always")
 */
export function cn(...args) {
  return args.filter(Boolean).join(" ");
}

const inrFormatter = new Intl.NumberFormat("en-IN");

/** Format a number with Indian grouping (e.g. 1,25,000) — no currency symbol */
export function formatNumber(n) {
  return inrFormatter.format(n);
}

/** Format price with ₹ symbol (e.g. ₹1,25,000) */
export function formatPrice(n) {
  return `₹${inrFormatter.format(n)}`;
}


/**
 * Generate inline SVG data-URI placeholder image.
 * Used when real images aren't available in sandbox.
 */
export function makeImg(hue, label, w = 600, h = 400) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:hsl(${hue},35%,25%)"/>
      <stop offset="100%" style="stop-color:hsl(${hue},40%,45%)"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <text x="${w / 2}" y="${h * 0.46}" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-family="sans-serif" font-size="${Math.round(w * 0.07)}">🕌</text>
    <rect x="${w * 0.07}" y="${h * 0.76}" width="${w * 0.86}" height="${h * 0.14}" rx="8" fill="rgba(0,0,0,0.25)"/>
    <text x="${w / 2}" y="${h * 0.855}" text-anchor="middle" fill="white" font-family="sans-serif" font-size="${Math.round(w * 0.027)}" font-weight="600">${label}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
