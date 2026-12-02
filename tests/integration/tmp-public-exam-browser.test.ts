import fs from "node:fs";
import { randomUUID } from "node:crypto";
import puppeteer from "puppeteer-core";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import { disconnectDb, getDb } from "@/lib/db/client";
import { withScope } from "@/lib/db/scope";
import {
  createOnlineExam,
  updateOnlineExamLifecycle,
} from "@/modules/exams/service";
import { enrollStudentInGroup } from "@/modules/groups/service";
import { createStudent } from "@/modules/students/service";
import { FIXTURES, fixturesScope } from "./helpers";

const BASE = "http://127.0.0.1:3211";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

type Fixture = {
  examId: string;
  assessmentId: string;
  groupId: string;
  studentId: string;
  phone: string;
  token: string;
};

let fixture: Fixture | null = null;
let portalUserId: string | null = null;

function uniquePhone(): string {
  return `+2010${Math.floor(Math.random() * 100_000_000)
    .toString()
    .padStart(8, "0")}`;
}

afterEach(async () => {
  if (!fixture) return;
  const current = fixture;
  fixture = null;

  await withScope({ workspaceId: FIXTURES }, async (tx) => {
    await tx.onlineExamResponse.deleteMany({
      where: { workspaceId: FIXTURES, attempt: { examId: current.examId } },
    });
    await tx.onlineExamAttempt.deleteMany({
      where: { workspaceId: FIXTURES, examId: current.examId },
    });
    await tx.onlineExamStudentAssignment.deleteMany({
      where: { workspaceId: FIXTURES, examId: current.examId },
    });
    await tx.onlineExamQuestion.deleteMany({
      where: { workspaceId: FIXTURES, examId: current.examId },
    });
    await tx.onlineExam.deleteMany({
      where: { workspaceId: FIXTURES, id: current.examId },
    });
    await tx.assessmentScore.deleteMany({
      where: { workspaceId: FIXTURES, assessmentId: current.assessmentId },
    });
    await tx.assessment.deleteMany({
      where: { workspaceId: FIXTURES, id: current.assessmentId },
    });
    await tx.enrollment.deleteMany({
      where: { workspaceId: FIXTURES, groupId: current.groupId },
    });
    await tx.groupScheduleSlot.deleteMany({
      where: { workspaceId: FIXTURES, groupId: current.groupId },
    });
    await tx.group.deleteMany({
      where: { workspaceId: FIXTURES, id: current.groupId },
    });
    await tx.portalGrant.deleteMany({
      where: { workspaceId: FIXTURES, studentId: current.studentId },
    });
    await tx.student.deleteMany({
      where: { workspaceId: FIXTURES, id: current.studentId },
    });
  });

  if (portalUserId) {
    const db = getDb();
    await db.portalLogin.deleteMany({ where: { portalUserId } });
    await db.account.deleteMany({ where: { userId: portalUserId } });
    await db.user.deleteMany({ where: { id: portalUserId } });
    portalUserId = null;
  }
});

afterAll(async () => {
  await disconnectDb();
});

