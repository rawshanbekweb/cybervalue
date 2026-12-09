import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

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

async function run(page: Page, code: string) {
  const edit = page.getByRole("button", { name: "Edit", exact: true });
  if (await edit.isVisible()) await edit.click();
  await page.locator("#js-code").fill(code);
  await page.getByRole("button", { name: "Run", exact: true }).click();
}

test("the arrays lab draws arrays in memory and animates what code does to them", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/javascript-arrays#lesson/4");
  await run(
    page,
    'const tarix = [];\ntarix.push("bosh");\ntarix.push("kurslar");\ntarix.push("javascript");\nconst b = tarix;\ntarix.pop();\nconsole.log(tarix[tarix.length - 1]);',
  );
  await expect(page.locator(".js-console-body")).toContainText("kurslar");
  const stage = page.getByRole("region", { name: "Arrays in memory" });
  await expect(stage.locator(".ja-cell")).toHaveCount(2);
  await expect(stage).toContainText("one array, 2 names");
  // Stepping back to the pop shows the item leaving the array.
  await page.getByRole("button", { name: "Previous step" }).click();
  await page.getByRole("button", { name: "Previous step" }).click();
  await expect(stage.locator(".ja-leave")).toContainText('"javascript"');
  await expect(page.locator(".bb-goals li.met")).toHaveCount(4);
  await pass(page);
  await audit(page, "lesson 4 after a run");
});

test("the index hunt, the sort lab and the conveyor can be won", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/javascript-arrays#lesson/2");
  await audit(page, "index hunt");
  const answers = [
    '"olma"',
    '"uzum"',
    '"shaftoli"',
    "undefined",
    '"anor"',
    '"anor"',
  ];
  for (const [i, a] of answers.entries()) {
    // A wrong click first, to see it is refused.
    if (i === 0) {
      await page.locator(".ja-pick button", { hasText: '"nok"' }).click();
      await expect(page.locator(".ja-feedback")).toContainText("count from 0");
    }
    await page.locator(".ja-pick button", { hasText: a }).first().click();
    await expect(page.locator(".ja-feedback.is-ok")).toBeVisible();
    await page.waitForTimeout(1200);
  }
  await pass(page);

  await page.goto("/akademiya/javascript-arrays#lesson/14");
  await page.getByRole("button", { name: "ballar.sort()" }).click();
  await expect(page.locator(".ja-feedback")).toContainText("compares text");
  await page
    .getByRole("button", { name: "ballar.sort((a, b) => b - a)" })
    .click();
  await expect(page.locator(".ja-feedback.is-ok")).toBeVisible();
  await pass(page);
  await audit(page, "sort lab");

  await page.goto("/akademiya/javascript-arrays#lesson/13");
  await page.getByLabel("1. .filter(…)").selectOption({ index: 1 });
  await page.getByLabel("2. .map(…)").selectOption({ index: 2 });
  await page.getByLabel("3. .reduce(…)").selectOption({ index: 1 });
  await page.getByRole("button", { name: "Start the conveyor" }).click();
  await expect(page.locator(".ja-feedback.is-ok")).toBeVisible();
  await expect(page.locator(".ja-total")).toContainText("87 300");
  await pass(page);
  await audit(page, "conveyor");
});

test("the practical exam checks the code with hidden tests", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/javascript-arrays#lesson/18");
  await run(
    page,
    "function juftlar(arr) { return arr.filter((x) => x % 2 === 0); }\nfunction ortacha(arr) { return arr.reduce((s, x) => s + x, 0) / arr.length; }\nfunction engUzun(s) { return s[0]; }",
  );
  // Only juftlar passes: ortacha divides by zero, engUzun is wrong.
  await expect(page.locator(".bb-goals li.met")).toHaveCount(2);
  await run(
    page,
    "function juftlar(arr) { return arr.filter((x) => x % 2 === 0); }\nfunction ortacha(arr) { return arr.length ? arr.reduce((s, x) => s + x, 0) / arr.length : 0; }\nfunction engUzun(s) { return s.reduce((e, x) => (x.length > e.length ? x : e)); }",
  );
  await expect(page.locator(".bb-goals li.met")).toHaveCount(4);
  await pass(page);
});
