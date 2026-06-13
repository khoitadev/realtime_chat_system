import { decodeJwt } from "jose";
import type { AuthUser, JwtPayload } from "@/types/auth";

export function userFromAccessToken(accessToken: string): AuthUser {
  const payload = decodeJwt(accessToken) as JwtPayload;
  return { userId: payload.sub, email: payload.email };
}
