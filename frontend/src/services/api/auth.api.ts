import { apiClient } from "@/lib/api-client";
import type { AuthTokensResponse, LoginDto, RegisterDto } from "@/types/auth";
import type { AuthUser } from "@/types/auth";

export async function register(data: RegisterDto) {
  const res = await apiClient.post<AuthTokensResponse & { user?: AuthUser }>("/api/auth/register", data);
  return res.data;
}

export async function login(data: LoginDto) {
  const res = await apiClient.post<AuthTokensResponse & { user?: AuthUser }>("/api/auth/login", data);
  return res.data;
}

export async function logout() {
  await apiClient.post("/api/auth/logout");
}

export async function refreshSession() {
  const res = await apiClient.post<AuthTokensResponse>("/api/auth/refresh");
  return res.data;
}

export async function getWsCredentials() {
  const res = await apiClient.get<{ token: string }>("/api/auth/ws-credentials");
  return res.data;
}

export async function getMe() {
  const res = await apiClient.get<{ user: AuthUser }>("/api/auth/me");
  return res.data.user;
}
