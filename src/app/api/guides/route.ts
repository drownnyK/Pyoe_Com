/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const guides = await prisma.paddyGuide.findMany({
    orderBy: { title: "asc" },
  });
  return NextResponse.json(guides);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      slug,
      title,
      titleEn,
      advice,
      adviceEn,
      paddyType,
      verified,
    } = body;
    if (!slug || !title || !advice || !paddyType) {
      return NextResponse.json(
        { error: "slug, title, advice, paddyType required" },
        { status: 400 },
      );
    }
    const guide = await prisma.paddyGuide.create({
      data: {
        slug: String(slug),
        title: String(title),
        titleEn: String(titleEn ?? title),
        advice: String(advice),
        adviceEn: String(adviceEn ?? advice),
        paddyType: String(paddyType),
        verified: Boolean(verified),
      },
    });
    return NextResponse.json(guide, { status: 201 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "create failed";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
