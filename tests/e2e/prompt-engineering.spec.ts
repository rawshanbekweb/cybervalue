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

test("the prompt engineering hub, its redirect and tools", async ({ page }) => {
  const response = await page.goto("/promptingenering");
  expect(response?.url()).toMatch(/\/prompt-engineering$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Prompt engineering.",
  );
  await expect(page.locator(".pe-module")).toHaveCount(8);
  await expect(
    page.getByRole("link", { name: "Prompting", exact: true }),
  ).toBeVisible();
  await audit(page, "hub");
  await page.getByRole("link", { name: "Final exam" }).click();
  await expect(page).toHaveURL(/\/student\/login/);

  await page.goto("/prompt-engineering/playground");
  await page
    .locator("#pe-play-prompt")
    .fill(
      "You are an experienced editor. Rewrite the text below for a non-technical manager so that they can decide quickly. Use a friendly tone and a bulleted list of at most 5 points.",
    );
  await expect(page.locator(".pe-score b")).not.toHaveText("0");
  await audit(page, "playground");

  await page.goto("/prompt-engineering/library");
  await page
    .getByRole("searchbox", { name: "Search prompts" })
    .fill("code review");
  await expect(page.locator(".pe-lib-card").first()).toContainText(
    "Code review",
  );
  await page.goto("/prompt-engineering/glossary");
  await page.getByRole("searchbox", { name: "Search terms" }).fill("injection");
  await expect(page.locator(".pe-glossary dt").first()).toContainText(
    "injection",
  );
});

test("module lessons: sampling, comparing prompts and the analyzer", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/prompt-engineering/foundations#lesson/4");
  const temperature = page.getByRole("slider").first();
  const topP = page.getByRole("slider").nth(1);
  await temperature.fill("0");
  await page.getByRole("button", { name: "Pick a token" }).click();
  await temperature.fill("1.6");
  await page.getByRole("button", { name: "Pick a token" }).click();
  await topP.fill("0.75");
  await page.getByRole("button", { name: "Pick a token" }).click();
  await expect(page.locator(".bb-goals li.met")).toHaveCount(3);
  await pass(page);
  await audit(page, "sampler");

  await page.goto("/prompt-engineering/clarity#lesson/1");
  await page.getByRole("button", { name: "Prompt B is better" }).click();
  await expect(page.locator(".pe-verdict")).toContainText("Right!");
  await page.getByRole("button", { name: "Next round" }).click();
  await page.getByRole("button", { name: "Prompt A is better" }).click();
  await pass(page);

  await page.goto("/prompt-engineering/clarity#lesson/2");
  await page
    .locator("#pe-prompt")
    .fill(
      "Write a 3-minute school-radio talk for 8th graders on password safety. The goal is that they learn to build a strong password. Give 5 simple tips.",
    );
  await expect(page.locator(".pe-target")).toContainText("Target reached");
  await pass(page);
  await audit(page, "analyzer lesson");
});

test("module 4: running an eval and choosing the version to ship", async ({
  page,
}) => {
  await page.goto("/prompt-engineering/reliability#lesson/4");
  await page.getByRole("button", { name: "Run the eval" }).click();
  await expect(page.locator(".pe-eval-table td.is-fail")).toHaveCount(4);
  await page.getByRole("button", { name: "Ship v1" }).click();
  await expect(page.locator(".pe-verdict")).toContainText("Not quite.");
  await page.getByRole("button", { name: "Ship v2" }).click();
  await expect(page.locator(".pe-verdict")).toContainText("Right!");
  await pass(page);
  await audit(page, "eval lesson");

  await page.goto("/prompt-engineering/reasoning#lesson/1");
  await expect(page.locator(".pe-compare")).toBeVisible();
  await audit(page, "reasoning lesson");
});