async function createFixture() {
  const scope = fixturesScope();
  const now = new Date();
  const phone = uniquePhone();

  const group = await withScope(scope, (tx) =>
    tx.group.create({
      data: {
        workspaceId: FIXTURES,
        name: `Public exam browser ${randomUUID()}`,
        color: "indigo",
        scheduleSlots: {
          create: {
            weekday: 0,
            startTime: new Date("1970-01-01T16:00:00.000Z"),
            endTime: new Date("1970-01-01T17:00:00.000Z"),
            capacity: 20,
          },
        },
      },
    }),
  );

  const created = await createStudent(scope, {
    firstName: "BrowserSmoke",
    lastName: randomUUID().slice(0, 8),
    grade: null,
    phone,
    parentName: null,
    parentPhone: null,
    groupIds: [],
    note: null,
    confirmDuplicate: false,
  });
  if (created.duplicateWarning) throw new Error("Unexpected duplicate fixture student");
  const studentId = created.student.id;
  const grant = await withScope({ workspaceId: FIXTURES }, (tx) =>
    tx.portalGrant.findFirst({
      where: { workspaceId: FIXTURES, studentId },
      select: { portalUserId: true },
    }),
  );
  portalUserId = grant?.portalUserId ?? null;

  await enrollStudentInGroup(scope, { groupId: group.id, studentId });

  const exam = await createOnlineExam(scope, {
    groupId: group.id,
    title: "Synthetic phone-identified exam",
    description: "Browser smoke fixture. This record is synthetic.",
    instructions: "Answer the objective question and the written question.",
    assignmentScope: "group",
    studentIds: [],
    availableFrom: new Date(now.getTime() - 60 * 60_000).toISOString(),
    availableUntil: new Date(now.getTime() + 60 * 60_000).toISOString(),
    durationMinutes: 30,
    maxAttempts: 1,
    resultVisibility: "immediate_after_submit",
    questions: [
      {
        questionType: "mcq_single",
        prompt: "Browser smoke: pick option A",
        points: 2,
        options: [
          { id: "a", text: "Option A" },
          { id: "b", text: "Option B" },
        ],
        correctOptionId: "a",
        acceptedAnswers: [],
        caseSensitive: false,
        autoGradable: true,
      },
      {
        questionType: "essay",
        prompt: "Browser smoke: explain your reasoning",
        points: 3,
        options: [],
        correctOptionId: null,
        correctBoolean: null,
        acceptedAnswers: [],
        caseSensitive: false,
        autoGradable: false,
      },
    ],
  });

  const published = await updateOnlineExamLifecycle(scope, exam.id, { action: "publish" });
  if (!("shareToken" in published) || !published.shareToken) {
    throw new Error("Publish did not return a share token");
  }

  fixture = {
    examId: exam.id,
    assessmentId: exam.assessmentId ?? "",
    groupId: group.id,
    studentId,
    phone,
    token: published.shareToken,
  };
  return fixture;
}

