import crypto from "crypto";
import type { NextRequest } from "next/server";

export const DISPOSABLE_EMAIL_DOMAINS = new Set<string>([
  "mailto.plus",
  "guerrillamailblock.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "guerrillamail.net",
  "guerrillamail.biz",
  "guerrillamail.de",
  "sharklasers.com",
  "grr.la",
  "pokemail.net",
  "spam4.me",
  "ooynib.com",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "10minutemail.net",
  "mailinator.com",
  "trashmail.com",
  "throwawaymail.com",
  "fakeinbox.com",
  "getnada.com",
  "maildrop.cc",
  "dispostable.com",
  "mohmal.com",
  "emailondeck.com",
  "mintemail.com",
  "tempr.email",
  "burnermail.io",
  "inboxkitten.com",
  "tempail.com",
  "mailnesia.com",
  "getairmail.com",
  "harakirimail.com",
]);

export function isDisposableEmail(email: string): boolean {
  if (!email || typeof email !== "string") return false;
  const trimmed = email.trim().toLowerCase();
  const atIndex = trimmed.lastIndexOf("@");
  if (atIndex === -1 || atIndex === trimmed.length - 1) return false;

  const domain = trimmed.slice(atIndex + 1).trim();
  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) return true;

  for (const blocked of DISPOSABLE_EMAIL_DOMAINS) {
    if (domain.endsWith(`.${blocked}`)) {
      return true;
    }
  }
  return false;
}

export function getClientIp(req: NextRequest): string {
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "client";
}

interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();
const usedNonces = new Map<string, number>();

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  if (rateLimitStore.size > 500) {
    for (const [k, val] of rateLimitStore.entries()) {
      if (now > val.resetTime) rateLimitStore.delete(k);
    }
  }

  const record = rateLimitStore.get(key);
  if (!record || now > record.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  record.count++;
  if (record.count > limit) {
    const retryAfterSec = Math.max(1, Math.ceil((record.resetTime - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  return { allowed: true, retryAfterSec: 0 };
}

const CHALLENGE_SECRET =
  process.env.CAPTCHA_SECRET_KEY ||
  process.env.NEXTAUTH_SECRET ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "ansella_captcha_hmac_secret_2026";

const MAX_CHALLENGE_AGE_MS = 10 * 60 * 1000; // 10 minutes

function signChallenge(targetX: number, issuedAt: number, nonce: string): string {
  return crypto
    .createHmac("sha256", CHALLENGE_SECRET)
    .update(`${targetX}:${issuedAt}:${nonce}`)
    .digest("hex");
}

export function issueCaptchaChallenge(): { targetX: number; challenge: string } {
  const targetX = Math.floor(Math.random() * 50) + 30; // 30 to 79
  const issuedAt = Date.now();
  const nonce = crypto.randomBytes(12).toString("hex");
  const sig = signChallenge(targetX, issuedAt, nonce);

  const challenge = Buffer.from(
    JSON.stringify({ targetX, issuedAt, nonce, sig })
  ).toString("base64");

  return { targetX, challenge };
}

export async function verifyCaptchaToken(params: {
  token?: unknown;
  turnstileToken?: unknown;
  ip: string;
}): Promise<{ ok: boolean; error?: string }> {
  const { token, turnstileToken, ip } = params;
  const now = Date.now();

  if (usedNonces.size > 1000) {
    for (const [nonce, exp] of usedNonces.entries()) {
      if (now > exp) usedNonces.delete(nonce);
    }
  }

  // Optional Cloudflare Turnstile verification if TURNSTILE_SECRET_KEY is configured
  if (process.env.TURNSTILE_SECRET_KEY && turnstileToken) {
    try {
      const formData = new URLSearchParams();
      formData.append("secret", process.env.TURNSTILE_SECRET_KEY);
      formData.append("response", String(turnstileToken));
      formData.append("remoteip", ip);

      const cfRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: formData,
      });
      const cfData = await cfRes.json();
      if (!cfData.success) {
        return { ok: false, error: "Échec de la vérification Cloudflare Turnstile." };
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Impossible de vérifier Cloudflare Turnstile." };
    }
  }

  if (!token || typeof token !== "string") {
    return {
      ok: false,
      error: "Veuillez valider le test de sécurité (CAPTCHA) en glissant le puzzle.",
    };
  }

  try {
    const decodedStr = Buffer.from(token, "base64").toString("utf-8");
    const payload = JSON.parse(decodedStr);

    if (!payload || payload.v !== "ansella_sec_pass" || typeof payload.p !== "number") {
      return { ok: false, error: "Vérification de sécurité invalide. Veuillez refaire le test." };
    }

    // Strictly require server-signed challenge (no unsigned fallback allowed)
    if (!payload.c || typeof payload.c !== "string") {
      return {
        ok: false,
        error: "Challenge de sécurité manquant ou non signé. Veuillez recharger le puzzle.",
      };
    }

    const challengeData = JSON.parse(Buffer.from(payload.c, "base64").toString("utf-8"));
    const { targetX, issuedAt, nonce, sig } = challengeData;

    if (
      typeof targetX !== "number" ||
      typeof issuedAt !== "number" ||
      typeof nonce !== "string" ||
      typeof sig !== "string"
    ) {
      return { ok: false, error: "Challenge de sécurité malformé. Veuillez recharger le puzzle." };
    }

    if (usedNonces.has(nonce)) {
      return {
        ok: false,
        error: "Ce test de sécurité a déjà été utilisé. Veuillez recharger le puzzle.",
      };
    }

    const expectedSig = signChallenge(targetX, issuedAt, nonce);
    const sigBuf = Buffer.from(sig, "hex");
    const expectedBuf = Buffer.from(expectedSig, "hex");
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return { ok: false, error: "Signature de sécurité invalide. Veuillez recharger le puzzle." };
    }

    if (now - issuedAt > MAX_CHALLENGE_AGE_MS || issuedAt - now > 60_000) {
      return {
        ok: false,
        error: "Le test de sécurité a expiré. Veuillez recharger le puzzle.",
      };
    }

    const sliderVal = typeof payload.s === "number" ? payload.s : payload.p;
    if (Math.abs(sliderVal - targetX) > 4.5) {
      return { ok: false, error: "Position du puzzle incorrecte. Veuillez réessayer." };
    }

    usedNonces.set(nonce, now + MAX_CHALLENGE_AGE_MS);
    return { ok: true };
  } catch (err) {
    console.error("[Security] Token verification failed:", err);
    return { ok: false, error: "Vérification de sécurité invalide. Veuillez refaire le test." };
  }
}
