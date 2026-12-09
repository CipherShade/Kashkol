import { randomUUID } from "node:crypto";
import puppeteer, { type Browser, type Page } from "puppeteer-core";
import { afterAll, describe, expect, it } from "vitest";
import { disconnectDb } from "@/lib/db/client";
import { withScope } from "@/lib/db/scope";
import {
  createTestUser,
  deleteTestUser,
  FIXTURES,
  type TestUser,
} from "./helpers";

const BASE = process.env.KASHKOL_BROWSER_BASE_URL ?? "http://localhost:3000";
const CHROME =
  process.env.KASHKOL_CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
// Opt-in browser smoke mirroring the public-form smoke: it drives a real
// browser against a running dev server, so it only runs when
// KASHKOL_BROWSER_BASE_URL points at one. `npm run test:integration` stays
// hermetic in CI.
const RUN_BROWSER_SMOKE = Boolean(process.env.KASHKOL_BROWSER_BASE_URL);

const GROUP_NAME = "DEMO Browser Weekly Group";
const STUDENT_NAME = "DEMO Browser Student";
const BEHAVIOR_TEXT = "Browser behavior check";

let testUser: TestUser | null = null;
let groupId: string | null = null;
let studentId: string | null = null;
let startedSessionId: string | null = null;

afterAll(async () => {
  if (groupId || studentId) {
    await withScope({ workspaceId: FIXTURES }, async (tx) => {
      if (studentId) {
        await tx.student.updateMany({
          where: { id: studentId, workspaceId: FIXTURES },
          data: { archivedAt: new Date() },
        });
      }
      if (groupId) {
        await tx.group.updateMany({
          where: { id: groupId, workspaceId: FIXTURES },
          data: { archivedAt: new Date() },
        });
      }
    });
  }
  if (testUser) {
    // Best-effort: audited mutations performed by this user during the smoke
    // (behavior save, session options) reference the actor, so the user row
    // itself may be kept by the FK. deleteTestUser removes memberships,
    // grants, sessions, and the credential account before that final delete.
    try {
      await deleteTestUser(testUser);
    } catch {
      // Orphaned test user with no account/membership cannot sign in again.
    }
  }
  await disconnectDb();
});

async function bodyText(page: Page): Promise<string> {
  return page.evaluate(() => document.body?.innerText ?? "");
}

async function clickButtonWithText(page: Page, text: string): Promise<boolean> {
  return page.evaluate((needle) => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const match = buttons.find((b) => (b.textContent ?? "").trim().includes(needle));
    if (!match) return false;
    match.click();
    return true;
  }, text);
}

