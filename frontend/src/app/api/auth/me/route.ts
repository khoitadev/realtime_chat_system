import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_USER_COOKIE } from "@/constants/cookies";
import { getAccessToken } from "@/lib/auth-cookies";
import { userFromAccessToken } from "@/lib/jwt";

export async function GET() {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = userFromAccessToken(token);
    return NextResponse.json({ user });
  } catch {
    const jar = await cookies();
    const raw = jar.get(AUTH_USER_COOKIE)?.value;
    if (raw) {
      return NextResponse.json({ user: JSON.parse(raw) });
    }
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}
