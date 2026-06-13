import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { CHAT_API_URL, GATEWAY_URL } from "@/constants/env";
import {
  ACCESS_TOKEN_COOKIE,
  AUTH_USER_COOKIE,
  REFRESH_TOKEN_COOKIE,
} from "@/constants/cookies";
import { getAccessToken, getCookieOptions } from "@/lib/auth-cookies";
import { userFromAccessToken } from "@/lib/jwt";
import type { AuthTokensResponse } from "@/types/auth";

async function getBearerToken(): Promise<string | null> {
  const token = await getAccessToken();
  if (token) return token;

  const jar = await cookies();
  const refreshToken = jar.get(REFRESH_TOKEN_COOKIE)?.value;
  if (!refreshToken) return null;

  const res = await fetch(`${GATEWAY_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) return null;
  const tokens = (await res.json()) as AuthTokensResponse;
  jar.set(ACCESS_TOKEN_COOKIE, tokens.accessToken, getCookieOptions(15 * 60));
  jar.set(REFRESH_TOKEN_COOKIE, tokens.refreshToken, getCookieOptions(7 * 24 * 60 * 60));
  const user = userFromAccessToken(tokens.accessToken);
  jar.set(AUTH_USER_COOKIE, JSON.stringify(user), {
    ...getCookieOptions(7 * 24 * 60 * 60),
    httpOnly: false,
  });
  return tokens.accessToken;
}

async function proxyChat(req: NextRequest, pathSegments: string[]) {
  const token = await getBearerToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const path = pathSegments.join("/");
  const url = new URL(`${CHAT_API_URL}/${path}`);
  req.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.set(key, value);
  });

  const headers: HeadersInit = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const init: RequestInit = {
    method: req.method,
    headers,
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = await req.text();
  }

  const res = await fetch(url.toString(), init);
  const data = await res.text();
  return new NextResponse(data, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("Content-Type") ?? "application/json" },
  });
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  return proxyChat(req, path);
}

export async function POST(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  return proxyChat(req, path);
}

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  return proxyChat(req, path);
}
