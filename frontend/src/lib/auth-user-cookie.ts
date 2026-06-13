import type { AuthUser } from "@/types/auth";
import { AUTH_USER_COOKIE } from "@/constants/cookies";

const MAX_AGE = 7 * 24 * 60 * 60;

export function writeAuthUserCookie(user: AuthUser) {
  if (typeof document === "undefined") return;
  const value = encodeURIComponent(JSON.stringify(user));
  const secure = globalThis.window?.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${AUTH_USER_COOKIE}=${value}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
}
