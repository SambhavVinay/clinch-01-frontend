"use client";
import { useState, useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { PenLine } from "lucide-react";

export default function Write() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    if (!title.trim() || !desc.trim()) {
      setError("Title and content are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await api.post("/posts", { title, desc });
      router.push("/");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to publish. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background px-6 py-12 md:py-20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10 space-y-4 text-left">
          <Badge variant="secondary" className="px-3 py-1 text-sm font-medium">
            Create
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
            New Post<span className="text-primary">.</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Share your story with the community.
          </p>
        </header>

        <Card className="bg-card border-border">
          <form onSubmit={handleSubmit}>
            <CardHeader className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <PenLine className="w-5 h-5 text-primary" />
                Create a Post
              </CardTitle>
              <CardDescription>
                Write a title and tell your story below.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              {error && (
                <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="desc">Content</Label>
                <Textarea
                  id="desc"
                  placeholder="Tell your story..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="min-h-[200px] bg-background resize-y"
                />
              </div>
            </CardContent>
            <CardFooter className="border-t border-border pt-6">
              <Button
                type="submit"
                className="w-full md:w-auto"
                disabled={loading}
              >
                {loading ? "Publishing…" : "Publish Post"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </main>
  );
}
