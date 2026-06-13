import { NextRequest, NextResponse } from "next/server";
import { GATEWAY_URL } from "@/constants/env";
import { getAccessToken } from "@/lib/auth-cookies";

export async function POST(req: NextRequest) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.text();
  const res = await fetch(`${GATEWAY_URL}/api/users/lookup`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body,
  });

  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
