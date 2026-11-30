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
  await page.locator("#js-code").fill(code);
  await page.getByRole("button", { name: "Run", exact: true }).click();
}

test("the JavaScript lab runs code and plays it back through memory and the call stack", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  await page.goto("/akademiya/javascript#lesson/1");
  await run(
    page,
    'console.log("Salom, dunyo!");\nconsole.log("Ali");\nconsole.log(7 * 6);',
  );
  await expect(page.locator(".js-console-body")).toContainText("42");
  await expect(page.locator(".bb-goals li.met")).toHaveCount(3);
  await pass(page);
  await audit(page, "lesson 1 after a run");

  // A const can't change: the error is shown on its line.
  await page.goto("/akademiya/javascript#lesson/2");
  await run(page, "const pi = 3;\npi = 4;");
  await expect(page.locator(".js-console-body")).toContainText(
    "Uncaught TypeError: Assignment to constant variable.",
  );
  await expect(page.locator(".js-view li.is-error")).toContainText("pi = 4;");

  // Recursion: the call stack grows to six frames and empties again.
  await page.goto("/akademiya/javascript#lesson/12");
  await run(
    page,
    "function faktorial(n) {\n  if (n === 1) return 1;\n  return n * faktorial(n - 1);\n}\nconsole.log(faktorial(5));",
  );
  await expect(page.locator(".js-console-body")).toContainText("120");
  await expect(page.locator(".js-frame")).toHaveCount(1);
  await page.getByRole("button", { name: "First step" }).click();
  for (let i = 0; i < 30; i++) {
    if ((await page.locator(".js-frame").count()) === 6) break;
    await page.getByRole("button", { name: "Next step" }).click();
  }
  await expect(page.locator(".js-frame")).toHaveCount(6);
  await expect(page.locator(".js-frame.is-top")).toContainText("faktorial()");
  await expect(page.locator(".js-frame.is-top")).toContainText("1");
  await expect(page.locator(".bb-goals li.met")).toHaveCount(3);
  await pass(page);
  await audit(page, "the call stack mid-run");
});

test("the beginners' JavaScript lab changes one thing at a time", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akademiya/javascript-start#lesson/3");
  await run(page, 'let ism = "Madina";\nconsole.log("Salom, " + ism);');
  await expect(page.locator(".js-console-body")).toContainText("Salom, Madina");
  await expect(page.locator(".js-frame")).toContainText("Madina");
  await expect(page.locator(".bb-goals li.met")).toHaveCount(3);
  await pass(page);
  await audit(page, "beginners' lesson 3");

  await page.goto("/akademiya/javascript-start#lesson/7");
  await run(
    page,
    'for (let i = 1; i <= 5; i++) {\n  console.log("Salom!");\n}',
  );
  await expect(page.locator(".js-console-body .js-out")).toHaveCount(5);
  await pass(page);
});
