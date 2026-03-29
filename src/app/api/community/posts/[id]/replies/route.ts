/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: postId } = await params;
  const post = await prisma.communityPost.findUnique({ where: { id: postId } });
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }
  const body = await req.json();
  const { authorName, authorNameEn, content, contentEn, isExpert } = body;
  if (!authorName || !content) {
    return NextResponse.json(
      { error: "authorName and content required" },
      { status: 400 },
    );
  }
  const reply = await prisma.communityReply.create({
    data: {
      postId,
      authorName: String(authorName),
      authorNameEn: String(authorNameEn ?? authorName),
      content: String(content),
      contentEn: String(contentEn ?? content),
      isExpert: Boolean(isExpert),
    },
  });
  return NextResponse.json(reply, { status: 201 });
}
