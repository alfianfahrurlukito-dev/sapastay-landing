import type { LedgerEntry, Tenant } from "./domain";

/**
 * Logika wallet murni (pure functions) — gampang di-test, gampang dipindah ke transaksi DB.
 *
 * Urutan pemakaian biaya AI per balasan:
 *  1. Kuota token yang termasuk subscription bulan berjalan.
 *  2. Saldo wallet top-up (IDR).
 *  3. Kalau keduanya habis -> AI mati untuk tenant itu, mode=human (jangan diam).
 */

export interface AiUsageCost {
  promptTokens: number;
  completionTokens: number;
  /** biaya riil AI milik operator, dalam IDR integer */
  costIdr: number;
}

export type AiChargeSource = "quota" | "wallet" | "insufficient";

export interface AiChargeResult {
  source: AiChargeSource;
  /** entry ledger yang harus ditulis, atau null kalau insufficient */
  entry: Omit<LedgerEntry, "id" | "createdAt"> | null;
  tenantAfter: Tenant;
}

export function totalTokens(usage: AiUsageCost): number {
  return usage.promptTokens + usage.completionTokens;
}

export function aiQuotaRemaining(tenant: Tenant): number {
  return Math.max(0, tenant.aiQuotaTokensIncluded - tenant.aiQuotaTokensUsed);
}

export function isWithin24hWindow(windowEndsAtIso: string, now = new Date()): boolean {
  return new Date(windowEndsAtIso) > now;
}

/**
 * Tentukan sumber pembayaran satu balasan AI dan hasilkan ledger entry-nya.
 * Belum menulis ke DB — pemanggil wajib menulis entry + update tenant dalam SATU transaksi.
 */
export function planAiCharge(
  tenant: Tenant,
  usage: AiUsageCost,
  reference: string,
): AiChargeResult {
  const tokens = totalTokens(usage);
  const remaining = aiQuotaRemaining(tenant);

  if (remaining >= tokens) {
    return {
      source: "quota",
      entry: {
        tenantId: tenant.id,
        type: "AI_USAGE_DEBIT",
        amountIdr: 0,
        tokensDelta: -tokens,
        reference,
        note: `AI via kuota subscription (${usage.promptTokens}+${usage.completionTokens} token, biaya internal Rp${usage.costIdr})`,
      },
      tenantAfter: { ...tenant, aiQuotaTokensUsed: tenant.aiQuotaTokensUsed + tokens },
    };
  }

  if (tenant.walletBalanceIdr >= usage.costIdr && usage.costIdr > 0) {
    return {
      source: "wallet",
      entry: {
        tenantId: tenant.id,
        type: "AI_USAGE_DEBIT",
        amountIdr: -usage.costIdr,
        tokensDelta: -tokens,
        reference,
        note: `AI via wallet top-up (${tokens} token)`,
      },
      tenantAfter: { ...tenant, walletBalanceIdr: tenant.walletBalanceIdr - usage.costIdr },
    };
  }

  // Kuota tidak cukup DAN saldo tidak cukup -> jangan charge, jangan jawab pakai AI.
  return { source: "insufficient", entry: null, tenantAfter: tenant };
}
