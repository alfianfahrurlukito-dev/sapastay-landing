import localFont from "next/font/local";

/**
 * Self-hosted fonts.
 *
 * The Google Fonts loader fetches CSS + woff2 at build time, which fails on
 * networks that block fonts.googleapis.com (our Coolify builder does). Shipping
 * the latin woff2 files in the repo keeps builds offline-safe and removes the
 * runtime request to Google.
 */
export const fraunces = localFont({
  src: [
    { path: "../app/fonts/fraunces-latin-normal.woff2", weight: "500 600", style: "normal" },
    { path: "../app/fonts/fraunces-latin-italic.woff2", weight: "500 600", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const jakarta = localFont({
  src: [
    { path: "../app/fonts/plus-jakarta-sans-latin.woff2", weight: "400 800", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});
