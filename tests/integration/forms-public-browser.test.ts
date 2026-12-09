import puppeteer from "puppeteer-core";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import { disconnectDb } from "@/lib/db/client";
import { withScope } from "@/lib/db/scope";
import { createForm, publishForm, getForm } from "@/modules/forms/service";
import { formDefinitionSchema } from "@/modules/forms/schemas";
import { FIXTURES, fixturesScope } from "./helpers";

const BASE = process.env.KASHKOL_BROWSER_BASE_URL ?? "http://localhost:3000";
const CHROME =
  process.env.KASHKOL_CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
// Opt-in browser smoke test, mirroring the public exam smoke: it drives a
// real browser against a running dev server, so it only runs when
// KASHKOL_BROWSER_BASE_URL points at one. `npm run test:integration` stays
// hermetic in CI.
const RUN_BROWSER_SMOKE = Boolean(process.env.KASHKOL_BROWSER_BASE_URL);

const createdForms: string[] = [];

afterEach(async () => {
  for (const id of createdForms.splice(0)) {
    await withScope({ workspaceId: FIXTURES }, async (tx) => {
      await tx.formAnswerFile.deleteMany({
        where: { workspaceId: FIXTURES, answer: { submission: { formId: id } } },
      });
      await tx.formAnswer.deleteMany({
        where: { workspaceId: FIXTURES, submission: { formId: id } },
      });
      await tx.formSubmission.deleteMany({ where: { workspaceId: FIXTURES, formId: id } });
      await tx.formUpload.deleteMany({ where: { workspaceId: FIXTURES, formId: id } });
      await tx.formQuestionLogic.deleteMany({ where: { workspaceId: FIXTURES, formId: id } });
      await tx.formQuestionOption.deleteMany({
        where: { workspaceId: FIXTURES, question: { formId: id } },
      });
      await tx.formQuestion.deleteMany({ where: { workspaceId: FIXTURES, formId: id } });
      await tx.formSection.deleteMany({ where: { workspaceId: FIXTURES, formId: id } });
      await tx.form.deleteMany({ where: { workspaceId: FIXTURES, id } });
    });
  }
});

afterAll(async () => {
  await disconnectDb();
});

describe.skipIf(!RUN_BROWSER_SMOKE)("public form browser smoke", () => {
  it("opens the shared link, answers every question, and submits", async () => {
    const scope = fixturesScope("Browser Smoke");
    const created = await createForm(
      scope,
      formDefinitionSchema.parse({
        title: "DEMO Browser — public form link check",
        submissionMode: "anonymous",
        isPublic: true,
        acceptingResponses: true,
        confirmationMessage: "Browser smoke confirmation.",
        questions: [
          { questionType: "short_answer", prompt: "Your name?", isRequired: true },
          {
            questionType: "multiple_choice",
            prompt: "Pick a color",
            options: [{ label: "Red" }, { label: "Blue" }],
          },
        ],
      }),
    );
    createdForms.push(created.id);
    await publishForm(scope, created.id);
    const detail = await getForm(scope, created.id);
    const nameQuestion = detail.questions.find((q) => q.questionType === "short_answer");
    const colorQuestion = detail.questions.find((q) => q.questionType === "multiple_choice");
    expect(nameQuestion).toBeDefined();
    expect(colorQuestion).toBeDefined();
    const blueOption = colorQuestion!.options.find((o) => o.label === "Blue");
    expect(blueOption).toBeDefined();

    const browser = await puppeteer.launch({
      executablePath: CHROME,
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
      defaultViewport: { width: 390, height: 844, isMobile: true, hasTouch: true },
    });

    try {
      const page = await browser.newPage();
      const pageErrors: string[] = [];
      page.on("console", (message) => console.log("PAGE", message.type(), message.text()));
      page.on("pageerror", (event) => {
        pageErrors.push((event as Error).message);
        console.log("PAGEERROR", (event as Error).message);
      });
      page.on("requestfailed", (request) =>
        console.log("REQFAIL", request.url(), request.failure()?.errorText),
      );

      await page.goto(`${BASE}/en/public/forms/${created.id}`, {
        waitUntil: "domcontentloaded",
      });

      // The respondent page must render the questions, not a load failure.
      await page.waitForSelector(`#public-q-${nameQuestion!.id}`, { timeout: 30_000 });
      await page.type(`#public-q-${nameQuestion!.id}`, "Browser Respondent");

      await page.click(
        `input[name="public-q-${colorQuestion!.id}"][value="${blueOption!.id}"]`,
      );

      await Promise.all([
        page.waitForResponse(
          (response) =>
            response.url().includes(`/api/forms/public/${created.id}/submit`) &&
            response.request().method() === "POST",
          { timeout: 30_000 },
        ),
        page.evaluate(() => {
          const button = [...document.querySelectorAll("button")].find((entry) =>
            entry.textContent?.includes("Submit response"),
          );
          button?.click();
        }),
      ]);

      await page.waitForFunction(
        () => document.body?.textContent?.includes("Response submitted") ?? false,
        { timeout: 30_000 },
      );
      expect(await page.content()).toContain("Browser smoke confirmation.");
      expect(pageErrors).toEqual([]);
    } finally {
      await browser.close();
    }

    const submissions = await withScope({ workspaceId: FIXTURES }, (tx) =>
      tx.formSubmission.findMany({
        where: { workspaceId: FIXTURES, formId: created.id },
        include: { answers: true },
      }),
    );
    expect(submissions).toHaveLength(1);
    expect(submissions[0].answers).toHaveLength(2);
  }, 180_000);
});
