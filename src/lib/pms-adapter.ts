import type { PmsConnection } from "./domain";

/**
 * Adapter PMS/channel manager — OPSIONAL.
 * Banyak hotel/villa cukup pakai bookingUrl (link Google/booking engine).
 * Adapter generik HTTP: sesuaikan path + mapping respons dengan PMS tiap klien
 * (Channex, Cloudbeds, Mews, Operto, PMS lokal, dst.) — tanpa mengubah AI/webhook.
 */

export interface AvailabilityRequest {
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests?: number;
}

export interface AvailabilityResult {
  /** "unavailable_integration" = PMS tidak terhubung/server error -> AI fallback ke booking link */
  status: "available" | "sold_out" | "unavailable_integration";
  roomTypes?: { name: string; available: boolean; priceIdr?: number }[];
  message: string;
}

export interface PmsAdapter {
  checkAvailability(
    pms: PmsConnection,
    req: AvailabilityRequest,
  ): Promise<AvailabilityResult>;
}

class GenericHttpPmsAdapter implements PmsAdapter {
  async checkAvailability(
    pms: PmsConnection,
    req: AvailabilityRequest,
  ): Promise<AvailabilityResult> {
    if (!pms.enabled) {
      return {
        status: "unavailable_integration",
        message: "PMS tidak terhubung untuk properti ini.",
      };
    }
    try {
      const res = await fetch(
        `${pms.baseUrl.replace(/\/$/, "")}/availability?` +
          new URLSearchParams({
            propertyCode: pms.propertyCode,
            checkIn: req.checkIn,
            checkOut: req.checkOut,
            ...(req.guests ? { guests: String(req.guests) } : {}),
          }),
        {
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(5000),
        },
      );
      if (!res.ok) throw new Error(`PMS HTTP ${res.status}`);
      const body = (await res.json()) as {
        roomTypes?: { name: string; available: boolean; priceIdr?: number }[];
      };
      const rooms = body.roomTypes ?? [];
      const anyAvailable = rooms.some((r) => r.available);
      return {
        status: anyAvailable ? "available" : "sold_out",
        roomTypes: rooms,
        message: anyAvailable
          ? "Ada kamar tersedia pada tanggal itu."
          : "Tanggal itu penuh untuk semua tipe kamar.",
      };
    } catch {
      // Jangan pernah mengarang ketersediaan. Fallback = link booking.
      return {
        status: "unavailable_integration",
        message: "Sistem ketersediaan sedang tidak terhubung.",
      };
    }
  }
}

export const pmsAdapter: PmsAdapter = new GenericHttpPmsAdapter();
