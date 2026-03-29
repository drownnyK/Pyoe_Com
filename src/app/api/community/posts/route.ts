/*import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const sort = req.nextUrl.searchParams.get("sort") ?? "top";
  const posts = await prisma.communityPost.findMany({
    include: {
      replies: { orderBy: { createdAt: "asc" } },
    },
    orderBy:
      sort === "newest" ? { createdAt: "desc" } : { createdAt: "asc" },
  });

  const sorted =
    sort === "top"
      ? [...posts].sort(
          (a, b) =>
            b.upvotes -
            b.downvotes -
            (a.upvotes - a.downvotes),
        )
      : posts;

  return NextResponse.json(sorted);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { authorName, authorNameEn, content, contentEn, isExpert } = body;
  if (!authorName || !content) {
    return NextResponse.json(
      { error: "authorName and content required" },
      { status: 400 },
    );
  }
  const post = await prisma.communityPost.create({
    data: {
      authorName: String(authorName),
      authorNameEn: String(authorNameEn ?? authorName),
      content: String(content),
      contentEn: String(contentEn ?? content),
      isExpert: Boolean(isExpert),
    },
  });
  return NextResponse.json(post, { status: 201 });
}
