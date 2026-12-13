/**
 * Tool definitions untuk AI agent hotel.
 * AI lo (di AI_GATEWAY_URL) yang memanggil tool ini; app ini yang mengeksekusi
 * dan mengembalikan data tenant yang benar — AI tidak boleh mengarang alamat/harga.
 */

export interface HotelAiToolResult {
  tool: string;
  /** data faktual untuk dijawab AI ke tamu */
  data: Record<string, unknown>;
  /** aksi opsional ke WhatsApp, mis. kirim pin lokasi / tombol booking */
  whatsappAction?: "send_location" | "send_booking_link" | "none";
}

export const HOTEL_AI_TOOLS = [
  {
    name: "get_property_info",
    description:
      "Ambil info resmi properti (alamat, jam check-in/out, fasilitas, tipe kamar, kebijakan). Pakai untuk pertanyaan umum.",
    parameters: {
      type: "object",
      properties: { topic: { type: "string" } },
      required: [],
    },
  },
  {
    name: "send_location",
    description:
      "Kirim lokasi properti. Pakai saat tamu tanya 'lokasinya di mana', 'alamatnya', 'rutenya bagaimana'. App akan mengirim pin lokasi WhatsApp + link Google Maps dari data tenant.",
    parameters: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "get_booking_link",
    description:
      "Kirim link booking resmi properti (dari Google Business Profile / booking engine). Pakai saat tamu mau booking, tanya harga, atau ketersediaan tidak bisa dicek via PMS.",
    parameters: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "check_room_availability",
    description:
      "Cek ketersediaan kamar tanggal tertentu. HANYA tersedia jika PMS/channel manager tenant terhubung. Jika tidak terhubung, jawab dengan link booking — jangan mengarang ketersediaan.",
    parameters: {
      type: "object",
      properties: {
        checkIn: { type: "string", description: "Tanggal check-in ISO (YYYY-MM-DD)" },
        checkOut: { type: "string", description: "Tanggal check-out ISO (YYYY-MM-DD)" },
        guests: { type: "number", description: "Jumlah tamu" },
      },
      required: ["checkIn", "checkOut"],
    },
  },
  {
    name: "escalate_to_human",
    description:
      "Teruskan ke staf manusia. Pakai saat tamu minta bicara orang, komplain serius, atau pertanyaan di luar knowledge base.",
    parameters: {
      type: "object",
      properties: { reason: { type: "string" } },
      required: ["reason"],
    },
  },
] as const;

export type HotelAiToolName = (typeof HOTEL_AI_TOOLS)[number]["name"];
