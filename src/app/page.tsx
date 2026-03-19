"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { Calendar, User, ArrowRight, BookOpen } from "lucide-react";

// Shadcn UI Components (Assuming you have these installed)
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

interface Post {
  _id: string;
  title: string;
  desc: string;
  username: string;
  createdAt: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get<Post[]>("/posts");
        setPosts(res.data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-background px-6 py-12 md:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="mb-16 space-y-4 text-left">
          <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
            Community Blog
          </Badge>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
            The Feed<span className="text-primary">.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explore the latest insights, stories, and engineering ideas from our
            global community of creators.
          </p>
        </header>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            // Loading State (Skeletons)
            Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="flex flex-col h-[300px] bg-card">
                <CardHeader className="space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))
          ) : posts.length > 0 ? (
            // Data State
            posts.map((post) => (
              <Card
                key={post._id}
                className="group flex flex-col justify-between bg-card hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="font-normal text-xs">
                      Article
                    </Badge>
                  </div>
                  <CardTitle className="leading-snug group-hover:text-primary transition-colors">
                    <Link href={`/post/${post._id}`} className="line-clamp-2">
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                    {post.desc}
                  </p>
                </CardContent>

                <CardFooter className="flex flex-col items-start gap-4 border-t border-border pt-4 bg-muted/30">
                  <div className="flex items-center justify-between w-full text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span className="font-medium text-foreground/80">
                        {post.username}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full justify-between group/btn px-2 -ml-2"
                  >
                    <Link href={`/post/${post._id}`}>
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            // Empty State
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-border rounded-2xl bg-card">
              <div className="bg-muted p-4 rounded-full">
                <BookOpen className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <p className="text-xl font-semibold text-foreground">No stories yet</p>
                <p className="text-muted-foreground">
                  The feed is waiting for your first contribution.
                </p>
              </div>
              <Button asChild className="mt-4">
                <Link href="/write">Write your first post</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
