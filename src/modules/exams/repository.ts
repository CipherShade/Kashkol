import type { Prisma } from "@/generated/prisma/client";
import { withPublicExamScope, withScope } from "@/lib/db/scope";
import type { Scope } from "@/modules/tenancy/types";
import type { ExamsQuery } from "./schemas";

export const examSummarySelect = {
  id: true,
  workspaceId: true,
  groupId: true,
  assessmentId: true,
  title: true,
  description: true,
  instructions: true,
  assignmentScope: true,
  status: true,
  availableFrom: true,
  availableUntil: true,
  durationMinutes: true,
  maxAttempts: true,
  resultVisibility: true,
  resultsPublishedAt: true,
  maxScore: true,
  publishedAt: true,
  closedAt: true,
  // Added by DB agent; cast keeps module compilable before Prisma client regeneration.
  shareTokenHash: true,
  shareTokenCreatedAt: true,
  createdByUserId: true,
  createdAt: true,
  updatedAt: true,
  group: {
    select: {
      id: true,
      name: true,
    },
  },
  studentAssignments: {
    select: {
      studentId: true,
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  },
  questions: {
    orderBy: { orderIndex: "asc" as const },
    select: {
      id: true,
      orderIndex: true,
      questionType: true,
      prompt: true,
      topic: true,
      optionsJson: true,
      correctAnswerJson: true,
      explanation: true,
      points: true,
      autoGradable: true,
    },
  },
  attempts: {
    orderBy: [{ submittedAt: "desc" as const }, { startedAt: "desc" as const }],
    select: {
      id: true,
      studentId: true,
      attemptNumber: true,
      status: true,
      startedAt: true,
      deadlineAt: true,
      submittedAt: true,
      autoScore: true,
      manualScore: true,
      totalScore: true,
      gradedAt: true,
      gradedByUserId: true,
      gradingNote: true,
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
      responses: {
        select: {
          id: true,
          questionId: true,
          answerJson: true,
          isCorrect: true,
          autoAwardedPoints: true,
          manualAwardedPoints: true,
          teacherFeedback: true,
          savedAt: true,
        },
      },
    },
  },
} satisfies Prisma.OnlineExamSelect;

export async function listOnlineExamRows(scope: Scope, query: ExamsQuery) {
  return withScope(scope, (tx) =>
    tx.onlineExam.findMany({
      where: {
        workspaceId: scope.workspaceId,
        groupId: query.groupId,
        status: query.status,
      },
      orderBy: [{ createdAt: "desc" }],
      select: examSummarySelect,
    }),
  );
}

export async function findOnlineExamDetail(scope: Pick<Scope, "workspaceId">, examId: string) {
  return withScope(scope, (tx) =>
    tx.onlineExam.findFirst({
      where: {
        id: examId,
        workspaceId: scope.workspaceId,
      },
      select: examSummarySelect,
    }),
  );
}

export async function listStudentAssignedOnlineExams(input: {
  workspaceId: string;
  studentId: string;
}) {
  return withScope({ workspaceId: input.workspaceId }, async (tx) => {
    const enrollments = await tx.enrollment.findMany({
      where: {
        workspaceId: input.workspaceId,
        studentId: input.studentId,
        leftAt: null,
        group: { archivedAt: null },
      },
      select: { groupId: true },
    });
    const activeGroupIds = enrollments.map((e) => e.groupId);

    return tx.onlineExam.findMany({
      where: {
        workspaceId: input.workspaceId,
        status: { in: ["published", "closed"] },
        OR: [
          ...(activeGroupIds.length > 0
            ? [
                {
                  assignmentScope: "group" as const,
                  groupId: { in: activeGroupIds },
                },
              ]
            : []),
          {
            assignmentScope: "selected_students",
            studentAssignments: {
              some: { studentId: input.studentId },
            },
          },
        ],
      },
      orderBy: [{ availableFrom: "desc" }, { createdAt: "desc" }],
      select: {
        id: true,
        workspaceId: true,
        groupId: true,
        title: true,
        description: true,
        instructions: true,
        assignmentScope: true,
        status: true,
        availableFrom: true,
        availableUntil: true,
        durationMinutes: true,
        maxAttempts: true,
        resultVisibility: true,
        resultsPublishedAt: true,
        maxScore: true,
        group: { select: { id: true, name: true } },
        questions: {
          orderBy: { orderIndex: "asc" },
          select: {
            id: true,
            orderIndex: true,
            questionType: true,
            prompt: true,
            topic: true,
            optionsJson: true,
            points: true,
            autoGradable: true,
            explanation: true,
          },
        },
        attempts: {
          where: { studentId: input.studentId },
          orderBy: { attemptNumber: "asc" },
          select: {
            id: true,
            attemptNumber: true,
            status: true,
            startedAt: true,
            deadlineAt: true,
            submittedAt: true,
            submissionIdempotencyKey: true,
            autoScore: true,
            manualScore: true,
            totalScore: true,
            gradedAt: true,
            gradingNote: true,
            responses: {
              select: {
                questionId: true,
                answerJson: true,
                isCorrect: true,
                autoAwardedPoints: true,
                manualAwardedPoints: true,
                teacherFeedback: true,
                savedAt: true,
              },
            },
          },
        },
      },
    });
  });
}

export async function findStudentAssignedExamTx(
  tx: Prisma.TransactionClient,
  input: {
    workspaceId: string;
    studentId: string;
    examId: string;
  },
) {
  const exam = await tx.onlineExam.findFirst({
    where: {
      id: input.examId,
      workspaceId: input.workspaceId,
      status: { in: ["published", "closed"] },
    },
    select: examSummarySelect,
  });
  if (!exam) return null;

  if (exam.assignmentScope === "selected_students") {
    const assigned = exam.studentAssignments.some((a) => a.studentId === input.studentId);
    if (!assigned) return null;
  } else {
    const enrollment = await tx.enrollment.findFirst({
      where: {
        workspaceId: input.workspaceId,
        groupId: exam.groupId,
        studentId: input.studentId,
        leftAt: null,
        student: { archivedAt: null },
      },
      select: { id: true },
    });
    if (!enrollment) return null;
  }

  return exam;
}

export async function findPublicExamByShareTokenHash(hash: string) {
  return withPublicExamScope(hash, async (tx) =>
    tx.onlineExam.findFirst({
      where: {
        shareTokenHash: hash,
        status: "published",
      },
      select: {
        id: true,
        workspaceId: true,
        title: true,
        description: true,
        instructions: true,
        availableFrom: true,
        availableUntil: true,
        durationMinutes: true,
        maxAttempts: true,
        resultVisibility: true,
        maxScore: true,
        questions: {
          orderBy: { orderIndex: "asc" },
          select: {
            id: true,
            orderIndex: true,
            questionType: true,
            prompt: true,
            optionsJson: true,
            points: true,
            autoGradable: true,
          },
        },
      },
    }),
  );
}

export async function findPublicExamRosterStudentTx(
  tx: Prisma.TransactionClient,
  input: { workspaceId: string; examId: string; phoneE164: string },
) {
  const exam = await tx.onlineExam.findFirst({
    where: {
      id: input.examId,
      workspaceId: input.workspaceId,
      status: "published",
    },
    select: {
      id: true,
      groupId: true,
      assignmentScope: true,
    },
  });
  if (!exam) return [];

  if (exam.assignmentScope === "selected_students") {
    return tx.onlineExamStudentAssignment.findMany({
      where: {
        workspaceId: input.workspaceId,
        examId: input.examId,
        student: {
          archivedAt: null,
          phoneE164: input.phoneE164,
        },
      },
      select: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phoneE164: true,
          },
        },
      },
      orderBy: { student: { lastName: "asc" } },
    }).then((rows) => rows.map((r) => r.student));
  }

  return tx.student.findMany({
    where: {
      workspaceId: input.workspaceId,
      archivedAt: null,
      phoneE164: input.phoneE164,
      enrollments: {
        some: {
          workspaceId: input.workspaceId,
          groupId: exam.groupId,
          leftAt: null,
        },
      },
    },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      phoneE164: true,
    },
    orderBy: [{ lastName: "asc" }, { firstName: "asc" }],
  });
}

export async function findPublicAttemptTx(
  tx: Prisma.TransactionClient,
  input: { workspaceId: string; examId: string; attemptId: string; studentId: string },
) {
  return tx.onlineExamAttempt.findFirst({
    where: {
      id: input.attemptId,
      workspaceId: input.workspaceId,
      examId: input.examId,
      studentId: input.studentId,
    },
    include: {
      exam: {
        include: {
          questions: { orderBy: { orderIndex: "asc" } },
        },
      },
      responses: true,
      student: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });
}
