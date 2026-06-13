import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_COOKIE,
  AUTH_USER_COOKIE,
  REFRESH_TOKEN_COOKIE,
} from "@/constants/cookies";
import type { AuthTokensResponse, AuthUser } from "@/types/auth";

const isProd = process.env.NODE_ENV === "production";

export function getCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export async function setAuthCookies(tokens: AuthTokensResponse, user: AuthUser) {
  const jar = await cookies();
  jar.set(ACCESS_TOKEN_COOKIE, tokens.accessToken, getCookieOptions(15 * 60));
  jar.set(REFRESH_TOKEN_COOKIE, tokens.refreshToken, getCookieOptions(7 * 24 * 60 * 60));
  jar.set(AUTH_USER_COOKIE, JSON.stringify(user), {
    ...getCookieOptions(7 * 24 * 60 * 60),
    httpOnly: false,
  });
}

export async function clearAuthCookies() {
  const jar = await cookies();
  jar.delete(ACCESS_TOKEN_COOKIE);
  jar.delete(REFRESH_TOKEN_COOKIE);
  jar.delete(AUTH_USER_COOKIE);
}

export async function getAccessToken(): Promise<string | undefined> {
  const jar = await cookies();
  return jar.get(ACCESS_TOKEN_COOKIE)?.value;
}

export async function getRefreshToken(): Promise<string | undefined> {
  const jar = await cookies();
  return jar.get(REFRESH_TOKEN_COOKIE)?.value;
}
