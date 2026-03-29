/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

/** Upsert a profile when Supabase Auth signs in (use auth user id as `id`). */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, email, displayName, displayNameEn, isExpert } = body;
    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "id (uuid) required" }, { status: 400 });
    }
    const profile = await prisma.profile.upsert({
      where: { id },
      create: {
        id,
        email: email ? String(email) : null,
        displayName: displayName ? String(displayName) : null,
        displayNameEn: displayNameEn ? String(displayNameEn) : null,
        isExpert: Boolean(isExpert),
      },
      update: {
        email: email != null ? String(email) : undefined,
        displayName: displayName != null ? String(displayName) : undefined,
        displayNameEn: displayNameEn != null ? String(displayNameEn) : undefined,
        isExpert: isExpert != null ? Boolean(isExpert) : undefined,
      },
    });
    return NextResponse.json(profile);
  } catch (e) {
    const msg = e instanceof Error ? e.message : "sync failed";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
