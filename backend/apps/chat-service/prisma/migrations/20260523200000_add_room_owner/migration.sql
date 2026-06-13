-- AlterTable
ALTER TABLE "rooms" ADD COLUMN "owner_id" TEXT;

-- Backfill: earliest member becomes owner
UPDATE "rooms" r
SET "owner_id" = sub."user_id"
FROM (
  SELECT DISTINCT ON (rm."room_id") rm."room_id", rm."user_id"
  FROM "room_members" rm
  ORDER BY rm."room_id", rm."joined_at" ASC
) sub
WHERE r."id" = sub."room_id";

-- Rooms with no members (edge case): keep nullable; new rooms always set owner_id
ALTER TABLE "rooms" ALTER COLUMN "owner_id" DROP NOT NULL;
