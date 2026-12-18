import { createHash, randomBytes, randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { test, expect } from "@playwright/test";
import { Client } from "pg";

const english = {
  cookies: [
    {
      name: "cybervalue-locale",
      value: "en",
      domain: "localhost",
      path: "/",
      expires: -1,
      httpOnly: true,
      secure: false,
      sameSite: "Lax" as const,
    },
  ],
  origins: [],
};
const PATH = "/intermediate/exam/javascript-practical";

type Answer =
  | { kind: "output" | "code"; text: string }
  | { kind: "bug"; line: number }
  | { kind: "fill"; gaps: string[] }
  | { kind: "order"; lines: string[] };

test("visitors are sent to sign in for the JavaScript practical test", async ({
  browser,
}) => {
  const page = await (
    await browser.newContext({ storageState: english })
  ).newPage();
  await page.goto(PATH);
  await expect(page).toHaveURL(/\/student\/login/);
});

test.describe("the JavaScript practical test", () => {
  test.skip(!process.env.DATABASE_URL, "Requires DATABASE_URL");
  test.skip(!process.env.E2E_ADMIN_EMAIL, "Requires E2E admin credentials");

  const studentId = `e2e_${randomUUID()}`;
  const name = `Practical ${studentId.slice(4, 12)}`;
  const code = [...randomBytes(16)]
    .map((b) => "0123456789ABCDEFGHJKMNPQRSTVWXYZ"[b & 31])
    .join("");
  const sql = async <T>(fn: (c: Client) => Promise<T>) => {
    const client = new Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();
    try {
      return await fn(client);
    } finally {
      await client.end();
    }
  };
  test.beforeAll(() =>
    sql((c) =>
      c.query(
        `INSERT INTO "Student" (id, name, level, "updatedAt", "codeHash")
         VALUES ($1, $2, 'beginner', now(), $3)`,
        [studentId, name, createHash("sha256").update(code).digest("hex")],
      ),
    ),
  );
  test.afterAll(() =>
    sql((c) => c.query(`DELETE FROM "Student" WHERE id = $1`, [studentId])),
  );

  test("tasks are solved by typing, ordering and coding, then approved", async ({
    browser,
  }) => {
    test.setTimeout(180000);
    const page = await (
      await browser.newContext({ storageState: english })
    ).newPage();
    await page.addInitScript(() => {
      Element.prototype.requestFullscreen = () => Promise.resolve();
      document.hasFocus = () => true;
    });
    await page.goto("/student/login");
    await page.getByLabel("Access code").fill(code);
    await page.getByRole("button", { name: "Enter" }).click();
    await expect(page).toHaveURL(/\/student$/);
    await expect(
      page.getByRole("link", { name: /JavaScript practical test/ }),
    ).toHaveAttribute("href", PATH);
    await page.goto(PATH);
    await expect(
      page.getByText(/27 questions on 6 topics, 60 minutes/),
    ).toBeVisible();
    await page.getByRole("button", { name: "Start the exam" }).click();
    const tasks = page.locator("fieldset.rx-question");
    await expect(tasks).toHaveCount(27);

    const {
      rows: [{ seed }],
    } = await sql((c) =>
      c.query(
        `SELECT seed FROM "DomainExamAttempt" WHERE "studentId" = $1 AND domain = $2`,
        [studentId, "javascript-practical"],
      ),
    );
    const answers: Answer[] = JSON.parse(
      execFileSync(
        "npx",
        ["tsx", "tests/e2e/practical-answers.ts", String(seed)],
        {
          encoding: "utf8",
        },
      ),
    );

    // The first code task: a wrong try fails the examples, the right one passes.
    const first = answers.findIndex((a) => a.kind === "code");
    const editor = tasks.nth(first).getByLabel("Your code");
    await editor.fill("function nothing() {}");
    await tasks
      .nth(first)
      .getByRole("button", { name: "Run the examples" })
      .click();
    await expect(tasks.nth(first).locator(".dx-bad").first()).toBeVisible();

    for (let i = 0; i < answers.length; i++) {
      const task = tasks.nth(i);
      const answer = answers[i];
      if (answer.kind === "output")
        await task.getByLabel("Console output").fill(answer.text);
      if (answer.kind === "code")
        await task.getByLabel("Your code").fill(answer.text);
      if (answer.kind === "bug")
        await task
          .getByRole("radio")
          .nth(answer.line - 1)
          .click();
      if (answer.kind === "fill")
        for (let n = 0; n < answer.gaps.length; n++)
          await task.getByLabel(`Gap ${n + 1}`).fill(answer.gaps[n]);
      if (answer.kind === "order")
        for (const line of answer.lines)
          await task
            .getByRole("button", { name: `Add line: ${line}`, exact: true })
            .first()
            .click();
    }

    await tasks
      .nth(first)
      .getByRole("button", { name: "Run the examples" })
      .click();
    await expect(tasks.nth(first).locator(".dx-ok")).toHaveCount(2);
    // A put-together program runs and prints what was asked.
    const order = answers.findIndex((a) => a.kind === "order");
    await tasks
      .nth(order)
      .getByRole("button", { name: "Run and check" })
      .click();
    await expect(tasks.nth(order).locator(".dx-out")).toHaveText(
      (await tasks.nth(order).locator(".dx-want pre").textContent())!,
    );

    await expect(page.getByText("27 of 27 answered")).toBeVisible();
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    await page.getByRole("button", { name: "Yes, submit" }).click();
    await expect(
      page.getByRole("heading", { name: "Your result is with your teacher" }),
    ).toBeVisible();

    const staff = await (await browser.newContext()).newPage();
    await staff.goto("/admin/login");
    await staff.getByLabel("Email").fill(process.env.E2E_ADMIN_EMAIL!);
    await staff
      .getByLabel("Parol", { exact: true })
      .fill(process.env.E2E_ADMIN_PASSWORD!);
    await staff.getByRole("button", { name: "Tizimga kirish" }).click();
    await expect(staff).toHaveURL(/\/admin$/);
    await staff.goto("/teacher/domain-exams?domain=javascript-practical");
    const row = staff.getByRole("row").filter({ hasText: name });
    await row.getByRole("link", { name }).click();
    await expect(staff.getByText("Jami: 32/32")).toBeVisible();
    await expect(staff.locator("pre.exam-given").first()).toBeVisible();
    await staff
      .getByRole("button", { name: "Tasdiqlash va o‘quvchiga ko‘rsatish" })
      .click();
    await expect(
      staff.getByRole("row").filter({ hasText: name }),
    ).toContainText("Tasdiqlangan");

    await page.reload();
    await expect(page.locator(".rx-score")).toContainText("32 of 32");
    await expect(page.locator(".rx-score")).toContainText("Passed");
  });
});
