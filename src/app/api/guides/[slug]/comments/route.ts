/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const guide = await prisma.paddyGuide.findUnique({ where: { slug } });
  if (!guide) {
    return NextResponse.json({ error: "Guide not found" }, { status: 404 });
  }
  const comments = await prisma.guideComment.findMany({
    where: { guideId: guide.id },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(comments);
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const guide = await prisma.paddyGuide.findUnique({ where: { slug } });
  if (!guide) {
    return NextResponse.json({ error: "Guide not found" }, { status: 404 });
  }
  const body = await req.json();
  const { authorName, authorNameEn, content, contentEn, verified } = body;
  if (!authorName || !content) {
    return NextResponse.json(
      { error: "authorName and content required" },
      { status: 400 },
    );
  }
  const comment = await prisma.guideComment.create({
    data: {
      guideId: guide.id,
      authorName: String(authorName),
      authorNameEn: String(authorNameEn ?? authorName),
      content: String(content),
      contentEn: String(contentEn ?? content),
      verified: Boolean(verified),
    },
  });
  return NextResponse.json(comment, { status: 201 });
}
