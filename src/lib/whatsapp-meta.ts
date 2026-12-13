import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Helper WhatsApp Business Cloud API (RESMI dari Meta) — tanpa SDK pihak ketiga.
 * Produksi/jualan wajib jalur ini. Jalur QR/Baileys hanya untuk demo (risiko ban + ToS).
 * Docs: https://developers.facebook.com/documentation/business-messaging/whatsapp
 */

export interface MetaTextMessage {
  messaging_product: "whatsapp";
  to: string;
  type: "text";
  text: { body: string };
}

export interface MetaLocationMessage {
  messaging_product: "whatsapp";
  to: string;
  type: "location";
  location: { latitude: number; longitude: number; name?: string; address?: string };
}

export type MetaOutboundMessage = MetaTextMessage | MetaLocationMessage;

export function buildTextMessage(to: string, body: string): MetaTextMessage {
  return { messaging_product: "whatsapp", to, type: "text", text: { body } };
}

/** Pin lokasi WhatsApp — tampil sebagai lokasi yang bisa diklik tamu. */
export function buildLocationMessage(
  to: string,
  opts: { latitude: number; longitude: number; name?: string; address?: string },
): MetaLocationMessage {
  return {
    messaging_product: "whatsapp",
    to,
    type: "location",
    location: {
      latitude: opts.latitude,
      longitude: opts.longitude,
      ...(opts.name ? { name: opts.name } : {}),
      ...(opts.address ? { address: opts.address } : {}),
    },
  };
}

/** Verifikasi signature webhook Meta: X-Hub-Signature-256 = HMAC-SHA256(rawBody, appSecret). */
export function verifyMetaSignature(
  rawBody: string,
  signatureHeader: string | null,
  appSecret: string,
): boolean {
  if (!signatureHeader?.startsWith("sha256=") || !appSecret) return false;
  const expected =
    "sha256=" + createHmac("sha256", appSecret).update(rawBody, "utf8").digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signatureHeader);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Kirim pesan pakai access token MILIK TENANT (per-tenant, dari DB terenkripsi). */
export async function sendMetaMessage(
  phoneNumberId: string,
  tenantAccessToken: string,
  message: MetaOutboundMessage,
): Promise<boolean> {
  const res = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tenantAccessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(10000),
    },
  );
  return res.ok;
}

/** Bentuk jawaban lokasi: pin (kalau koordinat ada) + fallback link Google Maps. */
export function locationReply(
  to: string,
  property: { name: string; address: string; googleMapsUrl: string; latitude?: number; longitude?: number },
): MetaOutboundMessage[] {
  const messages: MetaOutboundMessage[] = [];
  if (typeof property.latitude === "number" && typeof property.longitude === "number") {
    messages.push(
      buildLocationMessage(to, {
        latitude: property.latitude,
        longitude: property.longitude,
        name: property.name,
        address: property.address,
      }),
    );
  }
  messages.push(
    buildTextMessage(to, `Lokasi ${property.name}: ${property.googleMapsUrl}`),
  );
  return messages;
}
