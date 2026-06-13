import { getRefreshToken } from "@/lib/auth-cookies";
import { proxyAuth } from "../_helpers";

export async function POST() {
  const refreshToken = await getRefreshToken();
  return proxyAuth("logout", { refreshToken });
}
