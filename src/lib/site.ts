/**
 * Site-wide constants.
 *
 * TRIAL_WHATSAPP_NUMBER: the public testing number prospects message to try
 * sapastay as a guest. The visible number shown on the landing page comes
 * from the i18n dictionaries (dict[lang].trialNumber) so EN/ID read local;
 * keep the digits here in sync with them.
 *
 * TRIAL_DEMO_URL: "Try the live demo" CTAs open this wa.me deep link with a
 * prefilled guest greeting, so prospects land in a real conversation.
 */
export const TRIAL_WHATSAPP_NUMBER = "+1 555-612-6912";
export const TRIAL_DEMO_URL =
  "https://wa.me/15556126912?text=Hi%2C%20I%27d%20like%20to%20try%20sapastay%20as%20a%20guest.";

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
