/**
 * Site-wide constants.
 *
 * TRIAL_DEMO_URL: every "try it" CTA opens this wa.me deep link with the
 * guest greeting "Hallo" prefilled. The number itself is never printed on the
 * page — the landing only shows WhatsApp buttons — so keep the digits here
 * and out of the i18n dictionaries.
 */
export const TRIAL_DEMO_URL = "https://wa.me/15556126912?text=Hallo";

/**
 * Where conversion CTAs go: hotel self sign-up on the app subdomain. Sign-up
 * creates the hotel workspace and lands the owner on portal billing.
 */
export const SIGNUP_URL = "https://app.sapastay.ai.id/signup";

/** Agency dashboard login on the app subdomain. */
export const APP_LOGIN_URL = "https://app.sapastay.ai.id/login";

/** Hotel portal finder on the app subdomain: hotel users enter their email
 * and are taken to their own hotel portal to sign in. */
export const PORTAL_LOGIN_URL = "https://app.sapastay.ai.id/portal-login";

/**
 * The property used in the interactive demo. Its public Google Business
 * Profile listing is the source for the demo's price, booking and
 * location answers — on a real property these come from that
 * property's own profile / booking link instead.
 */
export const DEMO_PROPERTY = {
  name: "Anathera Resort Kuta",
  mapsUrl: "https://maps.app.goo.gl/D6Ac5GFSvxrVAjTk7",
} as const;
