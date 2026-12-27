import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  issueCaptchaChallenge,
  verifyCaptchaToken,
} from "@/lib/security";

/**
 * GET /api/auth/security-check
 * Issues a server-signed puzzle challenge (targetX, issuedAt, nonce, signature)
 */
export async function GET() {
  return NextResponse.json(issueCaptchaChallenge(), { status: 200 });
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`sec:${ip}`, 20, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Trop de tentatives. Veuillez patienter 1 minute avant de réessayer." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { token, turnstileToken } = body;

    const result = await verifyCaptchaToken({ token, turnstileToken, ip });
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Vérification de sécurité invalide." },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: any) {
    console.error("[Security Check] Server error:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de la vérification de sécurité." },
      { status: 500 }
    );
  }
}
