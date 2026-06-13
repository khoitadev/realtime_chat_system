import { refreshTokens } from "../_helpers";

export async function POST() {
  return refreshTokens();
}
