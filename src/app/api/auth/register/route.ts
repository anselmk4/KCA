import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { COUNTRIES } from "@/lib/countries";
import {
  checkRateLimit,
  getClientIp,
  isDisposableEmail,
  verifyCaptchaToken,
} from "@/lib/security";

const ALLOWED_REGISTRATION_ROLES = ["STUDENT", "INSTRUCTOR"];

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`register:${ip}`, 10, 10 * 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Trop de tentatives d'inscription. Veuillez patienter quelques minutes." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const body = await req.json().catch(() => ({}));
    const {
      name,
      email,
      password,
      role,
      country,
      phone,
      gender,
      academyName,
      bio,
      thematic,
      studentLevel,
      interestCourse,
      referralCode,
      captchaToken,
      turnstileToken,
      emailRedirectTo,
    } = body;

    // 1. Strict server-signed CAPTCHA verification
    const captchaResult = await verifyCaptchaToken({
      token: captchaToken,
      turnstileToken,
      ip,
    });
    if (!captchaResult.ok) {
      return NextResponse.json(
        { error: captchaResult.error || "La vérification de sécurité a échoué." },
        { status: 400 }
      );
    }

    // 2. Strict validation of all mandatory identity fields
    const cleanName = String(name || "").trim();
    if (cleanName.length < 2) {
      return NextResponse.json(
        { error: "Le nom complet est obligatoire (minimum 2 caractères)." },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(normalizedEmail)) {
      return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
    }

    if (isDisposableEmail(normalizedEmail)) {
      return NextResponse.json(
        { error: "Les adresses email temporaires ou jetables ne sont pas autorisées." },
        { status: 400 }
      );
    }

    if (typeof password !== "string" || password.length < 8) {
      return NextResponse.json(
        { error: "Le mot de passe doit contenir au moins 8 caractères." },
        { status: 400 }
      );
    }

    const countryRaw = String(country || "").trim();
    if (!countryRaw) {
      return NextResponse.json({ error: "Le pays de résidence est obligatoire." }, { status: 400 });
    }

    const cleanPhone = String(phone || "").trim();
    if (!cleanPhone || cleanPhone.replace(/[^0-9]/g, "").length < 6) {
      return NextResponse.json(
        { error: "Le numéro de téléphone est obligatoire et doit être valide (minimum 6 chiffres)." },
        { status: 400 }
      );
    }

    const cleanGenderRaw = String(gender || "").trim().toLowerCase();
    let cleanGender: "male" | "female" | null = null;
    if (cleanGenderRaw === "female" || cleanGenderRaw === "femme" || cleanGenderRaw === "f") {
      cleanGender = "female";
    } else if (cleanGenderRaw === "male" || cleanGenderRaw === "homme" || cleanGenderRaw === "m") {
      cleanGender = "male";
    }
    if (!cleanGender) {
      return NextResponse.json({ error: "Le genre est obligatoire." }, { status: 400 });
    }

    // Security check: restrict registration role strictly to STUDENT or INSTRUCTOR
    const rawRole = String(role || "STUDENT").trim().toUpperCase();
    const finalRole: "STUDENT" | "INSTRUCTOR" = rawRole === "INSTRUCTOR" ? "INSTRUCTOR" : "STUDENT";

    const cleanAcademyName = String(academyName || "").trim();
    const cleanBio = String(bio || "").trim();
    if (finalRole === "INSTRUCTOR") {
      if (!cleanAcademyName) {
        return NextResponse.json(
          { error: "Le nom de l'académie est obligatoire pour les formateurs." },
          { status: 400 }
        );
      }
      if (!cleanBio) {
        return NextResponse.json(
          { error: "Une courte biographie est obligatoire pour les formateurs." },
          { status: 400 }
        );
      }
    }

    // Resolve country name & code
    const matchedCountry = COUNTRIES.find(
      (c) =>
        c.code.toLowerCase() === countryRaw.toLowerCase() ||
        c.name.toLowerCase() === countryRaw.toLowerCase()
    );
    const countryCode = matchedCountry ? matchedCountry.code : countryRaw;
    const countryName = matchedCountry ? matchedCountry.name : countryRaw;

    // 3. Reject duplicate email in profiles
    const { data: existingEmailProfile } = await (supabaseAdmin.from("profiles") as any)
      .select("id")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (existingEmailProfile?.id) {
      return NextResponse.json(
        { error: "Cet email est déjà utilisé. Essayez de vous connecter." },
        { status: 409 }
      );
    }

    // 4. Create Auth user via Supabase Auth server client (preserves email confirmation & cookies)
    const supabase = await createClient();
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: {
          full_name: cleanName,
          name: cleanName,
          role: finalRole,
          registration_role: finalRole,
          country: countryCode,
          nationality: countryName,
          phone_number: cleanPhone,
          phone: cleanPhone,
          gender: cleanGender,
          academy_name: finalRole === "INSTRUCTOR" ? cleanAcademyName : null,
          bio: finalRole === "INSTRUCTOR" ? cleanBio : null,
          thematic: finalRole === "INSTRUCTOR" ? (thematic || null) : null,
          student_level: finalRole === "STUDENT" ? (studentLevel || null) : null,
          interest_course: finalRole === "STUDENT" ? (interestCourse || null) : null,
        },
        ...(typeof emailRedirectTo === "string" && emailRedirectTo.startsWith("http")
          ? { emailRedirectTo }
          : {}),
      },
    });

    if (authError) {
      const msg = authError.message.toLowerCase();
      if (
        msg.includes("already registered") ||
        msg.includes("user already exists") ||
        msg.includes("duplicate")
      ) {
        return NextResponse.json(
          { error: "Cet email est déjà utilisé. Essayez de vous connecter." },
          { status: 409 }
        );
      }
      if (msg.includes("database error saving new user")) {
        return NextResponse.json(
          { error: "Erreur lors de la création. Cet email est peut-être déjà utilisé." },
          { status: 409 }
        );
      }
      if (msg.includes("password")) {
        return NextResponse.json(
          { error: "Mot de passe trop faible. Minimum 8 caractères." },
          { status: 400 }
        );
      }
      if (msg.includes("invalid email") || msg.includes("unable to validate email")) {
        return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
      }
      if (msg.includes("rate limit")) {
        return NextResponse.json(
          { error: "Trop de tentatives. Attendez quelques minutes et réessayez." },
          { status: 429 }
        );
      }
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    const sessionUser = authData.user;
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Erreur lors de l'inscription. Réessayez." },
        { status: 500 }
      );
    }

    // Supabase returns a fake user with empty identities array when email enumeration protection is on
    if (Array.isArray(sessionUser.identities) && sessionUser.identities.length === 0) {
      return NextResponse.json(
        { error: "Cet email est déjà utilisé. Essayez de vous connecter." },
        { status: 409 }
      );
    }

    const userId = sessionUser.id;

    // 5. Persist complete profile resiliently via supabaseAdmin
    const { data: existingProfile } = await (supabaseAdmin.from("profiles") as any)
      .select("id")
      .eq("id", userId)
      .maybeSingle();

    if (existingProfile) {
      await (supabaseAdmin.from("profiles") as any)
        .update({
          email: normalizedEmail,
          full_name: cleanName,
        })
        .eq("id", userId);
    } else {
      await (supabaseAdmin.from("profiles") as any).insert({
        id: userId,
        email: normalizedEmail,
        full_name: cleanName,
        status: "ACTIVE",
        plan: "FREE",
      });
    }

    try {
      const { error: phoneErr } = await (supabaseAdmin.from("profiles") as any)
        .update({ phone: cleanPhone })
        .eq("id", userId);
      if (phoneErr) {
        await (supabaseAdmin.from("profiles") as any)
          .update({ phone_number: cleanPhone })
          .eq("id", userId);
      }
    } catch (e) {
      console.warn("[register] Error saving phone:", e);
    }

    try {
      const { error: natErr } = await (supabaseAdmin.from("profiles") as any)
        .update({ nationality: countryName })
        .eq("id", userId);
      if (natErr) {
        await (supabaseAdmin.from("profiles") as any)
          .update({ country: countryName })
          .eq("id", userId);
      }
    } catch (e) {
      console.warn("[register] Error saving nationality:", e);
    }

    try {
      await (supabaseAdmin.from("profiles") as any)
        .update({ gender: cleanGender })
        .eq("id", userId);
    } catch {}

    try {
      if (finalRole === "INSTRUCTOR") {
        await (supabaseAdmin.from("profiles") as any)
          .update({
            academy_name: cleanAcademyName,
            bio: cleanBio || null,
            specialty: thematic || null,
          })
          .eq("id", userId);
      } else {
        const levelMap: Record<string, string> = {
          Débutant: "BEGINNER",
          Intermédiaire: "INTERMEDIATE",
          Avancé: "ADVANCED",
        };
        await (supabaseAdmin.from("profiles") as any)
          .update({
            level: levelMap[studentLevel] || "BEGINNER",
          })
          .eq("id", userId);
      }
    } catch {}

    // 6. Assign role in user_roles
    try {
      const { data: roleRow } = await supabaseAdmin
        .from("roles")
        .select("id")
        .eq("name", finalRole)
        .single();

      if (roleRow) {
        if (finalRole !== "STUDENT") {
          const { data: studentRoleRow } = await supabaseAdmin
            .from("roles")
            .select("id")
            .eq("name", "STUDENT")
            .single();

          if (studentRoleRow) {
            await supabaseAdmin
              .from("user_roles")
              .delete()
              .eq("user_id", userId)
              .eq("role_id", studentRoleRow.id);
          }
        }

        await supabaseAdmin
          .from("user_roles")
          .upsert(
            { user_id: userId, role_id: roleRow.id },
            { onConflict: "user_id,role_id", ignoreDuplicates: true }
          );
      }
    } catch (roleErr) {
      console.warn("[register] Role assignment warning:", roleErr);
    }

    // 7. Process affiliation referral code
    if (referralCode && typeof referralCode === "string") {
      try {
        const cleanReferralCode = referralCode.trim().toUpperCase();
        const { data: referrer, error: referrerErr } = await (supabaseAdmin
          .from("profiles" as any)
          .select("id, affiliate_points")
          .eq("referral_code", cleanReferralCode)
          .single() as any);

        if (!referrerErr && referrer && referrer.id !== userId) {
          const { data: existingAff } = await (supabaseAdmin
            .from("affiliations" as any)
            .select("id")
            .eq("referred_id", userId)
            .maybeSingle() as any);

          if (!existingAff) {
            const POINTS_PER_AFFILIATE = 10;
            const { error: insErr } = await (supabaseAdmin.from("affiliations" as any).insert({
              referrer_id: referrer.id,
              referred_id: userId,
              points_awarded: POINTS_PER_AFFILIATE,
            } as any) as any);

            if (!insErr) {
              const curPoints = referrer.affiliate_points || 0;
              await (supabaseAdmin
                .from("profiles" as any)
                .update({ affiliate_points: curPoints + POINTS_PER_AFFILIATE } as any)
                .eq("id", referrer.id) as any);
            }
          }
        }
      } catch (affErr) {
        console.warn("[register] Affiliation processing error:", affErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        user: {
          id: userId,
          email: normalizedEmail,
        },
        hasSession: Boolean(authData.session),
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("[register] Server error:", err);
    return NextResponse.json(
      { error: "Erreur serveur lors de l'inscription." },
      { status: 500 }
    );
  }
}
