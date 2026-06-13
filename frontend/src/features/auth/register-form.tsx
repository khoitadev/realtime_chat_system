"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthCard } from "@/components/auth/auth-card";
import { register } from "@/services/api/auth.api";
import { useAuthStore } from "@/stores/auth.store";

export function RegisterForm() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await register({
        email,
        password,
        ...(displayName.trim() ? { displayName: displayName.trim() } : {}),
      });
      if (data.user) setUser(data.user);
      router.push("/");
      router.refresh();
    } catch {
      setError("409 — email already exists");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Đăng ký" subtitle="POST /api/auth/register">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email" className="font-mono text-xs text-muted-foreground">
            email
          </Label>
          <Input
            id="email"
            type="email"
            className="font-mono bg-secondary/50"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="displayName" className="font-mono text-xs text-muted-foreground">
            display name (optional)
          </Label>
          <Input
            id="displayName"
            className="font-mono bg-secondary/50"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            maxLength={32}
            placeholder="Tên hiển thị trong chat"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="font-mono text-xs text-muted-foreground">
            password (min 8)
          </Label>
          <Input
            id="password"
            type="password"
            className="font-mono bg-secondary/50"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />
        </div>
        {error && (
          <p className="rounded border border-destructive/40 bg-destructive/10 px-2 py-1.5 font-mono text-xs text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full font-mono text-xs uppercase tracking-wide" disabled={loading}>
          {loading ? "creating account…" : "register →"}
        </Button>
        <p className="text-center font-mono text-xs text-muted-foreground">
          have account?{" "}
          <Link href="/login" className="text-primary hover:underline">
            login
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
