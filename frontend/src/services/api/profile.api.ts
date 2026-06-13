import { apiClient } from "@/lib/api-client";
import type { UserLookupResponse, UserProfile } from "@/types/profile";

export async function getMyProfile() {
  const res = await apiClient.get<UserProfile>("/api/users/me");
  return res.data;
}

export async function updateMyProfile(displayName: string) {
  const res = await apiClient.patch<UserProfile>("/api/users/me", { displayName });
  return res.data;
}

export async function lookupUsers(ids: string[]) {
  const res = await apiClient.post<UserLookupResponse>("/api/users/lookup", { ids });
  return res.data.users;
}
