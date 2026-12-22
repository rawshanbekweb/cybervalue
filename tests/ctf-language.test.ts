import test from "node:test";
import assert from "node:assert/strict";
import { inLanguage } from "../src/lib/challenges/language";
import { appendSchema, transferSchema } from "../src/lib/challenges/transfer";

test("English texts are shown in English, Uzbek otherwise or when missing", () => {
  assert.equal(inLanguage(true, "Kalit", "Key"), "Key");
  assert.equal(inLanguage(false, "Kalit", "Key"), "Kalit");
  assert.equal(inLanguage(true, "Kalit", ""), "Kalit");
  assert.equal(inLanguage(true, "Kalit", "   "), "Kalit");
});

test("a competition file carries English titles, tasks and hints", () => {
  const parsed = transferSchema.parse({
    version: 1,
    event: {
      slug: "ikki-til",
      title: "Ikki tilli musobaqa",
      titleEn: "Bilingual contest",
      summaryEn: "Both languages",
      startsAt: "2026-12-25T10:00",
      endsAt: "2026-12-25T18:00",
    },
    challenges: [
      {
        key: "a",
        title: "Kalit",
        titleEn: "Key",
        category: "Crypto",
        description: "Ochiq matnni toping.",
        descriptionEn: "Find the plaintext.",
        flags: [{ flag: "CV{x}" }],
        hints: [{ text: "XOR haqida o‘ylang", textEn: "Think XOR", cost: 50 }],
      },
    ],
  });
  assert.equal(parsed.event.titleEn, "Bilingual contest");
  assert.equal(parsed.event.descriptionEn, "");
  assert.equal(parsed.challenges[0].titleEn, "Key");
  assert.equal(parsed.challenges[0].hints[0].textEn, "Think XOR");
  // Older files without English stay valid.
  const old = appendSchema.parse({
    version: 1,
    challenges: [
      { key: "b", title: "Eski", category: "Misc", flags: [{ flag: "CV{y}" }] },
    ],
  });
  assert.equal(old.challenges[0].titleEn, "");
  assert.equal(old.challenges[0].descriptionEn, "");
});
