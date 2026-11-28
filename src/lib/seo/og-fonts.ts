import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Fonts for `next/og` ImageResponse (icons + Open Graph card).
 *
 * Read once at module scope: they never change per request, so the image
 * routes stay prerendered at build time (see "Predictable values" in the
 * Next.js caching docs). Satori reads TTF/OTF/WOFF — not WOFF2.
 */

const root = process.cwd();

/** Playfair Display (500), the site's heading face, for the "GH" monogram and titles. */
export const displayFont = await readFile(
  join(root, "node_modules/@fontsource/playfair-display/files/playfair-display-latin-500-normal.woff"),
);

/** Geist Regular — the default face bundled with next/og, for small labels. */
export const labelFont = await readFile(
  join(root, "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"),
);

export const DISPLAY = "Playfair Display";
export const LABEL = "Geist";

export const displayFontOption = {
  name: DISPLAY,
  data: displayFont,
  weight: 500,
  style: "normal",
} as const;

export const labelFontOption = {
  name: LABEL,
  data: labelFont,
  weight: 400,
  style: "normal",
} as const;
