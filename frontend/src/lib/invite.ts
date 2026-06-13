const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidRoomId(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

/** Path invite: /join/{roomId} */
export function getRoomInvitePath(roomId: string): string {
  return `/join/${roomId.trim()}`;
}

export function getRoomInviteUrl(roomId: string): string {
  if (globalThis.window === undefined) {
    return getRoomInvitePath(roomId);
  }
  return `${globalThis.window.location.origin}${getRoomInvitePath(roomId)}`;
}

/** Parse room id từ link mời hoặc raw UUID. */
export function parseRoomIdFromInviteInput(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (isValidRoomId(trimmed)) return trimmed;

  try {
    const url = trimmed.startsWith("http") ? new URL(trimmed) : new URL(trimmed, "http://local");
    const joinMatch = /\/join\/([^/]+)/.exec(url.pathname);
    if (joinMatch && isValidRoomId(joinMatch[1])) return joinMatch[1];

    const roomMatch = /\/rooms\/([^/]+)/.exec(url.pathname);
    if (roomMatch && isValidRoomId(roomMatch[1])) return roomMatch[1];
  } catch {
    /* not a URL */
  }

  return null;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
