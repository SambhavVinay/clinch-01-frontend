"use client";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider, AuthContext } from "@/context/AuthContext";
import "./globals.css";
import Link from "next/link";
import { useContext } from "react";
import { Button } from "@/components/ui/button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// We create a separate Navbar component so it can use the "useContext" hook
function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    window.location.replace("/");
  };

  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-6 py-4 bg-card border-b border-border shadow-sm">
      <Link
        href="/"
        className="font-bold text-xl text-primary hover:text-primary/90 transition-colors"
      >
        MyBlog
      </Link>
      <div className="flex gap-4 items-center">
        <Link
          href="/"
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Home
        </Link>
        <Link
          href="/write"
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Write
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground italic">
              hi, {user.username}
            </span>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        ) : (
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/register">Sign up</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/login">Login</Link>
            </Button>
          </>
        )}
      </div>
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
