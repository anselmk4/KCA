import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const PAID_STATUSES = new Set(["PAID", "COMPLETED", "SUCCESS", "SUCCESSFUL"]);

function convertToUsd(amount: number, currency?: string | null): number {
  const cur = (currency || "USD").toUpperCase();
  if (cur === "USD" || cur === "EUR" || cur === "USDC" || cur === "USDT") return amount;
  if (cur === "CDF") return amount / 2800;
  if (cur === "XOF" || cur === "XAF") return amount / 600;
  if (cur === "RWF") return amount / 1300;
  if (cur === "UGX") return amount / 3700;
  if (cur === "KES") return amount / 130;
  return amount;
}

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();

    // Query all payouts (both instructor-requested and admin-issued payouts)
    const { data, error } = await (supabase as any)
      .from("payouts")
      .select("id, instructor_id, amount, currency, status, payment_method, notes, processed_by, created_at");

    if (error) {
      console.warn("[API /api/public/payout-stats] Query warning:", error.message);
      return NextResponse.json({
        success: true,
        totalPaidUSD: 0,
        breakdown: { mobileMoneyPct: 0, adminPct: 0, paypalPct: 0 },
      });
    }

    const rows = Array.isArray(data) ? data : [];
    let totalPaidUSD = 0;
    let mobileMoneyUSD = 0;
    let adminUSD = 0;
    let paypalUSD = 0;

    for (const row of rows) {
      const status = String(row.status || "").toUpperCase();
      if (!PAID_STATUSES.has(status)) continue;

      const amt = Number(row.amount) || 0;
      if (amt <= 0) continue;

      const usd = convertToUsd(amt, row.currency);
      totalPaidUSD += usd;

      const pm = String(row.payment_method || "").toLowerCase();
      const notes = String(row.notes || "").toLowerCase();

      if (pm.includes("paypal") || notes.includes("paypal")) {
        paypalUSD += usd;
      } else if (
        notes.includes("direct") ||
        notes.includes("admin") ||
        pm.includes("admin") ||
        pm.includes("manual") ||
        Boolean(row.processed_by && !pm.includes("momo") && !pm.includes("mobile") && !pm.includes("pawapay"))
      ) {
        adminUSD += usd;
      } else {
        mobileMoneyUSD += usd;
      }
    }

    const mobileMoneyPct = totalPaidUSD > 0 ? Math.round((mobileMoneyUSD / totalPaidUSD) * 100) : 0;
    const paypalPct = totalPaidUSD > 0 ? Math.round((paypalUSD / totalPaidUSD) * 100) : 0;
    const adminPct = totalPaidUSD > 0 ? Math.max(0, 100 - mobileMoneyPct - paypalPct) : 0;

    return NextResponse.json({
      success: true,
      totalPaidUSD: Math.round(totalPaidUSD * 100) / 100,
      breakdown: {
        mobileMoneyPct,
        adminPct,
        paypalPct,
      },
    });
  } catch (err: any) {
    console.error("[API /api/public/payout-stats] Error:", err?.message || err);
    return NextResponse.json({
      success: true,
      totalPaidUSD: 0,
      breakdown: { mobileMoneyPct: 0, adminPct: 0, paypalPct: 0 },
    });
  }
}