describe.skipIf(!RUN_BROWSER_SMOKE)("weekly reports browser smoke", () => {
  it("renders session tiles, edits behavior before sending, and shows close/complete toggles", async () => {
    testUser = await createTestUser("weekly-browser");
    groupId = randomUUID();
    studentId = randomUUID();
    const completedSessionId = randomUUID();
    startedSessionId = randomUUID();
    const scheduledSessionId = randomUUID();
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    yesterday.setHours(10, 0, 0, 0);
    const todayMorning = new Date(now);
    todayMorning.setHours(9, 0, 0, 0);
    const todayEvening = new Date(now);
    todayEvening.setHours(18, 0, 0, 0);

    await withScope({ workspaceId: FIXTURES }, async (tx) => {
      await tx.workspaceMember.create({
        data: {
          id: randomUUID(),
          workspaceId: FIXTURES,
          userId: testUser!.id,
          role: "owner",
          status: "active",
        },
      });
      await tx.group.create({
        data: { id: groupId!, workspaceId: FIXTURES, name: GROUP_NAME },
      });
      await tx.student.create({
        data: {
          id: studentId!,
          workspaceId: FIXTURES,
          firstName: "DEMO",
          lastName: "Browser Student",
        },
      });
      await tx.enrollment.create({
        data: {
          id: randomUUID(),
          workspaceId: FIXTURES,
          groupId: groupId!,
          studentId: studentId!,
        },
      });
      await tx.teachingSession.createMany({
        data: [
          {
            id: completedSessionId,
            workspaceId: FIXTURES,
            groupId: groupId!,
            startsAt: yesterday,
            endsAt: new Date(yesterday.getTime() + 60 * 60 * 1000),
            status: "completed",
            completedAt: yesterday,
            weeklyReportHasHomework: false,
            weeklyReportHasExam: false,
          },
          {
            id: startedSessionId!,
            workspaceId: FIXTURES,
            groupId: groupId!,
            startsAt: todayMorning,
            endsAt: new Date(todayMorning.getTime() + 60 * 60 * 1000),
            status: "started",
            startedAt: todayMorning,
          },
          {
            id: scheduledSessionId,
            workspaceId: FIXTURES,
            groupId: groupId!,
            startsAt: todayEvening,
            endsAt: new Date(todayEvening.getTime() + 60 * 60 * 1000),
            status: "scheduled",
          },
        ],
      });
      await tx.attendanceMark.create({
        data: {
          id: randomUUID(),
          workspaceId: FIXTURES,
          sessionId: completedSessionId,
          studentId: studentId!,
          mark: "present",
          recordedBy: testUser!.id,
        },
      });
    });

    const browser: Browser = await puppeteer.launch({
      executablePath: CHROME,
      headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
      defaultViewport: { width: 1280, height: 900 },
    });

    try {
      const page = await browser.newPage();
      const pageErrors: string[] = [];
      page.on("pageerror", (event) => pageErrors.push((event as Error).message));

      // Sign in through the real UI.
      await page.goto(`${BASE}/en/sign-in`, { waitUntil: "domcontentloaded" });
      await page.waitForSelector('input[name="email"]', { timeout: 60_000 });
      await page.type('input[name="email"]', testUser.email);
      await page.type('input[name="password"]', testUser.password);
      await Promise.all([
        page.waitForFunction(() => location.pathname.includes("/app"), {
          timeout: 60_000,
        }),
        page.click('button[type="submit"]'),
      ]);

      // WhatsApp Reports: square session tile -> detail panel -> edit behavior.
      await page.goto(`${BASE}/en/app/reports/whatsapp`, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForFunction(
        (name) => document.body?.innerText.includes(name),
        { timeout: 60_000 },
        GROUP_NAME,
      );
      // WhatsApp test panel: open it, preview the attendance test for a
      // typed number, and verify the exact body + wa.me link render.
      // Retry the toggle click: like the session tile below, the first click
      // can land before React hydration attaches handlers.
      let testPanelOpened = false;
      for (let attempt = 0; attempt < 10 && !testPanelOpened; attempt++) {
        await clickButtonWithText(page, "Test WhatsApp messages");
        try {
          await page.waitForSelector("#test-attendance-phone", { timeout: 3_000 });
          testPanelOpened = true;
        } catch {
          // Not open yet; click again.
        }
      }
      expect(testPanelOpened).toBe(true);
      await page.type("#test-attendance-phone", "+201001234567");
      await page.select("#test-attendance-mark", "absent");
      let attendancePreviewShown = false;
      for (let attempt = 0; attempt < 10 && !attendancePreviewShown; attempt++) {
        await clickButtonWithText(page, "Preview");
        try {
          await page.waitForFunction(
            () =>
              document.body?.innerText.includes(
                "Test Student was marked absent",
              ) &&
              document.body?.innerText.includes("Test message from Kashkol"),
            { timeout: 3_000 },
          );
          attendancePreviewShown = true;
        } catch {
          // Preview not shown yet; click again.
        }
      }
      expect(attendancePreviewShown).toBe(true);
      const whatsappHref = await page.evaluate(() => {
        const anchor = Array.from(document.querySelectorAll("a")).find((a) =>
          (a.getAttribute("href") ?? "").includes("wa.me/201001234567?text="),
        );
        return anchor?.getAttribute("href") ?? null;
      });
      expect(whatsappHref).toContain("wa.me/201001234567?text=");

      // Weekly report test preview (second Preview button on the page).
      await page.type("#test-weekly-phone", "+201001234567");
      let weeklyPreviewShown = false;
      for (let attempt = 0; attempt < 10 && !weeklyPreviewShown; attempt++) {
        await page.evaluate(() => {
          const buttons = Array.from(document.querySelectorAll("button")).filter((b) =>
            (b.textContent ?? "").trim().includes("Preview"),
          );
          buttons[1]?.click();
        });
        try {
          await page.waitForFunction(
            () =>
              document.body?.innerText.includes(
                "تقرير المتابعة الأسبوعي لبطلنا: Test Student",
              ) && document.body?.innerText.includes("18 / 20"),
            { timeout: 3_000 },
          );
          weeklyPreviewShown = true;
        } catch {
          // Preview not shown yet; click again.
        }
      }
      expect(weeklyPreviewShown).toBe(true);

      // Send test: with no real provider configured the panel must say
      // nothing was delivered (fake mode). When a real provider IS
      // configured in this environment, do not actually send — the
      // preview above already proved the configured-provider path renders,
      // and this smoke must never fire a real campaign.
      const previewText = await bodyText(page);
      if (previewText.includes("WhatsApp sending is ready")) {
        expect(previewText).toContain("WhatsApp sending is ready");
      } else {
        await clickButtonWithText(page, "Send test");
        await page
          .waitForFunction(
            () => document.body?.innerText.includes("did not deliver this message"),
            { timeout: 60_000 },
          )
          .catch(() => undefined);
        expect(await bodyText(page)).toContain("did not deliver this message");
      }

      // Open the session tile deterministically: click only while the tile
      // is still in its closed ("View details") state and the behavior
      // input is absent — a blind click would toggle an open tile shut,
      // and a click during a re-render can be lost. Poll the DOM state
      // instead of racing a selector timeout.
      const BEHAVIOR_SELECTOR =
        'input[placeholder="e.g. Committed and engaged during class"]';
      let detailOpened = false;
      for (let attempt = 0; attempt < 20 && !detailOpened; attempt++) {
        detailOpened = await page.evaluate(
          (name) => {
            if (document.querySelector('input[placeholder="e.g. Committed and engaged during class"]')) {
              return true;
            }
            const tile = Array.from(document.querySelectorAll("button")).find((b) => {
              const text = b.textContent ?? "";
              return text.includes(name) && text.includes("View details");
            });
            tile?.click();
            return false;
          },
          GROUP_NAME,
        );
        if (!detailOpened) {
          await new Promise((resolve) => setTimeout(resolve, 1_000));
        }
      }
      if (detailOpened) {
        await page.waitForSelector(BEHAVIOR_SELECTOR, { timeout: 60_000 });
      }
      expect(detailOpened).toBe(true);
      // The input can mount a beat before its sibling labels paint on a
      // slow dev server; wait for the actual text before asserting it.
      await page.waitForFunction(
        (name) =>
          document.body?.innerText.includes(name) &&
          document.body?.innerText.includes("This session's report includes"),
        { timeout: 30_000 },
        STUDENT_NAME,
      );
      const detailText = await bodyText(page);
      expect(detailText).toContain(STUDENT_NAME);
      expect(detailText).toContain("This session's report includes");

      await page.type(
        'input[placeholder="e.g. Committed and engaged during class"]',
        BEHAVIOR_TEXT,
      );
      expect(await clickButtonWithText(page, "Save")).toBe(true);
      await new Promise((resolve) => setTimeout(resolve, 2_000));

      // The saved behavior survives a reload (server value re-seeds the input).
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(
        (name) => document.body?.innerText.includes(name),
        { timeout: 60_000 },
        GROUP_NAME,
      );
      expect(await clickButtonWithText(page, GROUP_NAME)).toBe(true);
      await page.waitForSelector(
        'input[placeholder="e.g. Committed and engaged during class"]',
        { timeout: 60_000 },
      );
      const savedBehavior = await page.$eval(
        'input[placeholder="e.g. Committed and engaged during class"]',
        (el) => (el as HTMLInputElement).value,
      );
      expect(savedBehavior).toContain(BEHAVIOR_TEXT);

      // Sessions list: open a session dialog and check the complete form toggles.
      await page.goto(`${BASE}/en/app/sessions`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(
        (name) => document.body?.innerText.includes(name),
        { timeout: 60_000 },
        GROUP_NAME,
      );
      // Open a Scheduled/Started session (the completed one has no complete
      // form). Retry the click: on a slow dev server the first click can land
      // before React hydration attaches handlers.
      let sessionDialogOpened = false;
      for (let attempt = 0; attempt < 10 && !sessionDialogOpened; attempt++) {
        await page.evaluate((name) => {
          const buttons = Array.from(document.querySelectorAll("button"));
          const match = buttons.find((b) => {
            const text = b.textContent ?? "";
            return (
              text.includes(name) &&
              (text.includes("Scheduled") || text.includes("Started"))
            );
          });
          match?.click();
        }, GROUP_NAME);
        try {
          await page.waitForFunction(
            () =>
              document.body?.innerText.includes("This session had homework") &&
              document.body?.innerText.includes("This session had an exam"),
            { timeout: 3_000 },
          );
          sessionDialogOpened = true;
        } catch {
          // Not open yet; click again.
        }
      }
      expect(sessionDialogOpened).toBe(true);

      // Attendance page: close dialog shows the homework/exam choices.
      await page.goto(`${BASE}/en/app/sessions/${startedSessionId}`, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForFunction(
        () =>
          Array.from(document.querySelectorAll("button")).some((b) =>
            (b.textContent ?? "").trim().includes("Close session"),
          ),
        { timeout: 60_000 },
      );
      // Retry for the same hydration reason as the sessions dialog above.
      let closeDialogOpened = false;
      for (let attempt = 0; attempt < 10 && !closeDialogOpened; attempt++) {
        await clickButtonWithText(page, "Close session");
        try {
          await page.waitForFunction(
            () =>
              document.body?.innerText.includes("This session had homework") &&
              document.body?.innerText.includes("This session had an exam"),
            { timeout: 3_000 },
          );
          closeDialogOpened = true;
        } catch {
          // Not open yet; click again.
        }
      }
      expect(closeDialogOpened).toBe(true);

      expect(pageErrors).toEqual([]);
    } finally {
      await browser.close();
    }
  }, 300_000);
});
