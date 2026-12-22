import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { LESSONS } from "../../src/lib/real-attacks/curriculum";

test.use({
  storageState: {
    cookies: [
      {
        name: "cybervalue-locale",
        value: "en",
        domain: "localhost",
        path: "/",
        expires: -1,
        httpOnly: true,
        secure: false,
        sameSite: "Lax",
      },
    ],
    origins: [],
  },
});

async function audit(page: Page, label: string) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
    label,
  ).toEqual([]);
}

async function pass(page: Page) {
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.locator(".nl-task .nl-pass")).toContainText(
    "Lesson completed",
  );
}

const lesson = (id: number) => LESSONS[id - 1].widget;

test("the Mirai replay turns the map red step by step and tells the real outcome", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/real-attacks#lesson/2");
  await expect(
    page.getByRole("heading", { name: "Mirai: building the botnet" }),
  ).toBeVisible();
  await audit(page, "attack map");
  const widget = lesson(2);
  if (widget.type !== "chain") throw new Error("lesson 2 is a replay");

  // A wrong move is explained and greyed out; the step does not advance.
  const wrong = widget.stages[0].moves.find((m) => !m.ok)!;
  await page.getByRole("button", { name: wrong.text.en }).click();
  await expect(page.locator(".ra-stage .nl-fail")).toContainText(wrong.why.en);
  await expect(
    page.getByRole("button", { name: wrong.text.en }),
  ).toBeDisabled();

  for (const [i, stage] of widget.stages.entries()) {
    await expect(page.locator(".ra-stage .eyebrow")).toContainText(
      `Step ${i + 1} of ${widget.stages.length}`,
    );
    await page
      .getByRole("button", { name: stage.moves.find((m) => m.ok)!.text.en })
      .click();
    await page
      .getByRole("button", {
        name: i === widget.stages.length - 1 ? "See the outcome" : "Next step",
      })
      .click();
  }
  await expect(page.locator(".ra-impact")).toContainText("620 Gbit/s");
  await expect(page.locator(".ra-owned")).toHaveCount(7);
  await expect(page.locator(".ra-console code")).toHaveCount(5);
  await pass(page);
});

test("a log hunt needs exactly the attack lines, and a timeline its real order", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/real-attacks#lesson/15");
  const hunt = lesson(15);
  if (hunt.type !== "loghunt") throw new Error("lesson 15 is a log hunt");
  const lines = page.locator(".ra-line");
  // A decoy (${price}) counts as a false alarm.
  const decoy = hunt.lines.findIndex((l) => l.includes("${price}"));
  await lines.nth(decoy).click();
  for (const i of hunt.bad) await lines.nth(i).click();
  await page.getByRole("button", { name: "Check my findings" }).click();
  await expect(page.locator(".ra-hunt .nl-fail")).toContainText(
    "Found 5 of 5 attack lines; 1 flagged lines are normal activity.",
  );
  await lines.nth(decoy).click();
  await page.getByRole("button", { name: "Check my findings" }).click();
  await expect(page.locator(".ra-hunt .nl-pass")).toContainText(
    "no false alarms",
  );
  await audit(page, "log hunt");
  await pass(page);

  await page.goto("/akademiya/real-attacks#lesson/7");
  const timeline = lesson(7);
  if (timeline.type !== "timeline") throw new Error("lesson 7 is a timeline");
  const events = page.locator(".ra-event");
  await expect(events).toHaveCount(timeline.events.length);
  // Bubble each event into place with the move buttons.
  for (let target = 0; target < timeline.events.length; target++) {
    const want = timeline.events[target].what.en;
    const texts = await page.locator(".ra-what").allTextContents();
    for (let at = texts.indexOf(want); at > target; at--)
      await events.nth(at).getByRole("button", { name: "Move up" }).click();
  }
  await page.getByRole("button", { name: "Check the order" }).click();
  await expect(page.locator(".ra-timeline .nl-pass")).toBeVisible();
  await expect(page.locator(".ra-when").first()).toHaveText("14 Mar 2017");
  await pass(page);
});

test("the Colonial chain breaker marks each cut link", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/real-attacks#lesson/13");
  const breaker = lesson(13);
  if (breaker.type !== "breaker") throw new Error("lesson 13 is a breaker");
  for (const link of breaker.links)
    await page
      .getByRole("group", { name: new RegExp(link.step.en.slice(0, 20)) })
      .getByRole("radio", { name: link.options[link.answer].en })
      .check();
  await expect(page.locator(".ra-cut")).toHaveCount(breaker.links.length);
  await audit(page, "chain breaker");
  await pass(page);
});

test("the lab is in the Academy catalog and fits a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/akademiya/real-attacks#lesson/4");
  await expect(page.locator(".ra-map")).toBeVisible();
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(390);
  await page.goto("/akademiya");
  await expect(
    page.locator(".learn-card").filter({ hasText: "Real cyberattacks" }),
  ).toHaveCount(1);
});
