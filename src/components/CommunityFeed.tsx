"use client";

import { formatDistanceToNow } from "date-fns";
import { useCallback, useEffect, useState } from "react";
import {
  Users,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Shield,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { getAnonymousId } from "@/lib/anonymous-id";

interface Comment {
  id: string;
  author: string;
  authorEn: string;
  isExpert: boolean;
  content: string;
  contentEn: string;
  upvotes: number;
  downvotes: number;
  replies: Comment[];
  timestamp: string;
}

type ApiReply = {
  id: string;
  authorName: string;
  authorNameEn: string;
  isExpert: boolean;
  content: string;
  contentEn: string;
  upvotes: number;
  downvotes: number;
  createdAt: string;
};

type ApiPost = {
  id: string;
  authorName: string;
  authorNameEn: string;
  isExpert: boolean;
  content: string;
  contentEn: string;
  upvotes: number;
  downvotes: number;
  createdAt: string;
  replies: ApiReply[];
};

function mapReply(r: ApiReply): Comment {
  return {
    id: r.id,
    author: r.authorName,
    authorEn: r.authorNameEn,
    isExpert: r.isExpert,
    content: r.content,
    contentEn: r.contentEn,
    upvotes: r.upvotes,
    downvotes: r.downvotes,
    timestamp: formatDistanceToNow(new Date(r.createdAt), { addSuffix: true }),
    replies: [],
  };
}

function mapPost(p: ApiPost): Comment {
  return {
    id: p.id,
    author: p.authorName,
    authorEn: p.authorNameEn,
    isExpert: p.isExpert,
    content: p.content,
    contentEn: p.contentEn,
    upvotes: p.upvotes,
    downvotes: p.downvotes,
    timestamp: formatDistanceToNow(new Date(p.createdAt), { addSuffix: true }),
    replies: p.replies.map(mapReply),
  };
}

export function CommunityFeed() {
  const [sortBy, setSortBy] = useState<"top" | "newest">("top");
  const [threads, setThreads] = useState<Comment[]>([]);
  const [userVotes, setUserVotes] = useState<Record<string, "up" | "down" | null>>(
    {},
  );
  const [loadState, setLoadState] = useState<"loading" | "ok" | "error">(
    "loading",
  );

  const refreshPosts = useCallback(async () => {
    try {
      const res = await fetch(`/api/community/posts?sort=${sortBy}`);
      if (!res.ok) throw new Error("bad");
      const data: ApiPost[] = await res.json();
      setThreads(data.map(mapPost));
      setLoadState("ok");
    } catch {
      setLoadState("error");
    }
  }, [sortBy]);

  useEffect(() => {
    void refreshPosts();
  }, [refreshPosts]);

  const updateCommentVotes = (
    comment: Comment,
    targetId: string,
    voteType: "up" | "down",
    currentVote: "up" | "down" | null,
  ): Comment => {
    if (comment.id === targetId) {
      let newUpvotes = comment.upvotes;
      let newDownvotes = comment.downvotes;

      if (currentVote === "up") {
        newUpvotes -= 1;
        if (voteType === "down") newDownvotes += 1;
      } else if (currentVote === "down") {
        newDownvotes -= 1;
        if (voteType === "up") newUpvotes += 1;
      } else {
        if (voteType === "up") newUpvotes += 1;
        if (voteType === "down") newDownvotes += 1;
      }

      return { ...comment, upvotes: newUpvotes, downvotes: newDownvotes };
    }

    if (comment.replies.length > 0) {
      return {
        ...comment,
        replies: comment.replies.map((reply) =>
          updateCommentVotes(reply, targetId, voteType, currentVote),
        ),
      };
    }

    return comment;
  };

  const handleVote = async (
    commentId: string,
    voteType: "up" | "down",
    persistVote: boolean,
  ) => {
    const currentVote = userVotes[commentId];

    if (persistVote) {
      const anonymousId = getAnonymousId();
      if (!anonymousId) return;
      const res = await fetch(`/api/community/posts/${commentId}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ anonymousId, action: voteType }),
      });
      if (res.ok) {
        const updated: ApiPost = await res.json();
        setThreads((prev) =>
          prev.map((t) => (t.id === commentId ? mapPost(updated) : t)),
        );
        setUserVotes((prev) => {
          const next = { ...prev };
          delete next[commentId];
          return next;
        });
      }
      return;
    }

    setThreads((prevThreads) =>
      prevThreads.map((thread) =>
        updateCommentVotes(thread, commentId, voteType, currentVote ?? null),
      ),
    );

    if (currentVote === voteType) {
      setUserVotes({ ...userVotes, [commentId]: null });
    } else {
      setUserVotes({ ...userVotes, [commentId]: voteType });
    }
  };

  const sortedThreads =
    sortBy === "top"
      ? [...threads].sort(
          (a, b) =>
            b.upvotes - b.downvotes - (a.upvotes - a.downvotes),
        )
      : threads;

  const renderComment = (
    comment: Comment,
    isReply: boolean,
    persistVote: boolean,
  ) => {
    const voteScore = comment.upvotes - comment.downvotes;
    const userVote = userVotes[comment.id];

    return (
      <div key={comment.id} className={isReply ? "ml-8 mt-3" : ""}>
        <Card className={isReply ? "bg-gray-50" : ""}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#16a34a] rounded-full flex items-center justify-center text-white font-medium">
                  {comment.author[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{comment.author}</span>
                    {comment.isExpert && (
                      <Badge className="bg-[#78350f] text-white text-xs h-5">
                        <Shield className="w-3 h-3 mr-1" />
                        ကျွမ်းကျင်သူ
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{comment.authorEn}</p>
                  <p className="text-xs text-gray-400">{comment.timestamp}</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <div>
              <p className="text-sm mb-1">{comment.content}</p>
              <p className="text-sm text-gray-600">{comment.contentEn}</p>
            </div>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void handleVote(comment.id, "up", persistVote)}
                className={`h-9 px-2 ${userVote === "up" ? "text-[#16a34a] bg-green-50" : ""}`}
              >
                <ThumbsUp
                  className={`w-4 h-4 ${userVote === "up" ? "fill-current" : ""}`}
                />
              </Button>
              <span
                className={`text-sm font-medium min-w-[30px] text-center ${
                  voteScore > 0
                    ? "text-[#16a34a]"
                    : voteScore < 0
                      ? "text-red-500"
                      : "text-gray-500"
                }`}
              >
                {voteScore}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => void handleVote(comment.id, "down", persistVote)}
                className={`h-9 px-2 ${userVote === "down" ? "text-red-500 bg-red-50" : ""}`}
              >
                <ThumbsDown
                  className={`w-4 h-4 ${userVote === "down" ? "fill-current" : ""}`}
                />
              </Button>
              <Button variant="ghost" size="sm" className="ml-2 h-9">
                <MessageCircle className="w-4 h-4 mr-1" />
                <span className="text-xs">
                  {comment.replies.length > 0
                    ? `${comment.replies.length} ပြန်စာ`
                    : "ပြန်စာ"}
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {comment.replies.length > 0 && (
          <div className="mt-3 space-y-3">
            {comment.replies.map((reply) => renderComment(reply, true, false))}
          </div>
        )}
      </div>
    );
  };

  if (loadState === "loading") {
    return (
      <div className="min-h-screen bg-[#f0fdf4] flex items-center justify-center p-8">
        <p className="text-gray-600">ဖိုရမ် ဖတ်နေသည်…</p>
      </div>
    );
  }

  if (loadState === "error") {
    return (
      <div className="min-h-screen bg-[#f0fdf4] flex flex-col items-center justify-center p-8 gap-4">
        <p className="text-gray-800">ဒေတာမရနိုင်ပါ</p>
        <Button onClick={() => void refreshPosts()}>Retry</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0fdf4]">
      <header className="bg-[#16a34a] text-white p-4 shadow-md">
        <div className="flex items-center gap-2">
          <Users className="w-6 h-6" />
          <div>
            <h1 className="text-lg">လူမှုကွန်ရက် ဖိုရမ်</h1>
            <p className="text-sm opacity-90">Community Forum</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <Card>
          <CardContent className="p-3">
            <Tabs
              value={sortBy}
              onValueChange={(value) => setSortBy(value as "top" | "newest")}
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="top" className="h-11">
                  <div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>အများဆုံးမဲ</span>
                    </div>
                    <div className="text-xs opacity-70">Top Rated</div>
                  </div>
                </TabsTrigger>
                <TabsTrigger value="newest" className="h-11">
                  <div>
                    <div className="flex items-center gap-1">
                      <Filter className="w-4 h-4" />
                      <span>နောက်ဆုံး</span>
                    </div>
                    <div className="text-xs opacity-70">Newest</div>
                  </div>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {sortedThreads.map((thread) => renderComment(thread, false, true))}
        </div>

        <div className="fixed bottom-24 right-4">
          <Button
            size="lg"
            className="h-14 w-14 rounded-full bg-[#16a34a] hover:bg-[#15803d] shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
