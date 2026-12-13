/**
 * Domain types — multi-tenant WhatsApp AI untuk hotel & villa.
 * Semua uang dalam Rupiah INTEGER (tanpa float), token AI dicatat terpisah.
 */

export type TenantPlan = "starter" | "growth" | "enterprise";

export interface Tenant {
  id: string;
  name: string; // nama bisnis klien, mis. "Villa Arunika Ubud"
  plan: TenantPlan;
  /** kuota token AI yang sudah termasuk di subscription bulan berjalan */
  aiQuotaTokensIncluded: number;
  aiQuotaTokensUsed: number;
  subscriptionPeriodStart: string; // ISO date
  subscriptionPeriodEnd: string; // ISO date
  subscriptionStatus: "trialing" | "active" | "past_due" | "canceled";
  /** saldo wallet top-up (IDR). Dipakai SETELAH kuota subscription habis. */
  walletBalanceIdr: number;
  timezone: string; // mis. "Asia/Makassar"
  locale: string; // mis. "id-ID"
  aiEnabled: boolean;
  humanHandoffEnabled: boolean;
}

export type PropertyKind = "hotel" | "villa" | "guesthouse" | "resort";

export interface HotelProperty {
  id: string;
  tenantId: string;
  name: string;
  kind: PropertyKind;
  address: string;
  /** link Google Maps / Google Business Profile — dikirim AI saat tamu tanya lokasi */
  googleMapsUrl: string;
  latitude?: number;
  longitude?: number;
  /** link booking dari Google Business Profile / website booking engine / OTA */
  bookingUrl: string;
  checkInTime: string; // "14:00"
  checkOutTime: string; // "12:00"
  amenities: string[];
  roomTypes: RoomType[];
  policies: string[]; // cancellation, deposit, pets, dll — sumber jawaban AI
  languages: string[];
}

export interface RoomType {
  id: string;
  name: string; // "Deluxe Room"
  capacityAdults: number;
  capacityChildren: number;
  basePriceIdr?: number;
}

export interface WhatsAppNumber {
  id: string;
  tenantId: string;
  /** Meta phone_number_id — kunci routing webhook ke tenant */
  phoneNumberId: string;
  wabaId: string;
  displayPhoneNumber: string; // "+62812..."
  status: "connected" | "pending" | "disconnected" | "banned";
  /** referensi token terenkripsi di DB, JANGAN pernah taruh plaintext di kode/env per klien */
  accessTokenCiphertextRef: string;
}

export type LedgerEntryType =
  | "SUBSCRIPTION_PAYMENT" // klien bayar langganan bulanan
  | "AI_QUOTA_GRANT" // kuota token masuk bersama subscription
  | "WALLET_TOPUP" // top-up saldo manual / payment gateway
  | "AI_USAGE_DEBIT" // potongan biaya AI per pesan (pemakaian AI milik operator)
  | "META_FEE_DEBIT" // fee percakapan Meta (pass-through / ditandai)
  | "MANUAL_ADJUSTMENT"
  | "REFUND";

export interface LedgerEntry {
  id: string;
  tenantId: string;
  type: LedgerEntryType;
  amountIdr: number; // negatif = debit
  tokensDelta: number; // negatif = terpakai
  reference: string; // invoice id / message id / payment intent
  note?: string;
  createdAt: string;
}

export interface PmsConnection {
  id: string;
  tenantId: string;
  enabled: boolean; // OPSIONAL — banyak hotel cukup pakai bookingUrl
  providerName: string; // nama PMS/channel manager klien, bebas
  baseUrl: string;
  apiKeyCiphertextRef: string;
  propertyCode: string; // mapping id properti di PMS klien
}

export interface Conversation {
  id: string;
  tenantId: string;
  customerWaId: string;
  customerName?: string;
  mode: "ai" | "human";
  status: "open" | "waiting_human" | "resolved";
  lastMessageAt: string;
  /** 24 jam sejak pesan terakhir tamu — di luar window hanya template message */
  customerServiceWindowEndsAt: string;
}
