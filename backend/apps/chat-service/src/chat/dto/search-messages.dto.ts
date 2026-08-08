import { BadRequestException } from '@nestjs/common';

export function parseSearchQuery(
  q?: string,
  limitRaw?: string,
): { q: string; limit: number } {
  const trimmed = q?.trim() ?? '';
  if (trimmed.length < 1) {
    throw new BadRequestException('Query parameter q is required');
  }
  if (trimmed.length > 200) {
    throw new BadRequestException('Query parameter q is too long');
  }
  let limit = 20;
  if (limitRaw !== undefined && limitRaw !== '') {
    limit = Number.parseInt(limitRaw, 10);
    if (!Number.isFinite(limit) || limit < 1 || limit > 50) {
      throw new BadRequestException('limit must be between 1 and 50');
    }
  }
  return { q: trimmed, limit };
}
