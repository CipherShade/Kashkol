import { config } from "dotenv";
import fs from "node:fs";
import { randomUUID } from "node:crypto";
import puppeteer from "puppeteer-core";
import { expect } from "vitest";

config({ path: ".env.local", quiet: true });
config({ quiet: true });

import { type Scope, type Permission } from "@/modules/tenancy/types";
import { withScope } from "@/lib/db/scope";
import { createStudent } from "@/modules/students/service";
import { enrollStudentInGroup } from "@/modules/groups/service";
import { createOnlineExam, updateOnlineExamLifecycle } from "@/modules/exams/service";

const BASE = "http://127.0.0.1:3210";
const FIXTURES = "00000000-0000-4000-8000-000000000099";
const FIXTURE_OWNER = "10000000-0000-4000-8000-000000000099";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const scope: Scope = {
  workspaceId: FIXTURES,
  actorUserId: FIXTURE_OWNER,
  actorDisplayName: "Public exam browser smoke",
  role: "owner" as const,
  permissions: new Set<Permission>(),
};

const ids: {
  groupId?: string;
  studentId?: string;
  examId?: string;
  assessmentId?: string;
  portalUserId?: string;
} = {};

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function uniquePhone(): string {
  return `+2010${Math.floor(Math.random() * 100_000_000)
    .toString()
    .padStart(8, "0")}`;
}

async function cleanup() {
  const { disconnectDb } = await import("@/lib/db/client");
  const { withScope } = await import("@/lib/db/scope");

  try {
    if (ids.groupId || ids.studentId || ids.examId) {
      await withScope({ workspaceId: FIXTURES }, async (tx) => {
        if (ids.portalUserId) {
          await tx.portalGrant.deleteMany({
            where: { workspaceId: FIXTURES, studentId: ids.studentId },
          });
        }
        if (ids.examId) {
          await tx.onlineExamResponse.deleteMany({
            where: { workspaceId: FIXTURES, attempt: { examId: ids.examId } },
          });
          await tx.onlineExamAttempt.deleteMany({
            where: { workspaceId: FIXTURES, examId: ids.examId },
          });
          await tx.onlineExamStudentAssignment.deleteMany({
            where: { workspaceId: FIXTURES, examId: ids.examId },
          });
          await tx.onlineExamQuestion.deleteMany({
            where: { workspaceId: FIXTURES, examId: ids.examId },
          });
          await tx.onlineExam.deleteMany({
            where: { workspaceId: FIXTURES, id: ids.examId },
          });
        }
        if (ids.assessmentId) {
          await tx.assessmentScore.deleteMany({
            where: { workspaceId: FIXTURES, assessmentId: ids.assessmentId },
          });
          await tx.assessment.deleteMany({
            where: { workspaceId: FIXTURES, id: ids.assessmentId },
          });
        }
        if (ids.groupId) {
          await tx.enrollment.deleteMany({
            where: { workspaceId: FIXTURES, groupId: ids.groupId },
          });
          await tx.groupScheduleSlot.deleteMany({
            where: { workspaceId: FIXTURES, groupId: ids.groupId },
          });
          await tx.group.deleteMany({
            where: { workspaceId: FIXTURES, id: ids.groupId },
          });
        }
        if (ids.studentId) {
          await tx.student.deleteMany({
            where: { workspaceId: FIXTURES, id: ids.studentId },
          });
        }
      });
    }
  } finally {
    await disconnectDb();
  }
}

async function createFixture() {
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
  ids.groupId = group.id;

  const phone = uniquePhone();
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
  assert(!created.duplicateWarning, "Unexpected duplicate fixture student");
  ids.studentId = created.student.id;

  const grant = await withScope({ workspaceId: FIXTURES }, (tx) =>
    tx.portalGrant.findFirst({
      where: { workspaceId: FIXTURES, studentId: ids.studentId },
      select: { portalUserId: true },
    }),
  );
  ids.portalUserId = grant?.portalUserId;

  await enrollStudentInGroup(scope, { groupId: group.id, studentId: ids.studentId });

  const now = new Date();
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
  ids.examId = exam.id;
  ids.assessmentId = exam.assessmentId ?? undefined;

  const published = await updateOnlineExamLifecycle(scope, exam.id, { action: "publish" });
  assert("shareToken" in published && published.shareToken, "Publish did not return a share token");
  const token = published.shareToken;

  browser = await puppeteer.launch({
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

  const page = await browser.newPage();
  page.on("dialog", (dialog) => void dialog.accept());

  await page.goto(`${BASE}/ar/exam/${token}`, { waitUntil: "domcontentloaded" });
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
  await page.type('input[name="phone"]', phone);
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
  const ar = JSON.parse(fs.readFileSync("messages/ar.json", "utf8")).PublicExam as Record<string, string>;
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

  await browser.close();
}

let browser: Awaited<ReturnType<typeof puppeteer.launch>>;

await createFixture();
await cleanup();
