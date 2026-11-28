import "server-only";

import { ImageResponse } from "next/og";

import { BRAND_BERRY, BRAND_CREAM } from "./constants";
import { DISPLAY, displayFontOption } from "./og-fonts";

/**
 * Square "GH" monogram in Playfair Display, warm white on berry — the same mark
 * as the header logo. Used for the favicon and the Apple touch icon.
 */
export function monogramImage(size: number): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_BERRY,
          color: BRAND_CREAM,
          fontFamily: DISPLAY,
          fontSize: Math.round(size * 0.6),
          lineHeight: 1,
          // Playfair capitals sit ~0.037×size below the box centre with lineHeight 1;
          // this lifts them onto the optical centre.
          paddingBottom: Math.round(size * 0.074),
        }}
      >
        {/* Tighten only the G→H gap (satori would also add spacing after the H). */}
        <span style={{ letterSpacing: -Math.round(size * 0.02) }}>G</span>
        <span>H</span>
      </div>
    ),
    { width: size, height: size, fonts: [displayFontOption] },
  );
}
