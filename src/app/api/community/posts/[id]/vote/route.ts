/*import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

async function applyPostVote(
  tx: Prisma.TransactionClient,
  postId: string,
  anonymousId: string,
  action: "up" | "down",
) {
  const want = action === "up" ? 1 : -1;
  const existing = await tx.postVote.findUnique({
    where: { postId_anonymousId: { postId, anonymousId } },
  });

  if (!existing) {
    await tx.postVote.create({
      data: { postId, anonymousId, value: want },
    });
    if (want === 1) {
      await tx.communityPost.update({
        where: { id: postId },
        data: { upvotes: { increment: 1 } },
      });
    } else {
      await tx.communityPost.update({
        where: { id: postId },
        data: { downvotes: { increment: 1 } },
      });
    }
    return;
  }

  if (existing.value === want) {
    await tx.postVote.delete({ where: { id: existing.id } });
    if (want === 1) {
      await tx.communityPost.update({
        where: { id: postId },
        data: { upvotes: { decrement: 1 } },
      });
    } else {
      await tx.communityPost.update({
        where: { id: postId },
        data: { downvotes: { decrement: 1 } },
      });
    }
    return;
  }

  await tx.postVote.update({
    where: { id: existing.id },
    data: { value: want },
  });
  if (want === 1) {
    await tx.communityPost.update({
      where: { id: postId },
      data: { upvotes: { increment: 1 }, downvotes: { decrement: 1 } },
    });
  } else {
    await tx.communityPost.update({
      where: { id: postId },
      data: { upvotes: { decrement: 1 }, downvotes: { increment: 1 } },
    });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: postId } = await params;
  const body = await req.json();
  const anonymousId = String(body.anonymousId ?? "");
  const action = body.action as string;
  if (!anonymousId || (action !== "up" && action !== "down")) {
    return NextResponse.json(
      { error: "anonymousId and action (up|down) required" },
      { status: 400 },
    );
  }

  const post = await prisma.communityPost.findUnique({ where: { id: postId } });
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  await prisma.$transaction(async (tx) => {
    await applyPostVote(tx, postId, anonymousId, action);
  });

  const updated = await prisma.communityPost.findUniqueOrThrow({
    where: { id: postId },
    include: { replies: { orderBy: { createdAt: "asc" } } },
  });
  return NextResponse.json(updated);
}