describe("public exam browser smoke", () => {
  it(
    "works on a phone-sized RTL/LTR page with invalid-phone rejection and immediate manual-pending results",
    async () => {
      const current = await createFixture();
      const ar = JSON.parse(fs.readFileSync("messages/ar.json", "utf8")).PublicExam as Record<
        string,
        string
      >;
      const en = JSON.parse(fs.readFileSync("messages/en.json", "utf8")).PublicExam as Record<
        string,
        string
      >;

      console.log("FIXTURE", current);
      const apiResponse = await fetch(
        `${BASE}/api/exams/public/${encodeURIComponent(current.token)}`,
      );
      console.log("API STATUS", apiResponse.status);
      console.log("API BODY", await apiResponse.text());
      const dbExam = await withScope({ workspaceId: FIXTURES }, (tx) =>
        tx.onlineExam.findFirst({
          where: { workspaceId: FIXTURES, id: current.examId },
          select: {
            id: true,
            status: true,
            availableFrom: true,
            availableUntil: true,
            shareTokenHash: true,
            shareTokenCreatedAt: true,
          },
        }),
      );
      console.log("DB EXAM", dbExam);
      const { findPublicExamByShareTokenHash } = await import("@/modules/exams/repository");
      const { hashOnlineExamShareToken } = await import("@/modules/exams/public-access");
      console.log("TOKEN HASH", hashOnlineExamShareToken(current.token));
      console.log(
        "REPO RESULT",
        await findPublicExamByShareTokenHash(hashOnlineExamShareToken(current.token)),
      );

      const browser = await puppeteer.launch({
        executablePath: CHROME,
        headless: true,
        args: ["--no-sandbox", "--disable-dev-shm-usage"],
        defaultViewport: {
          width: 390,
          height: 844,
          isMobile: true,
          hasTouch: true,
          deviceScaleFactor: 2,
        },
      });

      try {
        const page = await browser.newPage();
        page.on("dialog", (dialog) => void dialog.accept());
        page.on("console", (message) => console.log("PAGE", message.type(), message.text()));
        page.on("pageerror", (event) => console.log("PAGEERROR", (event as Error).message));
        page.on("requestfailed", (request) =>
          console.log("REQFAIL", request.url(), request.failure()?.errorText),
        );

        await page.goto(`${BASE}/ar/exam/${current.token}`, { waitUntil: "domcontentloaded" });
        await new Promise((resolve) => setTimeout(resolve, 5_000));
        console.log("SMOKE URL", page.url());
        console.log("SMOKE TITLE", await page.title());
        console.log(
          "SMOKE BODY",
          (await page.evaluate(() => document.body.innerText)).slice(0, 2_000),
        );
        await page.waitForSelector('input[name="phone"]');
        await expect(page.evaluate(() => document.documentElement.dir)).resolves.toBe("rtl");

        await page.type('input[name="phone"]', "000000");
        const [invalidResponse] = await Promise.all([
          page.waitForResponse((response) =>
            response.url().includes("/api/exams/public/identify"),
          ),
          page.click('button[type="submit"]'),
        ]);
        expect(invalidResponse.status()).toBe(404);
        await page.waitForSelector('[role="alert"]');

        await page.click('input[name="phone"]');
        await page.keyboard.down("Control");
        await page.keyboard.press("KeyA");
        await page.keyboard.up("Control");
        await page.keyboard.press("Backspace");
        await page.type('input[name="phone"]', current.phone);
        const [identifyResponse] = await Promise.all([
          page.waitForResponse((response) =>
            response.url().includes("/api/exams/public/identify"),
          ),
          page.click('button[type="submit"]'),
        ]);
        expect(identifyResponse.status()).toBe(200);

        await page.waitForSelector('input[type="radio"][value="a"]');
        await page.click('input[type="radio"][value="a"]');
        await page.type("textarea", "Synthetic browser answer for the manual question.");

        let submitClicked = false;
        for (const button of await page.$$("button")) {
          const text = await button.evaluate((element) => element.textContent?.trim() ?? "");
          if (text === ar.submitAction) {
            await button.click();
            submitClicked = true;
            break;
          }
        }
        expect(submitClicked).toBe(true);

        const [submitResponse] = await Promise.all([
          page.waitForResponse((response) =>
            response.url().includes("/api/exams/public/submit"),
          ),
          page.waitForFunction(
            (title) => document.body.innerText.includes(title),
            { timeout: 15_000 },
            ar.submittedTitle,
          ),
        ]);
        expect(submitResponse.status()).toBe(200);
        const submitPayload = (await submitResponse.json()) as {
          alreadySubmitted: boolean;
          attempt: { status: string; resultsReleased: boolean; autoScore: number | null };
        };
        expect(submitPayload.alreadySubmitted).toBe(false);
        expect(submitPayload.attempt.status).toBe("manual_pending");
        expect(submitPayload.attempt.resultsReleased).toBe(true);
        expect(submitPayload.attempt.autoScore).toBe(2);

        const arBody = await page.evaluate(() => document.body.innerText);
        expect(arBody).toContain(ar.resultsReleasedTitle);
        expect(arBody).toContain(ar.autoScoreLabel.split("{")[0]!.trim());
        expect(arBody).toContain(ar.manualPendingNote);
        await page.waitForFunction(() => !document.querySelector("textarea"));

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

        await page.goto(`${BASE}/en/exam/${current.token}`, {
          waitUntil: "domcontentloaded",
        });
        await page.waitForSelector('input[name="phone"]');
        await expect(page.evaluate(() => document.documentElement.dir)).resolves.toBe("ltr");
        await page.type('input[name="phone"]', current.phone);
        const [englishIdentifyResponse] = await Promise.all([
          page.waitForResponse((response) =>
            response.url().includes("/api/exams/public/identify"),
          ),
          page.click('button[type="submit"]'),
        ]);
        expect(englishIdentifyResponse.status()).toBe(200);
        await page.waitForFunction(
          (title) => document.body.innerText.includes(title),
          { timeout: 15_000 },
          en.submittedTitle,
        );
        const enBody = await page.evaluate(() => document.body.innerText);
        expect(enBody).toContain(en.resultsReleasedTitle);
        expect(enBody).toContain(en.autoScoreLabel.split("{")[0]!.trim());
        expect(enBody).toContain(en.manualPendingNote);
      } finally {
        await browser.close();
      }
    },
    120_000,
  );
});
