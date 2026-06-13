import { NextResponse } from "next/server";
import { GATEWAY_URL } from "@/constants/env";
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ userId: string }> },
) {
  const { userId } = await ctx.params;
  const res = await fetch(`${GATEWAY_URL}/api/presence/${userId}`);
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}
