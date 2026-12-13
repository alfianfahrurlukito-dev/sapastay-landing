import { NextRequest, NextResponse } from "next/server";
import { verifyMetaSignature } from "@/lib/whatsapp-meta";
import { planAiCharge, isWithin24hWindow } from "@/lib/wallet";
import type { Tenant } from "@/lib/domain";

/**
 * Webhook WhatsApp Cloud API (Meta) — SATU endpoint untuk SEMUA tenant.
 * Routing: payload entry[].changes[].value.metadata.phone_number_id -> tenant.
 *
 * TODO integrasi (sengaja ditandai, butuh kredensial lo):
 *  1. Lookup tenant + properti + token WhatsApp dari DB pakai phone_number_id.
 *  2. Idempotency: abaikan message id yang sudah diproses (Meta retry webhook).
 *  3. Simpan pesan masuk ke conversations/messages.
 *  4. Mode human / di luar window 24 jam / saldo+kuota habis -> jangan panggil AI,
 *     teruskan ke inbox staf (template message kalau perlu kirim duluan).
 *  5. Panggil AI lo (AI_GATEWAY_URL) dengan konteks properti + tools di src/lib/ai-tools.ts.
 *  6. Catat usage (token + biaya) -> planAiCharge() -> tulis ledger + update tenant (1 transaksi).
 *  7. Kirim balasan (teks / pin lokasi / link booking) pakai token tenant.
 */

// Verifikasi webhook (GET) dari Meta saat endpoint didaftarkan.
export function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const mode = params.get("hub.mode");
  const token = params.get("hub.verify_token");
  const challenge = params.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.META_VERIFY_TOKEN && challenge) {
    return new NextResponse(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "verification failed" }, { status: 403 });
}

interface MetaWebhookPayload {
  entry?: {
    changes?: {
      value?: {
        metadata?: { phone_number_id?: string };
        messages?: { id: string; from: string; type: string; text?: { body: string } }[];
        statuses?: unknown[];
      };
    }[];
  }[];
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();

  // 1) Verifikasi signature HMAC atas raw body — wajib sebelum percaya payload.
  if (!verifyMetaSignature(rawBody, req.headers.get("x-hub-signature-256"), process.env.META_APP_SECRET ?? "")) {
    return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as MetaWebhookPayload;
  const value = payload.entry?.[0]?.changes?.[0]?.value;
  const phoneNumberId = value?.metadata?.phone_number_id;
  const incoming = value?.messages?.[0];

  // Status delivery/read dan payload tanpa pesan: ack saja (Meta minta 200 cepat).
  if (!phoneNumberId || !incoming) {
    return NextResponse.json({ status: "ignored" });
  }

  // --- Titik integrasi DB + AI lo ada di sini (lihat TODO di atas file) ---
  // Kerangka charge-nya sudah jalan terpisah di src/lib/wallet.ts (planAiCharge).
  const _tenantContoh = null as unknown as Tenant | null;
  void _tenantContoh;
  void planAiCharge;
  void isWithin24hWindow;

  return NextResponse.json({ status: "received", phoneNumberId, messageId: incoming.id });
}
