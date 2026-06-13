import type { UserProfile } from "@/types/profile";

export function fallbackDisplayName(userId: string, email?: string): string {
  if (email) return email.split("@")[0];
  return userId.slice(0, 8);
}

export function resolveDisplayName(
  userId: string,
  profiles: Map<string, UserProfile> | Record<string, UserProfile | undefined>,
  email?: string,
): string {
  const profile = profiles instanceof Map ? profiles.get(userId) : profiles[userId];
  if (profile?.displayName) return profile.displayName;
  return fallbackDisplayName(userId, email);
}
