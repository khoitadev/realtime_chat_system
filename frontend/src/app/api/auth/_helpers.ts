import { NextResponse } from "next/server";
import { GATEWAY_URL } from "@/constants/env";
import { clearAuthCookies, getRefreshToken, setAuthCookies } from "@/lib/auth-cookies";
import { userFromAccessToken } from "@/lib/jwt";
import type { AuthTokensResponse } from "@/types/auth";

export async function proxyAuth(
  path: string,
  body?: unknown,
): Promise<NextResponse> {
  const res = await fetch(`${GATEWAY_URL}/api/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  if (path === "logout") {
    const refreshToken = (body as { refreshToken?: string })?.refreshToken;
    if (refreshToken) {
      await fetch(`${GATEWAY_URL}/api/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      }).catch(() => undefined);
    }
    await clearAuthCookies();
    return NextResponse.json({ success: true });
  }

  const tokens = data as AuthTokensResponse;
  const user = userFromAccessToken(tokens.accessToken);
  await setAuthCookies(tokens, user);

  return NextResponse.json({ ...tokens, user });
}

export async function refreshTokens(): Promise<NextResponse> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) {
    await clearAuthCookies();
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const res = await fetch(`${GATEWAY_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    await clearAuthCookies();
    return NextResponse.json(data, { status: res.status });
  }

  const tokens = data as AuthTokensResponse;
  const user = userFromAccessToken(tokens.accessToken);
  await setAuthCookies(tokens, user);
  return NextResponse.json({ ...tokens, user });
}
