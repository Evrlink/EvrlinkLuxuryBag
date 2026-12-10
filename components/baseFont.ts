import { Inter, Inter_Tight, Roboto_Mono } from "next/font/google";

/**
 * Base typography (https://brand.base.org/typography and
 * https://bds.base.org/docs/brand/typography).
 *
 * Base Sans / Base Mono are proprietary and not publicly licensed, so third
 * parties use Base's own official fallbacks, with the same weights and tracking:
 *   Base Sans, headlines -> Inter Tight   (Medium, -2% tracking, ~110% leading)
 *   Base Sans, body      -> Inter         (Regular, 0% tracking, 140% leading)
 *   Base Mono, labels    -> Roboto Mono   (Medium, uppercase, +3% tracking)
 */
export const baseHeadline = Inter_Tight({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

export const baseBody = Inter({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const baseMono = Roboto_Mono({
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});
