-- AlterTable
ALTER TABLE "CtfChallenge" ADD COLUMN     "secret" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "CtfBonus" (
    "id" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "category" TEXT,
    "percent" INTEGER NOT NULL,
    "startsAt" TIMESTAMPTZ(3) NOT NULL,
    "endsAt" TIMESTAMPTZ(3) NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CtfBonus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CtfFocus" (
    "entrantId" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,
    "challengeId" TEXT NOT NULL,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "CtfFocus_pkey" PRIMARY KEY ("entrantId","playerId")
);

-- CreateTable
CREATE TABLE "CtfWriteup" (
    "id" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "challengeId" TEXT NOT NULL,
    "entrantId" TEXT NOT NULL,
    "playerId" TEXT,
    "body" TEXT NOT NULL,
    "approved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "CtfWriteup_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CtfBonus_eventId_startsAt_idx" ON "CtfBonus"("eventId", "startsAt");

-- CreateIndex
CREATE INDEX "CtfFocus_entrantId_updatedAt_idx" ON "CtfFocus"("entrantId", "updatedAt");

-- CreateIndex
CREATE INDEX "CtfWriteup_eventId_approved_idx" ON "CtfWriteup"("eventId", "approved");

-- CreateIndex
CREATE UNIQUE INDEX "CtfWriteup_entrantId_challengeId_key" ON "CtfWriteup"("entrantId", "challengeId");

-- AddForeignKey
ALTER TABLE "CtfBonus" ADD CONSTRAINT "CtfBonus_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "CtfEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfFocus" ADD CONSTRAINT "CtfFocus_entrantId_fkey" FOREIGN KEY ("entrantId") REFERENCES "CtfEntrant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfFocus" ADD CONSTRAINT "CtfFocus_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "CtfPlayer"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfFocus" ADD CONSTRAINT "CtfFocus_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "CtfChallenge"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfWriteup" ADD CONSTRAINT "CtfWriteup_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "CtfEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfWriteup" ADD CONSTRAINT "CtfWriteup_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "CtfChallenge"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfWriteup" ADD CONSTRAINT "CtfWriteup_entrantId_fkey" FOREIGN KEY ("entrantId") REFERENCES "CtfEntrant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CtfWriteup" ADD CONSTRAINT "CtfWriteup_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "CtfPlayer"("id") ON DELETE SET NULL ON UPDATE CASCADE;
