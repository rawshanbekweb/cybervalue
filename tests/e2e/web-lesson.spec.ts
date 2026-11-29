import { test, expect } from "@playwright/test";

const lesson = "/lessons/web-asoslari/index.html";

test("Resources opens the lesson and offers the offline package", async ({
  page,
  request,
}) => {
  await page.goto("/resources");
  const card = page.getByRole("region", { name: "Web qanday ishlaydi?" });
  await expect(card).toBeVisible();
  const download = page.waitForEvent("download");
  await card.getByRole("link", { name: "ZIP yuklab olish" }).click();
  expect((await download).suggestedFilename()).toBe("web-asoslari.zip");
  const zip = await request.get("/lessons/web-asoslari.zip");
  expect(zip.ok()).toBe(true);
  expect((await zip.body()).subarray(0, 4).toString("hex")).toBe("504b0304");
  await card.getByRole("link", { name: "Taqdimotni ochish" }).click();
  await expect(page).toHaveURL(new RegExp(`${lesson}$`));
  await expect(page.locator("#counter")).toHaveText("01 / 75");
  await page.getByRole("link", { name: "Resurslar" }).click();
  await expect(page).toHaveURL(/\/resources$/);
});

test("all slides render under the site CSP on desktop and mobile without remote requests", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  const remoteRequests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("request", (request) => {
    if (
      !request
        .url()
        .startsWith(`http://localhost:${process.env.PORT ?? "3000"}/`)
    )
      remoteRequests.push(request.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto(lesson);
    expect(response?.headers()["content-security-policy"]).toContain(
      "frame-ancestors 'none'",
    );
    await expect(page.locator("#prevButton")).toBeDisabled();
    for (let slide = 1; slide <= 75; slide++) {
      await expect(page.locator("#counter")).toHaveText(
        `${String(slide).padStart(2, "0")} / 75`,
      );
      await expect(page.locator("#slide h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `Slide ${slide} at ${width}px`,
      ).toBe(true);
      if (slide < 75) await page.keyboard.press("ArrowRight");
    }
    await expect(page.locator("#nextButton")).toBeDisabled();
    await page.keyboard.press("Home");
    await expect(page.locator("#counter")).toHaveText("01 / 75");
  }
  expect(errors).toEqual([]);
  expect(remoteRequests).toEqual([]);
});

test("topic links, contents search, teacher notes and saved checklist work", async ({
  page,
}) => {
  await page.goto(`${lesson}#topic-06.2`);
  await expect(page.locator("#slide")).toContainText("/24");
  await page.keyboard.press("n");
  await expect(page.locator("#notesPanel")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#notesPanel")).toBeHidden();
  await page.keyboard.press("m");
  await page.locator("#contentsSearch").fill("cookie");
  expect(await page.locator(".contents-item").count()).toBeGreaterThan(0);
  await page.locator(".contents-item").first().click();
  await expect(page.locator("#contentsDialog")).toBeHidden();
  await expect(page).toHaveURL(/#topic-/);
  await page.goto(`${lesson}#topic-29`);
  const firstCheck = page.locator("[data-check]").first();
  await firstCheck.check();
  await page.reload();
  await expect(page.locator("[data-check]").first()).toBeChecked();
});

test("the English copies of the presentations render every slide and switch back to Uzbek", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [deck, total] of [
    ["web-asoslari", 75],
    ["linux-va-tarmoq-asoslari", 61],
  ] as const) {
    await page.goto(`/lessons/${deck}/en/index.html`);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    for (let slide = 1; slide <= total; slide++) {
      await expect(page.locator("#slide h1")).toBeVisible();
      // No Uzbek left on the slide.
      expect(
        await page.locator("#slide").innerText(),
        `${deck} slide ${slide}`,
      ).not.toMatch(/o‘|g‘|\b(va|bilan|uchun)\b/);
      if (slide < total) await page.keyboard.press("ArrowRight");
    }
    // The language switch keeps the slide.
    const hash = await page.evaluate(() => location.hash);
    expect(hash).not.toBe("");
    await page.getByRole("link", { name: "UZ", exact: true }).click();
    await expect(page).toHaveURL(`/lessons/${deck}/index.html${hash}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "uz");
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(`/lessons/${deck}/en/index.html${hash}`);
  }
  await page.goto("/lessons/private-ipv4/en/index.html");
  await page.getByLabel("Enter an IPv4 address").fill("172.32.0.1");
  await page.getByRole("button", { name: "Check", exact: true }).click();
  await expect(page.locator("#checkResult")).toContainText("Not private");
  expect(errors).toEqual([]);
});
