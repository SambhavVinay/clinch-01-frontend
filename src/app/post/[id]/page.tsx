"use client";
import { useEffect, useState, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { AuthContext } from "@/context/AuthContext";
import { api } from "@/lib/api";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { User, Pencil, Trash2, ArrowLeft } from "lucide-react";

interface Post {
  _id: string;
  title: string;
  desc: string;
  username: string;
}

export default function SinglePost() {
  const [post, setPost] = useState<Post | null>(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [updateMode, setUpdateMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const { user } = useContext(AuthContext);
  const path = usePathname();
  const id = path.split("/")[2];
  const router = useRouter();

  useEffect(() => {
    const getPost = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await api.get<Post>(`/posts/${id}`);
        setPost(res.data);
        setTitle(res.data.title);
        setDesc(res.data.desc);
      } catch (err: unknown) {
        const status = (err as { response?: { status?: number } })?.response?.status;
        setPost(null);
        if (status === 404) setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    getPost();
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.delete(`/posts/${id}`);
      router.push("/");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      alert(msg || "Failed to delete post.");
    }
  };

  const handleUpdate = async () => {
    try {
      const res = await api.put<Post>(`/posts/${id}`, { title, desc });
      setUpdateMode(false);
      setPost(res.data);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      alert(msg || "Failed to update post.");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background px-6 py-12 md:py-20">
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-10 w-48" />
          <Card className="bg-card border-border">
            <CardHeader className="space-y-2">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/3" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/5" />
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  if (notFound || !post) {
    return (
      <main className="min-h-screen bg-background px-6 py-12 md:py-20 flex items-center justify-center">
        <Card className="bg-card border-border max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-xl text-center">Post not found</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-muted-foreground text-sm">
              This post may have been removed or the link is invalid.
            </p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button asChild>
              <Link href="/">Back to feed</Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-6 py-12 md:py-20">
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" />
            Back to feed
          </Link>
        </Button>

        <Card className="bg-card border-border">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <Badge variant="secondary" className="w-fit">
                Article
              </Badge>
              {post.username === user?.username && !updateMode && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setUpdateMode(true)}
                    className="gap-1.5"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleDelete}
                    className="gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </Button>
                </div>
              )}
            </div>

            {updateMode ? (
              <Input
                value={title}
                className="text-2xl font-bold h-12 bg-background border-border"
                onChange={(e) => setTitle(e.target.value)}
              />
            ) : (
              <CardTitle className="text-3xl md:text-4xl font-bold text-foreground">
                {post.title}
              </CardTitle>
            )}

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                <span className="font-medium text-foreground/90">{post.username}</span>
              </span>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            {updateMode ? (
              <Textarea
                value={desc}
                className="min-h-[240px] bg-background border-border text-foreground"
                onChange={(e) => setDesc(e.target.value)}
              />
            ) : (
              <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">
                {post.desc}
              </p>
            )}
          </CardContent>

          {updateMode && (
            <CardFooter className="border-t border-border pt-6 flex gap-2">
              <Button onClick={handleUpdate}>Update Post</Button>
              <Button variant="outline" onClick={() => setUpdateMode(false)}>
                Cancel
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </main>
  );
}
