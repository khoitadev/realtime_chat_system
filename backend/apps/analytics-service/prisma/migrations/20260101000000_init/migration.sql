-- CreateTable
CREATE TABLE "message_stats" (
    "id" TEXT NOT NULL,
    "room_id" TEXT NOT NULL,
    "message_id" TEXT NOT NULL,
    "sender_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "message_stats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "read_stats" (
    "id" TEXT NOT NULL,
    "message_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "read_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "read_stats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "room_daily_stats" (
    "id" TEXT NOT NULL,
    "room_id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "message_count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "room_daily_stats_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "message_stats_message_id_key" ON "message_stats"("message_id");

-- CreateIndex
CREATE INDEX "message_stats_room_id_idx" ON "message_stats"("room_id");

-- CreateIndex
CREATE UNIQUE INDEX "read_stats_message_id_user_id_key" ON "read_stats"("message_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "room_daily_stats_room_id_date_key" ON "room_daily_stats"("room_id", "date");
