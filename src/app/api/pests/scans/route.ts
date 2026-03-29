/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const take = Math.min(
    Number(req.nextUrl.searchParams.get("limit") ?? "20") || 20,
    50,
  );
  const scans = await prisma.pestScan.findMany({
    orderBy: { createdAt: "desc" },
    take,
  });
  return NextResponse.json(scans);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    imageUrl,
    pestName,
    pestNameMM,
    confidence,
    treatment,
  } = body;
  if (!pestName || !pestNameMM || typeof confidence !== "number") {
    return NextResponse.json(
      { error: "pestName, pestNameMM, confidence required" },
      { status: 400 },
    );
  }
  const scan = await prisma.pestScan.create({
    data: {
      imageUrl: imageUrl ? String(imageUrl) : null,
      pestName: String(pestName),
      pestNameMM: String(pestNameMM),
      confidence: Math.round(Number(confidence)),
      treatment: treatment ?? {},
    },
  });
  return NextResponse.json(scan, { status: 201 });
}
