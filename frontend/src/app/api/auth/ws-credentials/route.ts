import { NextResponse } from "next/server";
import { getAccessToken } from "@/lib/auth-cookies";

export async function GET() {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ token });
}
