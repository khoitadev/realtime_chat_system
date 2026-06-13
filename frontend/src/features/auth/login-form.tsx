"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthCard } from "@/components/auth/auth-card";
import { login } from "@/services/api/auth.api";
import { useAuthStore } from "@/stores/auth.store";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setUser = useAuthStore((s) => s.setUser);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login({ email, password });
      if (data.user) setUser(data.user);
      const from = searchParams.get("from") || "/";
      router.push(from);
      router.refresh();
    } catch {
      setError("401 — invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Đăng nhập" subtitle="POST /api/auth/login → httpOnly cookies">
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
            placeholder="dev@local.test"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="font-mono text-xs text-muted-foreground">
            password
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
          {loading ? "authenticating…" : "login →"}
        </Button>
        <p className="text-center font-mono text-xs text-muted-foreground">
          no account?{" "}
          <Link href="/register" className="text-primary hover:underline">
            register
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
