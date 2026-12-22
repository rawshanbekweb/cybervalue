-- English versions of competition, challenge and hint texts.
ALTER TABLE "CtfEvent" ADD COLUMN "titleEn" TEXT NOT NULL DEFAULT '',
ADD COLUMN "summaryEn" TEXT NOT NULL DEFAULT '',
ADD COLUMN "descriptionEn" TEXT NOT NULL DEFAULT '';

ALTER TABLE "CtfChallenge" ADD COLUMN "titleEn" TEXT NOT NULL DEFAULT '',
ADD COLUMN "descriptionEn" TEXT NOT NULL DEFAULT '';

ALTER TABLE "CtfHint" ADD COLUMN "textEn" TEXT NOT NULL DEFAULT '';
