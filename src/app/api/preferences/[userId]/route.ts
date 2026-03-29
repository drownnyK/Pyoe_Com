/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  const pref = await prisma.notificationPreference.findUnique({
    where: { userId },
  });
  if (!pref) {
    return NextResponse.json({
      userId,
      weatherAlerts: true,
      instructionUpdates: true,
      climateAlerts: true,
      communityMentions: false,
    });
  }
  return NextResponse.json(pref);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  const { userId } = await params;
  const body = await req.json();
  const profile = await prisma.profile.findUnique({ where: { id: userId } });
  if (!profile) {
    return NextResponse.json(
      { error: "Profile not found — POST /api/profiles first" },
      { status: 404 },
    );
  }
  const data: Record<string, boolean> = {};
  if (typeof body.weatherAlerts === "boolean")
    data.weatherAlerts = body.weatherAlerts;
  if (typeof body.instructionUpdates === "boolean")
    data.instructionUpdates = body.instructionUpdates;
  if (typeof body.climateAlerts === "boolean")
    data.climateAlerts = body.climateAlerts;
  if (typeof body.communityMentions === "boolean")
    data.communityMentions = body.communityMentions;

  const existing = await prisma.notificationPreference.findUnique({
    where: { userId },
  });
  if (!existing) {
    const created = await prisma.notificationPreference.create({
      data: {
        userId,
        weatherAlerts: body.weatherAlerts ?? true,
        instructionUpdates: body.instructionUpdates ?? true,
        climateAlerts: body.climateAlerts ?? true,
        communityMentions: body.communityMentions ?? false,
      },
    });
    return NextResponse.json(created);
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json(existing);
  }
  const updated = await prisma.notificationPreference.update({
    where: { userId },
    data,
  });
  return NextResponse.json(updated);
}
