/**
 * Site-wide constants.
 *
 * TRIAL_DEMO_URL: the "Try the demo" buttons point here. Once the trial
 * WhatsApp number is ready, replace "#demo" with its wa.me link
 * (e.g. "https://wa.me/62812...?text=...") and every CTA follows.
 */
export const TRIAL_DEMO_URL = "#demo";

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
