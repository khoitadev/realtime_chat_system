import { NextRequest } from "next/server";
import { proxyAuth } from "../_helpers";

export async function POST(req: NextRequest) {
  const body = await req.json();
  return proxyAuth("register", body);
}
