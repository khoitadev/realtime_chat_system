import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { GATEWAY_URL } from "@/constants/env";
import { AUTH_USER_COOKIE } from "@/constants/cookies";
import { getAccessToken, getCookieOptions } from "@/lib/auth-cookies";
import type { AuthUser } from "@/types/auth";
import type { UserProfile } from "@/types/profile";

async function forward(method: "GET" | "PATCH", body?: string) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const init: RequestInit = {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body,
  };

  const res = await fetch(`${GATEWAY_URL}/api/users/me`, init);
  const data = (await res.json().catch(() => ({}))) as UserProfile & { message?: string };

  if (method === "PATCH" && res.ok && data.id) {
    const jar = await cookies();
    const raw = jar.get(AUTH_USER_COOKIE)?.value;
    let user: AuthUser | null = null;
    if (raw) {
      try {
        user = JSON.parse(raw) as AuthUser;
      } catch {
        user = null;
      }
    }
    const nextUser: AuthUser = {
      userId: data.id,
      email: data.email,
      displayName: data.displayName,
    };
    if (user?.userId === data.id) {
      jar.set(AUTH_USER_COOKIE, JSON.stringify(nextUser), {
        ...getCookieOptions(7 * 24 * 60 * 60),
        httpOnly: false,
      });
    }
  }

  return NextResponse.json(data, { status: res.status });
}

export async function GET() {
  return forward("GET");
}

export async function PATCH(req: NextRequest) {
  const body = await req.text();
  return forward("PATCH", body);
}
